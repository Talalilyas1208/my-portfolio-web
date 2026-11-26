# Lakehouse AI Evaluation & Streaming Abstention Engine

**Production-grade AI evaluation, streaming feature pipeline, and calibrated retrieval verification engine built with Apache Kafka, Apache Spark, Polars, DuckDB, dbt, and Redis.**

---

## 1. Mathematical & Evaluation Foundations

### A. Scaled Dot-Product Attention & Hybrid Context Scoring
$$\text{Attn}(Q, K, V) = \text{softmax}\!\left(\frac{QK^T}{\sqrt{d_k}}\right)V$$

Queries $Q$ and keys $K$ produce alignment weights over values $V$, normalized by $\sqrt{d_k}$ to preserve gradient and score variance across high-dimensional embeddings.

### B. Retrieval Evaluation & Decision Threshold Calibration ($\tau$)
$$\text{Precision} = \frac{TP}{TP + FP}, \qquad \text{Recall} = \frac{TP}{TP + FN}, \qquad F_1 = \frac{2 \cdot \text{Precision} \cdot \text{Recall}}{\text{Precision} + \text{Recall}}$$

Instead of static uncalibrated top-$k$ cutoffs, every candidate retrieval span $e_i \in \mathcal{E}$ is evaluated against an operational threshold $\tau \in (0, 1)$:
- **Predicted Positive**: $\hat{y}_i = \mathbb{I}[s(q, e_i) \ge \tau]$
- **Temporal Anti-Leakage Invariant**: $t_{\text{available}}(x_i) \le t_{\text{decision}}$
- **Explicit Agent Abstention Policy**:
  $$\text{Decision}(q, \mathcal{E}) = \begin{cases} \text{EXECUTE}(\mathcal{E}_{\ge \tau}) & \text{if } \max_{e \in \mathcal{E}} P(\text{valid} \mid q, e) \ge \tau \text{ and } \text{LeakageCheck}(\mathcal{E}) = \text{PASS} \\ \text{ABSTAIN} & \text{otherwise} \end{cases}$$

---

## 2. Architecture & Technology Stack

| Layer | Technology | Role in Pipeline |
| :--- | :--- | :--- |
| **Event Streaming** | **Apache Kafka** | Durable ingestion of real-time telemetry, retrieval logs, and transaction events (`evaluation.events.v1`). |
| **Distributed Compute** | **Apache Spark (PySpark)** | Distributed micro-batch feature aggregation and temporal window joins over high-volume event partitions. |
| **Vectorized DataFrames** | **Polars** | Zero-copy Apache Arrow lazy evaluation (`pl.LazyFrame`) for sub-second precision/recall curve sweeps and temporal leakage assertions. |
| **In-Process OLAP** | **DuckDB** | High-speed SQL analytics directly over Parquet lakehouse tables (`SELECT ... FROM read_parquet(...)`). |
| **SQL Lineage & Transformation** | **dbt (Data Build Tool)** | Versioned SQL models (`stg_retrieval_events`, `fct_calibrated_evals`) with schema tests and freshness contracts. |
| **Low-Latency State & Cache** | **Redis** | Sub-millisecond TTL caching of calibrated thresholds ($\tau$) and idempotency guards for active agent sessions. |

---

## 3. Repository Structure

```text
lakehouse-ai-eval-engine/
├── README.md
├── pyproject.toml
├── src/
│   ├── attention_and_calibration.py   # NumPy/Polars Attn(Q,K,V), Precision/Recall, Threshold τ & Abstention guard
│   ├── kafka_spark_streaming.py       # Apache Kafka consumer/producer + PySpark Structured Streaming job
│   └── duckdb_polars_redis_engine.py  # DuckDB OLAP + Polars LazyFrame + Redis threshold cache
├── dbt_models/
│   ├── schema.yml
│   └── fct_retrieval_calibration.sql  # dbt analytical mart enforcing temporal anti-leakage
└── tests/
    └── test_calibration_invariants.py # Pytest suite verifying Attention, Precision/Recall, Leakage & Abstention
```

---

## 4. Quickstart

```bash
# Install dependencies
pip install polars duckdb redis numpy pytest pyspark kafka-python

# Run the deterministic verification & calibration suite
pytest tests/test_calibration_invariants.py -v
```
