import React from 'react';
import { 
  Search, 
  GitPullRequest, 
  Layout, 
  Code2, 
  CheckCircle2, 
  Rocket, 
  ArrowRight,
  GitCommit
} from 'lucide-react';
import { workflowSteps } from '../data/workflowData';

export default function Workflow() {
  const iconMap = [
    Search,
    GitPullRequest,
    Layout,
    Code2,
    CheckCircle2,
    Rocket
  ];

  return (
    <section id="workflow" className="py-20 border-b border-[#30363d] bg-[#0d1117]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="mb-10">
          <div className="text-xs font-semibold text-[#58a6ff] uppercase tracking-wider mb-2 font-mono">
            • Workflow & Process
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Bagaimana Alur Kerja Gua Ketika Menangani Suatu Project
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#8b949e] max-w-2xl">
            Tahapan terstruktur yang gua terapkan dari awal pemetaan ide hingga aplikasi web siap dipakai dan dimonitor secara stabil.
          </p>
        </div>

        {/* 6-Step Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {workflowSteps.map((step, idx) => {
            const IconComp = iconMap[idx] || Code2;
            return (
              <div
                key={step.step}
                className="p-5 rounded-md bg-[#161b22] border border-[#30363d] hover:border-[#58a6ff]/60 transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  {/* Step Header */}
                  <div className="flex items-center justify-between mb-3 pb-3 border-b border-[#21262d]">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-md bg-[#21262d] border border-[#30363d] flex items-center justify-center text-[#58a6ff]">
                        <IconComp className="w-4 h-4" />
                      </div>
                      <span className="font-mono text-xs font-bold text-[#7d8590]">
                        Step {step.step}
                      </span>
                    </div>

                    <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#0d1117] text-[#8b949e] border border-[#30363d]">
                      {step.badge}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-sm sm:text-base font-semibold text-[#e6edf3] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs text-[#8b949e] leading-relaxed mb-4">
                    {step.description}
                  </p>

                  {/* Deliverables Checklist */}
                  <div className="space-y-1.5 pt-2 border-t border-[#21262d]/60">
                    <div className="text-[11px] font-semibold text-[#7d8590] uppercase tracking-wider font-mono">
                      Yang Dikerjakan:
                    </div>
                    {step.deliverables.map((item, dIdx) => (
                      <div key={dIdx} className="flex items-start gap-2 text-xs text-[#c9d1d9]">
                        <span className="text-[#2ea043] shrink-0 font-bold">✓</span>
                        <span className="leading-snug">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-[#21262d] text-[11px] text-[#7d8590] flex items-center justify-between font-mono">
                  <span>Tahap {idx + 1} dari 6</span>
                  {idx < 5 && <ArrowRight className="w-3.5 h-3.5 text-[#7d8590]" />}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
