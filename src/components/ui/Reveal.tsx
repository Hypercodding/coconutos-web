'use client';

import { m } from 'motion/react';
import type { ReactNode } from 'react';

/**
 * Subtle reveal on scroll. Never used for the hero (LCP must not start hidden).
 * Reduced motion: a CSS rule in globals.css pins [data-reveal] to its final state, so nothing moves
 * and server and client markup stay identical. Without JS, a <noscript> rule in the layout does the same.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <m.div
      data-reveal=""
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </m.div>
  );
}
