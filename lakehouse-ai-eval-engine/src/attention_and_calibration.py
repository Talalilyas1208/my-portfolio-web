"""
Mathematical & Evaluation Rigor Module:
1. Scaled Dot-Product Attention: Attn(Q, K, V) = softmax(Q @ K.T / sqrt(d_k)) @ V
2. Precision, Recall, F1 & Threshold Calibration (tau)
3. Temporal Data-Leakage Verification: t_available(x_i) <= t_decision
4. Explicit Agent Abstention Policy when confidence < tau or invariants fail.
"""

from __future__ import annotations
from dataclasses import dataclass
from typing import List, Sequence
import math


@dataclass(frozen=True)
class EvidenceAtom:
    atom_id: str
    score: float
    ground_truth: int  # 1 = relevant (+), 0 = noise (-)
    available_timestamp_ms: int
    decision_timestamp_ms: int
    source_uri: str


@dataclass(frozen=True)
class CalibrationMetrics:
    threshold_tau: float
    precision: float
    recall: float
    f1_score: float
    tp: int
    fp: int
    fn: int
    tn: int
    leakage_detected: bool
    agent_decision: str  # "VERIFIED_EXECUTION" | "EXPLICIT_ABSTENTION"


def scaled_dot_product_attention(
    query: Sequence[Sequence[float]],
    key: Sequence[Sequence[float]],
    value: Sequence[Sequence[float]],
) -> List[List[float]]:
    """
    Computes Attn(Q, K, V) = softmax((Q @ K^T) / sqrt(d_k)) @ V
    Works with both pure Python 2D sequences and NumPy 2D arrays.
    """
    q_rows = [list(r) for r in query]
    k_rows = [list(r) for r in key]
    v_rows = [list(r) for r in value]

    if not q_rows or not k_rows or not v_rows:
        raise ValueError("Q, K, V must be non-empty 2D matrices")

    d_k = len(q_rows[0])
    scale = math.sqrt(d_k)

    # Compute raw_scores = (Q @ K^T) / sqrt(d_k)
    attn_weights: List[List[float]] = []
    for q_vec in q_rows:
        scores = [
            sum(q_vec[d] * k_vec[d] for d in range(d_k)) / scale
            for k_vec in k_rows
        ]
        max_s = max(scores)
        exps = [math.exp(s - max_s) for s in scores]
        denom = sum(exps)
        attn_weights.append([e / denom for e in exps])

    # Multiply attention_weights @ V
    d_v = len(v_rows[0])
    output: List[List[float]] = []
    for w_row in attn_weights:
        out_vec = [
            sum(w_row[j] * v_rows[j][col] for j in range(len(v_rows)))
            for col in range(d_v)
        ]
        output.append(out_vec)
    return output


def verify_temporal_no_leakage(atoms: List[EvidenceAtom]) -> bool:
    """
    Enforces the temporal invariant: t_available(x_i) <= t_decision for all evidence atoms.
    Returns True if clean (no future leakage), False if leakage is detected.
    """
    return all(a.available_timestamp_ms <= a.decision_timestamp_ms for a in atoms)


def evaluate_threshold_and_abstain(
    atoms: List[EvidenceAtom],
    threshold_tau: float = 0.70,
    min_required_evidence: int = 1,
) -> CalibrationMetrics:
    """
    Evaluates Precision = TP / (TP + FP), Recall = TP / (TP + FN), checks temporal leakage,
    and triggers EXPLICIT_ABSTENTION if valid evidence above threshold_tau is insufficient.
    """
    tp = fp = fn = tn = 0
    retained_atoms: List[EvidenceAtom] = []

    for atom in atoms:
        predicted_positive = atom.score >= threshold_tau
        if predicted_positive:
            retained_atoms.append(atom)
            if atom.ground_truth == 1:
                tp += 1
            else:
                fp += 1
        else:
            if atom.ground_truth == 1:
                fn += 1
            else:
                tn += 1

    precision = tp / (tp + fp) if (tp + fp) > 0 else 1.0
    recall = tp / (tp + fn) if (tp + fn) > 0 else 0.0
    f1 = (2 * precision * recall) / (precision + recall) if (precision + recall) > 0 else 0.0

    no_leakage = verify_temporal_no_leakage(atoms)
    leakage_detected = not no_leakage

    if leakage_detected or len(retained_atoms) < min_required_evidence:
        decision = "EXPLICIT_ABSTENTION"
    else:
        decision = "VERIFIED_EXECUTION"

    return CalibrationMetrics(
        threshold_tau=threshold_tau,
        precision=round(precision, 4),
        recall=round(recall, 4),
        f1_score=round(f1, 4),
        tp=tp,
        fp=fp,
        fn=fn,
        tn=tn,
        leakage_detected=leakage_detected,
        agent_decision=decision,
    )
