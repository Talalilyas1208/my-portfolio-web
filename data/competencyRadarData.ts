import React from 'react';
import { Bot, Cpu, Network, Database, Wrench, ShieldCheck } from 'lucide-react';

export interface CompetencyAxis {
  id: string;
  name: string;
  score: number;
  color: string;
  icon: React.ElementType;
  stack: string;
  details: string;
}

export const competencyAxes: CompetencyAxis[] = [
  {
    id: 'ai-agents',
    name: 'AI & Evaluation Rigor',
    score: 96,
    color: '#0F172A',
    icon: Bot,
    stack: 'Attn(Q,K,V) · Threshold τ Calibration · Precision/Recall · Explicit Abstention · LangGraph · Gemini',
    details: 'Formal BS in AI; calibrated retrieval pipelines, temporal anti-leakage checks, and closed-loop code-healing agents.',
  },
  {
    id: 'databases',
    name: 'Lakehouse & Data Eng',
    score: 91,
    color: '#334155',
    icon: Database,
    stack: 'Apache Kafka · Apache Spark · Polars · DuckDB · dbt · Redis · Supabase PostgreSQL',
    details: 'High-throughput streaming ingestion, zero-copy Arrow/Polars analytics, in-process DuckDB OLAP, and dbt SQL lineage.',
  },
  {
    id: 'react-frontend',
    name: 'React 18 & Frontend Arch',
    score: 94,
    color: '#1E293B',
    icon: Cpu,
    stack: 'React 18 · Next.js 14/15 App Router · TypeScript · Core Web Vitals · Ant Design UI',
    details: 'Zero-layout-shift frontends, sub-second TTFB, server components, and accessible design system components.',
  },
  {
    id: 'redux-state',
    name: 'Redux & State Normalization',
    score: 92,
    color: '#334155',
    icon: Network,
    stack: 'Redux Toolkit · RTK Query · createEntityAdapter · Reselect · Zustand',
    details: 'High-frequency transaction state machines, normalized entity stores, and optimistic UI mutations.',
  },
  {
    id: 'backend-python',
    name: 'Backend APIs & Python',
    score: 88,
    color: '#0F172A',
    icon: ShieldCheck,
    stack: 'Python 3.12 · FastAPI · Express.js · Node.js · Sequelize · Prisma · REST',
    details: 'Asynchronous streaming microservices, strict schema validation, and secure JWT authentication middleware.',
  },
  {
    id: 'devops-cloud',
    name: 'DevOps & Containerization',
    score: 88,
    color: '#1E293B',
    icon: Wrench,
    stack: 'Docker · GitHub Actions CI/CD · Vercel Edge · Firebase Hosting · Jest / PyTest',
    details: 'Sandboxed code execution environments, reproducible test harnesses, and automated zero-downtime deployment pipelines.',
  },
];
