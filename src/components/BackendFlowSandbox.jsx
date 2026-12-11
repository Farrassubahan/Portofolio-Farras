import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { backendSandboxPipelines } from '../data/experienceData';
import { CheckMarkIcon, PipelineFlowIcon, PlayRunIcon } from './Icons';

export default function BackendFlowSandbox() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [viewMode, setViewMode] = useState('flow'); // 'flow' | 'payload'
  const [simState, setSimState] = useState('idle'); // 'idle' | 'loading' | 'success' | 'validation_error'
  const [activeStepIdx, setActiveStepIdx] = useState(-1);
  const timerIdsRef = useRef([]);

  const pipeline = backendSandboxPipelines[selectedIdx];

  const clearTimers = () => {
    timerIdsRef.current.forEach((id) => clearTimeout(id));
    timerIdsRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const selectPipeline = (index) => {
    clearTimers();
    setSelectedIdx(index);
    setSimState('idle');
    setActiveStepIdx(-1);
  };

  const handleTabKeyDown = (e, index) => {
    const count = backendSandboxPipelines.length;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      selectPipeline((index + 1) % count);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      selectPipeline((index - 1 + count) % count);
    } else if (e.key === 'Home') {
      e.preventDefault();
      selectPipeline(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      selectPipeline(count - 1);
    }
  };

  const runSimulation = (mode) => {
    clearTimers();
    setViewMode('flow');
    setSimState('loading');
    setActiveStepIdx(0);

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setActiveStepIdx(mode === 'validation_error' ? 1 : pipeline.steps.length - 1);
      setSimState(mode);
      return;
    }

    const t1 = setTimeout(() => {
      setActiveStepIdx(1);
      if (mode === 'validation_error') {
        setSimState('validation_error');
      }
    }, 320);

    timerIdsRef.current.push(t1);

    if (mode === 'success') {
      const t2 = setTimeout(() => {
        setActiveStepIdx(2);
        setSimState('success');
      }, 650);
      timerIdsRef.current.push(t2);
    }
  };

  const invalidResponse = {
    statusCode: 422,
    statusText: '422 Unprocessable Content',
    body: {
      ok: false,
      error: 'VALIDATION_OR_GUARD_REJECTED',
      message: 'Input gagal melewati validasi skema atau aturan bisnis pada tahap pemeriksaan kedua.'
    }
  };

  const activeResponse =
    simState === 'validation_error' ? invalidResponse : pipeline.responseSample;

  return (
    <aside
      aria-label="Simulasi Alur Logika Backend"
      className="rounded-xl border overflow-hidden"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-control)'
      }}
    >
      {/* Header bar */}
      <div
        className="px-4 py-3 border-b flex flex-wrap items-center justify-between gap-2"
        style={{
          backgroundColor: 'var(--bg-subtle)',
          borderColor: 'var(--border-subtle)'
        }}
      >
        <div className="flex items-center gap-2 text-xs font-semibold">
          <PipelineFlowIcon className="w-4 h-4" style={{ color: 'var(--accent)' }} />
          <span>Simulasi Alur Logic API</span>
        </div>
        <span
          className="text-[11px] font-mono px-2 py-0.5 rounded border"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-muted)'
          }}
        >
          {pipeline.stack}
        </span>
      </div>

      {/* Endpoint selector tabs */}
      <div
        role="tablist"
        aria-label="Pilih endpoint backend"
        className="p-2 border-b grid grid-cols-2 gap-1.5"
        style={{
          backgroundColor: 'var(--bg-recessed)',
          borderColor: 'var(--border-subtle)'
        }}
      >
        {backendSandboxPipelines.map((item, idx) => {
          const isSelected = idx === selectedIdx;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`endpoint-tab-${item.id}`}
              aria-selected={isSelected}
              aria-controls={`endpoint-panel-${item.id}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => selectPipeline(idx)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              className="min-w-0 min-h-[44px] px-2.5 py-2 rounded-md border text-left transition-colors flex flex-col justify-center"
              style={{
                backgroundColor: isSelected ? 'var(--bg-surface)' : 'transparent',
                borderColor: isSelected ? 'var(--border-accent)' : 'transparent',
                color: isSelected ? 'var(--text-primary)' : 'var(--text-muted)'
              }}
            >
              <span className="text-[11px] font-mono font-semibold truncate block">
                <span style={{ color: isSelected ? 'var(--accent)' : 'var(--text-muted)' }}>
                  {item.method}
                </span>{' '}
                {item.shortName || item.projectLabel}
              </span>
              <span className="text-[11px] font-mono truncate opacity-85 block">
                {item.path}
              </span>
            </button>
          );
        })}
      </div>

      {/* Panel Content */}
      <div
        role="tabpanel"
        id={`endpoint-panel-${pipeline.id}`}
        aria-labelledby={`endpoint-tab-${pipeline.id}`}
        className="p-4 space-y-4"
      >
        <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          {pipeline.summary}
        </p>

        {/* Controls row: Simulation Actions + View Switch */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => runSimulation('success')}
              disabled={simState === 'loading'}
              className="min-h-[44px] px-3.5 rounded-md text-xs font-semibold inline-flex items-center gap-1.5 transition-opacity hover:opacity-90 disabled:opacity-60"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-contrast)'
              }}
            >
              <PlayRunIcon className="w-3.5 h-3.5" />
              <span>{simState === 'loading' ? 'Memproses...' : 'Simulasi Request'}</span>
            </button>

            <button
              type="button"
              onClick={() => runSimulation('validation_error')}
              disabled={simState === 'loading'}
              className="min-h-[44px] px-3 rounded-md border text-xs font-medium transition-colors hover:opacity-90 disabled:opacity-60"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-control)',
                color: 'var(--text-secondary)'
              }}
            >
              Uji Guard 422
            </button>
          </div>

          <div
            className="inline-flex rounded-md border p-0.5"
            style={{
              backgroundColor: 'var(--bg-recessed)',
              borderColor: 'var(--border-subtle)'
            }}
          >
            <button
              type="button"
              onClick={() => setViewMode('flow')}
              aria-pressed={viewMode === 'flow'}
              className="min-h-[40px] px-2.5 rounded text-xs font-medium transition-colors"
              style={{
                backgroundColor: viewMode === 'flow' ? 'var(--bg-surface)' : 'transparent',
                color: viewMode === 'flow' ? 'var(--text-primary)' : 'var(--text-muted)'
              }}
            >
              Alur
            </button>
            <button
              type="button"
              onClick={() => setViewMode('payload')}
              aria-pressed={viewMode === 'payload'}
              className="min-h-[40px] px-2.5 rounded text-xs font-medium transition-colors"
              style={{
                backgroundColor: viewMode === 'payload' ? 'var(--bg-surface)' : 'transparent',
                color: viewMode === 'payload' ? 'var(--text-primary)' : 'var(--text-muted)'
              }}
            >
              JSON
            </button>
          </div>
        </div>

        {/* Status Feedback Banner */}
        {simState !== 'idle' && (
          <div
            role="status"
            aria-live="polite"
            className="px-3 py-2 rounded-md border text-xs font-mono flex items-center justify-between gap-2"
            style={{
              backgroundColor:
                simState === 'validation_error'
                  ? 'var(--status-err-soft)'
                  : simState === 'success'
                    ? 'var(--status-ok-soft)'
                    : 'var(--accent-soft)',
              borderColor:
                simState === 'validation_error'
                  ? 'var(--status-err)'
                  : simState === 'success'
                    ? 'var(--status-ok)'
                    : 'var(--border-accent)',
              color:
                simState === 'validation_error'
                  ? 'var(--status-err)'
                  : simState === 'success'
                    ? 'var(--status-ok)'
                    : 'var(--accent)'
            }}
          >
            <span>
              {simState === 'loading'
                ? 'Status: menelusuri middleware & guard...'
                : `Response: ${activeResponse.statusText}`}
            </span>
            {simState === 'success' && <CheckMarkIcon className="w-3.5 h-3.5 shrink-0" />}
          </div>
        )}

        {/* View Content */}
        {viewMode === 'flow' ? (
          <ol className="space-y-2">
            {pipeline.steps.map((step, sIdx) => {
              const isFailedStep = simState === 'validation_error' && sIdx === 1;
              const isCompletedStep =
                (simState === 'success' && sIdx <= activeStepIdx) ||
                (simState === 'loading' && sIdx < activeStepIdx) ||
                (simState === 'validation_error' && sIdx === 0);
              const isCurrentLoading = simState === 'loading' && sIdx === activeStepIdx;

              let borderCol = 'var(--border-subtle)';
              let stepBadge = `0${sIdx + 1}`;
              let badgeColor = 'var(--text-muted)';

              if (isFailedStep) {
                borderCol = 'var(--status-err)';
                stepBadge = 'ERR';
                badgeColor = 'var(--status-err)';
              } else if (isCompletedStep) {
                borderCol = 'var(--status-ok)';
                stepBadge = 'OK';
                badgeColor = 'var(--status-ok)';
              } else if (isCurrentLoading) {
                borderCol = 'var(--border-accent)';
                stepBadge = 'RUN';
                badgeColor = 'var(--accent)';
              }

              return (
                <li
                  key={step.stage}
                  className="p-2.5 rounded-md border transition-colors"
                  style={{
                    backgroundColor: 'var(--bg-recessed)',
                    borderColor: borderCol
                  }}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span
                      className="text-xs font-semibold"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {step.stage}
                    </span>
                    <span
                      className="text-[11px] font-mono font-bold"
                      style={{ color: badgeColor }}
                    >
                      {stepBadge}
                    </span>
                  </div>
                  <p className="text-xs leading-snug" style={{ color: 'var(--text-muted)' }}>
                    {isFailedStep
                      ? 'Guard menolak request karena data bentrok atau input tidak memenuhi syarat validasi.'
                      : step.detail}
                  </p>
                </li>
              );
            })}
          </ol>
        ) : (
          <div className="space-y-2.5">
            <div>
              <div className="text-[11px] font-mono mb-1" style={{ color: 'var(--text-muted)' }}>
                Request Sample ({pipeline.method} {pipeline.path})
              </div>
              <pre
                className="p-3 rounded-md border text-[11px] leading-relaxed whitespace-pre-wrap break-all sm:break-words overflow-x-auto max-w-full"
                style={{
                  backgroundColor: 'var(--bg-recessed)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-secondary)'
                }}
              >
                {JSON.stringify(pipeline.requestSample, null, 2)}
              </pre>
            </div>
            <div>
              <div className="text-[11px] font-mono mb-1" style={{ color: 'var(--text-muted)' }}>
                Response Sample ({activeResponse.statusText})
              </div>
              <pre
                className="p-3 rounded-md border text-[11px] leading-relaxed whitespace-pre-wrap break-all sm:break-words overflow-x-auto max-w-full"
                style={{
                  backgroundColor: 'var(--bg-recessed)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)'
                }}
              >
                {JSON.stringify(activeResponse.body, null, 2)}
              </pre>
            </div>
          </div>
        )}

        {/* Footer link to real project detail */}
        <div
          className="pt-2 border-t flex items-center justify-between gap-2 text-xs"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <span style={{ color: 'var(--text-muted)' }}>
            Sumber: <strong style={{ color: 'var(--text-primary)' }}>{pipeline.projectLabel}</strong>
          </span>
          <Link
            to={`/projects/${pipeline.projectId}`}
            className="min-h-[44px] inline-flex items-center font-semibold hover:underline"
            style={{ color: 'var(--accent)' }}
          >
            Buka studi kasus
          </Link>
        </div>
      </div>
    </aside>
  );
}
