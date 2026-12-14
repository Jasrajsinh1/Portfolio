'use client';

import { PointerEvent, useRef, useState } from 'react';
import { PROJECTS } from '@/data/resume';

const SWIPE_THRESHOLD_PX = 50;

export default function ProjectsShowcase() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isGridMode, setIsGridMode] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const startXRef = useRef<number | null>(null);
  const startYRef = useRef<number | null>(null);
  const activePointerIdRef = useRef<number | null>(null);

  const prev = () =>
    setCurrentSlide((c) => (c - 1 + PROJECTS.length) % PROJECTS.length);
  const next = () => setCurrentSlide((c) => (c + 1) % PROJECTS.length);

  const resetDrag = () => {
    startXRef.current = null;
    startYRef.current = null;
    activePointerIdRef.current = null;
    setIsDragging(false);
    setDragOffset(0);
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (isGridMode) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    startXRef.current = e.clientX;
    startYRef.current = e.clientY;
    activePointerIdRef.current = e.pointerId;
    setIsDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging || isGridMode || startXRef.current === null || startYRef.current === null) {
      return;
    }
    const dx = e.clientX - startXRef.current;
    const dy = e.clientY - startYRef.current;
    // Allow normal vertical page scrolling if the gesture is mostly vertical
    if (Math.abs(dy) > Math.abs(dx) && Math.abs(dx) < 14) {
      return;
    }
    setDragOffset(dx);
  };

  const finishSwipe = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging || isGridMode || startXRef.current === null) {
      resetDrag();
      return;
    }
    const dx = e.clientX - startXRef.current;
    if (
      activePointerIdRef.current !== null &&
      e.currentTarget.hasPointerCapture?.(activePointerIdRef.current)
    ) {
      e.currentTarget.releasePointerCapture?.(activePointerIdRef.current);
    }
    if (dx <= -SWIPE_THRESHOLD_PX) {
      next();
    } else if (dx >= SWIPE_THRESHOLD_PX) {
      prev();
    }
    resetDrag();
  };

  return (
    <section id="projects" className="relative z-[3] mx-auto max-w-6xl px-6 pb-12 pt-24">
      <div className="mb-2 text-center font-mono text-xs uppercase tracking-[0.18em] text-mint">
        PORTFOLIO SHOWCASE // NON-OVERLAPPING PROJECTS
      </div>
      <h2 className="mb-12 bg-gradient-to-r from-white via-slate-100 to-mint bg-clip-text text-center font-display text-3xl font-bold tracking-tight text-transparent sm:text-5xl">
        Featured Systems &amp; Projects
      </h2>

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div
          className={`flex items-center gap-2.5 ${
            isGridMode ? 'invisible' : 'visible'
          }`}
        >
          <button
            type="button"
            onClick={prev}
            aria-label="Previous project"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#0f1624]/80 text-lg text-slate-100 transition-all hover:border-mint hover:text-mint hover:shadow-[0_0_18px_rgba(94,234,212,0.25)]"
          >
            ←
          </button>
          <span className="font-mono text-sm text-slate-400">
            {String(currentSlide + 1).padStart(2, '0')} /{' '}
            {String(PROJECTS.length).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={next}
            aria-label="Next project"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#0f1624]/80 text-lg text-slate-100 transition-all hover:border-mint hover:text-mint hover:shadow-[0_0_18px_rgba(94,234,212,0.25)]"
          >
            →
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            resetDrag();
            setIsGridMode((g) => !g);
          }}
          className="rounded-full border border-mint/35 bg-mint/10 px-4 py-2 font-mono text-xs text-mint transition-colors hover:bg-mint/20"
        >
          {isGridMode ? 'Switch to Carousel View' : `View All ${PROJECTS.length} Projects`}
        </button>
      </div>

      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishSwipe}
        onPointerCancel={resetDrag}
        onKeyDown={(e) => {
          if (isGridMode) return;
          if (e.key === 'ArrowLeft') prev();
          if (e.key === 'ArrowRight') next();
        }}
        tabIndex={isGridMode ? undefined : 0}
        aria-roledescription={isGridMode ? undefined : 'carousel'}
        className={`grid gap-5 outline-none ${
          isGridMode
            ? 'grid-cols-1 md:grid-cols-2'
            : 'grid-cols-1 touch-pan-y select-none cursor-grab active:cursor-grabbing'
        }`}
        style={
          !isGridMode
            ? {
                transform: `translateX(${dragOffset}px)`,
                transition: isDragging ? 'none' : 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
              }
            : undefined
        }
      >
        {PROJECTS.map((project, idx) => {
          if (!isGridMode && idx !== currentSlide) return null;
          return (
            <article
              key={project.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#0f1624]/80 p-7 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-mint/40"
            >
              <div>
                <div className="mb-1.5 font-mono text-xs uppercase tracking-[0.12em] text-mint">
                  {project.domain}
                </div>
                <h3 className="mb-3 font-display text-2xl font-bold text-slate-50">
                  {project.title}
                </h3>
                <div className="mb-3.5 rounded-xl border border-mint/25 bg-mint/10 px-4 py-3 text-sm text-slate-200">
                  <strong className="text-mint">Production Impact:</strong>{' '}
                  {project.impact}
                </div>
                <ul className="flex list-disc flex-col gap-2 pl-5 text-sm leading-relaxed text-slate-400">
                  {project.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-xs text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>

      {!isGridMode && (
        <div
          className="mt-5 flex flex-col items-center gap-2.5"
          aria-label="Project slide pagination"
        >
          <div className="flex justify-center gap-2">
            {PROJECTS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all ${
                  idx === currentSlide
                    ? 'w-7 bg-mint'
                    : 'w-2.5 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>
          <span className="font-mono text-[11px] text-slate-500">
            Swipe or drag left / right to browse projects
          </span>
        </div>
      )}
    </section>
  );
}
