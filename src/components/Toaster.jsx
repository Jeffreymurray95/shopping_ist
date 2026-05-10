import React, { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles, AlertTriangle, PartyPopper, FlaskConical } from 'lucide-react';

const ICONS = {
  fact: FlaskConical,
  alarm: AlertTriangle,
  pop: PartyPopper,
  sparkle: Sparkles,
};

const COLORS = {
  fact: 'bg-white text-ink ring-wolfred-200',
  alarm: 'bg-wolfred-600 text-white ring-wolfred-700',
  pop: 'bg-ink text-white ring-ink',
  sparkle: 'bg-cream text-ink ring-amber-300',
};

let idSeed = 0;

export function useToaster() {
  const [items, setItems] = useState([]);

  const push = useCallback((message, kind = 'sparkle', timeout = 4200) => {
    idSeed += 1;
    const id = idSeed;
    setItems((cur) => [...cur, { id, message, kind }]);
    setTimeout(() => {
      setItems((cur) => cur.filter((i) => i.id !== id));
    }, timeout);
  }, []);

  const dismiss = useCallback((id) => {
    setItems((cur) => cur.filter((i) => i.id !== id));
  }, []);

  return { items, push, dismiss };
}

export default function Toaster({ items, onDismiss }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 top-3 z-[60] flex flex-col items-center gap-2 px-3 sm:top-6">
      <AnimatePresence>
        {items.map((it) => {
          const Icon = ICONS[it.kind] || Sparkles;
          return (
            <motion.button
              key={it.id}
              type="button"
              onClick={() => onDismiss(it.id)}
              className={`pointer-events-auto inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold shadow-pop ring-1 backdrop-blur ${
                COLORS[it.kind] || COLORS.sparkle
              }`}
              initial={{ opacity: 0, y: -20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              aria-live="polite"
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden />
              <span className="max-w-[80vw] sm:max-w-md text-left leading-snug">
                {it.message}
              </span>
            </motion.button>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
