import React from 'react';
import { useLocation } from 'react-router-dom';
import { userProfile } from '../data/experienceData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ onCopyEmail }) {
  const location = useLocation();
  const isDetailPage = location.pathname.startsWith('/projects/');

  const sectionLinks = [
    { label: 'Overview', href: isDetailPage ? '/#overview' : '#overview' },
    { label: 'Project', href: isDetailPage ? '/#projects' : '#projects' },
    { label: 'Alur Kerja', href: isDetailPage ? '/#workflow' : '#workflow' },
    { label: 'Tech Stack', href: isDetailPage ? '/#skills' : '#skills' },
    { label: 'Kontak', href: isDetailPage ? '/#contact' : '#contact' }
  ];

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
          {sectionLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="min-h-[44px] px-2.5 inline-flex items-center font-medium hover:underline"
              style={{ color: 'var(--text-secondary)' }}
            >
              {link.label}
            </a>
          ))}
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
