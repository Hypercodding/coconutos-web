'use client';

import { animate, m, useMotionValue, useReducedMotion, useTransform } from 'motion/react';
import { useEffect, useRef } from 'react';
import { pricePrefix, type Currency } from '@/content/pricing';
import { cn } from '@/lib/cn';

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * A price that counts from its old value to its new one (450 ms, ease-out) when the currency or
 * billing period changes, with a 6 px lift so the switch reads even when the number barely moves.
 * The server renders the final text; with reduced motion the new value is set at once.
 */
export function AnimatedPrice({
  cur,
  value,
  className,
}: {
  cur: Currency;
  value: number;
  className?: string;
}) {
  const mv = useMotionValue(value);
  const text = useTransform(mv, (v) => Math.round(v).toLocaleString('en-US'));
  const y = useMotionValue(0);
  const reduce = useReducedMotion();
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (reduce) {
      mv.set(value);
      return;
    }
    const count = animate(mv, value, { duration: 0.45, ease: EASE });
    const lift = animate(y, [6, 0], { duration: 0.3, ease: EASE });
    return () => {
      count.stop();
      lift.stop();
    };
  }, [value, reduce, mv, y]);

  return (
    <m.strong
      dir="ltr"
      style={{ y }}
      className={cn('inline-block tabular-nums [unicode-bidi:isolate]', className)}
    >
      {pricePrefix(cur)}
      <m.span>{text}</m.span>
    </m.strong>
  );
}
