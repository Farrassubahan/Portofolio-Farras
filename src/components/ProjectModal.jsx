import React, { useEffect } from 'react';
import { X, BookMarked, GitBranch, Check, ExternalLink } from 'lucide-react';
import { GithubIcon } from './Icons';
import { userProfile } from '../data/experienceData';

export default function ProjectModal({ project, isOpen, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-black/75 flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-2xl bg-[#0d1117] border border-[#30363d] rounded-md shadow-2xl overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header Bar */}
        <div className="bg-[#161b22] px-4 py-3 border-b border-[#30363d] flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-mono text-[#8b949e]">
            <BookMarked className="w-4 h-4 text-[#7d8590]" />
            <span className="text-[#e6edf3] font-semibold">{userProfile.username}</span>
            <span>/</span>
            <span className="text-[#58a6ff] font-semibold">{project.name}</span>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded text-[#8b949e] hover:text-[#e6edf3] hover:bg-[#21262d] transition-colors"
            aria-label="Tutup"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto text-xs sm:text-sm">
          {/* Judul & Kategori */}
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-[11px] font-medium px-2 py-0.5 rounded-full border border-[#30363d] text-[#8b949e] bg-[#161b22]">
                {project.category}
              </span>
              <div className="flex items-center gap-1.5 text-xs text-[#8b949e]">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: project.languageColor }}
                ></span>
                <span>{project.primaryLanguage}</span>
              </div>
            </div>

            <h3 className="text-lg font-bold text-[#e6edf3]">
              {project.title}
            </h3>
            <p className="mt-2 text-[#8b949e] leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Yang Dikerjakan / Fitur */}
          <div className="p-4 rounded-md bg-[#161b22] border border-[#30363d] space-y-2.5">
            <div className="font-semibold text-xs text-[#e6edf3] uppercase tracking-wider font-mono">
              // Alur dan Fitur Utama:
            </div>
            <div className="space-y-2">
              {project.points.map((pt, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs text-[#c9d1d9]">
                  <Check className="w-3.5 h-3.5 text-[#2ea043] shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <div className="text-xs font-semibold text-[#8b949e] mb-2 font-mono">
              // Teknologi yang Digunakan:
            </div>
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((t, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded text-xs font-mono bg-[#161b22] text-[#c9d1d9] border border-[#30363d]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-[#161b22] px-4 py-3 border-t border-[#30363d] flex items-center justify-between">
          <div className="text-xs text-[#7d8590] font-mono">
            {userProfile.username} • Portfolio Showcase
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-3 py-1.5 text-xs font-medium rounded-md bg-[#21262d] hover:bg-[#30363d] text-[#c9d1d9] border border-[#30363d] transition-colors cursor-pointer"
            >
              Tutup
            </button>
            <a
              href={project.repoUrl || userProfile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md bg-[#238636] hover:bg-[#2ea043] text-white transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>Buka di GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
