import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, FlaskConical, ArrowDown } from 'lucide-react';
import { graduationTower as heroImg } from '../assets/images';
import { Cap, Confetti } from './FloatingDecor.jsx';

const FLOATERS = Array.from({ length: 14 }).map((_, i) => ({
  id: i,
  x: (i * 73) % 100,
  delay: (i % 5) * 0.4,
  duration: 5 + (i % 4),
  type: i % 2 === 0 ? 'cap' : 'confetti',
}));

export default function Hero({ onToast }) {
  const scrollToGraduate = () => {
    const el = document.getElementById('graduate');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToLab = () => {
    const el = document.getElementById('lab');
    el?.scrollIntoView({ behavior: 'smooth' });
    onToast?.('Welcome to the lab. Touch nothing. Trust everything.', 'fact');
  };

  return (
    <section
      id="hero"
      className="relative isolate overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28"
    >
      {/* hero-only floaters */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {FLOATERS.map((f) => (
          <motion.div
            key={f.id}
            className="absolute"
            style={{ left: `${f.x}%`, top: `-10%` }}
            initial={{ y: 0, rotate: 0, opacity: 0 }}
            animate={{
              y: ['0%', '120vh'],
              rotate: [0, 360],
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: f.duration,
              delay: f.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            {f.type === 'cap' ? (
              <Cap size={22} />
            ) : (
              <Confetti size={10} color={f.id % 3 === 0 ? '#0e0d0e' : '#cc0000'} />
            )}
          </motion.div>
        ))}
      </div>

      <div className="relative mx-auto max-w-screen-md px-5 sm:px-8">
        <motion.span
          className="pill mb-5"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <GraduationCap className="h-3.5 w-3.5" /> Class of 2026
        </motion.span>

        <motion.h1
          className="h-display"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18 }}
        >
          She <span className="shimmer-text">Engineered</span> It{' '}
          <motion.span
            aria-hidden
            className="inline-block"
            animate={{ rotate: [0, 14, -10, 8, 0] }}
            transition={{ repeat: Infinity, duration: 3.6, ease: 'easeInOut' }}
          >
            🎓
          </motion.span>
        </motion.h1>

        <motion.p
          className="mt-3 text-base sm:text-lg text-ink/80 max-w-xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28 }}
        >
          NC State Biomedical Engineering · Class of 2026
        </motion.p>

        {/* Hero image card */}
        <motion.div
          className="relative mt-7 overflow-hidden rounded-[2rem] ring-1 ring-black/10 shadow-pop"
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.36, type: 'spring', stiffness: 90, damping: 18 }}
        >
          <img
            src={heroImg}
            alt="Animated illustration of an NC State graduate near the campus belltower"
            className="block w-full h-auto select-none"
            draggable={false}
          />

          {/* corner sticker */}
          <motion.div
            className="absolute right-3 top-3 sm:right-5 sm:top-5 rotate-6 rounded-2xl bg-white/95 px-3 py-1.5 ring-1 ring-black/10 shadow-soft text-xs sm:text-sm font-bold uppercase tracking-wider text-wolfred-700"
            animate={{ rotate: [6, -3, 6] }}
            transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
          >
            🐾 Wolfpack '26
          </motion.div>

          {/* ECG bar at bottom */}
          <div className="absolute inset-x-0 bottom-0 px-3 pb-3 sm:px-5 sm:pb-5">
            <ECGCard />
          </div>
        </motion.div>

        {/* CTAs */}
        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <motion.button
            type="button"
            onClick={scrollToGraduate}
            className="btn-primary"
            whileTap={{ scale: 0.96 }}
            whileHover={{ y: -2 }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            Start the Graduation Tour
            <ArrowDown className="h-4 w-4" />
          </motion.button>
          <motion.button
            type="button"
            onClick={scrollToLab}
            className="btn-ghost"
            whileTap={{ scale: 0.96 }}
            whileHover={{ y: -2 }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <FlaskConical className="h-4 w-4 text-wolfred-600" />
            Enter the Lab
          </motion.button>
        </div>
      </div>
    </section>
  );
}

function ECGCard() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-ink/85 backdrop-blur px-3 py-2 ring-1 ring-white/10">
      <div className="flex items-center gap-2 text-white">
        <span className="inline-flex h-2 w-2 rounded-full bg-wolfred-500 animate-ping" />
        <span className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-white/80">
          Heartbeat: graduating
        </span>
        <span className="ml-auto font-display text-base sm:text-lg font-bold text-wolfred-300">
          2026
        </span>
      </div>
      <ECGLine />
    </div>
  );
}

function ECGLine() {
  return (
    <svg
      viewBox="0 0 600 60"
      className="mt-1 w-full"
      preserveAspectRatio="none"
      aria-hidden
    >
      <defs>
        <linearGradient id="ecg-grad" x1="0" x2="1">
          <stop offset="0%" stopColor="#ff5b5b" />
          <stop offset="60%" stopColor="#ff8a8a" />
          <stop offset="100%" stopColor="#fff" />
        </linearGradient>
      </defs>
      <motion.path
        d="M0 30 L60 30 L80 30 L95 10 L110 50 L125 18 L140 30 L260 30 L275 8 L290 52 L305 30 L420 30 L435 14 L450 46 L465 30 L600 30"
        fill="none"
        stroke="url(#ecg-grad)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2.8, ease: 'easeInOut', repeat: Infinity, repeatType: 'loop' }}
      />
    </svg>
  );
}
