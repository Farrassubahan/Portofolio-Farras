import React from 'react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { userProfile } from '../data/experienceData';

export default function Footer({ onCopyEmail }) {
  return (
    <footer className="border-t border-[#30363d] bg-[#0d1117] py-10 text-xs text-[#8b949e]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Left: Brand & copyright */}
        <div className="flex items-center gap-2">
          <span className="font-bold text-white">Farras<span className="text-[#58a6ff]">.dev</span></span>
          <span>•</span>
          <span>
            © {new Date().getFullYear()} {userProfile.name}
          </span>
        </div>

        {/* Center / Navigation links */}
        <div className="flex items-center gap-4 text-xs font-medium">
          <a href="#overview" className="hover:text-[#58a6ff] transition-colors">Overview</a>
          <a href="#projects" className="hover:text-[#58a6ff] transition-colors">Projects</a>
          <a href="#workflow" className="hover:text-[#58a6ff] transition-colors">Alur Kerja</a>
          <a href="#skills" className="hover:text-[#58a6ff] transition-colors">Skills</a>
          <a href="#contact" className="hover:text-[#58a6ff] transition-colors">Contact</a>
        </div>

        {/* Right: Direct external links */}
        <div className="flex items-center gap-3">
          <a
            href={userProfile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#e6edf3] transition-colors"
            title="GitHub"
          >
            GitHub
          </a>
          <span>•</span>
          <a
            href={userProfile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#e6edf3] transition-colors"
            title="LinkedIn"
          >
            LinkedIn
          </a>
          <span>•</span>
          <button
            onClick={() => onCopyEmail(userProfile.email)}
            className="hover:text-[#e6edf3] transition-colors cursor-pointer"
          >
            Email
          </button>
        </div>

      </div>
    </footer>
  );
}
