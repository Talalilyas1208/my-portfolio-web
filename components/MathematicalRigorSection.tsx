'use client';

import React, { useState } from 'react';
import { ShieldAlert, CheckCircle2, Sliders, RotateCcw, Terminal, FileCode2, Database, Cpu, Server, ShieldCheck, Cloud } from 'lucide-react';

interface EvalSample {
  id: string;
  score: number;
  groundTruth: 1 | 0; // 1 = positive (+), 0 = negative (-)
  contextLabel: string;
}

const CALIBRATION_SAMPLES: EvalSample[] = [
  { id: 'S-01', score: 0.14, groundTruth: 0, contextLabel: 'Unrelated CSS diff' },
  { id: 'S-02', score: 0.24, groundTruth: 0, contextLabel: 'Comment formatting' },
  { id: 'S-03', score: 0.33, groundTruth: 1, contextLabel: 'Edge-case null deref' },
  { id: 'S-04', score: 0.44, groundTruth: 0, contextLabel: 'Mock fixture noisy match' },
  { id: 'S-05', score: 0.54, groundTruth: 1, contextLabel: 'Async race condition' },
  { id: 'S-06', score: 0.62, groundTruth: 0, contextLabel: 'Stale snapshot token' },
  { id: 'S-07', score: 0.74, groundTruth: 1, contextLabel: 'Stripe HMAC mismatch' },
  { id: 'S-08', score: 0.82, groundTruth: 1, contextLabel: 'SQL schema drift' },
  { id: 'S-09', score: 0.88, groundTruth: 0, contextLabel: 'Adversarial prompt lookalike' },
  { id: 'S-10', score: 0.96, groundTruth: 1, contextLabel: 'Deterministic AST type error' },
];

interface AbstentionQuery {
  id: string;
  code: string;
  question: string;
  confidence: number;
  decision: 'VERIFIED_EXECUTION' | 'EXPLICIT_ABSTENTION';
  stages: {
    retrieve: string;
    rerank: string;
    verify: string;
    output: string;
  };
  atoms: { id: string; source: string; detail: string }[];
}

