'use client';

import { useEffect, useState } from 'react';
import AmbientCursor from '@/components/AmbientCursor';
import CareerTimeline from '@/components/CareerTimeline';
import ContactSection from '@/components/ContactSection';
import HeroMascot3D from '@/components/HeroMascot3D';
import InterestsSection from '@/components/InterestsSection';
import Navbar from '@/components/Navbar';
import ProjectsShowcase from '@/components/ProjectsShowcase';
import TechStack from '@/components/TechStack';

export default function HomePage() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const heroEl = document.getElementById('top');
      if (!heroEl) return;
      const rect = heroEl.getBoundingClientRect();
      const maxScroll = heroEl.offsetHeight - window.innerHeight;
      const scrolled = Math.min(maxScroll, Math.max(0, -rect.top));
      setScrollProgress(maxScroll > 0 ? scrolled / maxScroll : 0);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleFollowClick = () => {
    document.getElementById('career')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="relative min-h-screen bg-[#0a0e17] text-slate-50">
      <AmbientCursor />
      <Navbar />
      <HeroMascot3D
        scrollProgress={scrollProgress}
        onFollowClick={handleFollowClick}
      />
      <CareerTimeline visible={scrollProgress > 0.62} />
      <ProjectsShowcase />
      <TechStack />
      <InterestsSection />
      <ContactSection />
    </main>
  );
}
