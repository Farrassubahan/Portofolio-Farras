import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { stackCategories } from '../data/experienceData';
import { projectsData } from '../data/projectsData';
import { DatabaseCylinderIcon, ServerRackIcon } from './Icons';
import ScrollReveal from './ScrollReveal';

function ClientLayerIcon({ className = "w-4 h-4", ...props }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  );
}

function findTechByName(name) {
  for (const cat of stackCategories) {
    const found = cat.items.find((item) => item.name === name);
    if (found) return { ...found, category: cat.category };
  }
  return { ...stackCategories[0].items[0], category: stackCategories[0].category };
}

export default function Skills() {
  const [selectedCategoryId, setSelectedCategoryId] = useState('all');
  const [selectedTechName, setSelectedTechName] = useState('Laravel');

  const categoryIconMap = {
    backend: ServerRackIcon,
    frontend: ClientLayerIcon,
    'database-tools': DatabaseCylinderIcon
  };

  const visibleCategories =
    selectedCategoryId === 'all'
      ? stackCategories
      : stackCategories.filter((c) => c.id === selectedCategoryId);

  const selectedTech = findTechByName(selectedTechName);
  const linkedProjects = (selectedTech.projectIds || [])
    .map((id) => projectsData.find((p) => p.id === id))
    .filter(Boolean);

  return (
    <section
      id="skills"
      className="border-b py-12 sm:py-16 lg:py-24"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)'
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-mono font-semibold" style={{ color: 'var(--accent)' }}>
              DAILY.STACK
            </p>
            <h2 className="heading-section font-extrabold" style={{ color: 'var(--text-primary)' }}>
              Teknologi &amp; Alat Kerja Sehari-hari
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Pilih teknologi mana saja di bawah untuk melihat peran penggunaannya dan project terkait yang memakai stack tersebut.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter lapisan tech stack">
            <button
              type="button"
              onClick={() => setSelectedCategoryId('all')}
              aria-pressed={selectedCategoryId === 'all'}
              className="min-h-[44px] px-3.5 rounded-md border text-xs font-semibold transition-colors"
              style={{
                backgroundColor: selectedCategoryId === 'all' ? 'var(--accent)' : 'var(--bg-canvas)',
                borderColor: selectedCategoryId === 'all' ? 'var(--accent)' : 'var(--border-control)',
                color: selectedCategoryId === 'all' ? 'var(--accent-contrast)' : 'var(--text-secondary)'
              }}
            >
              Semua Layer
            </button>
            {stackCategories.map((cat) => {
              const active = selectedCategoryId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategoryId(cat.id)}
                  aria-pressed={active}
                  className="min-h-[44px] px-3.5 rounded-md border text-xs font-semibold transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--accent)' : 'var(--bg-canvas)',
                    borderColor: active ? 'var(--accent)' : 'var(--border-control)',
                    color: active ? 'var(--accent-contrast)' : 'var(--text-secondary)'
                  }}
                >
                  {cat.category}
                </button>
              );
            })}
          </div>
          </div>
        </ScrollReveal>

        {/* Selected Tech Inspector Strip */}
        <ScrollReveal delay={90}>
          <div className="space-y-8">
            <div
          aria-live="polite"
          className="rounded-xl border p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            borderColor: 'var(--border-accent)'
          }}
        >
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              <span style={{ color: 'var(--accent)' }}>{selectedTech.category}</span>
              <span aria-hidden="true" style={{ color: 'var(--text-muted)' }}>
                /
              </span>
              <span className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>
                {selectedTech.name}
              </span>
            </div>
            <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
              {selectedTech.desc}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
              Dipakai di:
            </span>
            {linkedProjects.map((proj) => (
              <Link
                key={proj.id}
                to={`/projects/${proj.id}`}
                className="min-h-[40px] px-3 py-1.5 rounded-md border text-xs font-medium inline-flex items-center gap-2 hover:underline"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-control)',
                  color: 'var(--text-primary)'
                }}
              >
                <img
                  src={proj.logo}
                  alt=""
                  width="16"
                  height="16"
                  loading="lazy"
                  className="w-4 h-4 rounded-sm object-contain shrink-0"
                />
                <span>{proj.shortTitle}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Stack Layer Groups */}
        <div className="space-y-5">
          {visibleCategories.map((cat) => {
            const IconComp = categoryIconMap[cat.id] || ServerRackIcon;
            return (
              <div
                key={cat.id}
                className="rounded-xl border p-5 space-y-4"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-subtle)'
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-8 h-8 rounded-md border flex items-center justify-center"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--accent)'
                      }}
                    >
                      <IconComp className="w-4 h-4" />
                    </span>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                        {cat.category}
                      </h3>
                      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                        {cat.summary}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                    {cat.subtitle} ({cat.items.length})
                  </span>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {cat.items.map((item) => {
                    const isSelected = selectedTechName === item.name;
                    return (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() => setSelectedTechName(item.name)}
                        aria-pressed={isSelected}
                        className="min-h-[44px] px-3.5 py-2 rounded-md border text-left transition-colors inline-flex items-center gap-2.5"
                        style={{
                          backgroundColor: isSelected ? 'var(--accent-soft)' : 'var(--bg-surface)',
                          borderColor: isSelected ? 'var(--border-accent)' : 'var(--border-control)',
                          color: isSelected ? 'var(--accent)' : 'var(--text-primary)'
                        }}
                      >
                        <span className="text-xs font-mono font-semibold">{item.name}</span>
                        <span
                          className="text-[11px] font-mono"
                          style={{ color: isSelected ? 'var(--accent)' : 'var(--text-muted)' }}
                        >
                          {item.projectIds.length}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
          </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
