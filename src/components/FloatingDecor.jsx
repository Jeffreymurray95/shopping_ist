import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

// Tiny SVG glyphs reused across the page
const Cap = ({ size = 28 }) => (
  <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden>
    <path d="M4 26 L32 14 L60 26 L32 38 Z" fill="#0e0d0e" />
    <path d="M14 30 v10 c0 4 8 8 18 8 s18-4 18-8 v-10" fill="#cc0000" />
    <circle cx="56" cy="28" r="2.5" fill="#cc0000" />
    <path d="M56 28 v10" stroke="#cc0000" strokeWidth="2" />
    <circle cx="56" cy="42" r="3" fill="#cc0000" />
  </svg>
);

const Confetti = ({ size = 10, color = '#cc0000' }) => (
  <svg viewBox="0 0 10 14" width={size} height={size * 1.4} aria-hidden>
    <rect width="10" height="14" rx="2" fill={color} />
  </svg>
);

const Molecule = ({ size = 36 }) => (
  <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden>
    <line x1="14" y1="20" x2="32" y2="32" stroke="#cc0000" strokeWidth="2" />
    <line x1="32" y1="32" x2="50" y2="20" stroke="#cc0000" strokeWidth="2" />
    <line x1="32" y1="32" x2="32" y2="52" stroke="#cc0000" strokeWidth="2" />
    <circle cx="14" cy="20" r="5" fill="#0e0d0e" />
    <circle cx="50" cy="20" r="5" fill="#0e0d0e" />
    <circle cx="32" cy="32" r="6" fill="#cc0000" />
    <circle cx="32" cy="52" r="5" fill="#0e0d0e" />
  </svg>
);

const Tube = ({ size = 24 }) => (
  <svg viewBox="0 0 24 48" width={size * 0.5} height={size} aria-hidden>
    <rect x="6" y="2" width="12" height="36" rx="2" fill="#fff" stroke="#0e0d0e" strokeWidth="2" />
    <rect x="6" y="22" width="12" height="16" fill="#cc0000" />
    <rect x="4" y="38" width="16" height="6" rx="2" fill="#0e0d0e" />
    <circle cx="12" cy="18" r="1.5" fill="#fff" />
    <circle cx="14" cy="28" r="1.2" fill="#fff" />
  </svg>
);

const COLORS = ['#cc0000', '#7a0202', '#ff5b5b', '#0e0d0e', '#fff'];

function rng(seed) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

export default function FloatingDecor() {
  // Deterministic positions so SSR / re-render match
  const items = useMemo(() => {
    const r = rng(42);
    return Array.from({ length: 22 }).map((_, i) => ({
      id: i,
      type: i % 4,
      left: r() * 100,
      top: r() * 100,
      delay: r() * 4,
      duration: 5 + r() * 5,
      size: 18 + r() * 28,
      color: COLORS[Math.floor(r() * COLORS.length)],
      rot: r() * 360,
    }));
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {items.map((it) => {
        const Glyph =
          it.type === 0
            ? Cap
            : it.type === 1
              ? Molecule
              : it.type === 2
                ? Tube
                : null;
        return (
          <motion.div
            key={it.id}
            className="absolute opacity-50 will-change-transform"
            style={{ left: `${it.left}%`, top: `${it.top}%` }}
            initial={{ y: 0, rotate: it.rot }}
            animate={{
              y: [0, -18, 0],
              rotate: [it.rot, it.rot + 12, it.rot],
            }}
            transition={{
              duration: it.duration,
              delay: it.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            {Glyph ? (
              <Glyph size={it.size} />
            ) : (
              <Confetti size={it.size * 0.4} color={it.color} />
            )}
          </motion.div>
        );
      })}
    </div>
  );
}

export { Cap, Confetti, Molecule, Tube };
