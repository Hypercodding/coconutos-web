'use client';

import * as Tabs from '@radix-ui/react-tabs';
import {
  LazyMotion,
  animate,
  type AnimationPlaybackControls,
  m,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { EASE_OUT } from '@/components/ui/Reveal';
import { cn } from '@/lib/cn';

const loadMax = () => import('@/components/ui/motion-max').then((r) => r.default);

export type Stage = { key: string; n: string; t: string; d: string; note: string };

function useMedia(query: string) {
  const [hit, setHit] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setHit(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [query]);
  return hit;
}

/** Where the pinned stage sticks: just under the floating header. */
const PIN_TOP = 96;
/** Scroll distance per stage while pinned, in viewport heights. */
const PER_STAGE_VH = 28;
// The glass bubble springs to the new step with a small overshoot; the colour under it trails a beat behind.
const GLASS_SPRING = { type: 'spring', stiffness: 420, damping: 30, mass: 0.9 } as const;
const GLOW_SPRING = { type: 'spring', stiffness: 160, damping: 22, mass: 1 } as const;

/**
 * Desktop scroll story. The section is a tall track; the list and screen stick under the header
 * while the visitor scrolls, and scroll progress through the track picks the stage. Native scroll
 * only (no wheel hijacking); clicking or arrowing to a stage scrolls the page to its slot.
 */
function usePinnedProgress(enabled: boolean, count: number) {
  const track = useRef<HTMLDivElement>(null);
  const progress = useMotionValue(0);
  const geo = useRef({ top: 0, span: 1 });
  const { scrollY } = useScroll();
  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - PIN_TOP;
    const span = Math.max(1, el.offsetHeight - (el.firstElementChild as HTMLElement).offsetHeight);
    geo.current = { top, span };
    progress.set(Math.min(1, Math.max(0, (window.scrollY - top) / span)));
  }, [progress]);
  useEffect(() => {
    if (!enabled) return;
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [enabled, measure]);
  useMotionValueEvent(scrollY, 'change', (y) => {
    if (!enabled) return;
    const { top, span } = geo.current;
    progress.set(Math.min(1, Math.max(0, (y - top) / span)));
  });
  // Our own tween with instant steps, not behavior:'smooth' (the page sets scroll-behavior:smooth):
  // Motion briefly restores scrollY while it measures height animations, and under smooth scrolling
  // that restore cancels a native smooth scroll part-way, so a click landed a stage short.
  const tween = useRef<AnimationPlaybackControls | null>(null);
  const scrollToStage = useCallback(
    (i: number) => {
      measure();
      const { top, span } = geo.current;
      const to = top + ((i + 0.5) / count) * span;
      tween.current?.stop();
      const stop = () => tween.current?.stop();
      window.addEventListener('wheel', stop, { once: true, passive: true });
      window.addEventListener('touchstart', stop, { once: true, passive: true });
      tween.current = animate(window.scrollY, to, {
        duration: Math.min(0.9, 0.35 + Math.abs(to - window.scrollY) / 2400),
        ease: [0.22, 1, 0.36, 1],
        onUpdate: (y) => window.scrollTo({ top: y, behavior: 'instant' }),
        onComplete: () => {
          window.removeEventListener('wheel', stop);
          window.removeEventListener('touchstart', stop);
        },
      });
    },
    [count, measure],
  );
  useEffect(() => () => tween.current?.stop(), []);
  return { track, progress, scrollToStage };
}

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
 *
 * Desktop with motion allowed (1024 px wide, 760 px tall): a pinned scroll story. The list and the
 * screen stay put while the page scrolls through a tall track; a lime rail fills with progress, the
 * active stage follows the scroll, and screens slide (up when moving forward, down when moving back)
 * with a light parallax drift. Phones, tablets, short screens and reduced motion keep the plain
 * tabs: a pinned section on a phone traps the thumb.
 */
