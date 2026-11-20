import React, { useState } from 'react';
import { Mail, Copy, Check, Send, MapPin, MessageSquare } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { userProfile } from '../data/experienceData';

export default function Contact({ onCopyEmail }) {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(userProfile.email);
    setCopied(true);
    if (onCopyEmail) onCopyEmail(userProfile.email);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project / Pertanyaan dari ${formData.name}`);
    const body = encodeURIComponent(
      `Nama: ${formData.name}\nEmail: ${formData.email}\n\nPesan:\n${formData.message}`
    );
    window.location.href = `mailto:${userProfile.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="py-20 bg-[#0d1117]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="mb-10">
          <div className="text-xs font-semibold text-[#58a6ff] uppercase tracking-wider mb-2 font-mono">
            • Get In Touch
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Kontak & Diskusi Project
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#8b949e]">
            Punya tawaran project freelance, pertanyaan seputar web, atau ingin berdiskusi? Silakan hubungi gua.
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: Direct Links */}
          <div className="lg:col-span-5 space-y-3">
            <div className="p-5 rounded-md bg-[#161b22] border border-[#30363d] space-y-4">
              <div>
                <div className="text-xs font-semibold text-[#8b949e] uppercase tracking-wider font-mono mb-1">
                  Email Langsung
                </div>
                <div className="p-3 rounded bg-[#0d1117] border border-[#21262d] flex items-center justify-between gap-2">
                  <span className="text-xs font-mono text-[#e6edf3] truncate">
                    {userProfile.email}
                  </span>
                  <button
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded bg-[#21262d] hover:bg-[#30363d] text-[#c9d1d9] border border-[#30363d] shrink-0 transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3 h-3 text-[#2ea043]" />
                        <span className="text-[#2ea043]">Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 text-[#7d8590]" />
                        <span>Salin</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Socials */}
              <div className="space-y-2 pt-2 border-t border-[#21262d]">
                <a
                  href={userProfile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2.5 rounded bg-[#0d1117] border border-[#21262d] hover:border-[#8b949e] text-xs text-[#c9d1d9] transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <GithubIcon className="w-4 h-4 text-[#8b949e]" />
                    <span>GitHub (@{userProfile.username})</span>
                  </div>
                  <span className="text-[#58a6ff]">Kunjungi →</span>
                </a>

                <a
                  href={userProfile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2.5 rounded bg-[#0d1117] border border-[#21262d] hover:border-[#8b949e] text-xs text-[#c9d1d9] transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <LinkedinIcon className="w-4 h-4 text-[#58a6ff]" />
                    <span>LinkedIn ({userProfile.name})</span>
                  </div>
                  <span className="text-[#58a6ff]">Kunjungi →</span>
                </a>
              </div>

              <div className="pt-2 border-t border-[#21262d] flex items-center gap-2 text-xs text-[#8b949e]">
                <MapPin className="w-3.5 h-3.5 text-[#7d8590] shrink-0" />
                <span>{userProfile.location}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Simple Form */}
          <div className="lg:col-span-7">
            <div className="p-5 rounded-md bg-[#161b22] border border-[#30363d]">
              <div className="text-xs font-semibold text-[#e6edf3] mb-1 font-mono">
                // Kirim Pesan Cepat
              </div>
              <p className="text-xs text-[#8b949e] mb-4">
                Formulir ini akan otomatis membuka email client Anda untuk mengirim pesan langsung ke gua.
              </p>

              {submitted && (
                <div className="mb-4 p-3 rounded bg-[#1f6feb]/10 border border-[#388bfd]/30 text-xs text-[#58a6ff] flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  <span>Email client dibuka! Terima kasih telah menghubungi gua.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-mono text-[#8b949e] mb-1">
                      Nama
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Nama Anda"
                      className="w-full px-3 py-1.5 rounded bg-[#0d1117] border border-[#30363d] text-xs text-[#e6edf3] placeholder-[#7d8590] focus:outline-none focus:border-[#58a6ff]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono text-[#8b949e] mb-1">
                      Email Anda
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="email@contoh.com"
                      className="w-full px-3 py-1.5 rounded bg-[#0d1117] border border-[#30363d] text-xs text-[#e6edf3] placeholder-[#7d8590] focus:outline-none focus:border-[#58a6ff]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-[#8b949e] mb-1">
                    Pesan / Kebutuhan Project
                  </label>
                  <textarea
                    rows="4"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Ceritakan sedikit kebutuhan project atau apa yang ingin ditanyakan..."
                    className="w-full px-3 py-1.5 rounded bg-[#0d1117] border border-[#30363d] text-xs text-[#e6edf3] placeholder-[#7d8590] focus:outline-none focus:border-[#58a6ff] resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-md bg-[#238636] hover:bg-[#2ea043] text-white border border-[rgba(240,246,252,0.1)] transition-colors cursor-pointer shadow-sm"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Kirim Pesan</span>
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
