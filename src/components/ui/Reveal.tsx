'use client';

import { m, type Variants } from 'motion/react';
import type { AriaRole, ReactNode } from 'react';

/** Shared reveal timing: 0.6 s, ease-out (expo-like), once, a little before the element is fully in. */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;
// Starts just before the block scrolls in, so it is mostly visible by the time it is on screen.
const viewport = { once: true, margin: '0px 0px 12% 0px' } as const;

type RevealTag =
  'div' | 'section' | 'ul' | 'ol' | 'dl' | 'li' | 'span' | 'article' | 'figure' | 'dt' | 'dd';

/**
 * Fade-up on scroll, once. Never used for a page's h1 (LCP must not start hidden).
 * Reduced motion: a CSS rule in globals.css pins [data-reveal] to its final state, so nothing moves
 * and server and client markup stay identical. Without JS, a <noscript> rule in the layout does the same.
 */
export function Reveal({
  children,
  delay = 0,
  y = 16,
  as = 'div',
  className,
}: {
  children: ReactNode;
  delay?: number;
  /** Start offset in px (y only, so nothing needs flipping in RTL). */
  y?: number;
  as?: RevealTag;
  className?: string;
}) {
  const Comp = m[as] as typeof m.div;
  return (
    <Comp
      data-reveal=""
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: 0.45, ease: EASE_OUT, delay }}
    >
      {children}
    </Comp>
  );
}

/**
 * Container for a grid or list whose items (RevealItem) fade up one after another when the
 * container scrolls into view. The container itself never hides.
 */
export function RevealStagger({
  children,
  as = 'div',
  stagger = 0.07,
  delay = 0,
  className,
  role,
}: {
  children: ReactNode;
  as?: RevealTag;
  stagger?: number;
  delay?: number;
  className?: string;
  role?: AriaRole;
}) {
  const Comp = m[as] as typeof m.div;
  const variants: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
  return (
    <Comp
      role={role}
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
    >
      {children}
    </Comp>
  );
}

const itemVariants = (y: number): Variants => ({
  hidden: { opacity: 0, y },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT } },
});

/** One item of a RevealStagger. Outside a RevealStagger it simply renders, without motion. */
export function RevealItem({
  children,
  as = 'div',
  y = 16,
  className,
  'aria-label': ariaLabel,
}: {
  children: ReactNode;
  as?: RevealTag;
  y?: number;
  className?: string;
  'aria-label'?: string;
}) {
  const Comp = m[as] as typeof m.div;
  return (
    <Comp data-reveal="" aria-label={ariaLabel} className={className} variants={itemVariants(y)}>
      {children}
    </Comp>
  );
}
