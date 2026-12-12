import { SKILL_GROUPS } from '@/data/resume';

export default function TechStack() {
  return (
    <section id="stack" className="relative z-[3] mx-auto max-w-6xl px-6 pb-12 pt-24">
      <div className="mb-2 text-center font-mono text-xs uppercase tracking-[0.18em] text-mint">
        ENGINEERED STACK // PRODUCTION
      </div>
      <h2 className="mb-12 bg-gradient-to-r from-white via-slate-100 to-mint bg-clip-text text-center font-display text-3xl font-bold tracking-tight text-transparent sm:text-5xl">
        Technologies &amp; Skills
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.title}
            className="rounded-2xl border border-white/10 bg-[#0f1624]/80 p-6 backdrop-blur-md transition-colors hover:border-purple-400/45"
          >
            <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.1em] text-mint">
              {group.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-xs text-slate-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
