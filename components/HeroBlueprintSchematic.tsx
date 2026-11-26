'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Award } from 'lucide-react';

interface BlueprintTab {
  id: string;
  code: string;
  tabLabel: string;
  figCode: string;
  title: string;
  subtitle: string;
  href: string;
  nodes: { step: string; title: string; detail: string }[];
  invariant: string;
  metrics: { label: string; value: string }[];
}

const BLUEPRINT_TABS: BlueprintTab[] = [
  {
    id: 'code-fixer',
    code: 'SYS-01',
    tabLabel: '01 · Code-Fixer Agent',
    figCode: 'FIG. 01 / AUTONOMOUS SELF-HEALING PIPELINE',
    title: 'Closed-Loop AST & Sandboxed Test Verification',
    subtitle: 'Watches source trees, parses AST symbols, synthesizes Gemini diffs, and verifies 100% test pass in shadow sandbox before committing.',
    href: '/projects/autonomous-gemini-code-fixer',
    nodes: [
      { step: '01', title: 'AST Symbol & Traceback Extract', detail: 'Tree-Sitter / Python AST isolates broken scope & dependency imports' },
      { step: '02', title: 'Calibrated LLM Patch Synthesis', detail: 'Structured diff generation with confidence threshold τ ≥ 0.75' },
      { step: '03', title: 'Shadow Sandbox Dry-Run', detail: 'Isolated Pytest / Jest verification harness; explicit abstention on regression' },
      { step: '04', title: 'Deterministic Patch Commit', detail: 'Zero-regression atomic write-back with hash-lock watcher guard' },
    ],
    invariant: 'INVARIANT: Commit(Δ) ⟺ Pass(SandboxTests) = 100% ∧ Score(Δ) ≥ τ',
    metrics: [
      { label: 'Auto-Fix Success', value: '84.6%' },
      { label: 'Mean Heal Latency', value: '4.2s' },
      { label: 'Regression Rate', value: '0.0%' },
    ],
  },
  {
    id: 'revterm-saas',
    code: 'SYS-02',
    tabLabel: '02 · RevTerm SaaS Engine',
    figCode: 'FIG. 02 / SUBSCRIPTION & LAKEHOUSE TELEMETRY',
    title: 'Real-Time Stripe Webhooks, Redis TTL & OLAP Cohort Engine',
    subtitle: 'Raw-body HMAC webhook verification, Supabase PostgreSQL Row-Level Security, and sub-25ms MRR/NRR analytics.',
    href: '/projects/saas-revenue-intelligence',
    nodes: [
      { step: '01', title: 'Cryptographic Webhook Ingestion', detail: 'Raw-buffer Stripe signature check + idempotent ledger deduplication' },
      { step: '02', title: 'Supabase RLS & dbt Lineage', detail: 'Multi-tenant PostgreSQL isolation + temporal anti-leakage joins' },
      { step: '03', title: 'Redis & DuckDB/Polars Aggregation', detail: 'Warm TTL cache (<25ms P95) across 7D / 30D / 90D / 1Y windows' },
      { step: '04', title: 'React 18 + RTK Query Console', detail: 'Normalized entity cache with live event stream & Python Textual TUI' },
    ],
    invariant: 'INVARIANT: LedgerMutation(e) ⟺ ValidHMAC(e) ∧ ¬Exists(event_id)',
    metrics: [
      { label: 'P95 Query Latency', value: '<25ms' },
      { label: 'Idempotency', value: '100%' },
      { label: 'Tenant Isolation', value: 'Supabase RLS' },
    ],
  },
  {
    id: 'hiveshield-b2b',
    code: 'SYS-03',
    tabLabel: '03 · HiveShield B2B ERP',
    figCode: 'FIG. 03 / 2D SVG CONFIGURATOR & PDF SPEC ENGINE',
    title: 'Interactive Multi-Layer 2D SVG Studio & Factory Tech Pack ERP',
    subtitle: 'Parameterized vector zones, CBM container load math, and @react-pdf/renderer automated factory spec sheets.',
    href: '/projects/hiveshield-b2b-oem',
    nodes: [
      { step: '01', title: '5-Step 2D SVG Vector Studio', detail: 'DOMPurify-sanitized logo uploads + live Pantone & mesh zone fills' },
      { step: '02', title: 'Deterministic FOB & CBM Math', detail: 'MOQ volume tiers, carton volumetric weight & 20ft/40ft FCL load bars' },
      { step: '03', title: 'Automated PDF Tech Pack Compiler', detail: '@react-pdf/renderer 2-page Factory Spec Sheet & Proforma Invoice' },
      { step: '04', title: '10-Stage QC Production ERP', detail: 'Prisma ORM + PostgreSQL milestone tracking & RFQ Kanban workbench' },
    ],
    invariant: 'INVARIANT: SpecCompileTime < 180s ∧ SanitizeSVG(upload) = PASS',
    metrics: [
      { label: 'Tech Pack Time', value: '<3 mins' },
      { label: 'Configurator', value: '5-Stage SVG' },
      { label: 'Type Safety', value: '100% TS + Zod' },
    ],
  },
];

