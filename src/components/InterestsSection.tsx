import { INTERESTS } from '@/data/resume';

export default function InterestsSection() {
  return (
    <section
      id="interests"
      className="relative z-[3] mx-auto max-w-6xl px-6 pb-12 pt-20"
    >
      <div className="mb-2 text-center font-mono text-xs uppercase tracking-[0.18em] text-mint">
        BEYOND CODE // PERSONAL
      </div>
      <h2 className="mb-10 bg-gradient-to-r from-white via-slate-100 to-mint bg-clip-text text-center font-display text-3xl font-bold tracking-tight text-transparent sm:text-5xl">
        Interests
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {INTERESTS.map((interest) => (
          <div
            key={interest.label}
            className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-[#0f1624]/80 p-6 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-mint/40"
          >
            <span className="text-2xl" aria-hidden="true">
              {interest.icon}
            </span>
            <h3 className="font-display text-lg font-bold text-slate-50">
              {interest.label}
            </h3>
            <p className="text-sm text-slate-400">{interest.subtitle}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
