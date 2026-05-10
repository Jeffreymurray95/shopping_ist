import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles, RotateCcw } from 'lucide-react';

export default function FinalSection({ onToast }) {
  const [bursts, setBursts] = useState([]);

  const replay = () => {
    const id = Date.now();
    setBursts((cur) => [...cur, id]);
    setTimeout(() => setBursts((cur) => cur.filter((b) => b !== id)), 2400);
    onToast?.('Replaying the journey…', 'pop');
    setTimeout(() => {
      const el = document.getElementById('hero');
      el?.scrollIntoView({ behavior: 'smooth' });
    }, 350);
  };

  return (
    <section id="final" className="section text-center">
      <motion.div
        className="card relative overflow-hidden p-6 sm:p-10"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10%' }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 opacity-50"
          style={{
            backgroundImage:
              'radial-gradient(ellipse at 20% 0%, rgba(204,0,0,0.18), transparent 60%), radial-gradient(ellipse at 80% 100%, rgba(0,0,0,0.18), transparent 60%)',
          }}
        />

        <span className="pill">10 · Curtain Call</span>
        <h2 className="h-display mt-4">
          <span className="shimmer-text">Class of 2026</span>
        </h2>
        <p className="mt-3 text-base sm:text-lg text-ink/80 max-w-xl mx-auto">
          Built by grit, powered by family, approved by the Wolfpack.
        </p>

        <motion.button
          type="button"
          onClick={replay}
          className="btn-primary mx-auto mt-6 relative"
          whileTap={{ scale: 0.95 }}
          whileHover={{ y: -2 }}
        >
          <RotateCcw className="h-4 w-4" />
          Replay the Journey
        </motion.button>

        <p className="mt-6 font-mono text-[11px] uppercase tracking-widest text-ink/50">
          Tap. Scroll. Howl responsibly. <Sparkles className="inline h-3.5 w-3.5 text-wolfred-600" />
        </p>

        <AnimatePresence>
          {bursts.map((id) => (
            <BigConfetti key={id} />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

function BigConfetti() {
  const pieces = Array.from({ length: 80 }).map((_, i) => i);
  const colors = ['#cc0000', '#7a0202', '#ff5b5b', '#0e0d0e', '#ffd9b3', '#ffffff'];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {pieces.map((i) => {
        const left = (i * 13.7) % 100;
        const delay = (i % 12) * 0.06;
        const duration = 1.6 + (i % 7) * 0.18;
        const size = 6 + (i % 5) * 2;
        return (
          <motion.span
            key={i}
            className="absolute rounded-sm"
            style={{
              left: `${left}%`,
              top: '-10%',
              width: size,
              height: size * 1.4,
              background: colors[i % colors.length],
            }}
            initial={{ y: 0, rotate: 0, opacity: 1 }}
            animate={{ y: '110vh', rotate: 720, opacity: [1, 1, 0] }}
            transition={{ duration, delay, ease: 'easeIn' }}
          />
        );
      })}
    </div>
  );
}
