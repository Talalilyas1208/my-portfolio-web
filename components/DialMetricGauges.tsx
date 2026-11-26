import React from 'react';
import { Award, Zap, ShieldCheck, Layers } from 'lucide-react';
import MetricGaugeCard, { MetricGaugeItem } from '@/components/MetricGaugeCard';

const metricItems: MetricGaugeItem[] = [
  {
    id: 'degree',
    title: 'Academic Foundation',
    metric: 'BS AI',
    subtext: '2019–2023',
    description: '4-Year Bachelor of Science in Artificial Intelligence (Superior University)',
    icon: Award,
    dialType: 'degree',
    badge: 'BS AI DEGREE',
    theme: 'violet',
  },
  {
    id: 'speedo',
    title: 'Sandbox Repair Rate',
    metric: '84.6%',
    subtext: '4.2s Mean',
    description: 'Measured patch verification pass rate on unit & syntax regression suites',
    icon: Zap,
    dialType: 'speedo',
    badge: 'BENCHMARK',
    theme: 'cyan',
  },
  {
    id: 'chrono',
    title: 'Schema & Type Contracts',
    metric: 'Strict TS',
    subtext: 'Zod + RLS',
    description: 'End-to-end TypeScript 5.7, Zod runtime boundaries & Supabase RLS policies',
    icon: ShieldCheck,
    dialType: 'chrono',
    badge: 'TYPE-SAFE',
    theme: 'emerald',
  },
  {
    id: 'pulse',
    title: 'Production Systems',
    metric: '6 Core',
    subtext: 'Case Studies',
    description: 'SaaS billing engines, AI repair agents, and B2B OEM ERP platforms',
    icon: Layers,
    dialType: 'pulse',
    badge: 'SHIPPED',
    theme: 'amber',
  },
];

export default function DialMetricGauges() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {metricItems.map((item) => (
          <MetricGaugeCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
