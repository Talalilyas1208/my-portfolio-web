'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Pin, PinOff, ArrowUpRight, CheckSquare } from 'lucide-react';

interface ExpertiseDomain {
  code: string;
  title: string;
  subtitle: string;
  coreQuestion: string;
  narrative: string;
  whatICheck: string[];
  techStack: string[];
  proofSystem: {
    label: string;
    href: string;
  };
}

const EXPERTISE_DOMAINS: ExpertiseDomain[] = [
  {
    code: '01',
    title: 'Autonomous AI & Calibrated Retrieval',
    subtitle: 'Attention, hybrid RAG, threshold calibration (τ) & explicit abstention',
    coreQuestion: 'What makes an autonomous LLM agent defensible in production?',
    narrative:
      'Holding a formal Bachelor of Science in Artificial Intelligence (BS AI), I engineer agentic systems that treat LLM output as an unverified hypothesis until tested against AST parsers, calibrated retrieval thresholds (τ), temporal anti-leakage checks, and isolated sandbox test suites.',
    whatICheck: [
      'Scaled Dot-Product Attention & hybrid lexical + dense vector retrieval recall',
      'Precision = TP/(TP+FP) and Recall = TP/(TP+FN) across operating thresholds τ',
      'Temporal data-leakage invariants: t_available(x_i) ≤ t_decision',
      'Explicit agent abstention when evidence confidence falls below τ or tests fail',
    ],
    techStack: ['Google Gemini SDK', 'OpenAI API', 'LangGraph', 'Model Context Protocol (MCP)', 'pgvector', 'Hybrid RAG', 'AST Parsing', 'PyTorch'],
    proofSystem: {
      label: 'Inspect SYS-01 Autonomous Gemini Code-Fixer',
      href: '/projects/autonomous-gemini-code-fixer',
    },
  },
  {
    code: '02',
    title: 'Data Lakehouse, Streaming & OLAP',
    subtitle: 'Event ingestion, zero-copy Arrow DataFrames, in-process SQL & dbt lineage',
    coreQuestion: 'How do we move and aggregate millions of events without losing meaning or speed?',
    narrative:
      'High-velocity SaaS and AI evaluation workloads require streaming durability paired with fast analytical queries. I combine event streaming and distributed compute with in-process OLAP and sub-millisecond caching.',
    whatICheck: [
      'Watermark & point-in-time join correctness across streaming partitions',
      'Zero-copy Arrow execution between Polars LazyFrames and DuckDB SQL',
      'dbt schema contracts, lineage tests, and idempotent incremental materializations',
      'Redis TTL cache invalidation consistency against primary PostgreSQL ledgers',
    ],
    techStack: ['Apache Kafka', 'Apache Spark', 'Polars', 'DuckDB', 'dbt', 'Redis', 'Supabase PostgreSQL', 'Parquet / Arrow'],
    proofSystem: {
      label: 'Inspect SYS-02 RevTerm SaaS Revenue Engine',
      href: '/projects/saas-revenue-intelligence',
    },
  },
  {
    code: '03',
    title: 'React 19 & Next.js 15 Frontend Architecture',
    subtitle: 'App Router SSR, zero-layout-shift interfaces & interactive 2D SVG studios',
    coreQuestion: 'How do we render complex data-dense workbenches with zero visual lag?',
    narrative:
      'I build production web interfaces using Next.js 15, React 19, TypeScript 5.7, and Tailwind CSS—ranging from real-time financial fee workbenches to 5-step interactive 2D SVG product customizers and automated PDF document compilers.',
    whatICheck: [
      'Zero-FOUC server rendering and sub-second First Contentful Paint (Core Web Vitals)',
      'Parameterized multi-layer 2D SVG manipulation at 60fps without re-render cascades',
      'Strict TypeScript discriminated unions and accessible keyboard navigation (⌘K)',
      'Automated multi-page PDF specification rendering via @react-pdf/renderer',
    ],
    techStack: ['React 19 / 18', 'Next.js 15 App Router', 'TypeScript 5.7', 'Tailwind CSS', 'Ant Design 5', 'SVG / HTML5 Canvas', '@react-pdf/renderer'],
    proofSystem: {
      label: 'Inspect SYS-03 HiveShield B2B OEM Platform',
      href: '/projects/hiveshield-b2b-oem',
    },
  },
  {
    code: '04',
    title: 'Normalized State & Financial Precision',
    subtitle: 'Redux Toolkit entity adapters, RTK Query, Zustand & basis-point math',
    coreQuestion: 'How do we guarantee zero draft loss and zero floating-point drift?',
    narrative:
      'Multi-step financial wizards and SaaS dashboards break when state is deeply nested or monetary math uses raw IEEE-754 floats. I normalize entity stores for O(1) lookups and normalize currency calculations into integer basis points.',
    whatICheck: [
      'O(1) entity lookups via Redux Toolkit createEntityAdapter and memoized Reselect selectors',
      'Integer basis-point (1/100th of 1%) and cent normalization for 0.00% rounding drift',
      'Automated RTK Query cache tag invalidation across KPIs, charts, and ledger tables',
      'Transactional IndexedDB and localStorage state persistence across 10+ wizard steps',
    ],
    techStack: ['Redux Toolkit', 'RTK Query', 'createEntityAdapter', 'Reselect', 'Zustand', 'IndexedDB', 'Basis-Point Math Engine'],
    proofSystem: {
      label: 'Inspect PRJ-04 FigureMint Profit Intelligence',
      href: '/projects/figuremint-profit-intelligence',
    },
  },
  {
    code: '05',
    title: 'Backend Services & Async Microservices',
    subtitle: 'Express.js 5, FastAPI, raw-body webhooks & sandboxed execution daemons',
    coreQuestion: 'Where are the service boundaries, rate limits, and failure recovery paths?',
    narrative:
      'I architect layered controller-service-model backends in Node.js/Express 5 and async Python FastAPI—handling cryptographic Stripe webhook streams, connection-pooled PostgreSQL transactions, and background AI repair loops.',
    whatICheck: [
      'Isolated raw-body buffer pipelines for cryptographic webhook verification',
      'Centralized async error handling and exponential backoff on upstream timeouts',
      'Connection pooling and N+1 query elimination across Prisma and Sequelize ORMs',
      'Low-latency Server-Sent Events (SSE) and WebSocket streaming for live telemetry',
    ],
    techStack: ['Express.js 5', 'Python FastAPI', 'Node.js', 'Prisma ORM', 'Sequelize ORM', 'RESTful APIs', 'WebSockets / SSE', 'Stripe Webhooks'],
    proofSystem: {
      label: 'Inspect PRJ-05 Enterprise Billing Platform',
      href: '/projects/enterprise-billing-invoice-platform',
    },
  },
  {
    code: '06',
    title: 'Security, Governance & Cryptographic Assurance',
    subtitle: 'Row-Level Security (RLS), HMAC signatures, Zod boundaries & XSS sanitization',
    coreQuestion: 'Who is authorized to mutate state, and how is every payload verified?',
    narrative:
      'Security is enforced at the schema and cryptographic boundary, not just the UI. Every multi-tenant workspace, webhook payload, and user-uploaded vector file passes deterministic verification before touching storage.',
    whatICheck: [
      'Supabase PostgreSQL Row-Level Security (RLS) enforcing strict tenant isolation',
      'HMAC-SHA256 signature verification on webhooks and cryptographic license keys',
      'DOMPurify vector SVG sanitization preventing stored XSS in custom uploads',
      'Runtime Zod schema parsing at every API and form ingress boundary',
    ],
    techStack: ['Supabase RLS', 'HMAC-SHA256', 'JWT / RBAC', 'Zod Schemas', 'DOMPurify XSS Guard', 'Helmet 8 / CSP', 'Idempotency Keys'],
    proofSystem: {
      label: 'Inspect PRJ-06 Type-Safe Operations Portal',
      href: '/projects/poultry-farm-management-system',
    },
  },
  {
    code: '07',
    title: 'Cloud Delivery, Containers & Verification',
    subtitle: 'Multi-stage Docker, isolated test sandboxes, CI/CD & Technical SEO',
    coreQuestion: 'Can this build be reproduced, verified, and deployed with zero downtime?',
    narrative:
      'From multi-stage Docker containers and ephemeral test sandboxes to global edge deployments on Vercel and Firebase Hosting, I ensure every release passes strict type checks, unit suites, and Core Web Vitals budgets.',
    whatICheck: [
      'Ephemeral shadow sandboxes isolating untrusted code execution from host workspaces',
      'Multi-stage Dockerfiles minimizing production image footprint',
      'Automated Pytest, Jest, and TypeScript strictness gates in GitHub Actions CI/CD',
      '100% self-referencing canonical SEO, Schema.org JSON-LD graphs, and sub-second LCP',
    ],
    techStack: ['Docker Multi-Stage', 'GitHub Actions CI/CD', 'Vercel Edge', 'Firebase Hosting', 'Pytest', 'Jest', 'Technical SEO / JSON-LD'],
    proofSystem: {
      label: 'Explore All Production Engineering Systems',
      href: '/projects',
    },
  },
];

