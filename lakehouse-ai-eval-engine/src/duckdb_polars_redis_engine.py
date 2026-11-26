"""
In-Process Lakehouse Analytics & Low-Latency Threshold Cache:
Combines Polars (Vectorized Arrow LazyFrames), DuckDB (In-Process OLAP SQL),
and Redis (Sub-millisecond threshold & session cache).
"""

from __future__ import annotations
from typing import Dict, Any, Optional
import json
import polars as pl
import duckdb


class LakehouseEvalEngine:
    def __init__(self, redis_client: Optional[Any] = None) -> None:
        self.conn = duckdb.connect(database=":memory:")
        self.redis = redis_client

    def run_polars_lazy_calibration(
        self,
        records: list[dict[str, Any]],
        threshold_tau: float = 0.70,
    ) -> Dict[str, Any]:
        """
        Uses Polars LazyFrame to filter temporal leakage and compute confusion counts.
        """
        df = pl.DataFrame(records).lazy()

        evaluated = (
            df.with_columns(
                [
                    (pl.col("available_ts") <= pl.col("decision_ts")).alias("temporal_valid"),
                    (pl.col("score") >= threshold_tau).alias("predicted_positive"),
                ]
            )
            .filter(pl.col("temporal_valid"))
            .collect()
        )

        # Register Polars DataFrame directly inside DuckDB zero-copy via Arrow
        self.conn.register("evaluated_arrow", evaluated)

        summary = self.conn.execute(
            """
            SELECT
                COUNT(*) AS valid_rows,
                SUM(CASE WHEN predicted_positive AND ground_truth = 1 THEN 1 ELSE 0 END) AS tp,
                SUM(CASE WHEN predicted_positive AND ground_truth = 0 THEN 1 ELSE 0 END) AS fp,
                SUM(CASE WHEN NOT predicted_positive AND ground_truth = 1 THEN 1 ELSE 0 END) AS fn
            FROM evaluated_arrow
            """
        ).fetchone()

        valid_rows, tp, fp, fn = summary if summary else (0, 0, 0, 0)
        tp = int(tp or 0)
        fp = int(fp or 0)
        fn = int(fn or 0)

        precision = tp / (tp + fp) if (tp + fp) > 0 else 1.0
        recall = tp / (tp + fn) if (tp + fn) > 0 else 0.0

        result = {
            "threshold_tau": threshold_tau,
            "valid_rows": int(valid_rows or 0),
            "precision": round(precision, 4),
            "recall": round(recall, 4),
            "decision": "VERIFIED_EXECUTION" if tp > 0 and precision >= 0.75 else "EXPLICIT_ABSTENTION",
        }

        if self.redis is not None:
            self.redis.setex(
                f"eval:calibration:{threshold_tau:.2f}",
                30,
                json.dumps(result),
            )

        return result
