import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Send, Trash2, MessageCircle } from 'lucide-react';

const STORAGE_KEY = 'graduation-guestbook';

const SEED = [
  { id: 's1', name: 'Mom', message: 'So proud of you!', seed: true },
  {
    id: 's2',
    name: 'Lab Bestie',
    message: 'Biomedical engineering never stood a chance.',
    seed: true,
  },
  { id: 's3', name: 'Dad', message: 'The lab coat era begins.', seed: true },
];

const COLORS = [
  'bg-wolfred-50 ring-wolfred-200',
  'bg-cream ring-amber-200',
  'bg-white ring-black/10',
  'bg-emerald-50 ring-emerald-200',
];

function readStored() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export default function Guestbook() {
  const [messages, setMessages] = useState(() => readStored() ?? SEED);
  const [name, setName] = useState('');
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {
      /* ignore quota */
    }
  }, [messages]);

  const submit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedText = text.trim();
    if (!trimmedText) {
      setError('Type a quick note before sending.');
      return;
    }
    setError('');
    const entry = {
      id: `m_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      name: trimmedName || 'Anonymous Wolf',
      message: trimmedText.slice(0, 240),
      ts: Date.now(),
    };
    setMessages((cur) => [entry, ...cur]);
    setName('');
    setText('');
  };

  const remove = (id) => {
    setMessages((cur) => cur.filter((m) => m.id !== id || m.seed));
  };

  return (
    <section id="guestbook" className="section">
      <header className="mb-6 sm:mb-8">
        <span className="pill">09 · Guestbook</span>
        <h2 className="h-section mt-3">
          Leave a Note for the <span className="text-wolfred-600">Graduate</span>
        </h2>
      </header>

      <motion.form
        onSubmit={submit}
        className="card p-4 sm:p-5"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10%' }}
      >
        <div className="grid gap-3 sm:grid-cols-[1fr_2fr]">
          <label className="block">
            <span className="text-[11px] font-bold uppercase tracking-wider text-ink/60">
              Your name
            </span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Aunt Linda"
              className="mt-1 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-base focus:border-wolfred-500 focus:outline-none focus:ring-2 focus:ring-wolfred-200"
              maxLength={40}
            />
          </label>
          <label className="block">
            <span className="text-[11px] font-bold uppercase tracking-wider text-ink/60">
              Message
            </span>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Drop a kind word, brag, or inside joke."
              className="mt-1 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-base focus:border-wolfred-500 focus:outline-none focus:ring-2 focus:ring-wolfred-200"
              rows={3}
              maxLength={240}
            />
          </label>
        </div>

        <div className="mt-3 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="text-xs text-ink/60">
            Notes save to your device only. The lab is private. The vibes are public.
          </p>
          <motion.button
            type="submit"
            className="btn-primary"
            whileTap={{ scale: 0.95 }}
          >
            <Send className="h-4 w-4" />
            Send the Wolf a Note
          </motion.button>
        </div>
        {error && (
          <p className="mt-2 text-sm font-semibold text-wolfred-700">{error}</p>
        )}
      </motion.form>

      <ul className="mt-6 grid gap-3">
        <AnimatePresence initial={false}>
          {messages.map((m, i) => (
            <motion.li
              key={m.id}
              layout
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95, x: -20 }}
              transition={{ type: 'spring', stiffness: 220, damping: 22 }}
              className={`relative rounded-2xl p-4 ring-1 ${COLORS[i % COLORS.length]}`}
              style={{
                transform: `rotate(${(i % 2 === 0 ? 1 : -1) * (0.4 + (i % 3) * 0.2)}deg)`,
              }}
            >
              <div className="flex items-start gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-wolfred-700 ring-1 ring-wolfred-200">
                  <MessageCircle className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <div className="font-display font-bold">{m.name}</div>
                    {m.seed && (
                      <span className="rounded-full bg-white/70 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-ink/60 ring-1 ring-black/10">
                        Starter
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-sm text-ink/85 break-words">
                    {m.message}
                  </p>
                </div>
                {!m.seed && (
                  <button
                    type="button"
                    onClick={() => remove(m.id)}
                    aria-label={`Remove note from ${m.name}`}
                    className="text-ink/40 hover:text-wolfred-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </section>
  );
}
