import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { engineeringFocusTabs, userProfile } from '../data/experienceData';
import { projectsData } from '../data/projectsData';
import { CheckMarkIcon, ExternalCueIcon, GithubIcon } from './Icons';
import ScrollReveal from './ScrollReveal';

export default function About() {
  const [activeTabIdx, setActiveTabIdx] = useState(0);
  const activeTab = engineeringFocusTabs[activeTabIdx];

  const relatedProjects = activeTab.relatedIds
    .map((id) => projectsData.find((p) => p.id === id))
    .filter(Boolean);

  const handleTabKeyDown = (e, idx) => {
    const count = engineeringFocusTabs.length;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveTabIdx((idx + 1) % count);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveTabIdx((idx - 1 + count) % count);
    } else if (e.key === 'Home') {
      e.preventDefault();
      setActiveTabIdx(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setActiveTabIdx(count - 1);
    }
  };

  return (
    <section
      id="about"
      className="border-b py-12 sm:py-16 lg:py-24"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        borderColor: 'var(--border-subtle)'
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <ScrollReveal>
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-mono font-semibold" style={{ color: 'var(--accent)' }}>
              ABOUT.ENGINEERING
            </p>
            <h2 className="heading-section font-extrabold" style={{ color: 'var(--text-primary)' }}>
              Tentang Saya &amp; Fokus Teknis
            </h2>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={90}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Narrative */}
          <div className="lg:col-span-6 min-w-0 space-y-4 text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {userProfile.aboutParagraphs.map((para) => (
              <p key={para}>{para}</p>
            ))}

            <div
              className="pt-4 mt-2 border-t flex flex-wrap items-center gap-3"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <a
                href={userProfile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 rounded-md border text-xs font-semibold inline-flex items-center gap-2 transition-colors"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-control)',
                  color: 'var(--text-primary)'
                }}
              >
                <GithubIcon className="w-4 h-4" />
                <span>Lihat Aktivitas di GitHub</span>
                <ExternalCueIcon className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
              </a>
              <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                {userProfile.campus}
              </span>
            </div>
          </div>

          {/* Interactive Focus Tabs */}
          <div
            className="lg:col-span-6 min-w-0 rounded-xl border overflow-hidden"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-control)'
            }}
          >
            <div
              role="tablist"
              aria-label="Fokus pendekatan teknis"
              className="p-2 border-b flex flex-wrap gap-1.5"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-subtle)'
              }}
            >
              {engineeringFocusTabs.map((tab, idx) => {
                const isSelected = idx === activeTabIdx;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`focus-tab-${tab.id}`}
                    aria-selected={isSelected}
                    aria-controls={`focus-panel-${tab.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveTabIdx(idx)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className="min-h-[44px] px-3 py-2 rounded-md border text-xs font-semibold transition-colors"
                    style={{
                      backgroundColor: isSelected ? 'var(--bg-canvas)' : 'transparent',
                      borderColor: isSelected ? 'var(--border-accent)' : 'transparent',
                      color: isSelected ? 'var(--accent)' : 'var(--text-muted)'
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              id={`focus-panel-${activeTab.id}`}
              aria-labelledby={`focus-tab-${activeTab.id}`}
              className="p-5 sm:p-6 space-y-5"
            >
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                {activeTab.summary}
              </p>

              <ul className="space-y-2.5">
                {activeTab.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-xs sm:text-sm"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    <span
                      className="w-5 h-5 rounded flex items-center justify-center shrink-0 mt-0.5"
                      style={{
                        backgroundColor: 'var(--status-ok-soft)',
                        color: 'var(--status-ok)'
                      }}
                    >
                      <CheckMarkIcon className="w-3 h-3" />
                    </span>
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>

              <div
                className="pt-4 border-t space-y-2"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                  Project yang menerapkan pendekatan ini:
                </div>
                <div className="flex flex-wrap gap-2">
                  {relatedProjects.map((project) => (
                    <Link
                      key={project.id}
                      to={`/projects/${project.id}`}
                      className="min-h-[40px] px-3 py-1.5 rounded-md border text-xs font-medium inline-flex items-center gap-2 transition-colors hover:underline"
                      style={{
                        backgroundColor: 'var(--bg-recessed)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-primary)'
                      }}
                    >
                      <img
                        src={project.logo}
                        alt=""
                        width="16"
                        height="16"
                        loading="lazy"
                        className="w-4 h-4 rounded-sm object-contain shrink-0"
                      />
                      <span>{project.shortTitle}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
