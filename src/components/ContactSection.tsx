'use client';

import { FormEvent, useState } from 'react';
import { PROFILE } from '@/data/resume';

const TOPICS = [
  { label: '💼 Hiring / Opportunity', value: 'Hiring / Opportunity' },
  { label: '🚀 Backend / AI Project', value: 'Backend / AI Collaboration' },
  { label: '☕ Quick Chat', value: 'Quick Chat' },
];

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Hiring / Opportunity');
  const [message, setMessage] = useState('');
  const [toast, setToast] = useState('');

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2200);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const body = `Hi Jasrajsinh,\n\nFrom: ${name.trim()} (${email.trim()})\n\n${message.trim()}`;
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject.trim()
    )}&body=${encodeURIComponent(body)}`;
    showToast('Opening your email client...');
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    showToast(`Copied: ${PROFILE.email}`);
  };

  return (
    <section
      id="contact"
      className="relative z-[3] mx-auto max-w-6xl px-6 pb-20 pt-24"
    >
      <div className="mb-2 text-center font-mono text-xs uppercase tracking-[0.18em] text-mint">
        GET IN TOUCH // LET&apos;S CONNECT
      </div>
      <h2 className="mb-12 bg-gradient-to-r from-white via-slate-100 to-mint bg-clip-text text-center font-display text-3xl font-bold tracking-tight text-transparent sm:text-5xl">
        Let&apos;s build something reliable
      </h2>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Direct Message Form */}
        <div className="rounded-2xl border border-white/10 bg-[#0f1624]/80 p-7 backdrop-blur-md">
          <div className="mb-4 flex flex-wrap gap-2">
            {TOPICS.map((t) => (
              <button
                key={t.value}
                type="button"
                onClick={() => setSubject(t.value)}
                className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                  subject === t.value
                    ? 'border-mint bg-mint/10 text-mint'
                    : 'border-white/10 bg-white/5 text-slate-400 hover:border-mint/50 hover:text-mint'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name"
              required
              className="w-full rounded-xl border border-white/10 bg-[#0a0e17]/80 px-3.5 py-3 text-sm text-slate-100 outline-none focus:border-mint"
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your Email"
              required
              className="w-full rounded-xl border border-white/10 bg-[#0a0e17]/80 px-3.5 py-3 text-sm text-slate-100 outline-none focus:border-mint"
            />
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Subject / Topic"
              required
              className="w-full rounded-xl border border-white/10 bg-[#0a0e17]/80 px-3.5 py-3 text-sm text-slate-100 outline-none focus:border-mint"
            />
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about the role, architecture challenge, or project..."
              required
              className="w-full rounded-xl border border-white/10 bg-[#0a0e17]/80 px-3.5 py-3 text-sm text-slate-100 outline-none focus:border-mint"
            />
            <button
              type="submit"
              className="w-full rounded-xl py-3.5 font-display text-sm font-bold text-[#061210] transition-all hover:-translate-y-0.5 hover:opacity-95"
              style={{
                background: 'linear-gradient(90deg, #a855f7, #2dd4bf)',
              }}
            >
              Send Direct Email →
            </button>
          </form>
        </div>

        {/* Direct Channels */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0f1624]/80 p-7 backdrop-blur-md">
          <div>
            <h3 className="mb-3.5 font-display text-xl font-bold text-slate-50">
              Direct Channels
            </h3>
            <div className="mb-2.5 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-3 text-sm">
              <span>📧 {PROFILE.email}</span>
              <button
                type="button"
                onClick={copyEmail}
                className="rounded-full border border-mint/35 bg-mint/10 px-2.5 py-1 font-mono text-xs text-mint hover:bg-mint/20"
              >
                Copy
              </button>
            </div>
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
              className="mb-2.5 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-3 text-sm transition-colors hover:border-mint/45"
            >
              <span>📞 {PROFILE.phone}</span>
              <span className="text-mint">Call ↗</span>
            </a>
            <div className="mb-3 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-3 text-sm">
              <span>📍 {PROFILE.location}</span>
              <span className="text-slate-400">{PROFILE.timezone}</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-3 text-sm transition-colors hover:border-mint/45"
              >
                <span>LinkedIn</span>
                <span className="text-mint">↗</span>
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-3 text-sm transition-colors hover:border-mint/45"
              >
                <span>GitHub</span>
                <span className="text-mint">↗</span>
              </a>
            </div>
          </div>

          <div className="mt-5 border-t border-white/10 pt-4 text-xs text-slate-400">
            <strong className="text-mint">Education:</strong>{' '}
            {PROFILE.educationSummary}
          </div>
        </div>
      </div>

      {/* Toast */}
      <div
        className={`pointer-events-none fixed bottom-6 right-6 z-50 rounded-xl border border-mint bg-slate-900 px-4 py-2.5 font-mono text-xs text-mint transition-all duration-200 ${
          toast ? 'translate-y-0 opacity-100' : 'translate-y-2.5 opacity-0'
        }`}
      >
        {toast}
      </div>
    </section>
  );
}
