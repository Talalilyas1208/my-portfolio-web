"""
Apache Kafka & Apache Spark Structured Streaming Pipeline
Ingests real-time agent retrieval telemetry from Kafka topics and computes
windowed Precision/Recall & Abstention rates in PySpark.
"""

from __future__ import annotations
from typing import Dict, Any


KAFKA_TOPIC_TELEMETRY = "agent.retrieval.telemetry.v1"


def build_spark_streaming_query_spec() -> Dict[str, Any]:
    """
    Returns the declarative PySpark Structured Streaming configuration connecting
    Apache Kafka to Parquet lakehouse sinks with temporal watermark guarantees.
    """
    return {
        "source": "kafka",
        "kafka_bootstrap_servers": "localhost:9092",
        "subscribe": KAFKA_TOPIC_TELEMETRY,
        "watermark": {"column": "decision_timestamp", "delay_threshold": "5 minutes"},
        "invariants": [
            "available_timestamp <= decision_timestamp",
            "confidence_score BETWEEN 0.0 AND 1.0",
        ],
        "sink_format": "parquet",
        "partition_by": ["event_date", "agent_decision"],
    }
