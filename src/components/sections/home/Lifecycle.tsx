'use client';

import * as Tabs from '@radix-ui/react-tabs';
import { LazyMotion, m, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { EASE_OUT } from '@/components/ui/Reveal';
import { cn } from '@/lib/cn';

const loadMax = () => import('@/components/ui/motion-max').then((r) => r.default);

export type Stage = { key: string; n: string; t: string; d: string; note: string };

function useDesktop() {
  const [desk, setDesk] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const on = () => setDesk(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return desk;
}

/**
 * Phones and tablets: the tab strip is a horizontal scroller. Tracks whether there is more to see on
 * either side (for the edge fades) and scrolls the active tab to the middle of the strip.
 */
function useStrip(enabled: boolean, value: string, reduce: boolean | null) {
  const ref = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: false, end: false });
  const measure = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    // scrollLeft is 0 at the start edge and negative towards the end in RTL.
    const pos = Math.abs(el.scrollLeft);
    const max = el.scrollWidth - el.clientWidth;
    setEdges({ start: pos > 2, end: pos < max - 2 });
  }, []);
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    measure();
    el.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      el.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
    };
  }, [enabled, measure]);
  useEffect(() => {
    const el = ref.current;
    const tab = el?.querySelector<HTMLElement>('[data-state="active"]');
    if (!el || !tab || !enabled) return;
    const a = tab.getBoundingClientRect();
    const b = el.getBoundingClientRect();
    const delta = a.left + a.width / 2 - (b.left + b.width / 2);
    if (Math.abs(delta) > 1) el.scrollBy({ left: delta, behavior: reduce ? 'auto' : 'smooth' });
  }, [value, enabled, reduce]);
  return { ref, edges };
}

/** Edge fade for the scroller: a 32 px fade on each side that still has tabs hidden behind it. */
function fadeMask(edges: { start: boolean; end: boolean }) {
  const s = edges.start ? '32px' : '0px';
  const e = edges.end ? '32px' : '0px';
  const g = `linear-gradient(to var(--fade-to), transparent 0, #000 ${s}, #000 calc(100% - ${e}), transparent 100%)`;
  return { maskImage: g, WebkitMaskImage: g };
}

/**
 * Lead → Support stage picker. Radix Tabs: arrow keys move between stages (up/down on desktop,
 * left/right on phones), Home/End jump, and the panel is labelled by its tab.
 * Motion: the active-tab indicator slides between tabs (layoutId, 250 ms) and the new screen
 * cross-fades in (200 ms, 8 px up). The first panel renders without motion.
 */
export function Lifecycle({
  stages,
  panels,
  label,
  dir,
  initial = 'quote',
}: {
  stages: Stage[];
  panels: Record<string, ReactNode>;
  label: string;
  /** Reading direction of the content (an untranslated page keeps English LTR inside an RTL site). */
  dir?: 'ltr' | 'rtl';
  initial?: string;
}) {
  const [value, setValue] = useState(initial);
  const [touched, setTouched] = useState(false);
  const desk = useDesktop();
  const reduce = useReducedMotion();
  const strip = useStrip(!desk, value, reduce);
  return (
    <LazyMotion features={loadMax}>
      <Tabs.Root
        dir={dir}
        value={value}
        onValueChange={(v) => {
          setTouched(true);
          setValue(v);
        }}
        orientation={desk ? 'vertical' : 'horizontal'}
        activationMode="automatic"
        className="grid grid-cols-1 gap-4 lg:grid-cols-[360px_minmax(0,1fr)] lg:items-start lg:gap-10"
      >
        <Tabs.List
          ref={strip.ref}
          aria-label={label}
          style={desk ? undefined : fadeMask(strip.edges)}
          className="no-scrollbar relative -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-2 overflow-x-auto overscroll-x-contain px-5 py-1 [--fade-to:right] md:-mx-8 md:scroll-px-8 md:px-8 lg:mx-0 lg:snap-none lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:border-line lg:p-0 [&:dir(rtl)]:[--fade-to:left]"
        >
          {stages.map((s) => (
            <Tabs.Trigger
              key={s.key}
              value={s.key}
              className={cn(
                'group relative isolate flex min-h-11 flex-none cursor-pointer snap-start items-center gap-2 rounded-full border border-line-3 bg-paper px-4 py-2 text-[15px] font-semibold whitespace-nowrap text-ink',
                'transition-[color,border-color,transform] duration-150 ease-out active:scale-[0.98] lg:active:scale-100',
                'data-[state=active]:border-ink data-[state=active]:text-white',
                'lg:grid lg:w-full lg:grid-cols-[36px_minmax(0,1fr)] lg:items-start lg:gap-1.5 lg:rounded-none lg:border-0 lg:border-b lg:border-line lg:bg-transparent lg:px-3 lg:py-4 lg:text-start lg:whitespace-normal',
                'lg:hover:bg-sand-2 lg:data-[state=active]:border-line lg:data-[state=active]:text-ink',
              )}
            >
              {value === s.key ? (
                <m.span
                  aria-hidden="true"
                  layoutId="life-tab"
                  key={desk ? 'desk' : 'strip'}
                  className="absolute -inset-px -z-10 rounded-full bg-ink lg:inset-0 lg:rounded-none lg:bg-sand"
                  transition={{ duration: 0.25, ease: EASE_OUT }}
                />
              ) : null}
              <span className="font-mono text-[13px] font-medium text-muted-2 group-data-[state=active]:text-[#d6e6b5] lg:pt-0.5 lg:group-data-[state=active]:text-olive">
                {s.n}
              </span>
              <span className="flex flex-col gap-1">
                <span className="text-[15px] lg:text-lg lg:font-semibold lg:text-ink-2 lg:group-data-[state=active]:text-ink">
                  {s.t}
                </span>
                <span
                  aria-hidden="true"
                  className="t-body hidden text-sm font-normal text-ink-2 lg:group-data-[state=active]:block"
                >
                  {s.d}
                </span>
              </span>
            </Tabs.Trigger>
          ))}
        </Tabs.List>
        {stages.map((s) => (
          <Tabs.Content
            key={s.key}
            value={s.key}
            className="outline-none focus-visible:outline-3 focus-visible:outline-offset-4"
          >
            <m.div
              className="flex flex-col gap-3.5"
              initial={touched && !reduce ? { opacity: 0, y: 8 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
            >
              <p className="t-body measure m-0 text-body text-ink-2 lg:sr-only">{s.d}</p>
              {panels[s.key]}
              <p className="m-0 text-sm text-muted">{s.note}</p>
            </m.div>
          </Tabs.Content>
        ))}
      </Tabs.Root>
    </LazyMotion>
  );
}
