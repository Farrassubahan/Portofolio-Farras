import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { userProfile } from '../data/experienceData';
import { CloseMarkIcon, GithubIcon, MoonIcon, SunIcon } from './Icons';

const NAV_ITEMS = [
  { label: 'Overview', id: 'overview' },
  { label: 'Project', id: 'projects' },
  { label: 'Alur Kerja', id: 'workflow' },
  { label: 'Tech Stack', id: 'skills' },
  { label: 'Kontak', id: 'contact' }
];

export default function Navbar({ theme = 'dark', onToggleTheme }) {
  const [openKey, setOpenKey] = useState(null);
  const location = useLocation();
  const menuBtnRef = useRef(null);

  const routeKey = `${location.pathname}${location.hash}`;
  const mobileMenuOpen = openKey === routeKey;
  const isDetailPage = location.pathname.startsWith('/projects/');

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenKey(null);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleInPageScroll = (e, targetId) => {
    e.preventDefault();
    setOpenKey(null);
    if (targetId === 'overview') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isLight = theme === 'light';

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md"
      style={{
        backgroundColor: 'var(--navbar-bg)',
        borderColor: 'var(--border-subtle)',
        color: 'var(--text-primary)'
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 gap-3">
          <Link
            to="/"
            onClick={() => {
              if (!isDetailPage) {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="inline-flex items-center gap-2 min-h-[44px] text-base sm:text-lg font-bold tracking-tight transition-opacity hover:opacity-85"
            style={{ color: 'var(--text-primary)' }}
          >
            <span
              className="w-7 h-7 rounded-md border flex items-center justify-center font-mono text-xs font-bold"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-accent)',
                color: 'var(--accent)'
              }}
              aria-hidden="true"
            >
              FS
            </span>
            <span>
              Farras<span style={{ color: 'var(--accent)' }}>.dev</span>
            </span>
          </Link>

          <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-2">
            {NAV_ITEMS.map((item) =>
              isDetailPage ? (
                <Link
                  key={item.id}
                  to={`/#${item.id}`}
                  className="min-h-[44px] px-3 inline-flex items-center rounded-md text-sm font-medium transition-colors"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleInPageScroll(e, item.id)}
                  className="min-h-[44px] px-3 inline-flex items-center rounded-md text-sm font-medium transition-colors"
                  style={{ color: 'var(--text-muted)' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'var(--text-primary)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--text-muted)';
                  }}
                >
                  {item.label}
                </a>
              )
            )}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={userProfile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Buka profil GitHub Farrassubahan di tab baru"
              className="min-h-[44px] min-w-[44px] px-2.5 inline-flex items-center justify-center gap-2 rounded-md border text-xs font-medium transition-colors"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-control)',
                color: 'var(--text-secondary)'
              }}
            >
              <GithubIcon className="w-4 h-4" />
              <span className="hidden xl:inline font-mono">@Farrassubahan</span>
            </a>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isLight ? 'Aktifkan mode gelap' : 'Aktifkan mode terang'}
              aria-pressed={isLight}
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-md border transition-colors"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-control)',
                color: 'var(--text-primary)'
              }}
            >
              {isLight ? <MoonIcon className="w-4 h-4" /> : <SunIcon className="w-4 h-4" />}
            </button>

            {isDetailPage ? (
              <Link
                to="/#contact"
                className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-4 rounded-md text-xs font-semibold transition-opacity hover:opacity-90 active:opacity-80"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-contrast)'
                }}
              >
                Diskusi Project
              </Link>
            ) : (
              <a
                href="#contact"
                onClick={(e) => handleInPageScroll(e, 'contact')}
                className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-4 rounded-md text-xs font-semibold transition-opacity hover:opacity-90 active:opacity-80"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-contrast)'
                }}
              >
                Diskusi Project
              </a>
            )}

            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setOpenKey((prev) => (prev === routeKey ? null : routeKey))}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              className="lg:hidden min-h-[44px] min-w-[44px] px-3 inline-flex items-center gap-2 rounded-md border text-xs font-semibold transition-colors"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-control)',
                color: 'var(--text-primary)'
              }}
            >
              {mobileMenuOpen ? (
                <CloseMarkIcon className="w-4 h-4" />
              ) : (
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
              <span>{mobileMenuOpen ? 'Tutup' : 'Menu'}</span>
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Navigasi seluler"
          className="lg:hidden border-t px-4 py-4 space-y-2"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)'
          }}
        >
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) =>
              isDetailPage ? (
                <Link
                  key={item.id}
                  to={`/#${item.id}`}
                  onClick={() => setOpenKey(null)}
                  className="min-h-[44px] px-3.5 rounded-md flex items-center text-sm font-medium border border-transparent transition-colors"
                  style={{
                    color: 'var(--text-primary)',
                    backgroundColor: 'var(--bg-subtle)'
                  }}
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleInPageScroll(e, item.id)}
                  className="min-h-[44px] px-3.5 rounded-md flex items-center text-sm font-medium border border-transparent transition-colors"
                  style={{
                    color: 'var(--text-primary)',
                    backgroundColor: 'var(--bg-subtle)'
                  }}
                >
                  {item.label}
                </a>
              )
            )}
          </div>

          <div
            className="pt-3 mt-2 border-t flex flex-wrap gap-2"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            {isDetailPage ? (
              <Link
                to="/#contact"
                onClick={() => setOpenKey(null)}
                className="flex-1 min-h-[44px] px-4 rounded-md inline-flex items-center justify-center text-sm font-semibold"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-contrast)'
                }}
              >
                Diskusi Project
              </Link>
            ) : (
              <a
                href="#contact"
                onClick={(e) => handleInPageScroll(e, 'contact')}
                className="flex-1 min-h-[44px] px-4 rounded-md inline-flex items-center justify-center text-sm font-semibold"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-contrast)'
                }}
              >
                Diskusi Project
              </a>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
