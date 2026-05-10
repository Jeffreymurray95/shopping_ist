import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import Hero from './components/Hero.jsx';
import GraduateStats from './components/GraduateStats.jsx';
import Timeline from './components/Timeline.jsx';
import LabTour from './components/LabTour.jsx';
import ProjectShowcase from './components/ProjectShowcase.jsx';
import FamilySection from './components/FamilySection.jsx';
import WolfpackSection from './components/WolfpackSection.jsx';
import LectureHall from './components/LectureHall.jsx';
import Guestbook from './components/Guestbook.jsx';
import FinalSection from './components/FinalSection.jsx';
import FloatingDecor from './components/FloatingDecor.jsx';
import SectionNav, { SectionNavMobile } from './components/SectionNav.jsx';
import Toaster, { useToaster } from './components/Toaster.jsx';

const FUN_FACTS = [
  'Fun fact: a heart beats ~115,000 times a day. Yours just sped up reading this.',
  'Fun fact: ECGs measure tiny electrical bursts. Like family group chats, but cleaner.',
  'Fun fact: biomedical engineers basically duct-tape biology to circuits.',
  'Fun fact: lab coats add +10 confidence. Scientifically verified by vibes.',
  'Fun fact: every prototype goes through a "why is it smoking" phase. It is fine.',
  'Fun fact: caffeine is a known performance-enhancer for senior design.',
];

export default function App() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 22,
    mass: 0.4,
  });

  const toaster = useToaster();

  // Toss a random fun fact every ~25s, capped to a few per session
  useEffect(() => {
    let count = 0;
    const id = setInterval(() => {
      if (count >= 3) return clearInterval(id);
      const msg = FUN_FACTS[Math.floor(Math.random() * FUN_FACTS.length)];
      toaster.push(msg, 'fact');
      count += 1;
    }, 28000);
    return () => clearInterval(id);
  }, [toaster]);

  return (
    <div className="relative min-h-screen overflow-x-clip">
      {/* progress bar */}
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="origin-left fixed left-0 right-0 top-0 z-50 h-1 bg-gradient-to-r from-wolfred-500 via-wolfred-600 to-ink"
      />

      <FloatingDecor />
      <SectionNav />
      <SectionNavMobile />

      <main>
        <Hero onToast={toaster.push} />
        <GraduateStats />
        <Timeline />
        <LabTour onToast={toaster.push} />
        <ProjectShowcase onToast={toaster.push} />
        <FamilySection />
        <WolfpackSection onToast={toaster.push} />
        <LectureHall />
        <Guestbook />
        <FinalSection onToast={toaster.push} />
      </main>

      <footer className="px-6 pb-10 pt-4 text-center text-xs text-ink/60">
        Made with grit, glitter, and questionable amounts of caffeine ·{' '}
        <span className="text-wolfred-700 font-semibold">Class of 2026</span>
      </footer>

      <Toaster items={toaster.items} onDismiss={toaster.dismiss} />
    </div>
  );
}
