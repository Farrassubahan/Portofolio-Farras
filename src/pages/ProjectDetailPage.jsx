import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Share2, 
  Check, 
  CheckCircle2, 
  Layers, 
  Code2, 
  ArrowRight,
  ExternalLink 
} from 'lucide-react';
import { GithubIcon } from '../components/Icons';
import { projectsData } from '../data/projectsData';

export default function ProjectDetailPage({ onCopyEmail }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [copiedShare, setCopiedShare] = useState(false);

  // Find project by id
  const projectIndex = projectsData.findIndex((p) => p.id === id);
  const project = projectsData[projectIndex];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen bg-[#0d1117] text-[#e6edf3] flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-2xl font-bold mb-2">Project Tidak Ditemukan</h1>
        <p className="text-sm text-[#8b949e] mb-6">
          Project yang Anda cari tidak tersedia atau URL salah.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black font-semibold text-xs hover:bg-[#e6edf3] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Kembali ke Beranda</span>
        </Link>
      </div>
    );
  }

  const prevProject = projectIndex > 0 ? projectsData[projectIndex - 1] : null;
  const nextProject = projectIndex < projectsData.length - 1 ? projectsData[projectIndex + 1] : null;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: project.title,
        text: project.description,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2500);
    }
  };

  return (
    <div className="min-h-screen bg-[#0d1117] text-[#e6edf3] selection:bg-[#1f6feb] selection:text-white">
      {/* Background subtle grid pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#30363d_1px,transparent_1px)] [background-size:24px_24px] opacity-25 pointer-events-none" />

      <main className="relative max-w-5xl mx-auto px-4 sm:px-6 pt-10 pb-24">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#8b949e] hover:text-[#58a6ff] transition-colors py-1 group"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            <span>All projects</span>
          </Link>
        </div>

        {/* Project Header Banner */}
        <div className="space-y-4 mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#8b949e]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#58a6ff]"></span>
            <span>Project · {project.year}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.2]">
            {project.title}
          </h1>

          <p className="text-base sm:text-lg text-[#8b949e] max-w-3xl leading-relaxed">
            {project.description}
          </p>

          {/* Action Buttons Row */}
          <div className="flex flex-wrap items-center gap-3 pt-3">
            <button
              onClick={handleShare}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#161b22] hover:bg-[#21262d] border border-[#30363d] text-xs font-semibold text-[#e6edf3] transition-colors cursor-pointer shadow-sm"
            >
              {copiedShare ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#2ea043]" />
                  <span>Link Tersalin!</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5 text-[#8b949e]" />
                  <span>Share</span>
                </>
              )}
            </button>

            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#161b22] hover:bg-[#21262d] border border-[#30363d] text-xs font-semibold text-[#e6edf3] transition-colors shadow-sm"
              >
                <GithubIcon className="w-3.5 h-3.5 text-[#8b949e]" />
                <span>Source Code</span>
              </a>
            )}

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-[#e6edf3] text-black text-xs font-semibold transition-colors shadow-sm"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>

        {/* Main Content Showcase Box */}
        <div className="rounded-2xl bg-[#161b22]/70 border border-[#30363d] p-6 sm:p-10 space-y-10 shadow-xl backdrop-blur-sm">
          
          {/* Quick Meta Specs Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-8 border-b border-[#30363d]">
            <div>
              <div className="text-xs text-[#8b949e] font-medium">Peran / Role</div>
              <div className="text-sm font-semibold text-white mt-0.5">{project.role}</div>
            </div>
            <div>
              <div className="text-xs text-[#8b949e] font-medium">Kategori</div>
              <div className="text-sm font-semibold text-white mt-0.5">{project.category}</div>
            </div>
            <div>
              <div className="text-xs text-[#8b949e] font-medium">Tahun Rilis</div>
              <div className="text-sm font-semibold text-white mt-0.5">{project.year}</div>
            </div>
            <div>
              <div className="text-xs text-[#8b949e] font-medium">Framework Utama</div>
              <div className="text-sm font-semibold text-white mt-0.5">{project.techStack[0]}</div>
            </div>
          </div>

          {/* Overview / Latar Belakang */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <span>Latar Belakang & Masalah yang Diselesaikan</span>
            </h2>
            <div className="space-y-3 text-sm sm:text-base text-[#c9d1d9] leading-relaxed">
              {project.overview.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>

          {/* Fitur Utama */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-white">
              Fitur & Fungsionalitas Utama
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.features.map((feat, fIdx) => (
                <div
                  key={fIdx}
                  className="p-4 rounded-xl bg-[#0d1117] border border-[#30363d] space-y-1"
                >
                  <div className="flex items-center gap-2 font-semibold text-sm text-[#e6edf3]">
                    <CheckCircle2 className="w-4 h-4 text-[#2ea043] shrink-0" />
                    <span>{feat.title}</span>
                  </div>
                  <p className="text-xs text-[#8b949e] leading-relaxed pl-6">
                    {feat.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Alur Kerja Sistem / User Flow */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Layers className="w-5 h-5 text-[#58a6ff]" />
              <span>Alur Kerja Sistem (Flow)</span>
            </h2>
            <div className="p-5 rounded-xl bg-[#0d1117] border border-[#30363d] space-y-3">
              {project.flow.map((step, sIdx) => (
                <div key={sIdx} className="flex items-start gap-3 text-xs sm:text-sm text-[#c9d1d9]">
                  <span className="w-5 h-5 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {sIdx + 1}
                  </span>
                  <span className="leading-relaxed">{step.replace(/^\d+\.\s*/, '')}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack Chips */}
          <div className="space-y-3 pt-2">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#8b949e] font-mono">
              // Teknologi & Library yang Digunakan
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech, tIdx) => (
                <span
                  key={tIdx}
                  className="px-3 py-1 rounded-md bg-[#0d1117] border border-[#30363d] text-xs font-mono text-[#e6edf3]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Prev / Next Project Navigation Bar */}
        <div className="mt-12 pt-8 border-t border-[#30363d] flex items-center justify-between gap-4">
          {prevProject ? (
            <button
              onClick={() => navigate(`/projects/${prevProject.id}`)}
              className="text-left group cursor-pointer"
            >
              <div className="text-xs text-[#8b949e] flex items-center gap-1 group-hover:text-[#58a6ff] transition-colors">
                <ArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform" />
                <span>Project Sebelumnya</span>
              </div>
              <div className="text-sm font-semibold text-white group-hover:underline mt-0.5">
                {prevProject.shortTitle}
              </div>
            </button>
          ) : <div />}

          {nextProject ? (
            <button
              onClick={() => navigate(`/projects/${nextProject.id}`)}
              className="text-right group cursor-pointer"
            >
              <div className="text-xs text-[#8b949e] flex items-center justify-end gap-1 group-hover:text-[#58a6ff] transition-colors">
                <span>Project Selanjutnya</span>
                <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </div>
              <div className="text-sm font-semibold text-white group-hover:underline mt-0.5">
                {nextProject.shortTitle}
              </div>
            </button>
          ) : <div />}
        </div>
      </main>
    </div>
  );
}
