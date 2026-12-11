import React, { useEffect, useState } from 'react';
import { userProfile } from '../data/experienceData';
import BackendFlowSandbox from './BackendFlowSandbox';
import { CheckMarkIcon, GithubIcon, LinkedinIcon, MailIcon, ReplayIcon } from './Icons';
import { smoothScrollToElement } from '../utils/scroll';

const GREETING_FULL = 'Halo, saya Muhammad Farras Subahan.';
const PREFIX_TEXT = 'Halo, saya ';

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export default function Hero({ onCopyEmail }) {
  const [typedCount, setTypedCount] = useState(() =>
    prefersReducedMotion() ? GREETING_FULL.length : 0
  );
  const [runKey, setRunKey] = useState(0);
  const [showCaret, setShowCaret] = useState(() => !prefersReducedMotion());
  const [copiedInline, setCopiedInline] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      return undefined;
    }

    let current = 0;
    const intervalId = setInterval(() => {
      current += 1;
      setTypedCount(current);
      if (current >= GREETING_FULL.length) {
        clearInterval(intervalId);
      }
    }, 42);

    const stopCaretTimeout = setTimeout(() => {
      setShowCaret(false);
    }, GREETING_FULL.length * 42 + 1200);

    return () => {
      clearInterval(intervalId);
      clearTimeout(stopCaretTimeout);
    };
  }, [runKey]);

  const handleReplay = () => {
    if (prefersReducedMotion()) {
      setTypedCount(GREETING_FULL.length);
      setShowCaret(false);
      return;
    }
    setTypedCount(0);
    setShowCaret(true);
    setRunKey((prev) => prev + 1);
  };

  const handleCopy = () => {
    if (onCopyEmail) onCopyEmail(userProfile.email);
    setCopiedInline(true);
    setTimeout(() => setCopiedInline(false), 2500);
  };

  const visibleText = GREETING_FULL.slice(0, typedCount);
  const visiblePrefix = visibleText.slice(0, PREFIX_TEXT.length);
  const visibleName = visibleText.slice(PREFIX_TEXT.length);
  const isTyping = typedCount < GREETING_FULL.length;

  return (
    <section
      id="overview"
      className="border-b py-10 sm:py-14 lg:py-20"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        borderColor: 'var(--border-subtle)'
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Typing Greeting + Backend Identity + CTAs */}
          <div className="lg:col-span-7 min-w-0 space-y-5">
            {/* Role & Static Status Line (no decorative pill or pulsing dot) */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono">
              <span className="inline-flex items-center gap-2 font-semibold" style={{ color: 'var(--status-ok)' }}>
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: 'var(--status-ok)' }}
                  aria-hidden="true"
                />
                <span>Terbuka untuk kolaborasi &amp; project backend</span>
              </span>
              <span aria-hidden="true" style={{ color: 'var(--text-muted)' }}>
                /
              </span>
              <span style={{ color: 'var(--text-muted)' }}>@{userProfile.username}</span>
            </div>

            {/* H1 with Left-to-Right Typewriter Reveal and Zero Layout Shift */}
            <div className="space-y-3">
              <h1 className="heading-hero font-extrabold relative" aria-label={GREETING_FULL}>
                {/* Full invisible copy reserves exact multi-line height */}
                <span className="invisible select-none block" aria-hidden="true">
                  {PREFIX_TEXT}
                  <span>Muhammad Farras Subahan.</span>
                  <span className="typing-caret" />
                </span>

                {/* Animated left-to-right text layer */}
                <span className="absolute inset-0 block" aria-hidden="true">
                  <span style={{ color: 'var(--text-primary)' }}>{visiblePrefix}</span>
                  <span style={{ color: 'var(--accent)' }}>{visibleName}</span>
                  {(isTyping || showCaret) && <span className="typing-caret" />}
                </span>
              </h1>

              <p
                className="text-lg sm:text-xl font-semibold leading-snug max-w-2xl"
                style={{ color: 'var(--text-secondary)' }}
              >
                {userProfile.role} yang fokus merancang API, alur logika server, dan skema database yang rapi.
              </p>

              <p
                className="text-sm sm:text-base leading-relaxed max-w-2xl"
                style={{ color: 'var(--text-muted)' }}
              >
                Saya terbiasa membangun sistem dari fondasi belakang: validasi request, manajemen peran dan autentikasi, antrean background job, hingga mengintegrasikan frontend React atau Blade agar mudah digunakan.
              </p>
            </div>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  smoothScrollToElement('projects', 850);
                }}
                className="min-h-[44px] px-5 py-2.5 rounded-md text-xs sm:text-sm font-semibold inline-flex items-center justify-center transition-opacity hover:opacity-90 active:opacity-80"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-contrast)'
                }}
              >
                Lihat Daftar Project
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="min-h-[44px] px-4 py-2.5 rounded-md border text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition-colors"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-control)',
                  color: 'var(--text-primary)'
                }}
              >
                {copiedInline ? (
                  <>
                    <CheckMarkIcon className="w-4 h-4" style={{ color: 'var(--status-ok)' }} />
                    <span>Email Tersalin</span>
                  </>
                ) : (
                  <>
                    <MailIcon className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />
                    <span>Salin Email</span>
                  </>
                )}
              </button>

              <a
                href={userProfile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 py-2.5 rounded-md border text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition-colors"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-control)',
                  color: 'var(--text-primary)'
                }}
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>

              <a
                href={userProfile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Profil LinkedIn Muhammad Farras Subahan"
                className="min-h-[44px] min-w-[44px] rounded-md border inline-flex items-center justify-center transition-colors"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-control)',
                  color: 'var(--text-primary)'
                }}
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={handleReplay}
                aria-label="Putar ulang animasi ketik sapaan"
                className="min-h-[44px] px-3 rounded-md border text-xs font-mono inline-flex items-center gap-1.5 transition-colors"
                style={{
                  backgroundColor: 'transparent',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-muted)'
                }}
              >
                <ReplayIcon className="w-3.5 h-3.5" />
                <span>Ulangi Animasi</span>
              </button>
            </div>

            {/* Verified Identity Strip (from generate_banner.py) */}
            <dl
              className="pt-6 mt-4 border-t grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div>
                <dt className="font-mono" style={{ color: 'var(--text-muted)' }}>
                  Domisili
                </dt>
                <dd className="font-semibold mt-0.5" style={{ color: 'var(--text-primary)' }}>
                  {userProfile.location}
                </dd>
              </div>
              <div>
                <dt className="font-mono" style={{ color: 'var(--text-muted)' }}>
                  Pendidikan
                </dt>
                <dd className="font-semibold mt-0.5" style={{ color: 'var(--text-primary)' }}>
                  {userProfile.campus}
                </dd>
              </div>
              <div>
                <dt className="font-mono" style={{ color: 'var(--text-muted)' }}>
                  Organisasi &amp; Fokus
                </dt>
                <dd className="font-semibold mt-0.5" style={{ color: 'var(--text-primary)' }}>
                  Laravel · Go · React · SQL
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Interactive Backend Logic Sandbox */}
          <div className="lg:col-span-5 min-w-0">
            <BackendFlowSandbox />
          </div>
        </div>
      </div>
    </section>
  );
}
