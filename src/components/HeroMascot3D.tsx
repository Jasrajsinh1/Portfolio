'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { PROFILE } from '@/data/resume';

const MascotCanvas3D = dynamic(() => import('./MascotCanvas3D'), {
  ssr: false,
});

interface HeroMascot3DProps {
  scrollProgress: number;
  onFollowClick: () => void;
}

export default function HeroMascot3D({
  scrollProgress,
  onFollowClick,
}: HeroMascot3DProps) {
  const [roleIdx, setRoleIdx] = useState(0);
  const [roleVisible, setRoleVisible] = useState(true);
  const [modelUrl, setModelUrl] = useState('/models/mascot.glb');

  useEffect(() => {
    fetch('/models/mascot-manifest.json')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.customModel) {
          setModelUrl(data.customModel);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleVisible(false);
      setTimeout(() => {
        setRoleIdx((prev) => (prev + 1) % PROFILE.roles.length);
        setRoleVisible(true);
      }, 220);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  const textFade = Math.max(0, 1 - Math.max(0, scrollProgress - 0.5) * 2.5);
  const textLift = -Math.max(0, scrollProgress - 0.5) * 40;

  const bubbleHead = scrollProgress < 0.16 ? 'Hey there! 👋' : 'Follow me! 👉';
  const bubbleText =
    scrollProgress < 0.16
      ? "Scroll down — I'll lead the way!"
      : 'Come after me to see my career & work!';
  const bubbleOpacity =
    scrollProgress < 0.58 ? 1 : Math.max(0, 1 - (scrollProgress - 0.58) * 4);

  return (
    <section id="top" className="relative z-[2] h-[230vh]">
      <div className="sticky top-0 mx-auto flex h-screen max-w-6xl flex-col items-center justify-center px-6 pb-7 pt-16 text-center">
        {/* Status Pill */}
        <div
          className="mb-2.5 flex items-center justify-center transition-opacity duration-150"
          style={{ opacity: textFade }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-mint/30 bg-mint/10 px-3.5 py-1 font-mono text-xs tracking-wide text-mint">
            <span className="animate-pulse-dot h-2 w-2 rounded-full bg-green-500 shadow-[0_0_10px_#22c55e]" />
            {PROFILE.status}
          </div>
        </div>

        {/* Real 3D .GLB Mascot + Glowing Platform Stage */}
        <div className="relative mb-2 flex h-[325px] w-[320px] items-center justify-center sm:h-[375px] sm:w-[400px]">
          <MascotCanvas3D modelUrl={modelUrl} scrollProgress={scrollProgress} />

          {/* Speech Bubble */}
          <div
            className="pointer-events-none absolute left-1/2 top-[-6px] z-[5] w-max max-w-[225px] -translate-x-1/2 rounded-2xl border border-mint/45 bg-slate-900/90 px-3.5 py-2.5 text-center shadow-[0_12px_32px_rgba(0,0,0,0.5)] transition-opacity duration-200 sm:left-[calc(50%+105px)] sm:top-6 sm:translate-x-0 sm:rounded-bl-sm sm:text-left"
            style={{ opacity: bubbleOpacity }}
          >
            <div className="font-display text-sm font-bold text-mint">{bubbleHead}</div>
            <div className="text-xs leading-snug text-slate-200">{bubbleText}</div>
          </div>
        </div>

        {/* Name & Rotating Role */}
        <div
          className="transition-all duration-150"
          style={{
            opacity: textFade,
            transform: `translateY(${textLift}px)`,
          }}
        >
          <div className="mb-1 font-mono text-xs uppercase tracking-[0.14em] text-mint sm:text-sm">
            Hello! I&apos;m
          </div>
          <h1 className="mb-2.5 bg-gradient-to-b from-white via-slate-100 to-slate-400 bg-clip-text font-display text-4xl font-bold uppercase tracking-tight text-transparent sm:text-6xl">
            {PROFILE.name}
          </h1>
          <div className="mb-4 font-display text-lg font-medium text-slate-400 sm:text-2xl">
            Software Engineer &amp;{' '}
            <strong
              className={`inline-block font-bold text-mint transition-all duration-200 ${
                roleVisible ? 'translate-y-0 opacity-100' : 'translate-y-1.5 opacity-0'
              }`}
            >
              {PROFILE.roles[roleIdx]}
            </strong>
          </div>
          <button
            type="button"
            onClick={onFollowClick}
            className="inline-flex items-center gap-2.5 rounded-full border border-mint/50 px-5 py-2.5 font-display text-sm font-bold text-white shadow-[0_0_26px_rgba(94,234,212,0.16)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_36px_rgba(94,234,212,0.34)]"
            style={{
              background:
                'linear-gradient(135deg, rgba(94,234,212,0.18), rgba(168,85,247,0.22))',
            }}
          >
            Follow me down <span className="animate-bounce-down text-mint">↓</span>
          </button>
        </div>
      </div>

      {/* Bottom Scroll Cue */}
      <div
        className="pointer-events-none fixed bottom-4 left-1/2 z-40 -translate-x-1/2 rounded-full border border-white/10 bg-[#0f1624]/85 px-3 py-1 font-mono text-[11px] text-slate-400 transition-opacity duration-200"
        style={{ opacity: scrollProgress > 0.35 ? 0 : 1 }}
      >
        DRAG TO ROTATE 360° · SCROLL TO SEE HIM TURN &amp; LEAD YOU ↓
      </div>
    </section>
  );
}
