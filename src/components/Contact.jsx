import React, { useRef, useState } from 'react';
import { userProfile } from '../data/experienceData';
import { CheckMarkIcon, CopyIcon, ExternalCueIcon, GithubIcon, LinkedinIcon } from './Icons';
import ScrollReveal from './ScrollReveal';

const TOPICS = [
  'Backend & REST API',
  'Sistem Web Laravel / Fullstack',
  'Maintenance & Refactor Sistem',
  'Kolaborasi / Diskusi Teknis'
];

export default function Contact({ onCopyEmail }) {
  const [copied, setCopied] = useState(false);
  const [topic, setTopic] = useState(TOPICS[0]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);

  const handleCopy = () => {
    if (onCopyEmail) onCopyEmail(userProfile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = 'Nama wajib diisi terlebih dahulu.';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Alamat email wajib diisi.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Format email belum valid (contoh: nama@domain.com).';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Tuliskan pesan singkat minimal 10 karakter agar konteksnya jelas.';
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      if (nextErrors.name) {
        nameRef.current?.focus();
      } else if (nextErrors.email) {
        emailRef.current?.focus();
      } else if (nextErrors.message) {
        messageRef.current?.focus();
      }
      return;
    }

    const subject = encodeURIComponent(`[${topic}] Pesan dari ${formData.name.trim()}`);
    const body = encodeURIComponent(
      `Topik: ${topic}\nNama: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\nPesan:\n${formData.message.trim()}`
    );
    window.location.href = `mailto:${userProfile.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const errorCount = Object.keys(errors).length;

  return (
    <section
      id="contact"
      className="py-12 sm:py-16 lg:py-24"
      style={{ backgroundColor: 'var(--bg-canvas)' }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <ScrollReveal>
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-mono font-semibold" style={{ color: 'var(--accent)' }}>
              CONTACT.CHANNEL
            </p>
            <h2 className="heading-section font-extrabold" style={{ color: 'var(--text-primary)' }}>
              Kontak &amp; Diskusi Project
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Jika Anda membutuhkan bantuan membangun logika backend, merancang REST API, atau berdiskusi seputar kolaborasi teknis, silakan hubungi saya lewat kanal di bawah ini.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={90}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Direct Links */}
          <div
            className="lg:col-span-5 min-w-0 rounded-xl border p-5 space-y-5"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)'
            }}
          >
            <div className="space-y-2">
              <div className="text-xs font-mono font-semibold" style={{ color: 'var(--text-muted)' }}>
                Email Langsung
              </div>
              <div
                className="p-2.5 rounded-lg border flex items-center justify-between gap-2"
                style={{
                  backgroundColor: 'var(--bg-recessed)',
                  borderColor: 'var(--border-subtle)'
                }}
              >
                <span className="text-xs font-mono truncate pl-1" style={{ color: 'var(--text-primary)' }}>
                  {userProfile.email}
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="min-h-[44px] px-3 rounded-md border text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 transition-colors"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-control)',
                    color: copied ? 'var(--status-ok)' : 'var(--text-primary)'
                  }}
                >
                  {copied ? (
                    <>
                      <CheckMarkIcon className="w-3.5 h-3.5" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <CopyIcon className="w-3.5 h-3.5" />
                      <span>Salin</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-2.5 pt-3 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
              <div className="text-xs font-mono font-semibold" style={{ color: 'var(--text-muted)' }}>
                Tautan Profil
              </div>

              <a
                href={userProfile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-3.5 py-2.5 rounded-lg border flex items-center justify-between text-xs font-medium transition-colors"
                style={{
                  backgroundColor: 'var(--bg-recessed)',
                  borderColor: 'var(--border-control)',
                  color: 'var(--text-primary)'
                }}
              >
                <span className="inline-flex items-center gap-2.5">
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub (@{userProfile.username})</span>
                </span>
                <ExternalCueIcon className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
              </a>

              <a
                href={userProfile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-3.5 py-2.5 rounded-lg border flex items-center justify-between text-xs font-medium transition-colors"
                style={{
                  backgroundColor: 'var(--bg-recessed)',
                  borderColor: 'var(--border-control)',
                  color: 'var(--text-primary)'
                }}
              >
                <span className="inline-flex items-center gap-2.5">
                  <LinkedinIcon className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                  <span>LinkedIn ({userProfile.name})</span>
                </span>
                <ExternalCueIcon className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
              </a>
            </div>

            <div
              className="pt-3 border-t text-xs space-y-1"
              style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
            >
              <div className="font-mono">Lokasi: {userProfile.location}</div>
              <div>{userProfile.statusText}</div>
            </div>
          </div>

          {/* Right Column: Accessible Form */}
          <div
            className="lg:col-span-7 min-w-0 rounded-xl border p-5 sm:p-6 space-y-5"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-control)'
            }}
          >
            <div className="space-y-1">
              <h3 className="text-sm sm:text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                Kirim Ringkasan Kebutuhan
              </h3>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                Formulir ini akan menyusun draft pesan dan membukanya di aplikasi email Anda.
              </p>
            </div>

            {errorCount > 0 && (
              <div
                role="alert"
                className="p-3 rounded-lg border text-xs font-medium"
                style={{
                  backgroundColor: 'var(--status-err-soft)',
                  borderColor: 'var(--status-err)',
                  color: 'var(--status-err)'
                }}
              >
                Terdapat {errorCount} kolom yang perlu dilengkapi sebelum pesan bisa dibuka.
              </div>
            )}

            {submitted && (
              <div
                role="status"
                aria-live="polite"
                className="p-3 rounded-lg border text-xs font-medium flex items-center gap-2"
                style={{
                  backgroundColor: 'var(--status-ok-soft)',
                  borderColor: 'var(--status-ok)',
                  color: 'var(--status-ok)'
                }}
              >
                <CheckMarkIcon className="w-4 h-4 shrink-0" />
                <span>Aplikasi email dibuka dengan draft pesan Anda. Terima kasih sudah menghubungi saya.</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Topic selector */}
              <fieldset className="space-y-2">
                <legend className="text-xs font-mono font-semibold" style={{ color: 'var(--text-secondary)' }}>
                  Topik Pembahasan
                </legend>
                <div className="flex flex-wrap gap-2">
                  {TOPICS.map((item) => {
                    const selected = topic === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTopic(item)}
                        aria-pressed={selected}
                        className="min-h-[44px] px-3 py-1.5 rounded-md border text-xs font-medium transition-colors"
                        style={{
                          backgroundColor: selected ? 'var(--accent-soft)' : 'var(--bg-recessed)',
                          borderColor: selected ? 'var(--border-accent)' : 'var(--border-control)',
                          color: selected ? 'var(--accent)' : 'var(--text-secondary)'
                        }}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono font-semibold"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Nama Lengkap
                  </label>
                  <input
                    ref={nameRef}
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Nama lengkap Anda"
                    className="w-full min-h-[44px] px-3 py-2 rounded-md border text-sm"
                    style={{
                      backgroundColor: 'var(--bg-recessed)',
                      borderColor: errors.name ? 'var(--status-err)' : 'var(--border-control)',
                      color: 'var(--text-primary)'
                    }}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="text-xs font-medium"
                      style={{ color: 'var(--status-err)' }}
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-mono font-semibold"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Alamat Email
                  </label>
                  <input
                    ref={emailRef}
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="email@contoh.com"
                    className="w-full min-h-[44px] px-3 py-2 rounded-md border text-sm"
                    style={{
                      backgroundColor: 'var(--bg-recessed)',
                      borderColor: errors.email ? 'var(--status-err)' : 'var(--border-control)',
                      color: 'var(--text-primary)'
                    }}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="text-xs font-medium"
                      style={{ color: 'var(--status-err)' }}
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-mono font-semibold"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Pesan atau Kebutuhan Teknis
                </label>
                <textarea
                  ref={messageRef}
                  id="contact-message"
                  rows="4"
                  required
                  value={formData.message}
                  onChange={(e) => {
                    setFormData({ ...formData, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: undefined });
                  }}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Jelaskan kebutuhan backend, API, atau alur sistem yang ingin Anda diskusikan..."
                  className="w-full px-3 py-2.5 rounded-md border text-sm resize-y"
                  style={{
                    backgroundColor: 'var(--bg-recessed)',
                    borderColor: errors.message ? 'var(--status-err)' : 'var(--border-control)',
                    color: 'var(--text-primary)'
                  }}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="text-xs font-medium"
                    style={{ color: 'var(--status-err)' }}
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="min-h-[44px] px-5 py-2.5 rounded-md text-xs sm:text-sm font-semibold inline-flex items-center justify-center transition-opacity hover:opacity-90 active:opacity-80"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-contrast)'
                }}
              >
                Buka Draft Email
              </button>
            </form>
          </div>
        </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
