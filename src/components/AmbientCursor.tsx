'use client';

import { useEffect, useState } from 'react';

export default function AmbientCursor() {
  const [pos, setPos] = useState({ x: -500, y: -500 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute -left-24 -top-28 h-[460px] w-[460px] rounded-full opacity-20 blur-[120px]"
          style={{ background: '#2dd4bf' }}
        />
        <div
          className="absolute -right-36 top-[10%] h-[460px] w-[460px] rounded-full opacity-20 blur-[120px]"
          style={{ background: '#a855f7' }}
        />
        <div
          className="absolute -bottom-36 left-[30%] h-[380px] w-[380px] rounded-full opacity-15 blur-[120px]"
          style={{ background: '#ec4899' }}
        />
      </div>
      <div
        className="pointer-events-none fixed z-[1] h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-300"
        style={{
          left: pos.x,
          top: pos.y,
          background:
            'radial-gradient(circle, rgba(236,72,153,0.13), rgba(94,234,212,0.06) 45%, transparent 70%)',
        }}
        aria-hidden="true"
      />
    </>
  );
}
