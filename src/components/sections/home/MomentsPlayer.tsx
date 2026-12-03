'use client';

import { m, useInView, useReducedMotion } from 'motion/react';
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { EASE_OUT } from '@/components/ui/Reveal';

/**
 * "Three moments" timeline. Steps: 0 quote sent, 1 viewed, 2 accepted, 3 invoice paid,
 * 4 receipt in. It starts once 60% of the block is in view (the status chips are on screen), plays once (about 4.5 s) and holds
 * the final state. With reduced motion it jumps straight to the end.
 */
const FINAL = 4;
const AT = [800, 2000, 3100, 3700]; // ms after entering view for steps 1..4

const StepContext = createContext(0);

export function MomentsPlayer({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reduce) {
      setStep(FINAL);
      return;
    }
    if (!inView) return;
    const ids = AT.map((ms, i) => window.setTimeout(() => setStep(i + 1), ms));
    return () => ids.forEach((id) => window.clearTimeout(id));
  }, [inView, reduce]);

  return (
    <div ref={ref} className={className} data-step={step}>
      <StepContext.Provider value={step}>{children}</StepContext.Provider>
    </div>
  );
}

/**
 * One state in the timeline, visible while `from <= step < until`. States that are still visible at
 * the end are marked data-reveal, earlier ones data-transient, so reduced motion and no-JS show the
 * final state (see globals.css).
 *
 * kind "chip": cross-fade with a small scale, so the status colour visibly changes.
 * kind "slide": fade up 12 px (the receipt).
 */
export function MomentState({
  from,
  until,
  kind = 'chip',
  className,
  children,
  hidden,
}: {
  from: number;
  until?: number;
  kind?: 'chip' | 'slide';
  className?: string;
  children: ReactNode;
  /** aria-hidden for states that only exist for the animation. */
  hidden?: boolean;
}) {
  const step = useContext(StepContext);
  const on = step >= from && (until === undefined || step < until);
  const final = until === undefined;
  const target =
    kind === 'slide'
      ? { opacity: on ? 1 : 0, y: on ? 0 : 12 }
      : { opacity: on ? 1 : 0, scale: on ? 1 : 0.92 };
  return (
    <m.div
      {...(final ? { 'data-reveal': '' } : { 'data-transient': '' })}
      aria-hidden={hidden || undefined}
      className={className}
      initial={false}
      animate={target}
      transition={{ duration: kind === 'slide' ? 0.5 : 0.3, ease: EASE_OUT }}
    >
      {children}
    </m.div>
  );
}
