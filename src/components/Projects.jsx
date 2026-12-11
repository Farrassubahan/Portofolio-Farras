import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { projectCategories, projectsData } from '../data/projectsData';
import { userProfile } from '../data/experienceData';
import { CloseMarkIcon, ExternalCueIcon, GithubIcon, SearchIcon } from './Icons';

function LanguageBar({ languages }) {
  if (!languages) return null;
  const entries = Object.entries(languages);
  if (entries.length === 0) return null;

  const palette = ['#6EC1BC', '#52B788', '#8B949E', '#38BDF8'];

  return (
    <div className="space-y-1.5 pt-2">
      <div
        className="h-2 rounded-full overflow-hidden flex"
        style={{ backgroundColor: 'var(--bg-recessed)' }}
        role="img"
        aria-label={`Komposisi bahasa: ${entries.map(([k, v]) => `${k} ${v}%`).join(', ')}`}
      >
        {entries.map(([lang, pct], idx) => (
          <div
            key={lang}
            style={{
              width: `${pct}%`,
              backgroundColor: palette[idx % palette.length]
            }}
            title={`${lang}: ${pct}%`}
          />
        ))}
      </div>
      <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
        {entries.map(([lang, pct], idx) => (
          <span key={lang} className="inline-flex items-center gap-1.5">
            <span
              className="w-2 h-2 rounded-full inline-block"
              style={{ backgroundColor: palette[idx % palette.length] }}
              aria-hidden="true"
            />
            <span>
              {lang} {pct}%
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewLayout, setViewLayout] = useState('cards'); // 'cards' | 'list'

  const flagshipProjects = useMemo(
    () => projectsData.filter((p) => p.featured),
    []
  );

  const categoryCounts = useMemo(() => {
    const counts = { Semua: projectsData.length };
    projectCategories.slice(1).forEach((cat) => {
      counts[cat] = projectsData.filter((p) => p.filterKey === cat).length;
    });
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projectsData.filter((project) => {
      const matchCat =
        activeCategory === 'Semua' || project.filterKey === activeCategory;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.repo.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.techStack.some((t) => t.toLowerCase().includes(q)) ||
        project.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, searchQuery]);

  const handleResetFilters = () => {
    setActiveCategory('Semua');
    setSearchQuery('');
  };

  return (
    <section
      id="projects"
      className="border-b py-12 sm:py-16 lg:py-24"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        borderColor: 'var(--border-subtle)'
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Header & GitHub Profile Callout */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-mono font-semibold" style={{ color: 'var(--accent)' }}>
              PROJECTS.LIST ({projectsData.length} repositori &amp; sistem)
            </p>
            <h2 className="heading-section font-extrabold" style={{ color: 'var(--text-primary)' }}>
              Sistem &amp; Project yang Saya Kerjakan
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Daftar project ini diselaraskan dengan profil GitHub saya, mulai dari portal kalibrasi QC enterprise, layanan Go data plane, simulasi antrean background job, hingga aplikasi mobile offline-first.
            </p>
          </div>

          <a
            href={userProfile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-4 py-2 rounded-md border text-xs font-semibold inline-flex items-center gap-2 self-start md:self-auto transition-colors"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-control)',
              color: 'var(--text-primary)'
            }}
          >
            <GithubIcon className="w-4 h-4" />
            <span>Semua Repo di GitHub</span>
            <ExternalCueIcon className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
          </a>
        </div>

        {/* Flagship Backend & Enterprise Spotlight (Asymmetric Layout) */}
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-mono font-bold" style={{ color: 'var(--text-secondary)' }}>
              Sorotan Backend &amp; Sistem Utama
            </h3>
            <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
              Fokus server, API, dan arsitektur
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
            {flagshipProjects.map((project, idx) => {
              const isPrimary = idx === 0;
              return (
                <article
                  key={project.id}
                  className={`min-w-0 rounded-xl border p-5 sm:p-6 flex flex-col justify-between gap-5 ${
                    isPrimary ? 'md:col-span-2 lg:col-span-6' : 'lg:col-span-3'
                  }`}
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: isPrimary ? 'var(--border-accent)' : 'var(--border-subtle)'
                  }}
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={project.logo}
                          alt={`Logo ${project.shortTitle}`}
                          width="44"
                          height="44"
                          loading="lazy"
                          className="w-11 h-11 rounded-lg object-contain p-1 border shrink-0"
                          style={{
                            backgroundColor: 'var(--bg-subtle)',
                            borderColor: 'var(--border-subtle)'
                          }}
                        />
                        <div className="min-w-0">
                          <div className="text-[11px] font-mono truncate" style={{ color: 'var(--text-muted)' }}>
                            {project.repo}
                          </div>
                          <h4 className="text-base sm:text-lg font-bold truncate" style={{ color: 'var(--text-primary)' }}>
                            <Link to={`/projects/${project.id}`} className="hover:underline">
                              {project.title}
                            </Link>
                          </h4>
                        </div>
                      </div>

                      <span
                        className="text-[11px] font-mono px-2 py-0.5 rounded border shrink-0"
                        style={{
                          backgroundColor: project.isPrivate ? 'var(--status-ok-soft)' : 'var(--bg-subtle)',
                          borderColor: project.isPrivate ? 'var(--status-ok)' : 'var(--border-subtle)',
                          color: project.isPrivate ? 'var(--status-ok)' : 'var(--text-secondary)'
                        }}
                      >
                        {project.statusLabel}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded text-[11px] font-mono border"
                          style={{
                            backgroundColor: 'var(--bg-recessed)',
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--text-secondary)'
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <LanguageBar languages={project.languages} />
                  </div>

                  <div
                    className="pt-3 border-t flex items-center justify-between gap-2"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <Link
                      to={`/projects/${project.id}`}
                      className="min-h-[44px] inline-flex items-center text-xs font-semibold hover:underline"
                      style={{ color: 'var(--accent)' }}
                    >
                      Buka Studi Kasus
                    </Link>

                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Buka repositori ${project.title} di GitHub`}
                      className="min-h-[44px] min-w-[44px] px-2.5 inline-flex items-center justify-center gap-1.5 rounded-md border text-xs font-mono transition-colors"
                      style={{
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-muted)'
                      }}
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>{project.isPrivate ? 'Profil' : 'Repo'}</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Interactive Explorer Controls (Filter + Search + Layout Toggle) */}
        <div
          className="rounded-xl border p-4 sm:p-5 space-y-5"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)'
          }}
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Category filter tabs */}
            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Filter kategori project"
            >
              {projectCategories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    aria-pressed={isActive}
                    className="min-h-[44px] px-3.5 rounded-md border text-xs font-semibold inline-flex items-center gap-2 transition-colors"
                    style={{
                      backgroundColor: isActive ? 'var(--accent)' : 'var(--bg-subtle)',
                      borderColor: isActive ? 'var(--accent)' : 'var(--border-control)',
                      color: isActive ? 'var(--accent-contrast)' : 'var(--text-secondary)'
                    }}
                  >
                    <span>{cat}</span>
                    <span
                      className="text-[11px] font-mono opacity-85"
                      aria-hidden="true"
                    >
                      ({categoryCounts[cat]})
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Search & Layout View Switch */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <div className="relative flex-1 sm:w-64">
                <label htmlFor="project-search" className="sr-only">
                  Cari project berdasarkan nama, teknologi, atau deskripsi
                </label>
                <SearchIcon
                  className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  style={{ color: 'var(--text-muted)' }}
                />
                <input
                  id="project-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari Laravel, Go, PHP..."
                  className="w-full min-h-[44px] pl-9 pr-10 rounded-md border text-xs"
                  style={{
                    backgroundColor: 'var(--bg-recessed)',
                    borderColor: 'var(--border-control)',
                    color: 'var(--text-primary)'
                  }}
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Hapus kata kunci pencarian"
                    className="min-h-[44px] min-w-[44px] absolute right-0 top-1/2 -translate-y-1/2 flex items-center justify-center"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <CloseMarkIcon className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div
                className="inline-flex rounded-md border p-1 self-start sm:self-auto"
                style={{
                  backgroundColor: 'var(--bg-recessed)',
                  borderColor: 'var(--border-control)'
                }}
                role="group"
                aria-label="Ubah tata letak daftar project"
              >
                <button
                  type="button"
                  onClick={() => setViewLayout('cards')}
                  aria-pressed={viewLayout === 'cards'}
                  className="min-h-[36px] px-3 rounded text-xs font-medium transition-colors"
                  style={{
                    backgroundColor: viewLayout === 'cards' ? 'var(--bg-surface)' : 'transparent',
                    color: viewLayout === 'cards' ? 'var(--text-primary)' : 'var(--text-muted)'
                  }}
                >
                  Kartu
                </button>
                <button
                  type="button"
                  onClick={() => setViewLayout('list')}
                  aria-pressed={viewLayout === 'list'}
                  className="min-h-[36px] px-3 rounded text-xs font-medium transition-colors"
                  style={{
                    backgroundColor: viewLayout === 'list' ? 'var(--bg-surface)' : 'transparent',
                    color: viewLayout === 'list' ? 'var(--text-primary)' : 'var(--text-muted)'
                  }}
                >
                  Daftar
                </button>
              </div>
            </div>
          </div>

          {/* Count summary */}
          <div className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
            Menampilkan {filteredProjects.length} dari {projectsData.length} project
            {activeCategory !== 'Semua' ? ` pada kategori ${activeCategory}` : ''}
            {searchQuery.trim() ? ` untuk kata kunci "${searchQuery.trim()}"` : ''}.
          </div>

          {/* Empty state (R-27) */}
          {filteredProjects.length === 0 ? (
            <div
              className="rounded-lg border p-8 text-center space-y-3"
              style={{
                backgroundColor: 'var(--bg-recessed)',
                borderColor: 'var(--border-subtle)'
              }}
            >
              <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                Tidak ada project yang sesuai dengan filter saat ini.
              </p>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                Coba ubah kata kunci pencarian atau tampilkan semua kategori project.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="min-h-[44px] px-4 rounded-md text-xs font-semibold"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-contrast)'
                }}
              >
                Reset Filter
              </button>
            </div>
          ) : viewLayout === 'cards' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="min-w-0 rounded-lg border p-4 flex flex-col justify-between gap-4 transition-colors"
                  style={{
                    backgroundColor: 'var(--bg-recessed)',
                    borderColor: 'var(--border-subtle)'
                  }}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2.5">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img
                          src={project.logo}
                          alt={`Logo ${project.shortTitle}`}
                          width="36"
                          height="36"
                          loading="lazy"
                          className="w-9 h-9 rounded-md object-contain p-0.5 border shrink-0"
                          style={{
                            backgroundColor: 'var(--bg-surface)',
                            borderColor: 'var(--border-subtle)'
                          }}
                        />
                        <div className="min-w-0">
                          <h4 className="text-sm font-bold truncate" style={{ color: 'var(--text-primary)' }}>
                            <Link to={`/projects/${project.id}`} className="hover:underline">
                              {project.title}
                            </Link>
                          </h4>
                          <div className="text-[11px] font-mono truncate" style={{ color: 'var(--text-muted)' }}>
                            {project.repo}
                          </div>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded text-[11px] font-mono border"
                          style={{
                            backgroundColor: 'var(--bg-surface)',
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--text-secondary)'
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div
                    className="pt-3 border-t flex items-center justify-between gap-2 text-xs"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <Link
                      to={`/projects/${project.id}`}
                      className="min-h-[44px] inline-flex items-center font-semibold hover:underline"
                      style={{ color: 'var(--accent)' }}
                    >
                      Lihat Detail
                    </Link>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Repositori GitHub ${project.title}`}
                      className="min-h-[44px] px-2.5 inline-flex items-center gap-1.5 font-mono hover:underline"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>{project.isPrivate ? 'Private' : 'GitHub'}</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="divide-y rounded-lg border" style={{ borderColor: 'var(--border-subtle)' }}>
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  style={{
                    backgroundColor: 'var(--bg-recessed)',
                    borderColor: 'var(--border-subtle)'
                  }}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <img
                      src={project.logo}
                      alt={`Logo ${project.shortTitle}`}
                      width="36"
                      height="36"
                      loading="lazy"
                      className="w-9 h-9 rounded-md object-contain p-0.5 border shrink-0 mt-0.5"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-subtle)'
                      }}
                    />
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                          <Link to={`/projects/${project.id}`} className="hover:underline">
                            {project.title}
                          </Link>
                        </h4>
                        <span
                          className="text-[11px] font-mono px-2 py-0.5 rounded border"
                          style={{
                            backgroundColor: 'var(--bg-surface)',
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--text-muted)'
                          }}
                        >
                          {project.category}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                        {project.description}
                      </p>
                      <div className="text-[11px] font-mono break-words" style={{ color: 'var(--text-muted)' }}>
                        {project.repo} · {project.tags.join(' / ')}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 self-start sm:self-center">
                    <Link
                      to={`/projects/${project.id}`}
                      className="min-h-[44px] px-3 rounded-md border text-xs font-semibold inline-flex items-center"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-control)',
                        color: 'var(--accent)'
                      }}
                    >
                      Studi Kasus
                    </Link>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Repositori GitHub ${project.title}`}
                      className="min-h-[44px] min-w-[44px] px-2.5 rounded-md border text-xs font-mono inline-flex items-center justify-center"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-control)',
                        color: 'var(--text-primary)'
                      }}
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
