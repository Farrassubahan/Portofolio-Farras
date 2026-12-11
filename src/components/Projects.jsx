import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { projectCategories, projectsData } from '../data/projectsData';
import { userProfile } from '../data/experienceData';
import { CloseMarkIcon, ExternalCueIcon, GithubIcon, SearchIcon } from './Icons';
import ScrollReveal from './ScrollReveal';

const ITEMS_PER_PAGE = 3;

function LanguageBar({ languages }) {
  if (!languages) return null;
  const entries = Object.entries(languages);
  if (entries.length === 0) return null;

  const palette = ['#6EC1BC', '#52B788', '#8B949E', '#38BDF8'];

  return (
    <div className="space-y-1.5 pt-1">
      <div
        className="h-2 rounded-full overflow-hidden flex"
        style={{ backgroundColor: 'var(--bg-surface)' }}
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
      <div
        className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] font-mono"
        style={{ color: 'var(--text-muted)' }}
      >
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
  const [currentPage, setCurrentPage] = useState(1);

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

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const paginatedProjects = filteredProjects.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  const rangeStart = filteredProjects.length === 0 ? 0 : startIndex + 1;
  const rangeEnd = Math.min(startIndex + ITEMS_PER_PAGE, filteredProjects.length);

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setCurrentPage(1);
  };

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setActiveCategory('Semua');
    setSearchQuery('');
    setCurrentPage(1);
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
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-mono font-semibold" style={{ color: 'var(--accent)' }}>
                PROJECTS.LIST ({projectsData.length} repositori &amp; sistem)
              </p>
              <h2 className="heading-section font-extrabold" style={{ color: 'var(--text-primary)' }}>
                Sistem &amp; Project yang Saya Kerjakan
              </h2>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                Seluruh daftar ini diselaraskan dengan repositori GitHub saya. Pilih kategori atau cari stack tertentu, lalu buka studi kasus untuk melihat alur logika sistemnya.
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
        </ScrollReveal>

        <ScrollReveal delay={90}>
          <div
            className="rounded-xl border p-4 sm:p-6 space-y-5"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)'
            }}
          >
            {/* Filter, Search & Layout Controls */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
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
                      onClick={() => handleCategoryChange(cat)}
                      aria-pressed={isActive}
                      className="min-h-[44px] px-3.5 rounded-md border text-xs font-semibold inline-flex items-center gap-2 transition-colors"
                      style={{
                        backgroundColor: isActive ? 'var(--accent)' : 'var(--bg-recessed)',
                        borderColor: isActive ? 'var(--accent)' : 'var(--border-control)',
                        color: isActive ? 'var(--accent-contrast)' : 'var(--text-secondary)'
                      }}
                    >
                      <span>{cat}</span>
                      <span className="text-[11px] font-mono opacity-85" aria-hidden="true">
                        ({categoryCounts[cat]})
                      </span>
                    </button>
                  );
                })}
              </div>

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
                    onChange={(e) => handleSearchChange(e.target.value)}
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
                      onClick={() => handleSearchChange('')}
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

            {/* Count Summary */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
              <span>
                Menampilkan {rangeStart}-{rangeEnd} dari {filteredProjects.length} project
                {activeCategory !== 'Semua' ? ` (${activeCategory})` : ''}
                {searchQuery.trim() ? ` untuk "${searchQuery.trim()}"` : ''}.
              </span>
              {(activeCategory !== 'Semua' || searchQuery.trim()) && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="underline hover:opacity-80"
                  style={{ color: 'var(--accent)' }}
                >
                  Tampilkan semua
                </button>
              )}
            </div>

            {/* Empty State (R-27) */}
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
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {paginatedProjects.map((project) => (
                  <article
                    key={project.id}
                    className="min-w-0 rounded-xl border p-5 flex flex-col justify-between gap-4 transition-colors"
                    style={{
                      backgroundColor: 'var(--bg-recessed)',
                      borderColor: project.featured ? 'var(--border-accent)' : 'var(--border-subtle)'
                    }}
                  >
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between gap-3">
                        <img
                          src={project.logo}
                          alt={`Logo ${project.shortTitle}`}
                          width="40"
                          height="40"
                          loading="lazy"
                          className="w-10 h-10 rounded-lg object-cover shrink-0"
                        />

                        <span
                          className="text-[11px] font-mono px-2.5 py-0.5 rounded border shrink-0"
                          style={{
                            backgroundColor: project.isPrivate ? 'var(--status-ok-soft)' : 'var(--bg-surface)',
                            borderColor: project.isPrivate ? 'var(--status-ok)' : 'var(--border-subtle)',
                            color: project.isPrivate ? 'var(--status-ok)' : 'var(--text-secondary)'
                          }}
                        >
                          {project.statusLabel}
                        </span>
                      </div>

                      <div className="space-y-1">
                        <div className="text-[11px] font-mono break-words" style={{ color: 'var(--text-muted)' }}>
                          {project.repo}
                        </div>
                        <h3 className="text-base font-bold leading-snug" style={{ color: 'var(--text-primary)' }}>
                          <Link to={`/projects/${project.id}`} className="hover:underline">
                            {project.title}
                          </Link>
                        </h3>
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
                              backgroundColor: 'var(--bg-surface)',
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
                      className="pt-3 border-t flex items-center justify-between gap-2 text-xs"
                      style={{ borderColor: 'var(--border-subtle)' }}
                    >
                      <Link
                        to={`/projects/${project.id}`}
                        className="min-h-[44px] inline-flex items-center font-semibold hover:underline"
                        style={{ color: 'var(--accent)' }}
                      >
                        Buka Studi Kasus
                      </Link>
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Repositori GitHub ${project.title}`}
                        className="min-h-[44px] px-3 inline-flex items-center gap-1.5 rounded-md border font-mono hover:underline"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          borderColor: 'var(--border-control)',
                          color: 'var(--text-secondary)'
                        }}
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        <span>{project.isPrivate ? 'Profil' : 'GitHub'}</span>
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="divide-y rounded-lg border" style={{ borderColor: 'var(--border-subtle)' }}>
                {paginatedProjects.map((project) => (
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
                        width="40"
                        height="40"
                        loading="lazy"
                        className="w-10 h-10 rounded-lg object-cover shrink-0 mt-0.5"
                      />
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                            <Link to={`/projects/${project.id}`} className="hover:underline">
                              {project.title}
                            </Link>
                          </h3>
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

            {/* Pagination Controls */}
            {filteredProjects.length > 0 && (
              <div
                className="pt-4 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                  Halaman {safePage} dari {totalPages} · Maksimal {ITEMS_PER_PAGE} project per halaman
                </div>

                {totalPages > 1 && (
                  <nav aria-label="Navigasi halaman project" className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      disabled={safePage <= 1}
                      className="min-h-[44px] px-3.5 rounded-md border text-xs font-semibold transition-opacity disabled:opacity-45"
                      style={{
                        backgroundColor: 'var(--bg-recessed)',
                        borderColor: 'var(--border-control)',
                        color: 'var(--text-primary)'
                      }}
                    >
                      Sebelumnya
                    </button>

                    {Array.from({ length: totalPages }, (_, idx) => {
                      const pageNum = idx + 1;
                      const isCurrent = pageNum === safePage;
                      return (
                        <button
                          key={pageNum}
                          type="button"
                          onClick={() => setCurrentPage(pageNum)}
                          aria-label={`Halaman ${pageNum}`}
                          aria-current={isCurrent ? 'page' : undefined}
                          className="min-h-[44px] min-w-[44px] px-3 rounded-md border text-xs font-mono font-semibold transition-colors"
                          style={{
                            backgroundColor: isCurrent ? 'var(--accent)' : 'var(--bg-recessed)',
                            borderColor: isCurrent ? 'var(--accent)' : 'var(--border-control)',
                            color: isCurrent ? 'var(--accent-contrast)' : 'var(--text-secondary)'
                          }}
                        >
                          {pageNum}
                        </button>
                      );
                    })}

                    <button
                      type="button"
                      onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                      disabled={safePage >= totalPages}
                      className="min-h-[44px] px-3.5 rounded-md border text-xs font-semibold transition-opacity disabled:opacity-45"
                      style={{
                        backgroundColor: 'var(--bg-recessed)',
                        borderColor: 'var(--border-control)',
                        color: 'var(--text-primary)'
                      }}
                    >
                      Berikutnya
                    </button>
                  </nav>
                )}
              </div>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
