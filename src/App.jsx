import React, { useEffect, useRef, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Toast from './components/Toast';
import Workflow from './components/Workflow';
import ProjectDetailPage from './pages/ProjectDetailPage';
import { smoothScrollToElement } from './utils/scroll';

function HomePage({ onCopyEmail }) {
  useEffect(() => {
    document.title =
      'Muhammad Farras Subahan (@Farrassubahan) | Backend & Full-Stack Web Developer';
  }, []);

  return (
    <>
      <Hero onCopyEmail={onCopyEmail} />
      <Projects />
      <Workflow />
      <About />
      <Skills />
      <Contact onCopyEmail={onCopyEmail} />
    </>
  );
}

function AppShell() {
  const [toast, setToast] = useState({ show: false, message: '' });
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('farras-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // ignore storage errors
    }
    return 'dark';
  });

  const location = useLocation();
  const isInitialMountRef = useRef(true);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('farras-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  useEffect(() => {
    if (isInitialMountRef.current) {
      isInitialMountRef.current = false;
      window.scrollTo({ top: 0, behavior: 'auto' });
      if (!location.pathname.startsWith('/projects/') && window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname);
      }
      return;
    }

    if (location.hash) {
      const targetId = location.hash.slice(1);
      setTimeout(() => {
        smoothScrollToElement(targetId, 850);
      }, 40);
      window.history.replaceState(null, '', location.pathname);
    }
  }, [location.pathname, location.hash]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleCopyEmail = (email) => {
    navigator.clipboard.writeText(email);
    setToast({
      show: true,
      message: `Email disalin: ${email}`
    });
    setTimeout(() => {
      setToast({ show: false, message: '' });
    }, 3000);
  };

  return (
    <div
      className="min-h-dvh flex flex-col"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        color: 'var(--text-primary)'
      }}
    >
      <a href="#main-content" className="skip-link">
        Loncat ke konten utama
      </a>

      <Navbar theme={theme} onToggleTheme={handleToggleTheme} />

      <main id="main-content" tabIndex={-1} className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage onCopyEmail={handleCopyEmail} />} />
          <Route path="/projects/:id" element={<ProjectDetailPage />} />
          <Route path="*" element={<HomePage onCopyEmail={handleCopyEmail} />} />
        </Routes>
      </main>

      <Footer onCopyEmail={handleCopyEmail} />

      <Toast
        show={toast.show}
        message={toast.message}
        onClose={() => setToast({ show: false, message: '' })}
      />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
