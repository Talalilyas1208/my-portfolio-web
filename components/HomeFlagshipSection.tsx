import React from 'react';
import { Terminal } from 'lucide-react';
import ProjectCard from '@/components/ProjectCard';
import SectionHeading from '@/components/SectionHeading';
import LiveAgentTerminal from '@/components/LiveAgentTerminal';
import TechnicalRulerDivider from '@/components/TechnicalRulerDivider';
import { projectsData } from '@/data/portfolioData';

export default function HomeFlagshipSection() {
  const flagshipProject =
    projectsData.find((p) => p.slug === 'autonomous-gemini-code-fixer') || projectsData[0];

  return (
    <>
      <TechnicalRulerDivider station="STA 200" label="AUTONOMOUS AI AGENT" />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="projects">
        <div className="relative space-y-8">
          <SectionHeading
            eyebrow="Selected System · SYS-01"
            title="Autonomous Gemini Code-Fixer & Test Runner"
            description="An event-driven developer agent that monitors source trees, captures runtime regressions, extracts AST symbol context, and validates patches inside an isolated test sandbox before committing."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <ProjectCard project={flagshipProject} featured={true} />
            </div>
            <div className="lg:col-span-5 space-y-3">
              <div className="flex items-center justify-between px-1">
                <span className="flex items-center gap-1.5 text-xs font-mono text-slate-950 font-bold">
                  <Terminal className="w-3.5 h-3.5 text-slate-800" /> Repair Loop Implementation
                </span>
                <span className="text-[10px] font-mono text-slate-950 liquid-pill-emerald px-2.5 py-0.5 rounded-full font-bold">
                  PYTHON · AST · PYTEST
                </span>
              </div>
              <LiveAgentTerminal />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
