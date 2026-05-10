import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate } from 'framer-motion';
import { Heart } from 'lucide-react';
import { familyCelebration as familyImg } from '../assets/images';

const PETALS = Array.from({ length: 16 }).map((_, i) => ({
  id: i,
  left: (i * 37) % 100,
  delay: (i % 6) * 0.5,
  duration: 6 + (i % 4),
}));

export default function FamilySection() {
  return (
    <section id="family" className="section">
      <header className="mb-8 sm:mb-10 text-center">
        <span className="pill">06 · The Support Team</span>
        <h2 className="h-section mt-3">
          The <span className="text-wolfred-600">Support Team</span>
        </h2>
        <p className="mt-3 text-ink/80">
          Behind every graduate is a family pretending they understood the project, cheering
          anyway, and providing snacks, rides, emotional support, and occasional tech support
          requests.
        </p>
      </header>

      <div className="relative">
        <motion.figure
          className="card overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
        >
          <div className="relative">
            <img
              src={familyImg}
              alt="Animated illustration of the graduate celebrating with family"
              className="block w-full h-auto"
              draggable={false}
            />
            {/* floating petals */}
            <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
              {PETALS.map((p) => (
                <motion.span
                  key={p.id}
                  className="absolute text-wolfred-500"
                  style={{ left: `${p.left}%`, top: '-10%' }}
                  initial={{ y: 0, rotate: 0, opacity: 0 }}
                  animate={{
                    y: ['0%', '120%'],
                    rotate: [0, 360],
                    opacity: [0, 1, 1, 0],
                  }}
                  transition={{
                    duration: p.duration,
                    delay: p.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  ❀
                </motion.span>
              ))}
            </div>
          </div>
        </motion.figure>

        <FamilyPrideMeter />
      </div>
    </section>
  );
}

function FamilyPrideMeter() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });
  const [pct, setPct] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const c = animate(0, 1000, {
      duration: 2.4,
      ease: 'easeOut',
      onUpdate: (v) => setPct(v),
    });
    return () => c.stop();
  }, [inView]);

  const fillWidth = Math.min(100, (pct / 1000) * 100);

  return (
    <motion.div
      ref={ref}
      className="card mt-5 p-4 sm:p-6"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10%' }}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-ink/80">
          <Heart className="h-4 w-4 text-wolfred-600" aria-hidden />
          <span className="text-sm font-bold uppercase tracking-wider">
            Family Pride Meter
          </span>
        </div>
        <span className="font-mono text-sm font-bold text-wolfred-700">
          {Math.round(pct)}%
        </span>
      </div>

      <div className="relative mt-3 h-4 overflow-hidden rounded-full bg-white ring-1 ring-black/10">
        <motion.div
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-wolfred-400 via-wolfred-600 to-ink"
          animate={{ width: `${fillWidth}%` }}
          transition={{ ease: 'easeOut' }}
        />
        {/* mini hearts overlay */}
        <div className="absolute inset-0 flex items-center justify-around pointer-events-none">
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.span
              key={i}
              className={`text-[10px] ${pct > (i + 1) * 200 ? 'text-white' : 'text-wolfred-200'}`}
              animate={pct > (i + 1) * 200 ? { scale: [1, 1.4, 1] } : {}}
              transition={{ duration: 0.4 }}
            >
              ♥
            </motion.span>
          ))}
        </div>
      </div>

      <p className="mt-3 text-sm italic text-ink/70">
        {pct < 250
          ? 'Warming up the camera roll…'
          : pct < 500
            ? 'Reaching “proud parent at every photo angle” levels.'
            : pct < 800
              ? 'Group chat is now an emoji firework display.'
              : pct < 1000
                ? 'Pride: critical mass approaching.'
                : 'Maximum pride. Send help. Send snacks.'}
      </p>
    </motion.div>
  );
}
