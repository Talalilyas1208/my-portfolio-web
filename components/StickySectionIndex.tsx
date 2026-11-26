'use client';

import React, { useEffect, useState } from 'react';

interface SectionItem {
  code: string;
  label: string;
  targetId: string;
}

const SECTIONS: SectionItem[] = [
  { code: '01', label: 'Flagship System', targetId: 'sec-01-systems' },
  { code: '02', label: 'Expertise Explorer', targetId: 'sec-02-expertise' },
  { code: '03', label: 'Pipeline & Methods', targetId: 'sec-03-methods' },
  { code: '04', label: '5-Tier Architecture', targetId: 'sec-04-architecture' },
  { code: '05', label: 'Tech Inventory', targetId: 'sec-05-inventory' },
  { code: '06', label: 'Project Hangar', targetId: 'sec-06-projects' },
  { code: '07', label: 'Connect', targetId: 'sec-07-connect' },
];

export default function StickySectionIndex() {
  const [activeId, setActiveId] = useState<string>('sec-01-systems');
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(pct);

      const offsetCheck = scrollTop + 220;
      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTIONS[i].targetId);
        if (el && el.offsetTop <= offsetCheck) {
          setActiveId(SECTIONS[i].targetId);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 128;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <nav
      aria-label="Homepage Section Index"
      className="sticky top-16 z-30 w-full bg-[#F5F5F5]/95 backdrop-blur-md border-y border-slate-300"
    >
      {/* Top 2px live scroll progress hairline */}
      <div className="w-full h-[2px] bg-slate-200 overflow-hidden">
        <div
          className="h-full bg-slate-950 transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between overflow-x-auto no-scrollbar py-2.5 gap-4">
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            {SECTIONS.map((sec) => {
              const isActive = activeId === sec.targetId;
              return (
                <button
                  key={sec.code}
                  type="button"
                  onClick={() => scrollToSection(sec.targetId)}
                  className={`px-2.5 py-1.5 text-xs font-mono transition-all flex items-center gap-1.5 border-b-2 shrink-0 ${
                    isActive
                      ? 'border-slate-950 text-slate-950 font-bold bg-white'
                      : 'border-transparent text-slate-600 hover:text-slate-950'
                  }`}
                >
                  <span className="text-[10px] font-bold text-slate-500">{sec.code}</span>
                  <span>{sec.label}</span>
                </button>
              );
            })}
          </div>

          <div className="hidden xl:flex items-center gap-2 text-[10px] font-mono text-slate-600 shrink-0">
            <span>PROGRESS</span>
            <span className="font-bold text-slate-950">{Math.round(scrollProgress)}%</span>
          </div>
        </div>
      </div>
    </nav>
  );
}
