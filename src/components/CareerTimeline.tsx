'use client';

import { useEffect, useRef, useState } from 'react';
import { CAREER_TIMELINE } from '@/data/resume';

interface CareerTimelineProps {
  visible: boolean;
}

export default function CareerTimeline({ visible }: CareerTimelineProps) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [progressPct, setProgressPct] = useState(0);
  const [filledDots, setFilledDots] = useState<boolean[]>(() =>
    CAREER_TIMELINE.map(() => false)
  );

  useEffect(() => {
    const updateProgress = () => {
      if (!timelineRef.current) return;
      const rect = timelineRef.current.getBoundingClientRect();
      const viewMid = window.innerHeight * 0.62;
      const trackTop = rect.top + 36;
      const trackHeight = Math.max(1, rect.height - 68);
      const pct = Math.min(
        100,
        Math.max(0, ((viewMid - trackTop) / trackHeight) * 100)
      );
      setProgressPct(pct);

      const reachedY = trackTop + (pct / 100) * trackHeight;
      const nextFilled = CAREER_TIMELINE.map((_, idx) => {
        const card = cardRefs.current[idx];
        if (!card) return false;
        const dotCenterY = card.getBoundingClientRect().top + 36;
        return reachedY >= dotCenterY - 2;
      });
      setFilledDots((prev) =>
        prev.length === nextFilled.length &&
        prev.every((val, i) => val === nextFilled[i])
          ? prev
          : nextFilled
      );
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    updateProgress();
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  return (
    <section
      id="career"
      className={`relative z-[3] mx-auto max-w-6xl px-6 pb-12 pt-24 transition-all duration-500 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-9 opacity-0'
      }`}
    >
      <div className="mb-2 text-center font-mono text-xs uppercase tracking-[0.18em] text-mint">
        EXPERIENCE &amp; EDUCATION // MY JOURNEY
      </div>
      <h2 className="mb-12 bg-gradient-to-r from-white via-slate-100 to-mint bg-clip-text text-center font-display text-3xl font-bold tracking-tight text-transparent sm:text-5xl">
        My career &amp; qualifications
      </h2>

      <div ref={timelineRef} className="relative flex flex-col gap-8 pl-10">
        {/* Track & Live Scroll Progress Line (starts at center of first circle, centered at x=12px) */}
        <div className="absolute bottom-8 left-[12px] top-[36px] z-0 w-[2px] -translate-x-1/2 rounded-full bg-white/10">
          <div
            className="relative w-full rounded-full transition-[height] duration-100"
            style={{
              height: `${progressPct}%`,
              background: 'linear-gradient(180deg, #5eead4, #a855f7)',
              boxShadow: '0 0 14px rgba(94, 234, 212, 0.7)',
            }}
          >
            <div className="absolute left-1/2 top-full h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-mint shadow-[0_0_18px_4px_rgba(94,234,212,0.8)]" />
          </div>
        </div>

        {CAREER_TIMELINE.map((item, idx) => {
          const isFilled = filledDots[idx];
          return (
            <article
              key={`${item.role}-${item.period}`}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className="relative grid grid-cols-1 items-start gap-6 rounded-2xl border border-white/10 bg-[#0f1624]/80 p-7 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-mint/40 md:grid-cols-[1fr_auto]"
            >
              <span
                className={`absolute -left-[29px] top-[36px] z-10 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-all duration-300 ${
                  isFilled
                    ? 'scale-110 border-mint bg-mint shadow-[0_0_16px_rgba(94,234,212,0.9)]'
                    : 'border-mint/70 bg-[#0a0e17] shadow-[0_0_12px_rgba(94,234,212,0.35)]'
                }`}
              />
              <div>
                <span className="mb-2.5 inline-block rounded-full border border-mint/25 bg-mint/10 px-2.5 py-0.5 font-mono text-[11px] text-mint">
                  {item.badge}
                </span>
                <h3 className="mb-1 font-display text-xl font-bold text-slate-50 sm:text-2xl">
                  {item.role}
                </h3>
                <div className="mb-3 text-sm font-semibold text-mint">
                  {item.organization}
                </div>
                <p className="mb-4 text-sm leading-relaxed text-slate-400 sm:text-[15px]">
                  {item.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {item.highlights.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-xs text-slate-300"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
              <div className="font-display text-xl font-bold tracking-tight text-slate-400/40 md:text-right md:text-3xl">
                {item.period}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
