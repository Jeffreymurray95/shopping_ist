import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FlaskConical, Cable, ToyBrick, ShieldAlert, Sparkles } from 'lucide-react';
import { labTour as labImg, labLobby as lobbyImg } from '../assets/images';

const HOTSPOTS = [
  {
    id: 'tube',
    label: 'Mystery Tube Zone',
    desc: 'Contains either liquid genius or yesterday’s coffee. We’ll never know.',
    icon: FlaskConical,
    x: 22,
    y: 40,
  },
  {
    id: 'wires',
    label: 'Definitely Important Wires',
    desc: 'If you tug one, the entire prototype unionizes against you.',
    icon: Cable,
    x: 56,
    y: 30,
  },
  {
    id: 'artifact',
    label: 'Senior Design Artifact',
    desc: 'Project board, scotch tape, vibes. 3 credits well-earned.',
    icon: ToyBrick,
    x: 75,
    y: 62,
  },
  {
    id: 'donottouch',
    label: 'Do Not Touch Unless You Understand the Vibes',
    desc: 'It is calibrated. To what, we are legally not allowed to say.',
    icon: ShieldAlert,
    x: 38,
    y: 70,
  },
  {
    id: 'tinydevices',
    label: 'Tiny Devices, Giant Brain Energy',
    desc: 'Biomedical engineering: small chips, enormous emotional baggage.',
    icon: Sparkles,
    x: 62,
    y: 78,
  },
];

export default function LabTour({ onToast }) {
  const [active, setActive] = useState(null);

  const trigger = (h) => {
    setActive((cur) => (cur?.id === h.id ? null : h));
    onToast?.(h.label + ': ' + h.desc, 'fact');
  };

  return (
    <section id="lab" className="section">
      <header className="mb-8 sm:mb-10">
        <span className="pill">04 · Lab Tour</span>
        <h2 className="h-section mt-3">
          Welcome to the <span className="text-wolfred-600">Lab</span>
        </h2>
        <p className="mt-3 text-ink/80">
          This is where wires, tubes, sensors, caffeine, and optimism were all asked to work
          together.
        </p>
      </header>

      <motion.div
        className="card relative overflow-hidden"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10%' }}
      >
        <div className="relative">
          <img
            src={labImg}
            alt="Animated illustration of a biomedical engineering lab interior"
            className="block w-full h-auto"
            draggable={false}
          />
          {/* hotspots: hidden on small screens, shown on sm+ */}
          <div className="hidden sm:block absolute inset-0">
            {HOTSPOTS.map((h) => (
              <motion.button
                key={h.id}
                onClick={() => trigger(h)}
                aria-label={h.label}
                className={`absolute -translate-x-1/2 -translate-y-1/2 grid place-items-center rounded-full ring-2 backdrop-blur transition-all
                  ${
                    active?.id === h.id
                      ? 'bg-wolfred-600 text-white ring-white scale-110 shadow-pop'
                      : 'bg-white/95 text-wolfred-700 ring-wolfred-600 shadow-soft hover:scale-110'
                  }`}
                style={{ left: `${h.x}%`, top: `${h.y}%`, height: 38, width: 38 }}
                whileTap={{ scale: 0.92 }}
              >
                <span
                  aria-hidden
                  className={`absolute inset-0 rounded-full ${
                    active?.id === h.id ? '' : 'animate-ping bg-wolfred-400/40'
                  }`}
                />
                <h.icon className="relative h-4 w-4" />
              </motion.button>
            ))}
          </div>
        </div>

        {/* desktop active panel */}
        <AnimatePresence>
          {active && (
            <motion.div
              key={active.id}
              className="hidden sm:block border-t border-black/5 p-4"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
            >
              <div className="flex items-start gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-2xl bg-wolfred-50 text-wolfred-700 ring-1 ring-wolfred-200">
                  <active.icon className="h-4 w-4" />
                </span>
                <div>
                  <div className="font-display font-bold">{active.label}</div>
                  <div className="text-sm text-ink/70">{active.desc}</div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* mobile-friendly tappable cards */}
      <div className="mt-5 grid gap-3 sm:hidden">
        {HOTSPOTS.map((h, i) => (
          <motion.button
            key={h.id}
            onClick={() => trigger(h)}
            className="card flex items-start gap-3 p-3 text-left"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-wolfred-50 text-wolfred-700 ring-1 ring-wolfred-200">
              <h.icon className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <div className="font-display font-bold">{h.label}</div>
              <div className="text-sm text-ink/70">{h.desc}</div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* secondary lobby image */}
      <motion.figure
        className="card mt-6 overflow-hidden"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10%' }}
      >
        <img
          src={lobbyImg}
          alt="Animated illustration of the biomedical engineering building lobby"
          className="block w-full h-auto"
          draggable={false}
        />
        <figcaption className="px-4 py-3 text-xs text-ink/70 italic">
          The lobby: where every great prototype begins with “okay so hear me out.”
        </figcaption>
      </motion.figure>
    </section>
  );
}
