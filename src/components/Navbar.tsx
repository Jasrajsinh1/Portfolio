'use client';

import { PROFILE } from '@/data/resume';

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0a0e17]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3.5">
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-wider text-slate-50"
        >
          <span className="text-mint">JJ</span>.DEV
          <span className="sr-only"> — {PROFILE.name}</span>
        </a>
        <nav className="hidden items-center gap-7 sm:flex">
          {[
            { label: 'Home', href: '#top' },
            { label: 'Career', href: '#career' },
            { label: 'Projects', href: '#projects' },
            { label: 'Stack', href: '#stack' },
            { label: 'Contact', href: '#contact' },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs uppercase tracking-[0.14em] text-slate-400 transition-colors hover:text-mint"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
