import React, { useEffect } from 'react';
import { CheckMarkIcon, CloseMarkIcon } from './Icons';

export default function Toast({ show, message, onClose }) {
  useEffect(() => {
    if (!show) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [show, onClose]);

  if (!show) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className="fixed bottom-4 right-4 left-4 sm:left-auto z-50 flex items-center justify-between gap-3 px-4 py-2.5 rounded-lg border text-xs font-mono"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-control)',
        color: 'var(--text-primary)',
        boxShadow: 'var(--shadow-elevated)'
      }}
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <span
          className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
          style={{
            backgroundColor: 'var(--status-ok-soft)',
            color: 'var(--status-ok)'
          }}
        >
          <CheckMarkIcon className="w-3 h-3" />
        </span>
        <span className="truncate">{message}</span>
      </div>

      <button
        type="button"
        onClick={onClose}
        aria-label="Tutup notifikasi"
        className="min-h-[44px] min-w-[44px] -my-2 -mr-2 flex items-center justify-center rounded-md transition-colors hover:opacity-80"
        style={{ color: 'var(--text-muted)' }}
      >
        <CloseMarkIcon className="w-4 h-4" />
      </button>
    </div>
  );
}
