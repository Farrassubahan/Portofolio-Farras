import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Workflow from './components/Workflow';
import About from './components/About';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Toast from './components/Toast';
import ProjectDetailPage from './pages/ProjectDetailPage';

function HomePage({ onCopyEmail }) {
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

export default function App() {
  const [toast, setToast] = useState({ show: false, message: '' });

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
    <BrowserRouter>
      <div className="min-h-screen bg-[#0d1117] text-[#e6edf3] font-sans antialiased selection:bg-[#1f6feb] selection:text-white">
        {/* Modern Sticky Navbar */}
        <Navbar />

        <Routes>
          {/* Main Home Route */}
          <Route path="/" element={<HomePage onCopyEmail={handleCopyEmail} />} />

          {/* Dedicated Separate Project Detail Route */}
          <Route 
            path="/projects/:id" 
            element={<ProjectDetailPage onCopyEmail={handleCopyEmail} />} 
          />

          {/* Catch-all Fallback to Home */}
          <Route path="*" element={<HomePage onCopyEmail={handleCopyEmail} />} />
        </Routes>

        {/* Global Footer */}
        <Footer onCopyEmail={handleCopyEmail} />

        {/* Toast Notification */}
        <Toast
          show={toast.show}
          message={toast.message}
          onClose={() => setToast({ show: false, message: '' })}
        />
      </div>
    </BrowserRouter>
  );
}
