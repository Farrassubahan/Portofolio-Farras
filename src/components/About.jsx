import React from 'react';
import { CheckCircle2, User, Sparkles, BookOpen } from 'lucide-react';
import { userProfile } from '../data/experienceData';

export default function About() {
  return (
    <section id="about" className="py-20 border-b border-[#30363d] bg-[#0d1117]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="mb-10">
          <div className="text-xs font-semibold text-[#58a6ff] uppercase tracking-wider mb-2 font-mono">
            • About Me
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Tentang Gua & Pendekatan Kerja
          </h2>
        </div>

        {/* 2-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Narrative */}
          <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-[#c9d1d9] leading-relaxed">
            {userProfile.aboutParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}

            <p className="text-xs sm:text-sm text-[#8b949e] pt-2">
              Saat ini gua terbuka untuk project freelance pembuatan website, kustomisasi web Laravel/Tailwind, atau peluang kerja magang/junior web developer.
            </p>
          </div>

          {/* Right Column: 3 Real Principles */}
          <div className="lg:col-span-5 space-y-3">
            <div className="p-5 rounded-2xl bg-[#161b22] border border-[#30363d] space-y-2">
              <div className="font-semibold text-sm text-white flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#2ea043]" />
                <span>Memahami Alur (Flow-Driven)</span>
              </div>
              <p className="text-xs text-[#8b949e] leading-relaxed pl-6">
                Tidak asal ketik kode; gua memetakan kebutuhan pengguna, logika routing, dan skema database terlebih dahulu.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#161b22] border border-[#30363d] space-y-2">
              <div className="font-semibold text-sm text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#58a6ff]" />
                <span>AI-Assisted Efficiency</span>
              </div>
              <p className="text-xs text-[#8b949e] leading-relaxed pl-6">
                Menggunakan AI modern sebagai rekan coding untuk eksplorasi sintaks, riset alternatif solusi, dan mempercepat penanganan bug.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#161b22] border border-[#30363d] space-y-2">
              <div className="font-semibold text-sm text-white flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#e3b341]" />
                <span>Konsisten & Mau Belajar</span>
              </div>
              <p className="text-xs text-[#8b949e] leading-relaxed pl-6">
                Terus mengasah kemampuan dalam praktik pemrograman web yang bersih, modular, dan mudah dikembangkan kembali.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