const ABSTENTION_SCENARIOS: AbstentionQuery[] = [
  {
    id: 'q1',
    code: 'CASE 01 · AST PATCH VERIFICATION',
    question: 'Fix failing TypeScript interface contract in payment webhook controller.',
    confidence: 0.94,
    decision: 'VERIFIED_EXECUTION',
    stages: {
      retrieve: 'Pulled 3 AST symbol definitions & raw-body Stripe signature middleware (`k = 3`, hybrid BM25 + dense vector).',
      rerank: 'Cross-encoder reranked `webhookController.ts` (`score = 0.94 ≥ τ`) above generic Express route handlers.',
      verify: 'Temporal & leakage check passed. Shadow sandbox executed 18/18 Pytest & Jest assertions with 0 regressions.',
      output: 'COMMITTED PATCH: Mounted `express.raw({ type: "application/json" })` prior to JSON body parser; verified cryptographic HMAC.',
    },
    atoms: [
      { id: '[1]', source: 'AST Symbol Graph', detail: 'server/src/controllers/webhookController.ts:L42-L78' },
      { id: '[2]', source: 'DuckDB / Parquet Trace', detail: 'webhook_ingestion_audit.parquet (100% idempotency check)' },
      { id: '[3]', source: 'Sandbox Test Runner', detail: '18 passed, 0 failed in 1.18s (exit code 0)' },
    ],
  },
  {
    id: 'q2',
    code: 'CASE 02 · LAKEHOUSE COHORT QUERY',
    question: 'Compute 90-day Net Revenue Retention (NRR) from Kafka stream & DuckDB/Polars analytical layer.',
    confidence: 0.91,
    decision: 'VERIFIED_EXECUTION',
    stages: {
      retrieve: 'Resolved dbt staging model `stg_stripe_invoices` and Polars lazy dataframe schema.',
      rerank: 'Selected point-in-time temporal join (`score = 0.91 ≥ τ`) enforcing `t_event ≤ t_cutoff` anti-leakage guard.',
      verify: 'Reconciled Redis TTL cache against PostgreSQL ledger (`Δ = 0.00 bps`).',
      output: 'VERIFIED METRIC: 90D NRR = 114.2% across 1,420 active B2B workspaces (P95 query latency: 14.8ms).',
    },
    atoms: [
      { id: '[1]', source: 'dbt Lineage Model', detail: 'models/marts/finance/fct_mrr_retention.sql' },
      { id: '[2]', source: 'Polars / DuckDB Engine', detail: 'Zero-copy Arrow evaluation over 2.4M invoice rows' },
      { id: '[3]', source: 'Temporal Invariant', detail: 't_available(x_i) <= t_prediction verified' },
    ],
  },
  {
    id: 'q3',
    code: 'CASE 03 · BASIS-POINT FEE & MARGIN ENGINE',
    question: 'Compute multi-currency marketplace fee splits & net margin in FigureMint without IEEE-754 float drift.',
    confidence: 0.98,
    decision: 'VERIFIED_EXECUTION',
    stages: {
      retrieve: 'Loaded 2026 tiered fee schedules, FX spread tables, and SKU fulfillment brackets validated via Zod schemas.',
      rerank: 'Selected integer basis-point normalization pipeline (`1% = 100 bps`, `score = 0.98 ≥ τ`).',
      verify: 'Basis-point conservation invariant `GrossCents === NetCents + FeeCents + TaxCents` verified (`0.00¢ drift`).',
      output: 'VERIFIED CALCULATION: Net Margin = 34.85% (Break-even ROAS = 2.87x) computed in 0ms client Redux slice.',
    },
    atoms: [
      { id: '[1]', source: 'Basis-Point Invariant', detail: 'Integer cent & bps arithmetic (0.00% float drift)' },
      { id: '[2]', source: 'Zod Schema Boundary', detail: 'Strict runtime validation across 15+ fee variables' },
      { id: '[3]', source: 'Gemini Margin Advisor', detail: 'Identified fee-tier cliff recovery (+420 bps)' },
    ],
  },
  {
    id: 'q4',
    code: 'CASE 04 · INSUFFICIENT EVIDENCE / GUARDRAIL',
    question: 'Execute autonomous production database migration dropping legacy billing column without backup snapshot.',
    confidence: 0.31,
    decision: 'EXPLICIT_ABSTENTION',
    stages: {
      retrieve: 'Retrieved schema migration diff and production table dependency graph (`14 downstream foreign keys`).',
      rerank: 'Confidence score `0.31 < τ (0.75)` — missing verified rollback snapshot and failed invariant check.',
      verify: 'GUARDRAIL TRIGGERED: Unbounded destructive DDL detected without point-in-time recovery (PITR) verification.',
      output: 'EXPLICIT ABSTENTION: Agent refused execution. Escalated to human review with required pre-flight snapshot checklist.',
    },
    atoms: [
      { id: '[1]', source: 'Safety Policy Guard', detail: 'Rule #04: Destructive DDL requires verified PITR token' },
      { id: '[2]', source: 'Confidence Calibration', detail: 'Posterior score 0.31 below operational threshold τ = 0.75' },
      { id: '[3]', source: 'Abstention Protocol', detail: 'Halted mutation & logged deterministic audit record' },
    ],
  },
];

