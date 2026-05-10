import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const SECTIONS = [
  { id: 'hero', label: 'Start' },
  { id: 'graduate', label: 'Grad' },
  { id: 'timeline', label: 'Road' },
  { id: 'lab', label: 'Lab' },
  { id: 'project', label: 'Build' },
  { id: 'family', label: 'Fam' },
  { id: 'wolfpack', label: 'Pack' },
  { id: 'lecture', label: 'Last' },
  { id: 'guestbook', label: 'Note' },
  { id: 'final', label: '2026' },
];

export default function SectionNav() {
  const [active, setActive] = useState('hero');

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: [0.1, 0.3, 0.6] }
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <nav
      aria-label="Section navigation"
      className="fixed right-2 top-1/2 z-40 -translate-y-1/2 hidden sm:flex flex-col gap-2"
    >
      {SECTIONS.map((s) => (
        <a
          key={s.id}
          href={`#${s.id}`}
          aria-label={`Jump to ${s.label}`}
          className="group relative flex items-center"
        >
          <span
            className={`block h-2 w-2 rounded-full transition-all duration-300 ring-1 ring-black/10 ${
              active === s.id
                ? 'bg-wolfred-600 scale-125 shadow-soft'
                : 'bg-white hover:bg-wolfred-200'
            }`}
          />
          <span className="pointer-events-none absolute right-5 whitespace-nowrap rounded-full bg-ink/90 px-2 py-0.5 text-[10px] uppercase tracking-wider text-white opacity-0 group-hover:opacity-100 transition">
            {s.label}
          </span>
        </a>
      ))}
    </nav>
  );
}

// Mobile bottom bar version
export function SectionNavMobile() {
  const [active, setActive] = useState('hero');
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { threshold: [0.3, 0.6] }
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const idx = Math.max(0, SECTIONS.findIndex((s) => s.id === active));
  const pct = (idx / (SECTIONS.length - 1)) * 100;

  return (
    <div className="sm:hidden fixed bottom-3 left-3 right-3 z-40 rounded-full bg-white/95 backdrop-blur ring-1 ring-black/10 shadow-pop px-3 py-2 flex items-center gap-2">
      <span className="text-[11px] font-bold text-wolfred-700 uppercase tracking-wider">
        {SECTIONS[idx]?.label}
      </span>
      <div className="relative flex-1 h-1.5 rounded-full bg-wolfred-100">
        <motion.div
          className="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-wolfred-500 to-wolfred-700"
          animate={{ width: `${pct}%` }}
          transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        />
      </div>
      <span className="text-[10px] text-ink/60 font-mono">
        {idx + 1}/{SECTIONS.length}
      </span>
    </div>
  );
}
