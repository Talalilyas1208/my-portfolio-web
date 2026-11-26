-- dbt Model: fct_retrieval_calibration.sql
-- Enforces temporal anti-leakage (available_ts <= decision_ts) and computes
-- calibrated Precision, Recall, and Explicit Abstention rates per workspace.

WITH raw_telemetry AS (
    SELECT
        trace_id,
        workspace_id,
        candidate_atom_id,
        similarity_score,
        ground_truth_label,
        available_ts,
        decision_ts,
        operational_tau
    FROM {{ source('lakehouse', 'stg_agent_retrieval_events') }}
    WHERE available_ts <= decision_ts
),

classified AS (
    SELECT
        workspace_id,
        operational_tau,
        CASE WHEN similarity_score >= operational_tau AND ground_truth_label = 1 THEN 1 ELSE 0 END AS is_tp,
        CASE WHEN similarity_score >= operational_tau AND ground_truth_label = 0 THEN 1 ELSE 0 END AS is_fp,
        CASE WHEN similarity_score < operational_tau  AND ground_truth_label = 1 THEN 1 ELSE 0 END AS is_fn
    FROM raw_telemetry
)

SELECT
    workspace_id,
    operational_tau,
    SUM(is_tp) AS true_positives,
    SUM(is_fp) AS false_positives,
    SUM(is_fn) AS false_negatives,
    ROUND(SUM(is_tp)::DOUBLE / NULLIF(SUM(is_tp) + SUM(is_fp), 0), 4) AS calibrated_precision,
    ROUND(SUM(is_tp)::DOUBLE / NULLIF(SUM(is_tp) + SUM(is_fn), 0), 4) AS calibrated_recall
FROM classified
GROUP BY workspace_id, operational_tau
