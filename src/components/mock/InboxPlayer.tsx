'use client';

import { m, useInView, useReducedMotion } from 'motion/react';
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';

const EASE = [0.22, 1, 0.36, 1] as const;
/** Phases: 0 waiting, 1 new chat slides in, 2 the AI draft types in. */
const PhaseContext = createContext(2);

/**
 * Plays the shared-inbox mock once when it scrolls into view: the newest chat slides into the top
 * of the list (the other rows move down one row, 500 ms), then the AI draft types in word by word.
 * Everything is rendered from the start; only opacity and transform change. Reduced motion and
 * no-JS show the final state.
 */
export function InboxPlayer({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (reduce) {
      setPhase(2);
      return;
    }
    if (!inView) return;
    const a = window.setTimeout(() => setPhase(1), 700);
    const b = window.setTimeout(() => setPhase(2), 1500);
    return () => {
      window.clearTimeout(a);
      window.clearTimeout(b);
    };
  }, [inView, reduce]);

  return (
    <div ref={ref} className={className}>
      <PhaseContext.Provider value={phase}>{children}</PhaseContext.Provider>
    </div>
  );
}

/**
 * A list row. Before phase 1 every row sits one row higher (the list clips it), and the first row
 * is transparent; in phase 1 they all move down into place while the first row fades in.
 */
export function InboxRow({
  first,
  className,
  children,
}: {
  first?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const phase = useContext(PhaseContext);
  const on = phase >= 1;
  return (
    <m.li
      data-reveal=""
      className={className}
      initial={false}
      animate={{ y: on ? '0%' : '-100%', opacity: first && !on ? 0 : 1 }}
      transition={{ duration: 0.5, ease: EASE }}
    >
      {children}
    </m.li>
  );
}

/**
 * Text that "types in" over its already-rendered words (35 ms apart, like a streamed AI draft).
 * The words are plain inline spans, so the sentence reads normally to assistive tech.
 */
export function TypedText({ text, className }: { text: string; className?: string }) {
  const phase = useContext(PhaseContext);
  const on = phase >= 2;
  const words = text.split(/(\s+)/);
  let w = 0;
  return (
    <span className={className}>
      {words.map((part, i) => {
        if (/^\s+$/.test(part)) return part;
        const idx = w++;
        return (
          <m.span
            key={i}
            data-reveal=""
            initial={false}
            animate={{ opacity: on ? 1 : 0 }}
            transition={{ duration: 0.18, delay: on ? idx * 0.035 : 0 }}
          >
            {part}
          </m.span>
        );
      })}
    </span>
  );
}
