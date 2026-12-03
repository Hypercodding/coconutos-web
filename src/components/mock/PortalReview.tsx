'use client';

import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { createContext, useContext, useState, type ReactNode } from 'react';

const EASE = [0.22, 1, 0.36, 1] as const;
const ReviewContext = createContext<{ count: number; review: () => void }>({
  count: 0,
  review: () => {},
});

/** Shared state for the portal mock: how many approvals are waiting. */
export function PortalReview({ start, children }: { start: number; children: ReactNode }) {
  const [count, setCount] = useState(start);
  return (
    <ReviewContext.Provider value={{ count, review: () => setCount((c) => Math.max(0, c - 1)) }}>
      {children}
    </ReviewContext.Provider>
  );
}

/**
 * "2 approvals": the number rolls (old one up and out, new one up and in, 300 ms) when it changes.
 * labels[n] is the full translated text for n approvals; screen readers get it from a polite live
 * region, the rolling copy is decorative.
 */
export function ApprovalCount({ labels }: { labels: string[] }) {
  const { count } = useContext(ReviewContext);
  const reduce = useReducedMotion();
  const transition = { duration: reduce ? 0 : 0.3, ease: EASE };
  const label = labels[count] ?? '';
  const match = /^(.*?)(\d+)(.*)$/.exec(label);
  return (
    <>
      {/* Plain inline wrapper: a flex wrapper would drop the space around the number ("2approvals"). */}
      <span aria-hidden="true" data-approvals="">
        {match ? (
          <>
            {match[1]}
            <span className="relative inline-flex overflow-hidden align-bottom tabular-nums">
              <AnimatePresence mode="popLayout" initial={false}>
                <m.span
                  key={count}
                  className="inline-block"
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  exit={{ y: '-100%', opacity: 0 }}
                  transition={transition}
                >
                  {match[2]}
                </m.span>
              </AnimatePresence>
            </span>
            {match[3]}
          </>
        ) : (
          <m.span
            key={label}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={transition}
          >
            {label}
          </m.span>
        )}
      </span>
      <span className="sr-only" aria-live="polite">
        {label}
      </span>
    </>
  );
}

/** The mock's Review button: a real button that marks one approval as done. */
export function ReviewButton({ children }: { children: ReactNode }) {
  const { count, review } = useContext(ReviewContext);
  return (
    <button
      type="button"
      onClick={review}
      disabled={count === 0}
      className="flex min-h-11 flex-none cursor-pointer items-center rounded-[10px] bg-ink px-3.5 text-[13px] font-semibold text-white transition-[background-color,transform,opacity] duration-[120ms] ease-out hover:bg-[#26302b] active:scale-[0.98] disabled:cursor-default disabled:opacity-50 disabled:active:scale-100"
    >
      {children}
    </button>
  );
}
