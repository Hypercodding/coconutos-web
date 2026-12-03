'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { mirrorRtl } from './Icon';

/**
 * Horizontal scroll-snap carousel for phones: swipe, the previous/next buttons, or the arrow keys
 * when the strip has focus. Every slide stays in the DOM (it is a scroller, not a slideshow).
 * Works in RTL: "next" always moves towards the end of the reading direction.
 */
export function Carousel({
  label,
  prev,
  next,
  children,
  className,
  slideClass = 'w-[86%] sm:w-[60%]',
  tone = 'light',
}: {
  label: string;
  prev: string;
  next: string;
  children: ReactNode;
  className?: string;
  slideClass?: string;
  tone?: 'light' | 'lime';
}) {
  const ref = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const slides = Children.toArray(children);

  const measure = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const pos = Math.abs(el.scrollLeft); // negative towards the end in RTL
    const max = el.scrollWidth - el.clientWidth;
    setEdge({ start: pos < 4, end: pos > max - 4 });
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    measure();
    el.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      el.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
    };
  }, [measure]);

  const go = (step: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const rtl = getComputedStyle(el).direction === 'rtl';
    const slide = el.querySelector('li');
    const w = (slide?.getBoundingClientRect().width ?? el.clientWidth) + 12;
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: step * w * (rtl ? -1 : 1), behavior: smooth ? 'smooth' : 'auto' });
  };

  const btn = cn(
    'flex size-11 cursor-pointer items-center justify-center rounded-full border text-ink transition-[opacity,transform] duration-150 ease-out active:scale-95 disabled:cursor-default disabled:opacity-35 disabled:active:scale-100',
    tone === 'lime' ? 'border-[#2c3d07]/40 bg-white/70' : 'border-line-3 bg-paper',
  );

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label} className={className}>
      {/* A scrollable region must be keyboard-focusable (WCAG 2.1.1); arrows then move a slide. */}
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions */}
      <ul
        ref={ref}
        role="list"
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
        onKeyDown={(e) => {
          const rtl = getComputedStyle(e.currentTarget).direction === 'rtl';
          if (e.key === 'ArrowRight') {
            e.preventDefault();
            go(rtl ? -1 : 1);
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            go(rtl ? 1 : -1);
          }
        }}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto overscroll-x-contain px-5 pb-1 outline-none focus-visible:outline-3 focus-visible:-outline-offset-3 md:-mx-8 md:scroll-px-8 md:px-8"
      >
        {slides.map((s, i) => (
          <li
            key={i}
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${slides.length}`}
            className={cn('flex flex-none snap-start', slideClass)}
          >
            {s}
          </li>
        ))}
      </ul>
      <div className="mt-3 flex justify-end gap-2">
        <button
          type="button"
          aria-label={prev}
          disabled={edge.start}
          onClick={() => go(-1)}
          className={btn}
        >
          <ChevronLeft aria-hidden="true" size={20} strokeWidth={2} className={mirrorRtl} />
        </button>
        <button
          type="button"
          aria-label={next}
          disabled={edge.end}
          onClick={() => go(1)}
          className={btn}
        >
          <ChevronRight aria-hidden="true" size={20} strokeWidth={2} className={mirrorRtl} />
        </button>
      </div>
    </div>
  );
}
