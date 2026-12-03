'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/cn';

type Chip = { key: string; n: string; short: string };

/**
 * Jump links to the how-it-works steps. The chip for the step that is currently in the middle of the
 * viewport is highlighted (colour only, 150 ms); the links themselves work without JS.
 */
export function StepChips({ label, steps }: { label: string; steps: Chip[] }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const els = steps
      .map((s) => document.getElementById(`step-${s.key}`))
      .filter((el): el is HTMLElement => !!el);
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id.replace(/^step-/, ''));
        }
      },
      // A thin band across the middle of the viewport: one step at a time.
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [steps]);

  return (
    <nav aria-label={label} className="mt-2">
      <ul role="list" className="m-0 flex list-none flex-wrap gap-2 p-0">
        {steps.map((s) => {
          const on = active === s.key;
          return (
            <li key={s.key}>
              <a
                href={`#step-${s.key}`}
                data-active={on ? '' : undefined}
                className={cn(
                  'group flex min-h-11 items-center gap-2 rounded-full border border-line bg-paper ps-1.5 pe-3.5 text-sm font-medium text-ink no-underline',
                  'transition-[background-color,border-color,transform] duration-150 ease-out hover:border-line-3 active:scale-[0.98]',
                  'data-[active]:border-olive data-[active]:bg-lime-wash',
                )}
              >
                <span
                  aria-hidden="true"
                  className="flex size-6 items-center justify-center rounded-full bg-lime-soft font-mono text-[11px] font-medium text-olive transition-colors duration-150 group-data-[active]:bg-olive group-data-[active]:text-white"
                >
                  {s.n}
                </span>
                {s.short}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
