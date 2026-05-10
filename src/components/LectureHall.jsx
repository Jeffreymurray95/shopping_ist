import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { lectureHall as lectureImg } from '../assets/images';

const PARTICLES = Array.from({ length: 18 }).map((_, i) => ({
  id: i,
  left: (i * 53) % 100,
  delay: (i % 5) * 0.6,
  duration: 6 + (i % 4),
  size: 3 + (i % 4),
}));

export default function LectureHall() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1.05, 1.15]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.55, 0.25, 0.55]);

  return (
    <section id="lecture" className="section">
      <header className="mb-8 sm:mb-10">
        <span className="pill">08 · Reflection</span>
        <h2 className="h-section mt-3">
          One Last <span className="text-wolfred-600">Look Around</span>
        </h2>
        <p className="mt-3 text-ink/80">
          From packed lectures to quiet moments before the next big thing, this chapter gets the
          cinematic ending it deserves.
        </p>
      </header>

      <motion.div
        ref={ref}
        className="card relative overflow-hidden"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10%' }}
      >
        <div className="relative h-[60vh] min-h-[360px] w-full overflow-hidden">
          <motion.img
            src={lectureImg}
            alt="Animated illustration of an empty lecture hall with warm lighting"
            className="absolute inset-0 h-[120%] w-full object-cover"
            draggable={false}
            style={{ y, scale }}
          />
          <motion.div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60"
            style={{ opacity: overlayOpacity }}
          />
          {/* warm glow */}
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(60% 40% at 50% 35%, rgba(255,170,90,0.35), transparent 60%)',
            }}
          />

          {/* floating particles */}
          <div aria-hidden className="absolute inset-0 overflow-hidden">
            {PARTICLES.map((p) => (
              <motion.span
                key={p.id}
                className="absolute rounded-full bg-amber-200/80 shadow-[0_0_12px_rgba(255,210,140,0.7)]"
                style={{
                  left: `${p.left}%`,
                  bottom: '-8%',
                  width: p.size,
                  height: p.size,
                }}
                animate={{
                  y: ['0%', '-110vh'],
                  opacity: [0, 1, 0.7, 0],
                }}
                transition={{
                  duration: p.duration * 2,
                  delay: p.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </div>

          {/* caption overlay */}
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 text-white">
            <div className="font-mono text-[10px] uppercase tracking-widest text-amber-200/90">
              Final lecture · Spring 2026
            </div>
            <div className="display mt-1 text-xl sm:text-2xl font-bold leading-tight drop-shadow">
              Notebooks closed. Doors open.
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
