import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { userProfile } from '../data/experienceData';

const CURRENT_YEAR = new Date().getFullYear();

const FOOTER_SECTIONS = [
  { label: 'Overview', id: 'overview' },
  { label: 'Project', id: 'projects' },
  { label: 'Alur Kerja', id: 'workflow' },
  { label: 'Tech Stack', id: 'skills' },
  { label: 'Kontak', id: 'contact' }
];

export default function Footer({ onCopyEmail }) {
  const location = useLocation();
  const isDetailPage = location.pathname.startsWith('/projects/');

  const handleScrollSection = (e, targetId) => {
    e.preventDefault();
    if (targetId === 'overview') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      className="border-t py-8 text-xs"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)',
        color: 'var(--text-muted)'
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>
            Farras<span style={{ color: 'var(--accent)' }}>.dev</span>
          </div>
          <p>
            © {CURRENT_YEAR} {userProfile.name}. {userProfile.location}.
          </p>
        </div>

        <nav aria-label="Navigasi footer" className="flex flex-wrap items-center gap-1">
          {FOOTER_SECTIONS.map((item) =>
            isDetailPage ? (
              <Link
                key={item.id}
                to={`/#${item.id}`}
                className="min-h-[44px] px-2.5 inline-flex items-center font-medium hover:underline"
                style={{ color: 'var(--text-secondary)' }}
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleScrollSection(e, item.id)}
                className="min-h-[44px] px-2.5 inline-flex items-center font-medium hover:underline"
                style={{ color: 'var(--text-secondary)' }}
              >
                {item.label}
              </a>
            )
          )}
        </nav>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={userProfile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-2.5 inline-flex items-center font-mono hover:underline"
            style={{ color: 'var(--accent)' }}
          >
            GitHub
          </a>
          <a
            href={userProfile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-2.5 inline-flex items-center font-mono hover:underline"
            style={{ color: 'var(--text-secondary)' }}
          >
            LinkedIn
          </a>
          <button
            type="button"
            onClick={() => onCopyEmail && onCopyEmail(userProfile.email)}
            className="min-h-[44px] px-2.5 inline-flex items-center font-mono hover:underline"
            style={{ color: 'var(--text-secondary)' }}
          >
            Salin Email
          </button>
        </div>
      </div>
    </footer>
  );
}
