import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { userProfile } from '../data/experienceData';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isDetailPage = location.pathname.startsWith('/projects/');

  const navLinks = [
    { label: 'Home', href: isDetailPage ? '/#overview' : '#overview' },
    { label: 'Projects', href: isDetailPage ? '/#projects' : '#projects' },
    { label: 'Workflow', href: isDetailPage ? '/#workflow' : '#workflow' },
    { label: 'About', href: isDetailPage ? '/#about' : '#about' },
    { label: 'Contact', href: isDetailPage ? '/#contact' : '#contact' }
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#0d1117]/85 backdrop-blur-md border-b border-[#30363d] text-[#e6edf3]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo Brand: Farras.dev */}
          <Link
            to="/"
            className="flex items-center gap-2 group text-base sm:text-lg font-bold tracking-tight text-white hover:text-[#58a6ff] transition-colors"
          >
            <span>Farras<span className="text-[#58a6ff]">.dev</span></span>
          </Link>

          {/* Center Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[#8b949e] hover:text-[#e6edf3] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action: Let's talk ↗ Button (Mirip Web Siraj) */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-[#e6edf3] text-black text-xs font-semibold tracking-wide transition-all duration-200 shadow-sm"
            >
              <span>Let's talk</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#8b949e] hover:text-[#e6edf3] hover:bg-[#161b22] rounded-md transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#161b22] border-b border-[#30363d] px-4 py-3 space-y-2 text-sm">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-[#c9d1d9] hover:bg-[#21262d] font-medium"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 border-t border-[#30363d]">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-center py-2 text-xs font-semibold rounded-full bg-white text-black"
            >
              Let's talk ↗
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