export function Lifecycle({
  stages,
  panels,
  label,
  dir,
  initial = 'quote',
  intro,
}: {
  /** Section heading; pinned with the stage on desktop so the top of the screen is never empty. */
  intro?: ReactNode;
  stages: Stage[];
  panels: Record<string, ReactNode>;
  label: string;
  /** Reading direction of the content (an untranslated page keeps English LTR inside an RTL site). */
  dir?: 'ltr' | 'rtl';
  initial?: string;
}) {
  const reduce = useReducedMotion();
  const desk = useDesktop();
  const tall = useMedia('(min-width: 1024px) and (min-height: 760px)');
  const pin = tall && !reduce;
  const [value, setValue] = useState(initial);
  const [touched, setTouched] = useState(false);
  const strip = useStrip(!desk, value, reduce);
  const n = stages.length;
  const { track, progress, scrollToStage } = usePinnedProgress(pin, n);
  const active = Math.max(
    0,
    stages.findIndex((s) => s.key === value),
  );

  // Pinned: the stage follows scroll progress.
  useMotionValueEvent(progress, 'change', (p) => {
    if (!pin) return;
    const i = Math.min(n - 1, Math.floor(p * n));
    const key = stages[i]?.key;
    if (key && key !== value) {
      setTouched(true);
      setValue(key);
    }
  });
  // Start the pinned story on the first stage, not the deep-link default.
  useEffect(() => {
    if (pin) setValue(stages[Math.min(n - 1, Math.floor(progress.get() * n))]?.key ?? initial);
  }, [pin]); // eslint-disable-line react-hooks/exhaustive-deps

  const rail = useSpring(progress, { stiffness: 220, damping: 32, mass: 0.4 });
  const drift = useTransform(progress, [0, 1], [14, -14]);

  const list = (
    <Tabs.List
      ref={strip.ref}
      // Chrome flags a clicked tab as :focus-visible here, so remember how the list was last used
      // and only show the focus ring for the keyboard.
      onPointerDown={(e) => {
        e.currentTarget.dataset.pointer = '';
      }}
      onKeyDown={(e) => {
        delete e.currentTarget.dataset.pointer;
      }}
      aria-label={label}
      style={desk ? undefined : fadeMask(strip.edges)}
      className="no-scrollbar relative -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-2 overflow-x-auto overscroll-x-contain px-5 py-1 [--fade-to:right] md:-mx-8 md:scroll-px-8 md:px-8 lg:mx-0 lg:snap-none lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:border-line lg:p-0 lg:ps-4 [&:dir(rtl)]:[--fade-to:left]"
    >
      {pin ? (
        <span
          aria-hidden="true"
          className="absolute inset-y-0 start-0 w-[3px] rounded-full bg-line"
        >
          <m.span
            className="absolute inset-x-0 top-0 h-full origin-top rounded-full bg-lime"
            style={{ scaleY: rail }}
          />
        </span>
      ) : null}
      {stages.map((s, i) => (
        <Tabs.Trigger
          key={s.key}
          value={s.key}
          id={`life-tab-${s.key}`}
          aria-controls={pin ? `life-panel-${s.key}` : undefined}
          className={cn(
            'group relative isolate flex min-h-11 flex-none cursor-pointer snap-start items-center gap-2 rounded-full border border-line-3 bg-paper px-4 py-2 text-[15px] font-semibold whitespace-nowrap text-ink',
            'transition-[color,border-color,transform] duration-150 ease-out active:scale-[0.98] lg:active:scale-100',
            'data-[state=active]:border-ink data-[state=active]:text-white',
            'lg:grid lg:w-full lg:grid-cols-[36px_minmax(0,1fr)] lg:items-start lg:gap-1.5 lg:rounded-none lg:border-0 lg:border-b lg:border-line lg:bg-transparent lg:px-3 lg:py-4 lg:text-start lg:whitespace-normal',
            'lg:hover:bg-sand-2/60 lg:data-[state=active]:border-transparent lg:data-[state=active]:text-ink lg:data-[state=active]:hover:bg-transparent',
            // the ring sits on the glass bubble instead (rounded), see the indicator below
            'lg:focus-visible:outline-none',
          )}
        >
          {value === s.key && desk ? (
            <m.span
              aria-hidden="true"
              layoutId="life-glow"
              className="life-glow absolute inset-1 -z-20 rounded-[22px]"
              transition={reduce ? { duration: 0 } : GLOW_SPRING}
            />
          ) : null}
          {value === s.key ? (
            <m.span
              aria-hidden="true"
              layoutId="life-tab"
              key={desk ? 'desk' : 'strip'}
              className="absolute -inset-px -z-10 rounded-full bg-ink lg:glass lg:inset-1 lg:rounded-[22px] lg:group-focus-visible:outline-2 lg:group-focus-visible:outline-offset-2 lg:group-focus-visible:outline-ink lg:in-data-pointer:outline-none!"
              style={desk ? { borderRadius: 22 } : undefined}
              transition={
                desk && !reduce ? GLASS_SPRING : { duration: pin ? 0.4 : 0.25, ease: EASE_OUT }
              }
            />
          ) : null}
          <span
            className={cn(
              'font-mono text-[13px] font-medium text-muted-2 group-data-[state=active]:text-[#d6e6b5] lg:pt-0.5 lg:group-data-[state=active]:text-olive',
              pin && i < active && 'lg:text-olive',
            )}
          >
            {s.n}
          </span>
          <span className="flex flex-col gap-1">
            <span className="text-[15px] lg:text-lg lg:font-semibold lg:text-ink-2 lg:group-data-[state=active]:text-ink">
              {s.t}
            </span>
            {pin ? (
              <m.span
                aria-hidden="true"
                initial={false}
                animate={
                  value === s.key ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }
                }
                transition={{ duration: 0.25, ease: EASE_OUT }}
                className="t-body block overflow-hidden text-sm font-normal text-ink-2"
              >
                {s.d}
              </m.span>
            ) : (
              <span
                aria-hidden="true"
                className="t-body hidden text-sm font-normal text-ink-2 lg:group-data-[state=active]:block"
              >
                {s.d}
              </span>
            )}
          </span>
        </Tabs.Trigger>
      ))}
    </Tabs.List>
  );

  return (
    <LazyMotion features={loadMax}>
      <div
        ref={track}
        style={pin ? { height: `calc(100vh - ${PIN_TOP}px + ${n * PER_STAGE_VH}vh)` } : undefined}
      >
        <div
          style={pin ? { top: PIN_TOP, minHeight: `calc(100vh - ${PIN_TOP + 24}px)` } : undefined}
          className={cn('flex flex-col gap-6 lg:gap-10', pin && 'sticky justify-center')}
        >
          {intro}
          <Tabs.Root
            dir={dir}
            value={value}
            onValueChange={(v) => {
              setTouched(true);
              if (pin) scrollToStage(stages.findIndex((s) => s.key === v));
              else setValue(v);
            }}
            orientation={desk ? 'vertical' : 'horizontal'}
            activationMode="automatic"
            className="grid grid-cols-1 gap-4 lg:grid-cols-[360px_minmax(0,1fr)] lg:items-start lg:gap-10"
          >
            {list}
            {pin ? (
              <m.div className="grid" style={{ y: drift }}>
                {stages.map((s, i) => {
                  const on = i === active;
                  const dirY = i < active ? -32 : 32;
                  return (
                    <m.div
                      key={s.key}
                      id={`life-panel-${s.key}`}
                      role="tabpanel"
                      aria-labelledby={`life-tab-${s.key}`}
                      aria-hidden={!on}
                      inert={!on}
                      className="flex flex-col gap-3.5 [grid-area:1/1]"
                      initial={false}
                      animate={
                        on
                          ? { opacity: 1, y: 0, scale: 1, zIndex: 1 }
                          : { opacity: 0, y: dirY, scale: 0.97, zIndex: 0 }
                      }
                      transition={{ duration: 0.35, ease: EASE_OUT }}
                    >
                      <p className="sr-only">{s.d}</p>
                      {panels[s.key]}
                      <p data-nosnippet="" className="m-0 text-sm text-muted">{s.note}</p>
                    </m.div>
                  );
                })}
              </m.div>
            ) : (
              stages.map((s) => (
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
                    <p data-nosnippet="" className="m-0 text-sm text-muted">{s.note}</p>
                  </m.div>
                </Tabs.Content>
              ))
            )}
          </Tabs.Root>
        </div>
      </div>
    </LazyMotion>
  );
}
