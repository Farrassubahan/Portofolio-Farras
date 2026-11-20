import React from 'react';
import { 
  ArrowDown, 
  ArrowUpRight, 
  Mail, 
  MapPin, 
  GraduationCap, 
  Users, 
  Check 
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { userProfile } from '../data/experienceData';

export default function Hero({ onCopyEmail }) {
  return (
    <section id="overview" className="relative pt-20 pb-20 border-b border-[#30363d] overflow-hidden">
      {/* Background subtle grid pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#30363d_1px,transparent_1px)] [background-size:24px_24px] opacity-25 pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
        
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161b22] border border-[#30363d] text-xs font-medium text-[#c9d1d9] mb-8 shadow-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2ea043] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2ea043]"></span>
          </span>
          <span>Available for work & freelance projects</span>
        </div>

        {/* Main Headline */}
        <div className="space-y-4 max-w-4xl">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15]">
            Halo, gua <span className="text-[#58a6ff]">Muhammad Farras Subahan</span>.
          </h1>

          <p className="text-xl sm:text-2xl font-semibold text-[#c9d1d9] leading-snug">
            Web Developer yang fokus membangun aplikasi web fungsional dengan Laravel, PHP, dan Tailwind CSS.
          </p>

          <p className="text-sm sm:text-base text-[#8b949e] leading-relaxed max-w-2xl pt-2">
            Gua terbiasa memahami alur sistem secara menyeluruh dari perancangan database hingga tampilan pengguna yang rapi. Memanfaatkan bantuan AI modern untuk mempercepat riset alur kerja, eksplorasi library, dan problem solving.
          </p>
        </div>

        {/* Action CTAs & Socials */}
        <div className="flex flex-wrap items-center gap-3 pt-8">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#e6edf3] text-black text-xs sm:text-sm font-semibold transition-all duration-200 shadow-sm"
          >
            <span>Lihat Project Gua</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </a>

          <button
            onClick={() => onCopyEmail(userProfile.email)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#161b22] hover:bg-[#21262d] text-[#c9d1d9] hover:text-white border border-[#30363d] text-xs sm:text-sm font-medium transition-colors cursor-pointer"
          >
            <Mail className="w-3.5 h-3.5 text-[#8b949e]" />
            <span>Salin Email</span>
          </button>

          <div className="flex items-center gap-2 pl-2">
            <a
              href={userProfile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-[#161b22] hover:bg-[#21262d] text-[#8b949e] hover:text-white border border-[#30363d] transition-colors"
              title="GitHub Farrassubahan"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={userProfile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-[#161b22] hover:bg-[#21262d] text-[#8b949e] hover:text-[#58a6ff] border border-[#30363d] transition-colors"
              title="LinkedIn Muhammad Farras Subahan"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Metadata info strip */}
        <div className="pt-10 mt-10 border-t border-[#30363d] flex flex-wrap gap-6 text-xs text-[#8b949e]">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#7d8590]" />
            <span>{userProfile.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-[#7d8590]" />
            <span>{userProfile.campus}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-[#7d8590]" />
            <span>{userProfile.organization}</span>
          </div>
        </div>

      </div>
    </section>
  );
}