export default function HeroBlueprintSchematic() {
  const [activeTabId, setActiveTabId] = useState<string>('code-fixer');
  const activeTab = BLUEPRINT_TABS.find((t) => t.id === activeTabId) || BLUEPRINT_TABS[0];

  return (
    <div className="lg:col-span-5">
      <div className="bg-white border border-slate-300 p-5 sm:p-6 relative space-y-5">
        {/* Corner technical blueprint crosshairs */}
        <span className="absolute top-1.5 left-2 text-[10px] font-mono text-slate-400 select-none">┌</span>
        <span className="absolute top-1.5 right-2 text-[10px] font-mono text-slate-400 select-none">┐</span>
        <span className="absolute bottom-1.5 left-2 text-[10px] font-mono text-slate-400 select-none">└</span>
        <span className="absolute bottom-1.5 right-2 text-[10px] font-mono text-slate-400 select-none">┘</span>

        {/* Compact Engineer Profile Header inside Blueprint Card */}
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 rounded-none overflow-hidden border border-slate-900 bg-slate-100 shrink-0">
              <Image
                src="/profile.png"
                alt="Muhammad Talal Ilyas"
                fill
                sizes="48px"
                className="object-cover"
                priority
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-950 text-sm">Muhammad Talal Ilyas</span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 bg-[#F5F5F5] border border-slate-300 text-slate-900 font-bold inline-flex items-center gap-1">
                  <Award className="w-2.5 h-2.5" /> BS AI
                </span>
              </div>
              <div className="text-[11px] font-mono text-slate-600">
                ARCHITECTURAL BLUEPRINT SCHEMATIC · 3 SYSTEMS
              </div>
            </div>
          </div>
        </div>

        {/* 3 Interactive Blueprint Tabs */}
        <div className="grid grid-cols-3 gap-1.5 bg-[#F5F5F5] p-1 border border-slate-300">
          {BLUEPRINT_TABS.map((tab) => {
            const isActive = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTabId(tab.id)}
                className={`py-2 px-2 text-[11px] font-mono text-center transition-all border-t-2 ${
                  isActive
                    ? 'bg-white border-slate-950 text-slate-950 font-bold shadow-xs'
                    : 'border-transparent text-slate-600 hover:text-slate-950'
                }`}
              >
                {tab.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Active Blueprint Figure Header */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-600 uppercase tracking-wider">
            <span>{activeTab.figCode}</span>
            <span className="font-bold text-slate-950">{activeTab.code}</span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-950 leading-snug">
            {activeTab.title}
          </h3>
          <p className="text-xs text-slate-700 leading-relaxed">
            {activeTab.subtitle}
          </p>
        </div>

        {/* Connected 4-Node Schematic Flow Diagram */}
        <div className="bg-[#F5F5F5] border border-slate-300 p-3.5 space-y-2">
          {activeTab.nodes.map((node, index) => (
            <div key={node.step} className="relative">
              <div className="bg-white border border-slate-300 p-2.5 flex items-start gap-3">
                <span className="px-1.5 py-0.5 bg-slate-950 text-white font-mono text-[10px] font-bold shrink-0 mt-0.5">
                  {node.step}
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-950">{node.title}</div>
                  <div className="text-[11px] text-slate-700 leading-snug mt-0.5">
                    {node.detail}
                  </div>
                </div>
              </div>
              {index < activeTab.nodes.length - 1 && (
                <div className="flex justify-center py-0.5">
                  <div className="w-[1px] h-2 bg-slate-400" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Mathematical / Operational Invariant Strip */}
        <div className="bg-slate-950 text-white px-3 py-2 text-[11px] font-mono overflow-x-auto">
          {activeTab.invariant}
        </div>

        {/* Bottom Metrics + Inspect Case Study Link */}
        <div className="pt-2 border-t border-slate-200 flex items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            {activeTab.metrics.map((m) => (
              <div key={m.label}>
                <div className="text-xs font-mono font-extrabold text-slate-950">{m.value}</div>
                <div className="text-[10px] font-mono text-slate-600">{m.label}</div>
              </div>
            ))}
          </div>

          <Link
            href={activeTab.href}
            className="inline-flex items-center gap-1 text-xs font-mono font-bold text-slate-950 hover:underline shrink-0"
          >
            <span>Inspect {activeTab.code}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
