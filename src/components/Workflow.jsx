import React, { useState } from 'react';
import { workflowSteps } from '../data/workflowData';
import { CheckMarkIcon } from './Icons';
import ScrollReveal from './ScrollReveal';

export default function Workflow() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = workflowSteps[activeIdx];

  const handleKeyDown = (e, idx) => {
    const len = workflowSteps.length;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveIdx((idx + 1) % len);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveIdx((idx - 1 + len) % len);
    } else if (e.key === 'Home') {
      e.preventDefault();
      setActiveIdx(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setActiveIdx(len - 1);
    }
  };

  return (
    <section
      id="workflow"
      className="border-b py-12 sm:py-16 lg:py-24"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)'
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <ScrollReveal>
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-mono font-semibold" style={{ color: 'var(--accent)' }}>
              WORKFLOW.PIPELINE (6 tahapan)
            </p>
            <h2 className="heading-section font-extrabold" style={{ color: 'var(--text-primary)' }}>
              Alur Kerja Saya Saat Membangun Sistem
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Pilih setiap tahap untuk melihat bagaimana saya memetakan kebutuhan dari skema database dan kontrak API hingga pengujian serta pemantauan setelah rilis.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={90}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Stage selector rail */}
          <div
            role="tablist"
            aria-label="Tahapan alur kerja pengembangan"
            className="lg:col-span-5 min-w-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2"
          >
            {workflowSteps.map((step, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={step.step}
                  type="button"
                  role="tab"
                  id={`workflow-tab-${step.step}`}
                  aria-selected={isSelected}
                  aria-controls={`workflow-panel-${step.step}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveIdx(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className="min-h-[52px] px-4 py-3 rounded-lg border text-left transition-colors flex items-center justify-between gap-3"
                  style={{
                    backgroundColor: isSelected ? 'var(--bg-canvas)' : 'var(--bg-subtle)',
                    borderColor: isSelected ? 'var(--border-accent)' : 'var(--border-subtle)',
                    color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)'
                  }}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="text-xs font-mono font-bold px-2 py-1 rounded border shrink-0"
                      style={{
                        backgroundColor: isSelected ? 'var(--accent-soft)' : 'var(--bg-surface)',
                        borderColor: isSelected ? 'var(--border-accent)' : 'var(--border-subtle)',
                        color: isSelected ? 'var(--accent)' : 'var(--text-muted)'
                      }}
                    >
                      {step.step}
                    </span>
                    <span className="text-xs sm:text-sm font-semibold truncate">
                      {step.title}
                    </span>
                  </div>

                  <span
                    className="text-[11px] font-mono shrink-0 hidden sm:inline"
                    style={{ color: isSelected ? 'var(--accent)' : 'var(--text-muted)' }}
                  >
                    {step.badge}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Stage Detail Canvas */}
          <div
            role="tabpanel"
            id={`workflow-panel-${current.step}`}
            aria-labelledby={`workflow-tab-${current.step}`}
            className="lg:col-span-7 min-w-0 rounded-xl border p-5 sm:p-7 space-y-6"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-control)'
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
              <div className="flex items-center gap-2.5">
                <span
                  className="text-xs font-mono font-bold px-2.5 py-1 rounded"
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    color: 'var(--accent)'
                  }}
                >
                  Tahap {current.step}
                </span>
                <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                  {current.badge}
                </span>
              </div>

              <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                {activeIdx + 1} / {workflowSteps.length}
              </span>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg sm:text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                {current.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {current.description}
              </p>
            </div>

            {/* Focus & Backend Artifact Box */}
            <div
              className="p-4 rounded-lg border space-y-2"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)'
              }}
            >
              <div className="text-xs font-mono font-semibold" style={{ color: 'var(--accent)' }}>
                Fokus Utama &amp; Output Teknis
              </div>
              <p className="text-xs sm:text-sm" style={{ color: 'var(--text-primary)' }}>
                {current.focus}
              </p>
              <div className="text-xs font-mono pt-1" style={{ color: 'var(--text-muted)' }}>
                Artifact: {current.backendArtifact}
              </div>
            </div>

            {/* Deliverables List */}
            <div className="space-y-2.5">
              <div className="text-xs font-mono font-semibold" style={{ color: 'var(--text-muted)' }}>
                Aktivitas yang Dikerjakan
              </div>
              <ul className="space-y-2">
                {current.deliverables.map((item) => (
                  <li
                    key={item}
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
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Prev / Next Navigation */}
            <div
              className="pt-4 border-t flex items-center justify-between gap-3"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <button
                type="button"
                onClick={() => setActiveIdx((prev) => Math.max(0, prev - 1))}
                disabled={activeIdx === 0}
                className="min-h-[44px] px-4 rounded-md border text-xs font-semibold transition-opacity disabled:opacity-45"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-control)',
                  color: 'var(--text-primary)'
                }}
              >
                Tahap Sebelumnya
              </button>

              <button
                type="button"
                onClick={() => setActiveIdx((prev) => Math.min(workflowSteps.length - 1, prev + 1))}
                disabled={activeIdx === workflowSteps.length - 1}
                className="min-h-[44px] px-4 rounded-md text-xs font-semibold transition-opacity disabled:opacity-45"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-contrast)'
                }}
              >
                Tahap Berikutnya
              </button>
            </div>
          </div>
        </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
