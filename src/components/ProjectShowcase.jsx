import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Play, AlertTriangle, CheckCircle2, Power, Activity } from 'lucide-react';
import { stemProject as projectImg } from '../assets/images';

const SECTIONS = [
  {
    label: 'Problem',
    body: 'A real human body need with no off-the-shelf fix. Cue: brainstorming with sticky notes at 1am.',
  },
  {
    label: 'Prototype',
    body: 'Wires, tubing, a microcontroller, and a hot glue gun that has earned tenure.',
  },
  {
    label: 'Chaos Level',
    body: 'High but supervised. Two near-disasters and one extremely confident demo.',
  },
  {
    label: 'Final Result',
    body: 'It works. Mostly. In specific lighting. With the right cable. We’re calling it a win.',
  },
  {
    label: 'Engineering Lesson',
    body: 'Always label your wires. Label them again. Then label them a third time, smaller.',
  },
];

const SYSTEM_BASE = [
  { key: 'pumps', label: 'Pumps', value: 'Online', tone: 'good' },
  { key: 'tubing', label: 'Tubing', value: 'Suspicious but functional', tone: 'warn' },
  { key: 'wires', label: 'Wires', value: 'Somehow connected', tone: 'warn' },
  { key: 'pres', label: 'Presentation Mode', value: 'Activated', tone: 'good' },
  { key: 'fam', label: 'Family Understanding', value: '37%', tone: 'warn' },
];

const TONE_CLASS = {
  good: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  warn: 'bg-amber-50 text-amber-800 ring-amber-200',
  bad: 'bg-wolfred-50 text-wolfred-700 ring-wolfred-200',
};

export default function ProjectShowcase({ onToast }) {
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [alarm, setAlarm] = useState(false);

  const runPrototype = () => {
    if (running) return;
    setRunning(true);
    setDone(false);
    setProgress(0);
    setAlarm(false);

    let p = 0;
    const interval = setInterval(() => {
      p += Math.random() * 12 + 4;
      if (p > 64 && p < 80 && !alarm) {
        setAlarm(true);
        onToast?.('Prototype behaving suspiciously…', 'alarm');
        setTimeout(() => setAlarm(false), 1800);
      }
      if (p >= 100) {
        p = 100;
        clearInterval(interval);
        setProgress(100);
        setTimeout(() => {
          setRunning(false);
          setDone(true);
          onToast?.('Prototype completed. Emotional support snacks recommended.', 'pop');
        }, 350);
        return;
      }
      setProgress(p);
    }, 220);
  };

  return (
    <section id="project" className="section">
      <header className="mb-8 sm:mb-10">
        <span className="pill">05 · Senior Design</span>
        <h2 className="h-section mt-3">
          The Project Had Wires. Therefore, It Was{' '}
          <span className="text-wolfred-600">Serious</span>.
        </h2>
      </header>

      <motion.figure
        className="card overflow-hidden"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10%' }}
      >
        <img
          src={projectImg}
          alt="Animated illustration of a STEM senior design project box with wires"
          className="block w-full h-auto"
          draggable={false}
        />
      </motion.figure>

      {/* Project card */}
      <motion.div
        className="card mt-5 p-4 sm:p-6"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10%' }}
      >
        <ul className="grid gap-3 sm:grid-cols-2">
          {SECTIONS.map((s, i) => (
            <motion.li
              key={s.label}
              className="rounded-2xl border border-dashed border-wolfred-300/70 bg-cream/60 p-3"
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <div className="text-[10px] font-mono uppercase tracking-widest text-wolfred-700">
                {s.label}
              </div>
              <div className="mt-1 text-sm text-ink/85">{s.body}</div>
            </motion.li>
          ))}
        </ul>
      </motion.div>

      {/* System status panel */}
      <motion.div
        className="card mt-5 overflow-hidden"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10%' }}
      >
        <div className="flex items-center justify-between gap-3 border-b border-black/5 bg-ink px-4 py-2 text-white">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest">
            <Activity className="h-3.5 w-3.5" />
            System Status
          </div>
          <motion.span
            className={`flex items-center gap-1 text-[11px] font-bold uppercase ${
              alarm ? 'text-wolfred-300' : 'text-emerald-300'
            }`}
            animate={alarm ? { x: [0, -3, 3, -2, 2, 0] } : { x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                alarm ? 'bg-wolfred-400 animate-ping' : 'bg-emerald-400'
              }`}
            />
            {alarm ? 'Suspicious' : running ? 'Running' : done ? 'Nominal' : 'Idle'}
          </motion.span>
        </div>

        <ul className="grid gap-2 p-4">
          {SYSTEM_BASE.map((row) => (
            <li
              key={row.key}
              className="flex items-center justify-between gap-3 rounded-xl bg-cream/60 px-3 py-2 ring-1 ring-black/5"
            >
              <span className="text-sm font-semibold">{row.label}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider ring-1 ${TONE_CLASS[row.tone]}`}
              >
                {row.value}
              </span>
            </li>
          ))}
        </ul>

        {/* Progress + button */}
        <div className="border-t border-black/5 bg-cream/40 p-4">
          <div className="mb-2 flex items-center justify-between gap-3">
            <div className="text-[11px] font-mono uppercase tracking-widest text-ink/60">
              Senior Design Trauma Loading…
            </div>
            <div className="font-mono text-xs text-wolfred-700">
              {Math.round(progress)}%
            </div>
          </div>
          <div className="relative h-3 overflow-hidden rounded-full bg-white ring-1 ring-black/10">
            <motion.div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-wolfred-500 via-wolfred-600 to-ink"
              animate={{ width: `${progress}%` }}
              transition={{ ease: 'easeOut', duration: 0.2 }}
            />
            {progress >= 100 && (
              <motion.div
                className="absolute inset-0 grid place-items-center text-[10px] font-bold uppercase tracking-widest text-white mix-blend-difference"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                Graduated
              </motion.div>
            )}
          </div>

          <div className="mt-4 flex flex-col sm:flex-row gap-3">
            <motion.button
              type="button"
              onClick={runPrototype}
              className="btn-primary"
              whileTap={{ scale: 0.96 }}
              disabled={running}
            >
              <Play className="h-4 w-4" /> {running ? 'Running…' : 'Run Prototype'}
            </motion.button>

            <AnimatePresence>
              {done && (
                <motion.div
                  className="flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-800 ring-1 ring-emerald-200"
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Prototype completed.
                </motion.div>
              )}
              {alarm && (
                <motion.div
                  className="flex items-center gap-2 rounded-full bg-wolfred-600 px-4 py-2 text-sm font-semibold text-white"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <AlertTriangle className="h-4 w-4" />
                  Lab alarm: prototype behaving suspiciously
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* lights row */}
          <div className="mt-4 grid grid-cols-5 gap-2">
            {[0, 1, 2, 3, 4].map((i) => {
              const lit = progress > i * 20;
              return (
                <motion.div
                  key={i}
                  className={`flex items-center justify-center rounded-xl p-2 ring-1 ${
                    lit
                      ? 'bg-wolfred-600 text-white ring-wolfred-700'
                      : 'bg-white text-ink/40 ring-black/10'
                  }`}
                  animate={lit ? { scale: [1, 1.06, 1] } : {}}
                  transition={{ duration: 0.4 }}
                >
                  <Power className="h-4 w-4" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
