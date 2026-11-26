import React from 'react';
import { Terminal, Code2, Bot, Cpu, Zap } from 'lucide-react';

export interface TechItem {
  name: string;
  category: string;
  experience?: string;
  icon?: React.ElementType;
}

export const innerOrbitTechs: TechItem[] = [
  { name: 'Python 3.12', category: 'AI & Backend', experience: 'Advanced · 3+ yrs', icon: Terminal },
  { name: 'TypeScript', category: 'Type Safety', experience: 'Advanced · 3+ yrs', icon: Code2 },
  { name: 'Gemini 1.5 Pro', category: 'LLM & Agents', experience: 'Core Specialization', icon: Bot },
  { name: 'React 18', category: 'Frontend Architecture', experience: 'Advanced · 3+ yrs', icon: Cpu },
  { name: 'Next.js 14', category: 'Full-Stack SSR', experience: 'Advanced · 2+ yrs', icon: Zap },
];

export const middleOrbitTechs: TechItem[] = [
  { name: 'Apache Kafka', category: 'Event Streaming', experience: 'High-Throughput Logs' },
  { name: 'Apache Spark', category: 'Distributed Compute', experience: 'Batch & Stream ETL' },
  { name: 'Polars & DuckDB', category: 'OLAP & Arrow', experience: 'In-Process Analytics' },
  { name: 'dbt', category: 'SQL Lineage', experience: 'Analytics Engineering' },
  { name: 'Redis', category: 'In-Memory Store', experience: 'Sub-ms TTL Cache' },
  { name: 'Redux Toolkit', category: 'State Engine', experience: 'Enterprise Scale' },
];

export const outerOrbitTechs: TechItem[] = [
  { name: 'LangGraph & MCP', category: 'Agentic Graphs' },
  { name: 'Supabase & pgvector', category: 'Vector + RLS DB' },
  { name: 'FastAPI', category: 'Async Python' },
  { name: 'Docker', category: 'Sandboxed CI' },
  { name: 'Tailwind CSS', category: 'Architectural UI' },
  { name: 'AST Parser', category: 'Syntax Verification' },
  { name: 'Threshold τ Eval', category: 'Precision & Recall' },
  { name: 'GitHub Actions', category: 'Automated CI/CD' },
];

export const allTechs = [...innerOrbitTechs, ...middleOrbitTechs, ...outerOrbitTechs];