export default function InteractiveExpertiseExplorer() {
  const [hoveredCode, setHoveredCode] = useState<string | null>(null);
  const [pinnedCode, setPinnedCode] = useState<string | null>('01');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPinnedCode(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const activeCode = pinnedCode || hoveredCode || '01';
  const activeDomain =
    EXPERTISE_DOMAINS.find((d) => d.code === activeCode) || EXPERTISE_DOMAINS[0];

  const handleRowClick = (code: string) => {
    if (pinnedCode === code) {
      setPinnedCode(null);
    } else {
      setPinnedCode(code);
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div className="border-b border-slate-300 pb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-2 max-w-3xl">
          <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-slate-700 font-bold">
            02 / Expertise · From Mathematical Mechanism to Production System
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
            Full-stack &amp; AI engineering. <span className="font-serif italic font-normal text-slate-800">From data to deployment.</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
            I design and build across the entire stack: calibrated AI agents, streaming data lakehouses, normalized React/Next.js state machines, and hardened cloud deployments.
          </p>
        </div>
        <div className="text-xs font-mono text-slate-700 bg-white border border-slate-300 px-3.5 py-2 shrink-0">
          HOVER TO PREVIEW · CLICK TO PIN · ESC TO RELEASE
        </div>
      </div>

      {/* 2-Column Interactive Split Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 5 Cols: 01–07 Discipline List */}
        <div className="lg:col-span-5 bg-white border border-slate-300 divide-y divide-slate-200">
          {EXPERTISE_DOMAINS.map((domain) => {
            const isSelected = activeDomain.code === domain.code;
            const isPinned = pinnedCode === domain.code;
            return (
              <button
                key={domain.code}
                type="button"
                onMouseEnter={() => {
                  if (!pinnedCode) setHoveredCode(domain.code);
                }}
                onClick={() => handleRowClick(domain.code)}
                className={`w-full text-left p-4 sm:p-5 transition-all flex items-start justify-between gap-3 ${
                  isSelected
                    ? 'bg-slate-950 text-white'
                    : 'bg-white text-slate-900 hover:bg-[#F5F5F5]'
                }`}
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <span
                    className={`font-mono text-xs font-bold mt-0.5 ${
                      isSelected ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {domain.code}
                  </span>
                  <div className="min-w-0">
                    <div className="font-bold text-sm sm:text-base truncate">
                      {domain.title}
                    </div>
                    <div
                      className={`text-xs mt-0.5 line-clamp-1 ${
                        isSelected ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {domain.subtitle}
                    </div>
                  </div>
                </div>

                <span
                  className={`inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 shrink-0 border ${
                    isPinned
                      ? 'bg-white text-slate-950 border-white font-bold'
                      : isSelected
                      ? 'border-slate-700 text-slate-300'
                      : 'border-slate-300 text-slate-600'
                  }`}
                >
                  {isPinned ? (
                    <>
                      <PinOff className="w-2.5 h-2.5" /> Pinned
                    </>
                  ) : (
                    <>
                      <Pin className="w-2.5 h-2.5" /> Pin
                    </>
                  )}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right 7 Cols: Active Discipline Inspection Panel */}
        <div className="lg:col-span-7 bg-white border border-slate-300 p-6 sm:p-8 space-y-6 relative">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-600 font-bold">
              DISCIPLINE {activeDomain.code} / 07 · {pinnedCode === activeDomain.code ? 'PINNED INSPECTION' : 'LIVE PREVIEW'}
            </div>
            {pinnedCode && (
              <button
                type="button"
                onClick={() => setPinnedCode(null)}
                className="text-xs font-mono text-slate-700 hover:text-slate-950 underline"
              >
                Unpin (Esc)
              </button>
            )}
          </div>

          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950">
              {activeDomain.title}
            </h3>
            <div className="p-3.5 bg-[#F5F5F5] border-l-2 border-slate-950 text-xs sm:text-sm font-serif italic text-slate-900">
              Core Engineering Question: &ldquo;{activeDomain.coreQuestion}&rdquo;
            </div>
            <p className="text-sm text-slate-800 leading-relaxed pt-1">
              {activeDomain.narrative}
            </p>
          </div>

          {/* What I Verify in Production */}
          <div className="space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-950 font-bold">
              What I Verify in Production
            </div>
            <div className="grid grid-cols-1 gap-2">
              {activeDomain.whatICheck.map((check, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2.5 p-3 bg-[#F5F5F5] border border-slate-300 text-xs sm:text-sm text-slate-900"
                >
                  <CheckSquare className="w-4 h-4 text-slate-950 shrink-0 mt-0.5" />
                  <span>{check}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Crisp 1px Rectangular Tech Tags */}
          <div className="space-y-2.5 pt-2">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-700 font-bold">
              Domain Tooling &amp; Primitives
            </div>
            <div className="flex flex-wrap gap-1.5">
              {activeDomain.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 text-xs font-mono bg-[#F5F5F5] border border-slate-300 text-slate-950 font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Proof System Link */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
            <span className="text-xs font-mono text-slate-600">VERIFIED PRODUCTION ARTIFACT</span>
            <Link
              href={activeDomain.proofSystem.href}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-950 text-white text-xs font-mono font-bold hover:bg-slate-800 transition-colors"
            >
              <span>{activeDomain.proofSystem.label}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
