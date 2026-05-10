import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate } from 'framer-motion';
import { Sparkles, Coffee, Cpu, HeartPulse, Trophy, GraduationCap, FlaskConical } from 'lucide-react';
import { familyCelebration as portraitImg } from '../assets/images';

const STATS = [
  {
    icon: GraduationCap,
    label: 'Degree',
    value: 'Biomedical Engineering',
    flavor: 'B.S. — built it, broke it, fixed it.',
  },
  {
    icon: Trophy,
    label: 'School',
    value: 'NC State',
    flavor: 'Wolfpack-certified.',
  },
  {
    icon: Sparkles,
    label: 'Class',
    value: '2026',
    flavor: 'A vintage year for engineers.',
  },
  {
    icon: FlaskConical,
    label: 'Lab Survival Rate',
    value: 100,
    suffix: '%',
    flavor: 'Coats clean, vibes immaculate.',
    counter: true,
  },
  {
    icon: Coffee,
    label: 'Caffeine Dependency',
    value: 'Scientifically Significant',
    flavor: 'p < 0.05',
  },
  {
    icon: Cpu,
    label: 'Prototype Confidence',
    value: 'Increasing',
    flavor: 'And that’s with the wires that smell weird.',
  },
  {
    icon: HeartPulse,
    label: 'Family Pride Level',
    value: 'Off the charts',
    flavor: 'See: every group chat, ever.',
  },
];

export default function GraduateStats() {
  return (
    <section id="graduate" className="section">
      <header className="mb-8 sm:mb-10">
        <span className="pill">02 · The Graduate</span>
        <h2 className="h-section mt-3">
          Meet the <span className="text-wolfred-600">Biomedical Boss</span>
        </h2>
        <p className="mt-3 text-ink/80">
          She survived lab reports, design reviews, prototype chaos, group projects, and the
          emotional rollercoaster of senior year. Now she’s graduating from NC State Biomedical
          Engineering, which is basically proof that she can fix both circuits and family group
          chats.
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-[1.1fr_1fr] sm:gap-8">
        <motion.figure
          className="card overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.6 }}
        >
          <img
            src={portraitImg}
            alt="Animated portrait of the graduate with family in NC State graduation regalia"
            className="block w-full h-auto"
            draggable={false}
          />
          <figcaption className="px-4 py-3 text-xs text-ink/70 italic">
            Graduate, certified. Approved by family. Enthusiastically endorsed by snacks.
          </figcaption>
        </motion.figure>

        <motion.ul
          className="grid gap-3"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-10%' }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.07 } },
          }}
        >
          {STATS.map((s, i) => (
            <StatRow key={s.label} stat={s} index={i} />
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

function StatRow({ stat, index }) {
  const Icon = stat.icon;
  return (
    <motion.li
      variants={{
        hidden: { opacity: 0, x: -16 },
        show: { opacity: 1, x: 0 },
      }}
      whileHover={{ y: -2, rotate: index % 2 === 0 ? 0.3 : -0.3 }}
      className="card flex items-center gap-3 p-3 sm:p-4"
    >
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-wolfred-50 text-wolfred-700 ring-1 ring-wolfred-200">
        <Icon className="h-5 w-5" aria-hidden />
      </span>
      <div className="min-w-0">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-ink/60">
          {stat.label}
        </div>
        <div className="font-display text-lg font-bold leading-tight">
          {stat.counter ? <Counter to={stat.value} suffix={stat.suffix} /> : stat.value}
        </div>
        <div className="text-xs text-ink/60 italic">{stat.flavor}</div>
      </div>
    </motion.li>
  );
}

function Counter({ to, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.4,
      ease: 'easeOut',
      onUpdate: (v) => setVal(v),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref}>
      {Math.round(val)}
      {suffix}
    </span>
  );
}
