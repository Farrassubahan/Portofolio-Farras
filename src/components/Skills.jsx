import React from 'react';
import { Terminal, Database, Layout, Wrench } from 'lucide-react';
import { skillsList } from '../data/experienceData';

export default function Skills() {
  const iconMap = [Database, Layout, Wrench];

  return (
    <section id="skills" className="py-20 border-b border-[#30363d] bg-[#0d1117]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="mb-10">
          <div className="text-xs font-semibold text-[#58a6ff] uppercase tracking-wider mb-2 font-mono">
            • Tech Stack & Skills
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Teknologi & Tools yang Biasa Gua Pakai
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#8b949e]">
            Peralatan dan teknologi yang sering gua gunakan saat membangun aplikasi web fungsional.
          </p>
        </div>

        {/* 3 Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {skillsList.map((category, idx) => {
            const IconComp = iconMap[idx] || Terminal;
            return (
              <div
                key={category.category}
                className="p-5 rounded-md bg-[#161b22] border border-[#30363d] hover:border-[#8b949e] transition-colors"
              >
                <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-[#21262d]">
                  <div className="w-7 h-7 rounded-md bg-[#21262d] border border-[#30363d] flex items-center justify-center text-[#58a6ff]">
                    <IconComp className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-semibold text-[#e6edf3]">
                    {category.category}
                  </h3>
                </div>

                <div className="space-y-2">
                  {category.items.map((item, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-2.5 rounded bg-[#0d1117] border border-[#21262d] flex items-center justify-between"
                    >
                      <span className="text-xs font-semibold text-[#e6edf3] font-mono">
                        {item.name}
                      </span>
                      <span className="text-[11px] text-[#8b949e]">
                        {item.desc}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Honest Developer Note Box */}
        <div className="mt-6 p-4 rounded-md bg-[#161b22] border border-[#30363d] flex items-start gap-3">
          <span className="text-base">💡</span>
          <div className="text-xs text-[#8b949e] leading-relaxed">
            <strong className="text-[#e6edf3]">Catatan Pendek:</strong> Gua terus belajar dan menyempurnakan pemahaman arsitektur web. Gua memanfaatkan AI modern sebagai *copilot / sparring partner* untuk memvalidasi alur sistem, eksplorasi dokumentasi baru, dan memecahkan bug secara efisien.
          </div>
        </div>

      </div>
    </section>
  );
}
