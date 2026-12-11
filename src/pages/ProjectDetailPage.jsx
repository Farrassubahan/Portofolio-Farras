import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { projectsData } from '../data/projectsData';
import { CheckMarkIcon, ExternalCueIcon, GithubIcon } from '../components/Icons';

const DETAIL_TABS = [
  { id: 'all', label: 'Semua Bagian' },
  { id: 'overview', label: 'Latar Belakang' },
  { id: 'features', label: 'Fitur Utama' },
  { id: 'flow', label: 'Alur Data' }
];

export default function ProjectDetailPage() {
  const { id } = useParams();
  const [copiedShare, setCopiedShare] = useState(false);
  const [tabState, setTabState] = useState({ projectId: id, tab: 'all' });

  const activeTab = tabState.projectId === id ? tabState.tab : 'all';
  const selectTab = (tab) => setTabState({ projectId: id, tab });

  const projectIndex = projectsData.findIndex((p) => p.id === id);
  const project = projectsData[projectIndex];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (project) {
      document.title = `${project.title} | Muhammad Farras Subahan`;
    } else {
      document.title = 'Project Tidak Ditemukan | Muhammad Farras Subahan';
    }
  }, [id, project]);

  if (!project) {
    return (
      <section
        className="py-24 px-4 sm:px-6 text-center"
        style={{ backgroundColor: 'var(--bg-canvas)' }}
      >
        <div className="max-w-lg mx-auto space-y-4">
          <h1 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
            Project Tidak Ditemukan
          </h1>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            Halaman studi kasus yang Anda tuju tidak tersedia atau alamat URL sudah berubah.
          </p>
          <Link
            to="/"
            className="min-h-[44px] px-5 rounded-md inline-flex items-center justify-center text-xs font-semibold"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-contrast)'
            }}
          >
            Kembali ke Beranda
          </Link>
        </div>
      </section>
    );
  }

  const prevProject = projectIndex > 0 ? projectsData[projectIndex - 1] : null;
  const nextProject =
    projectIndex < projectsData.length - 1 ? projectsData[projectIndex + 1] : null;

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: project.title,
          text: project.description,
          url: window.location.href
        })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2500);
    }
  };

  const handleTabKeyDown = (e, idx) => {
    const count = DETAIL_TABS.length;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      selectTab(DETAIL_TABS[(idx + 1) % count].id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      selectTab(DETAIL_TABS[(idx - 1 + count) % count].id);
    }
  };

  const langEntries = project.languages ? Object.entries(project.languages) : [];
  const langColors = ['#6EC1BC', '#52B788', '#8B949E', '#38BDF8'];

  return (
    <article
      className="py-10 sm:py-14 lg:py-16"
      style={{ backgroundColor: 'var(--bg-canvas)' }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
        <div>
          <Link
            to="/#projects"
            className="min-h-[44px] px-3 -ml-3 rounded-md inline-flex items-center gap-2 text-xs font-semibold hover:underline"
            style={{ color: 'var(--accent)' }}
          >
            <span aria-hidden="true">&larr;</span>
            <span>Kembali ke Daftar Project</span>
          </Link>
        </div>

        {/* Header */}
        <header className="space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <img
              src={project.logo}
              alt={`Logo ${project.shortTitle}`}
              width="56"
              height="56"
              fetchpriority="high"
              className="w-14 h-14 rounded-xl object-contain p-1.5 border shrink-0"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-control)'
              }}
            />
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <span style={{ color: 'var(--text-muted)' }}>{project.repo}</span>
                <span
                  className="px-2 py-0.5 rounded border text-[11px]"
                  style={{
                    backgroundColor: project.isPrivate ? 'var(--status-ok-soft)' : 'var(--bg-surface)',
                    borderColor: project.isPrivate ? 'var(--status-ok)' : 'var(--border-subtle)',
                    color: project.isPrivate ? 'var(--status-ok)' : 'var(--text-secondary)'
                  }}
                >
                  {project.statusLabel}
                </span>
              </div>
              <h1 className="heading-section sm:text-3xl lg:text-4xl font-extrabold" style={{ color: 'var(--text-primary)' }}>
                {project.title}
              </h1>
            </div>
          </div>

          <p className="text-sm sm:text-base leading-relaxed max-w-3xl" style={{ color: 'var(--text-secondary)' }}>
            {project.description}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-4 rounded-md text-xs font-semibold inline-flex items-center gap-2 transition-opacity hover:opacity-90"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-contrast)'
              }}
            >
              <GithubIcon className="w-4 h-4" />
              <span>{project.isPrivate ? 'Lihat Profil GitHub' : 'Buka Repositori GitHub'}</span>
              <ExternalCueIcon className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={handleShare}
              className="min-h-[44px] px-4 rounded-md border text-xs font-semibold inline-flex items-center gap-2 transition-colors"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-control)',
                color: copiedShare ? 'var(--status-ok)' : 'var(--text-primary)'
              }}
            >
              {copiedShare ? (
                <>
                  <CheckMarkIcon className="w-3.5 h-3.5" />
                  <span>Tautan Tersalin</span>
                </>
              ) : (
                <span>Salin Tautan Halaman</span>
              )}
            </button>

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 rounded-md border text-xs font-semibold inline-flex items-center gap-2"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-control)',
                  color: 'var(--text-primary)'
                }}
              >
                <span>Demo Aplikasi</span>
                <ExternalCueIcon className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </header>

        {/* Main Showcase Card */}
        <div
          className="rounded-xl border p-5 sm:p-8 space-y-8"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)'
          }}
        >
          {/* Meta Specs */}
          <dl
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-6 border-b text-xs"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <div>
              <dt className="font-mono" style={{ color: 'var(--text-muted)' }}>
                Peran
              </dt>
              <dd className="text-sm font-semibold mt-1" style={{ color: 'var(--text-primary)' }}>
                {project.role}
              </dd>
            </div>
            <div>
              <dt className="font-mono" style={{ color: 'var(--text-muted)' }}>
                Kategori
              </dt>
              <dd className="text-sm font-semibold mt-1" style={{ color: 'var(--text-primary)' }}>
                {project.category}
              </dd>
            </div>
            <div>
              <dt className="font-mono" style={{ color: 'var(--text-muted)' }}>
                Teknologi Inti
              </dt>
              <dd className="text-sm font-semibold mt-1" style={{ color: 'var(--text-primary)' }}>
                {project.techStack.slice(0, 3).join(' · ')}
              </dd>
            </div>
          </dl>

          {/* Language Composition when verified in projects.json */}
          {langEntries.length > 0 && (
            <div className="space-y-2 pb-6 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
              <div className="text-xs font-mono font-semibold" style={{ color: 'var(--text-muted)' }}>
                Komposisi Bahasa pada Repositori
              </div>
              <div
                className="h-2.5 rounded-full overflow-hidden flex max-w-md"
                style={{ backgroundColor: 'var(--bg-recessed)' }}
              >
                {langEntries.map(([lang, pct], idx) => (
                  <div
                    key={lang}
                    style={{
                      width: `${pct}%`,
                      backgroundColor: langColors[idx % langColors.length]
                    }}
                    title={`${lang} ${pct}%`}
                  />
                ))}
              </div>
              <div className="flex flex-wrap gap-4 text-xs font-mono" style={{ color: 'var(--text-secondary)' }}>
                {langEntries.map(([lang, pct], idx) => (
                  <span key={lang} className="inline-flex items-center gap-1.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: langColors[idx % langColors.length] }}
                      aria-hidden="true"
                    />
                    <span>
                      {lang} ({pct}%)
                    </span>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Section filter tabs inside detail page */}
          <div
            role="tablist"
            aria-label="Navigasi bagian studi kasus"
            className="flex flex-wrap gap-2"
          >
            {DETAIL_TABS.map((tab, idx) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => selectTab(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className="min-h-[44px] px-3.5 rounded-md border text-xs font-semibold transition-colors"
                  style={{
                    backgroundColor: selected ? 'var(--accent)' : 'var(--bg-recessed)',
                    borderColor: selected ? 'var(--accent)' : 'var(--border-control)',
                    color: selected ? 'var(--accent-contrast)' : 'var(--text-secondary)'
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {(activeTab === 'all' || activeTab === 'overview') && (
            <section className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                Latar Belakang &amp; Fokus Teknis
              </h2>
              <div className="space-y-3 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {project.overview.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </section>
          )}

          {(activeTab === 'all' || activeTab === 'features') && (
            <section className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                Fitur &amp; Kemampuan Utama
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.features.map((feat) => (
                  <div
                    key={feat.title}
                    className="p-4 rounded-lg border space-y-1.5"
                    style={{
                      backgroundColor: 'var(--bg-recessed)',
                      borderColor: 'var(--border-subtle)'
                    }}
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                      <CheckMarkIcon className="w-4 h-4 shrink-0" style={{ color: 'var(--status-ok)' }} />
                      <span>{feat.title}</span>
                    </div>
                    <p className="text-xs leading-relaxed pl-6" style={{ color: 'var(--text-muted)' }}>
                      {feat.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {(activeTab === 'all' || activeTab === 'flow') && (
            <section className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                Alur Kerja Sistem
              </h2>
              <ol
                className="p-4 sm:p-5 rounded-lg border space-y-3"
                style={{
                  backgroundColor: 'var(--bg-recessed)',
                  borderColor: 'var(--border-subtle)'
                }}
              >
                {project.flow.map((step, sIdx) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 text-xs sm:text-sm"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    <span
                      className="w-6 h-6 rounded-md border font-mono text-xs font-bold flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-accent)',
                        color: 'var(--accent)'
                      }}
                    >
                      {sIdx + 1}
                    </span>
                    <span className="leading-relaxed pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* Tech Stack Tags */}
          <div className="pt-4 border-t space-y-2.5" style={{ borderColor: 'var(--border-subtle)' }}>
            <h2 className="text-xs font-mono font-semibold" style={{ color: 'var(--text-muted)' }}>
              Teknologi &amp; Library Terkait
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-md border text-xs font-mono"
                  style={{
                    backgroundColor: 'var(--bg-recessed)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-primary)'
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Prev / Next Navigation as native Links */}
        <nav
          aria-label="Navigasi antar project"
          className="pt-6 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          {prevProject ? (
            <Link
              to={`/projects/${prevProject.id}`}
              className="min-h-[44px] px-4 py-2 rounded-lg border inline-flex flex-col justify-center hover:underline"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-control)'
              }}
            >
              <span className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                &larr; Project Sebelumnya
              </span>
              <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                {prevProject.shortTitle}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {nextProject ? (
            <Link
              to={`/projects/${nextProject.id}`}
              className="min-h-[44px] px-4 py-2 rounded-lg border inline-flex flex-col justify-center sm:text-right hover:underline"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-control)'
              }}
            >
              <span className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                Project Selanjutnya &rarr;
              </span>
              <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                {nextProject.shortTitle}
              </span>
            </Link>
          ) : (
            <div />
          )}
        </nav>
      </div>
    </article>
  );
}
