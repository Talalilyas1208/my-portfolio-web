from src.attention_and_calibration import (
    EvidenceAtom,
    scaled_dot_product_attention,
    evaluate_threshold_and_abstain,
)


def test_scaled_dot_product_attention_shape_and_weights():
    q = [[1.0, 0.0], [0.0, 1.0]]
    k = [[1.0, 0.0], [0.0, 1.0]]
    v = [[10.0, 20.0], [30.0, 40.0]]
    out = scaled_dot_product_attention(q, k, v)
    assert len(out) == 2 and len(out[0]) == 2
    assert out[0][0] < out[1][0]


def test_explicit_abstention_on_temporal_leakage():
    atoms = [
        EvidenceAtom(
            atom_id="A-1",
            score=0.92,
            ground_truth=1,
            available_timestamp_ms=2000,  # Future timestamp > decision_timestamp_ms (LEAKAGE!)
            decision_timestamp_ms=1500,
            source_uri="s3://lakehouse/future_partition.parquet",
        )
    ]
    metrics = evaluate_threshold_and_abstain(atoms, threshold_tau=0.75)
    assert metrics.leakage_detected is True
    assert metrics.agent_decision == "EXPLICIT_ABSTENTION"


def test_verified_execution_when_above_threshold_and_clean():
    atoms = [
        EvidenceAtom("A-1", 0.91, 1, 1000, 1500, "ast://controller.ts"),
        EvidenceAtom("A-2", 0.84, 1, 1200, 1500, "duckdb://audit.parquet"),
        EvidenceAtom("A-3", 0.32, 0, 1100, 1500, "noise://mock.ts"),
    ]
    metrics = evaluate_threshold_and_abstain(atoms, threshold_tau=0.75)
    assert metrics.leakage_detected is False
    assert metrics.precision == 1.0
    assert metrics.recall == 1.0
    assert metrics.agent_decision == "VERIFIED_EXECUTION"
