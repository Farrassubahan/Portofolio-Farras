import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { GithubIcon } from './Icons';
import { projectsData, projectCategories } from '../data/projectsData';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = activeFilter === 'All'
    ? projectsData
    : projectsData.filter((p) => p.category.toLowerCase().includes(activeFilter.toLowerCase()) || (activeFilter === 'Fullstack' && p.category.includes('Fullstack')));

  return (
    <section id="projects" className="py-20 border-b border-[#30363d] bg-[#0d1117]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="text-xs font-semibold text-[#58a6ff] uppercase tracking-wider mb-2 font-mono">
              • Featured Projects
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Project yang Pernah Gua Bangun
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#8b949e] max-w-xl">
              Klik salah satu project untuk melihat halaman detail terpisah, lengkap dengan latar belakang masalah, alur kerja sistem, dan fitur utamanya.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 self-start sm:self-auto">
            {projectCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  activeFilter === cat
                    ? 'bg-white text-black font-semibold shadow-sm'
                    : 'bg-[#161b22] text-[#8b949e] hover:text-[#e6edf3] hover:bg-[#21262d] border border-[#30363d]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 2-Column Clean Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="p-6 rounded-2xl bg-[#161b22]/70 hover:bg-[#161b22] border border-[#30363d] hover:border-[#58a6ff]/60 transition-all duration-300 flex flex-col justify-between group shadow-sm"
            >
              <div>
                {/* Year & Category Pill */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#0d1117] text-[#8b949e] border border-[#30363d]">
                    • Project · {project.year}
                  </span>
                  <span className="text-xs text-[#8b949e]">
                    {project.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-white group-hover:text-[#58a6ff] transition-colors leading-snug mb-2">
                  <Link to={`/projects/${project.id}`}>
                    {project.title}
                  </Link>
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-[#8b949e] leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.techStack.slice(0, 4).map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-[#0d1117] text-[#8b949e] border border-[#21262d]"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 4 && (
                    <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#0d1117] text-[#7d8590] border border-[#21262d]">
                      +{project.techStack.length - 4}
                    </span>
                  )}
                </div>
              </div>

              {/* Action Links */}
              <div className="pt-4 border-t border-[#30363d] flex items-center justify-between">
                <Link
                  to={`/projects/${project.id}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-white group-hover:text-[#58a6ff] transition-colors"
                >
                  <span>Lihat Detail Halaman</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>

                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 text-[#8b949e] hover:text-white transition-colors"
                    title="Source Code di GitHub"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
