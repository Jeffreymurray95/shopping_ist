import React from 'react';
import { motion } from 'framer-motion';
import {
  Backpack,
  FlaskConical,
  Hammer,
  Coffee,
  GraduationCap,
} from 'lucide-react';

const MILESTONES = [
  {
    title: 'First Day Energy',
    icon: Backpack,
    caption:
      'Brand new lanyard, slightly oversized backpack, GPA still hypothetically 4.0.',
  },
  {
    title: 'Lab Era Begins',
    icon: FlaskConical,
    caption:
      'First lab coat. First mystery substance. First "let’s pretend that didn’t happen."',
  },
  {
    title: 'Senior Design Survival Mode',
    icon: Hammer,
    caption:
      'Wires everywhere. Calendar in shambles. Slack notifications: violently activated.',
  },
  {
    title: 'Almost There',
    icon: Coffee,
    caption:
      'Living on espresso shots and the sheer audacity of getting to the finish line.',
  },
  {
    title: 'Graduation Day',
    icon: GraduationCap,
    caption:
      'Cap on. Tassel right side. Family camera roll: about to triple in size.',
  },
];

export default function Timeline() {
  return (
    <section id="timeline" className="section">
      <header className="mb-8 sm:mb-12 text-center">
        <span className="pill">03 · The Adventure</span>
        <h2 className="h-section mt-3">
          The Road to <span className="text-wolfred-600">Graduation</span>
        </h2>
        <p className="mt-3 text-ink/80">
          A loosely accurate, emotionally honest timeline.
        </p>
      </header>

      <ol className="relative mx-auto max-w-xl">
        {/* spine */}
        <div
          aria-hidden
          className="absolute left-5 sm:left-6 top-0 bottom-0 w-1 rounded-full bg-gradient-to-b from-wolfred-400 via-wolfred-600 to-ink"
        />

        {MILESTONES.map((m, i) => (
          <Milestone
            key={m.title}
            milestone={m}
            index={i}
            isLast={i === MILESTONES.length - 1}
          />
        ))}
      </ol>
    </section>
  );
}

function Milestone({ milestone, index, isLast }) {
  const Icon = milestone.icon;
  return (
    <motion.li
      className="relative pl-14 sm:pl-20 pb-8 last:pb-0"
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ delay: index * 0.06, duration: 0.5 }}
    >
      {/* node */}
      <motion.span
        aria-hidden
        className="absolute left-1.5 sm:left-2.5 top-1 grid h-9 w-9 sm:h-10 sm:w-10 place-items-center rounded-full bg-white ring-2 ring-wolfred-600 shadow-soft"
        animate={{ scale: [1, 1.06, 1] }}
        transition={{
          duration: 2.4,
          repeat: Infinity,
          delay: index * 0.2,
          ease: 'easeInOut',
        }}
      >
        <Icon className="h-4 w-4 text-wolfred-700" />
      </motion.span>

      {/* card */}
      <div className="card p-4 sm:p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-lg font-bold text-ink">
            {milestone.title}
          </h3>
          <span className="font-mono text-[10px] uppercase tracking-widest text-wolfred-700">
            stage 0{index + 1}
          </span>
        </div>
        <p className="mt-1 text-sm text-ink/75 leading-snug">{milestone.caption}</p>

        {!isLast && (
          <div className="mt-3 flex items-center gap-1 text-[11px] uppercase tracking-wider text-ink/50">
            <span>next</span>
            <span className="font-bold text-wolfred-600">→</span>
          </div>
        )}
      </div>
    </motion.li>
  );
}