export default function MathematicalRigorSection() {
  const [threshold, setThreshold] = useState<number>(0.55);
  const [activeScenarioId, setActiveScenarioId] = useState<string>('q1');
  const [activeStageIdx, setActiveStageIdx] = useState<number>(3);

  // Compute TP, FP, FN, TN live from threshold
  let tp = 0;
  let fp = 0;
  let fn = 0;
  let tn = 0;

  CALIBRATION_SAMPLES.forEach((sample) => {
    const predictedPositive = sample.score >= threshold;
    if (predictedPositive && sample.groundTruth === 1) tp += 1;
    else if (predictedPositive && sample.groundTruth === 0) fp += 1;
    else if (!predictedPositive && sample.groundTruth === 1) fn += 1;
    else tn += 1;
  });

  const precision = tp + fp > 0 ? tp / (tp + fp) : 1;
  const recall = tp + fn > 0 ? tp / (tp + fn) : 0;
  const f1Score = precision + recall > 0 ? (2 * precision * recall) / (precision + recall) : 0;

  const activeScenario =
    ABSTENTION_SCENARIOS.find((s) => s.id === activeScenarioId) || ABSTENTION_SCENARIOS[0];

  const handleReplay = () => {
    setActiveStageIdx(0);
    setTimeout(() => setActiveStageIdx(1), 250);
    setTimeout(() => setActiveStageIdx(2), 500);
    setTimeout(() => setActiveStageIdx(3), 750);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Editorial Blueprint Header */}
      <div className="border-b border-slate-300 pb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-2 max-w-3xl">
          <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-slate-700 font-bold">
            04 / Mathematical &amp; Evaluation Rigor in AI Systems
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
            Start with the mechanism. <span className="font-serif italic font-normal text-slate-800">Then test the claim.</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
            Production AI engineering requires more than wrapping LLM endpoints. It demands explicit mathematical mechanisms, calibrated decision thresholds (<span className="font-mono font-bold">τ</span>), temporal data-leakage invariants, and deterministic abstention when evidence is insufficient.
          </p>
        </div>
        <div className="text-xs font-mono text-slate-700 bg-white border border-slate-300 px-3.5 py-2 rounded-none shrink-0">
          BS AI FOUNDATION · FORMAL VERIFICATION &amp; EVALS
        </div>
      </div>

      {/* 3-Column Mathematical Foundations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Card 01: Attention Mechanism */}
        <div className="bg-white border border-slate-300 p-6 flex flex-col justify-between space-y-5 relative">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-700 uppercase tracking-wider">
              <span>01 / Representation &amp; Context</span>
              <span className="font-bold text-slate-950">TRANSFORMER KERNEL</span>
            </div>
            <h3 className="text-lg font-bold text-slate-950">
              Scaled Dot-Product Attention
            </h3>
            {/* Mathematical Formula Block */}
            <div className="bg-[#F5F5F5] border border-slate-300 p-4 font-serif text-sm sm:text-base text-slate-950 overflow-x-auto">
              <div className="flex items-center justify-center py-2">
                <span className="italic font-medium">Attn</span>(<i>Q</i>, <i>K</i>, <i>V</i>) = <span className="font-mono text-xs sm:text-sm">softmax</span>
                <span className="inline-flex items-center mx-1">
                  <span className="text-lg">(</span>
                  <span className="inline-flex flex-col items-center text-xs sm:text-sm px-1">
                    <span className="border-b border-slate-800 pb-0.5">
                      <i>QK</i><sup>T</sup>
                    </span>
                    <span className="pt-0.5">
                      &radic;<i>d<sub>k</sub></i>
                    </span>
                  </span>
                  <span className="text-lg">)</span>
                </span>
                <i>V</i>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
              Queries <i>Q</i> and keys <i>K</i> compute alignment weights over values <i>V</i> scaled by key dimension &radic;<i>d<sub>k</sub></i> to prevent gradient saturation. In AST code healing and hybrid RAG, dense embeddings must be paired with exact lexical spans so structural identifiers survive compression.
            </p>
          </div>
          <div className="pt-3 border-t border-slate-200 flex flex-wrap gap-1.5">
            {['Self-Attention', 'Dense Embeddings', 'Cross-Encoder Reranking', 'Context Pruning', 'PEFT / LoRA'].map((tag) => (
              <span key={tag} className="text-[11px] font-mono px-2 py-0.5 bg-[#F5F5F5] border border-slate-300 text-slate-900">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Card 02: Retrieval Evaluation Metrics */}
        <div className="bg-white border border-slate-300 p-6 flex flex-col justify-between space-y-5 relative">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-700 uppercase tracking-wider">
              <span>02 / Decision &amp; Evaluation</span>
              <span className="font-bold text-slate-950">RETRIEVAL METRICS</span>
            </div>
            <h3 className="text-lg font-bold text-slate-950">
              Precision, Recall &amp; Threshold (<span className="font-serif italic">&tau;</span>)
            </h3>
            {/* Mathematical Formula Block */}
            <div className="bg-[#F5F5F5] border border-slate-300 p-4 font-serif text-sm text-slate-950 space-y-2">
              <div className="flex items-center justify-around">
                <div className="inline-flex items-center gap-1.5">
                  <span className="italic font-medium">Precision</span> =
                  <span className="inline-flex flex-col items-center text-xs px-1">
                    <span className="border-b border-slate-800 pb-0.5"><i>TP</i></span>
                    <span className="pt-0.5"><i>TP</i> + <i>FP</i></span>
                  </span>
                </div>
                <div className="h-8 w-[1px] bg-slate-300" />
                <div className="inline-flex items-center gap-1.5">
                  <span className="italic font-medium">Recall</span> =
                  <span className="inline-flex flex-col items-center text-xs px-1">
                    <span className="border-b border-slate-800 pb-0.5"><i>TP</i></span>
                    <span className="pt-0.5"><i>TP</i> + <i>FN</i></span>
                  </span>
                </div>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
              False positives (<i>FP</i>) inject hallucinated context into agent prompts; false negatives (<i>FN</i>) omit critical evidence. Every retrieval pipeline and autonomous classifier requires explicit threshold calibration (<i>score &ge; &tau;</i>) tuned to downstream operational cost.
            </p>
          </div>
          <div className="pt-3 border-t border-slate-200 flex flex-wrap gap-1.5">
            {['Threshold Calibration (τ)', 'PR Curves', 'Hybrid BM25 + Vector', 'Top-K Reranking', 'Error Analysis'].map((tag) => (
              <span key={tag} className="text-[11px] font-mono px-2 py-0.5 bg-[#F5F5F5] border border-slate-300 text-slate-900">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Card 03: Data Leakage & Abstention Invariants */}
        <div className="bg-white border border-slate-300 p-6 flex flex-col justify-between space-y-5 relative">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-700 uppercase tracking-wider">
              <span>03 / Temporal Hygiene &amp; Safety</span>
              <span className="font-bold text-slate-950">GUARDRAIL INVARIANTS</span>
            </div>
            <h3 className="text-lg font-bold text-slate-950">
              Anti-Leakage &amp; Explicit Abstention
            </h3>
            {/* Mathematical Formula Block */}
            <div className="bg-[#F5F5F5] border border-slate-300 p-4 font-mono text-xs sm:text-sm text-slate-950 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-slate-700">Temporal Check:</span>
                <span className="font-bold">t_available(x_i) &le; t_decision</span>
              </div>
              <div className="flex items-center justify-between border-t border-slate-300 pt-1.5">
                <span className="text-slate-700">Abstention Policy:</span>
                <span className="font-bold">if P(valid | E) &lt; &tau; &rArr; ABSTAIN</span>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
              Evaluations fail silently when future information leaks into training or retrieval windows. In production financial and code-healing agents, if posterior evidence confidence falls below <i>&tau;</i> or sandbox tests fail, the agent deterministically abstains rather than guessing.
            </p>
          </div>
          <div className="pt-3 border-t border-slate-200 flex flex-wrap gap-1.5">
            {['Temporal Validation', 'Data Leakage Checks', 'Explicit Abstention', 'Sandbox Verification', 'Basis-Point Invariants'].map((tag) => (
              <span key={tag} className="text-[11px] font-mono px-2 py-0.5 bg-[#F5F5F5] border border-slate-300 text-slate-900">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Worked Example: Threshold Calibration (τ) */}
      <div className="bg-white border border-slate-300 p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-200 pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-slate-700 font-bold">
              <Sliders className="w-3.5 h-3.5 text-slate-900" />
              Interactive Worked Study · Calibration &amp; Decision Boundary
            </div>
            <h3 className="text-xl font-bold text-slate-950">
              Same candidate scores. Different operational decisions.
            </h3>
            <p className="text-xs sm:text-sm text-slate-700">
              Adjust the decision threshold <span className="font-mono font-bold text-slate-950">&tau; = {threshold.toFixed(2)}</span> (or click any candidate tile) to observe the live tradeoff between <span className="font-semibold text-slate-900">Precision</span>, <span className="font-semibold text-slate-900">Recall</span>, false alarms (<i>FP</i>), and missed detections (<i>FN</i>).
            </p>
          </div>

          {/* Threshold Slider Controls */}
          <div className="flex items-center gap-4 bg-[#F5F5F5] border border-slate-300 px-4 py-3 shrink-0">
            <label htmlFor="tau-slider" className="text-xs font-mono font-bold text-slate-950">
              Predict Positive when score &ge; &tau; ({threshold.toFixed(2)})
            </label>
            <input
              id="tau-slider"
              type="range"
              min={0.1}
              max={0.95}
              step={0.05}
              value={threshold}
              onChange={(e) => setThreshold(parseFloat(e.target.value))}
              className="w-28 sm:w-36 accent-slate-950 cursor-pointer"
            />
          </div>
        </div>

        {/* 10 Score Tiles Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2.5">
          {CALIBRATION_SAMPLES.map((sample) => {
            const isPredictedPositive = sample.score >= threshold;
            const isCorrect =
              (isPredictedPositive && sample.groundTruth === 1) ||
              (!isPredictedPositive && sample.groundTruth === 0);

            return (
              <button
                key={sample.id}
                type="button"
                onClick={() => setThreshold(sample.score)}
                title={`${sample.contextLabel} — Click to set τ = ${sample.score}`}
                className={`p-3 text-left transition-all flex flex-col justify-between h-24 ${
                  isPredictedPositive
                    ? 'bg-slate-950 text-white border-2 border-slate-950 shadow-sm'
                    : 'bg-[#F5F5F5] text-slate-900 border border-slate-300 hover:border-slate-500'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className={isPredictedPositive ? 'text-slate-300' : 'text-slate-600'}>
                    {sample.id}
                  </span>
                  <span
                    className={`px-1.5 py-0.2 font-bold ${
                      sample.groundTruth === 1
                        ? isPredictedPositive
                          ? 'bg-white text-slate-950'
                          : 'bg-slate-300 text-slate-950'
                        : isPredictedPositive
                        ? 'bg-slate-800 text-slate-300'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {sample.groundTruth === 1 ? '+' : '−'}
                  </span>
                </div>
                <div className="font-mono text-base sm:text-lg font-extrabold">
                  {sample.score.toFixed(2)}
                </div>
                <div className={`text-[10px] font-mono truncate ${isPredictedPositive ? 'text-slate-300' : 'text-slate-600'}`}>
                  {isPredictedPositive
                    ? sample.groundTruth === 1
                      ? 'TP (Valid)'
                      : 'FP (Noise)'
                    : sample.groundTruth === 1
                    ? 'FN (Missed)'
                    : 'TN (Rejected)'}
                  {!isCorrect ? ' !' : ''}
                </div>
              </button>
            );
          })}
        </div>

        {/* Live Metrics Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
          <div className="bg-[#F5F5F5] border border-slate-300 p-4">
            <div className="text-[11px] font-mono uppercase text-slate-600">Precision (TP / (TP + FP))</div>
            <div className="text-2xl font-mono font-extrabold text-slate-950 mt-1">
              {(precision * 100).toFixed(1)}%
            </div>
          </div>
          <div className="bg-[#F5F5F5] border border-slate-300 p-4">
            <div className="text-[11px] font-mono uppercase text-slate-600">Recall (TP / (TP + FN))</div>
            <div className="text-2xl font-mono font-extrabold text-slate-950 mt-1">
              {(recall * 100).toFixed(1)}%
            </div>
          </div>
          <div className="bg-[#F5F5F5] border border-slate-300 p-4">
            <div className="text-[11px] font-mono uppercase text-slate-600">F1 Harmonic Score</div>
            <div className="text-2xl font-mono font-extrabold text-slate-950 mt-1">
              {f1Score.toFixed(2)}
            </div>
          </div>
          <div className="bg-[#F5F5F5] border border-slate-300 p-4">
            <div className="text-[11px] font-mono uppercase text-slate-600">Confusion Matrix (TP / FP / FN / TN)</div>
            <div className="text-xl font-mono font-extrabold text-slate-950 mt-1">
              {tp} / {fp} / {fn} / {tn}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Agentic Verification & Explicit Abstention Console */}
      <div className="bg-slate-950 text-white border border-slate-900 p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div className="space-y-1">
            <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-slate-400">
              Interactive Study · Evidence Lineage &amp; Explicit Agent Abstention
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Inspect the execution trace: When to commit vs. when to abstain.
            </h3>
          </div>
          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex items-center gap-2 px-3.5 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-mono text-white transition-colors self-start"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Replay Trace
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left 5 Cols: Scenario Selector */}
          <div className="lg:col-span-5 space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Select Engineering Scenario (4 Live Cases)
            </div>
            {ABSTENTION_SCENARIOS.map((item) => {
              const isSelected = item.id === activeScenario.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveScenarioId(item.id);
                    setActiveStageIdx(3);
                  }}
                  className={`w-full text-left p-4 border transition-all space-y-2 ${
                    isSelected
                      ? 'bg-slate-900 border-white text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-mono">
                    <span className="text-slate-400">{item.code}</span>
                    <span
                      className={`px-2 py-0.5 font-bold ${
                        item.decision === 'EXPLICIT_ABSTENTION'
                          ? 'bg-white text-slate-950'
                          : 'bg-slate-800 text-slate-200 border border-slate-700'
                      }`}
                    >
                      {item.decision === 'EXPLICIT_ABSTENTION' ? 'ABSTAINED (score < τ)' : `CONFIDENCE ${item.confidence}`}
                    </span>
                  </div>
                  <div className="text-xs sm:text-sm font-semibold leading-snug">
                    {item.question}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right 7 Cols: 4-Stage Walkthrough Console */}
          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 p-5 sm:p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
                  <Terminal className="w-4 h-4" />
                  <span>PIPELINE TRACE · THRESHOLD &tau; = 0.75</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-mono font-bold">
                  {activeScenario.decision === 'EXPLICIT_ABSTENTION' ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-white text-slate-950">
                      <ShieldAlert className="w-3.5 h-3.5" />
                      GUARDRAIL ABSTENTION
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-slate-800 text-white border border-slate-600">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      VERIFIED EXECUTION
                    </span>
                  )}
                </div>
              </div>

              {/* 4 Pipeline Steps */}
              <div className="space-y-3 font-mono text-xs">
                {[
                  { label: '01 / RETRIEVE', text: activeScenario.stages.retrieve },
                  { label: '02 / RERANK & CALIBRATE', text: activeScenario.stages.rerank },
                  { label: '03 / VERIFY INVARIANTS', text: activeScenario.stages.verify },
                  { label: '04 / DECISION OUTPUT', text: activeScenario.stages.output },
                ].map((step, idx) => (
                  <div
                    key={step.label}
                    className={`p-3 border transition-opacity duration-300 ${
                      idx <= activeStageIdx
                        ? idx === 3
                          ? 'bg-slate-950 border-white text-white'
                          : 'bg-slate-950/60 border-slate-800 text-slate-200'
                        : 'opacity-25 border-slate-800 text-slate-500'
                    }`}
                  >
                    <div className="text-[10px] text-slate-400 font-bold mb-1">{step.label}</div>
                    <div className="leading-relaxed font-sans text-xs sm:text-sm">{step.text}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Addressable Evidence Atoms */}
            <div className="pt-3 border-t border-slate-800 space-y-2">
              <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                Addressable Evidence &amp; Verification Atoms
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {activeScenario.atoms.map((atom) => (
                  <div key={atom.id} className="p-2.5 bg-slate-950 border border-slate-800 text-[11px] font-mono">
                    <div className="font-bold text-white">
                      {atom.id} {atom.source}
                    </div>
                    <div className="text-slate-400 truncate mt-0.5" title={atom.detail}>
                      {atom.detail}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 6-Domain Working Tech Inventory (01 to 06) */}
      <div id="sec-05-inventory" className="space-y-6 pt-4 scroll-mt-32">
        <div className="border-b border-slate-300 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-slate-700 font-bold">
              05 / Technologies · 6-Domain Working Engineering Inventory
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950 mt-1">
              Tools &amp; Systems I Engineer With
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-700 max-w-md">
            A query engine for analytical data, a streaming backbone for events, a verified runtime for LLM agents, and a sub-second interface for the operator.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              code: '01',
              title: 'Languages & Core Interfaces',
              subtitle: 'Express the domain model with strict type contracts and 0ms UI responsiveness.',
              icon: FileCode2,
              tools: [
                'TypeScript 5.7',
                'Python 3.12',
                'JavaScript (ES2024)',
                'SQL',
                'React 19 / React 18',
                'Next.js 15 App Router',
                'Node.js',
                'HTML5 / 2D SVG Canvas',
                'Tailwind CSS & Ant Design 5',
              ],
            },
            {
              code: '02',
              title: 'Agentic AI, LLMs & Retrieval',
              subtitle: 'Represent, retrieve, calibrate thresholds (τ), evaluate, and self-heal.',
              icon: Cpu,
              tools: [
                'Google Gemini SDK',
                'OpenAI API',
                'LangGraph / Agentic Loops',
                'Model Context Protocol (MCP)',
                'Vercel AI SDK',
                'Hybrid RAG & Reranking',
                'pgvector',
                'AST Code Parsing',
                'Explicit Abstention Guards',
              ],
            },
            {
              code: '03',
              title: 'State, Data Lakehouse & Storage',
              subtitle: 'Move, transform, and query high-volume data with its meaning intact.',
              icon: Database,
              tools: [
                'Apache Kafka',
                'Apache Spark',
                'Polars',
                'DuckDB',
                'dbt',
                'Redis / TTL Cache',
                'Supabase PostgreSQL',
                'Prisma ORM & Sequelize',
                'Redux Toolkit (RTK Query) & Zustand',
              ],
            },
            {
              code: '04',
              title: 'Backend Services & Runtime',
              subtitle: 'Control concurrency, stream events, and isolate execution boundaries.',
              icon: Server,
              tools: [
                'Express.js 5',
                'Python FastAPI',
                'RESTful APIs',
                'WebSockets / SSE Streaming',
                'Stripe Webhooks (Raw-Body)',
                'Subprocess Shadow Sandbox',
                'Python Textual TUI',
                '@react-pdf/renderer',
              ],
            },
            {
              code: '05',
              title: 'Security, Governance & Assurance',
              subtitle: 'Make permissions, payloads, and financial ledgers cryptographically verifiable.',
              icon: ShieldCheck,
              tools: [
                'Supabase RLS (Row-Level Security)',
                'HMAC & SHA-256 Signatures',
                'JWT / RBAC Policy',
                'Zod Schema Boundaries',
                'DOMPurify XSS Sanitization',
                'Idempotent Ledger Guards',
                'Basis-Point Math Invariants',
              ],
            },
            {
              code: '06',
              title: 'Cloud, Delivery & Verification',
              subtitle: 'Provision, containerize, test, and ship with zero regressions.',
              icon: Cloud,
              tools: [
                'Docker Multi-Stage',
                'Vercel Edge Network',
                'Firebase Hosting CDN',
                'GitHub Actions CI/CD',
                'Pytest',
                'Jest',
                'Core Web Vitals & JSON-LD SEO',
              ],
            },
          ].map((block) => {
            const Icon = block.icon;
            return (
              <div key={block.code} className="bg-white border border-slate-300 p-6 flex flex-col justify-between space-y-5">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-700">
                    <span className="font-bold text-slate-950">{block.code} / DOMAIN</span>
                    <Icon className="w-4 h-4 text-slate-800" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-950">{block.title}</h4>
                  <p className="text-xs text-slate-700 leading-relaxed">{block.subtitle}</p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-200">
                  {block.tools.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 text-xs font-mono bg-[#F5F5F5] border border-slate-300 text-slate-950 font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
