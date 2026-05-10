import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PawPrint } from 'lucide-react';
import { campusLobby as campusImg } from '../assets/images';

const PAW_POSITIONS = [
  { left: 8, top: 12, rotate: -14, size: 28 },
  { left: 84, top: 22, rotate: 10, size: 22 },
  { left: 18, top: 78, rotate: 22, size: 26 },
  { left: 70, top: 70, rotate: -8, size: 30 },
  { left: 50, top: 6, rotate: 4, size: 20 },
];

export default function WolfpackSection({ onToast }) {
  const [bursts, setBursts] = useState([]);

  const tap = () => {
    const id = Date.now();
    setBursts((cur) => [...cur, id]);
    setTimeout(() => {
      setBursts((cur) => cur.filter((b) => b !== id));
    }, 1800);
    onToast?.('AWOOOOO but academically.', 'pop');
  };

  return (
    <section id="wolfpack" className="section">
      <header className="mb-8 sm:mb-10 text-center">
        <span className="pill">07 · Wolfpack Pride</span>
        <h2 className="h-section mt-3">
          <span className="text-wolfred-600">Wolfpack</span> Forever
        </h2>
        <p className="mt-3 text-ink/80">
          Red, white, black, and a deeply academic howl.
        </p>
      </header>

      <motion.div
        className="card relative overflow-hidden"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10%' }}
      >
        {/* color blocking + paws */}
        <div className="relative grid grid-cols-3 bg-cream">
          <div className="bg-wolfred-600 h-12 sm:h-16" />
          <div className="bg-white h-12 sm:h-16" />
          <div className="bg-ink h-12 sm:h-16" />
          {PAW_POSITIONS.map((p, i) => (
            <motion.span
              key={i}
              aria-hidden
              className="absolute text-wolfred-600/80"
              style={{
                left: `${p.left}%`,
                top: `${p.top}%`,
                transform: `rotate(${p.rotate}deg)`,
              }}
              animate={{ y: [0, -6, 0], rotate: [p.rotate, p.rotate + 6, p.rotate] }}
              transition={{ duration: 4, repeat: Infinity, delay: i * 0.4 }}
            >
              <PawPrint className="h-6 w-6" />
            </motion.span>
          ))}
        </div>

        <div className="relative p-5 sm:p-7">
          {/* Belltower silhouette + class badge */}
          <div className="mb-5 flex items-end gap-4">
            <Belltower />
            <div className="flex-1">
              <div className="font-mono text-[11px] uppercase tracking-widest text-ink/60">
                NC State inspired · campus belltower
              </div>
              <div className="display text-xl sm:text-2xl font-bold leading-tight">
                Where engineering and red bricks make memories.
              </div>
            </div>
            <ClassBadge />
          </div>

          <motion.div
            className="overflow-hidden rounded-2xl ring-1 ring-black/10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <img
              src={campusImg}
              alt="Animated illustration of an NC State inspired campus lobby"
              className="block w-full h-auto"
              draggable={false}
            />
          </motion.div>

          <div className="mt-5 flex flex-col items-center gap-3">
            <motion.button
              type="button"
              onClick={tap}
              className="btn-primary relative overflow-hidden"
              whileTap={{ scale: 0.95 }}
              whileHover={{ y: -2 }}
            >
              <PawPrint className="h-4 w-4" />
              Tap for Wolfpack Energy
            </motion.button>
            <p className="text-center text-sm italic text-ink/70">
              Officially, this is just school spirit. Unofficially: AWOOOO.
            </p>
          </div>

          {/* Confetti bursts */}
          <AnimatePresence>
            {bursts.map((id) => (
              <ConfettiBurst key={id} />
            ))}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}

function Belltower() {
  return (
    <svg viewBox="0 0 64 96" className="h-24 w-12 shrink-0" aria-hidden>
      <rect x="22" y="22" width="20" height="60" rx="2" fill="#cc0000" />
      <rect x="22" y="22" width="20" height="60" fill="url(#brick)" opacity="0.25" />
      <defs>
        <pattern id="brick" width="6" height="4" patternUnits="userSpaceOnUse">
          <rect width="6" height="4" fill="#fff" />
          <rect width="5.5" height="3.5" x="0.25" y="0.25" fill="#cc0000" />
        </pattern>
      </defs>
      <polygon points="22,22 32,8 42,22" fill="#0e0d0e" />
      <rect x="30" y="38" width="4" height="6" fill="#0e0d0e" />
      <rect x="30" y="56" width="4" height="6" fill="#0e0d0e" />
      <rect x="30" y="74" width="4" height="6" fill="#0e0d0e" />
      <rect x="20" y="82" width="24" height="4" fill="#0e0d0e" />
      <rect x="18" y="86" width="28" height="4" fill="#0e0d0e" />
    </svg>
  );
}

function ClassBadge() {
  return (
    <motion.div
      className="grid place-items-center"
      animate={{ rotate: [0, 4, -4, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
    >
      <div className="relative h-20 w-20 sm:h-24 sm:w-24">
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-wolfred-500 to-wolfred-700 shadow-pop ring-4 ring-white" />
        <div className="absolute inset-1 rounded-full ring-2 ring-dashed ring-white/60" />
        <div className="absolute inset-0 grid place-items-center text-center text-white">
          <div className="leading-none">
            <div className="font-mono text-[9px] uppercase tracking-widest">Class of</div>
            <div className="font-display text-2xl sm:text-3xl font-bold">2026</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ConfettiBurst() {
  const pieces = Array.from({ length: 30 }).map((_, i) => i);
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {pieces.map((i) => {
        const angle = (i / pieces.length) * Math.PI * 2;
        const radius = 80 + (i % 5) * 12;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        const colors = ['#cc0000', '#0e0d0e', '#fff8ef', '#7a0202'];
        return (
          <motion.span
            key={i}
            className="absolute left-1/2 top-1/2 h-2 w-2 rounded-sm"
            style={{
              background: colors[i % colors.length],
              border: i % 3 === 0 ? '1px solid rgba(0,0,0,0.2)' : 'none',
            }}
            initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
            animate={{ x, y: y + 60, opacity: 0, rotate: 360 }}
            transition={{ duration: 1.4, ease: 'easeOut' }}
          />
        );
      })}
    </div>
  );
}
