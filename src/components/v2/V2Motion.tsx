'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * Scroll motion for every v2 page, in one place so page components stay plain markup.
 *
 * - Reveal: blocks inside each section (not the hero) fade and rise as they scroll in. A row or grid
 *   of three or more items reveals its items one after another instead. Uses the CSS `translate`
 *   property, so it never fights the scroll-linked parallax in v2.css (which uses `transform`).
 * - Count-up: large numbers (.num at 22 px and up) count up when revealed and when the page changes
 *   them (billing, currency, country switches). Only the text node's value changes, so React keeps
 *   owning the node.
 * - Cards in a revealed row lift on hover.
 *
 * Nothing is hidden before this runs, and anything already on screen is left alone, so there is no
 * flash and no-JS visitors see the page as is. Reduced motion turns all of it off.
 */
export function V2Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const main = document.querySelector<HTMLElement>('main.v2, main .v2, .v2');
    if (!main) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cleanups: (() => void)[] = [];
    const vh = window.innerHeight;
    const onScreen = (el: Element) => el.getBoundingClientRect().top < vh * 0.92;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          io.unobserve(el);
          el.classList.add('r-in');
          el.querySelectorAll<HTMLElement>('.num').forEach(countUpOnce);
          if (el.classList.contains('num')) countUpOnce(el);
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    cleanups.push(() => io.disconnect());

    const mark = (el: HTMLElement, i = 0) => {
      // Skip anything already showing, and invisible bits (e.g. the form's off-screen spam trap).
      if (el.dataset.r !== undefined || onScreen(el) || el.offsetWidth <= 2) return;
      el.dataset.r = '';
      if (i) el.style.setProperty('--ri', String(Math.min(i, 8)));
      io.observe(el);
    };

    const sections = main.querySelectorAll<HTMLElement>('section:not(.hero):not(.hx)');
    sections.forEach((sec) => {
      if (sec.closest('.hero')) return;
      const wrap = sec.querySelector<HTMLElement>(':scope > .wrap') ?? sec;
      Array.from(wrap.children).forEach((child) => {
        const el = child as HTMLElement;
        if (el.matches('[data-pin], [data-no-reveal]')) return;
        const kids = Array.from(el.children).filter(
          (k) => (k as HTMLElement).offsetHeight > 0,
        ) as HTMLElement[];
        const d = getComputedStyle(el).display;
        // Rows you swipe sideways (phone chips, switches) reveal as one block: a child that starts
        // off to the side never crosses the viewport vertically, so it would stay hidden.
        const swipe = /auto|scroll/.test(getComputedStyle(el).overflowX);
        const row = !swipe && kids.length >= 3 && (d.includes('grid') || d.includes('flex'));
        if (row && !el.matches('.sechead')) {
          kids.forEach((k, i) => {
            mark(k, i);
            const cs = getComputedStyle(k);
            if (
              (parseFloat(cs.borderTopWidth) > 0 || cs.boxShadow !== 'none') &&
              cs.backgroundColor !== 'rgba(0, 0, 0, 0)'
            )
              k.classList.add('r-lift');
          });
        } else {
          mark(el);
        }
      });
    });

    // Numbers the page changes later (switches) count from their old value to the new one.
    const big = Array.from(main.querySelectorAll<HTMLElement>('.num')).filter(
      (n) => parseFloat(getComputedStyle(n).fontSize) >= 22,
    );
    big.forEach((n) => {
      bigNums.add(n);
      const mo = new MutationObserver(() => {
        if (writing.has(n)) return;
        animateNode(n, lastText.get(n));
      });
      mo.observe(n, { characterData: true, childList: true, subtree: true });
      lastText.set(n, n.textContent ?? '');
      cleanups.push(() => mo.disconnect());
    });

    return () => cleanups.forEach((c) => c());
  }, [pathname]);

  return null;
}

const bigNums = new WeakSet<HTMLElement>();
const counted = new WeakSet<HTMLElement>();
const writing = new WeakSet<HTMLElement>();
const lastText = new WeakMap<HTMLElement, string>();
const runs = new WeakMap<HTMLElement, number>();
const NUM = /\d[\d,]*(?:\.\d+)?/;

function countUpOnce(el: HTMLElement) {
  if (!bigNums.has(el) || counted.has(el)) return;
  counted.add(el);
  animateNode(el, undefined);
}

/** Animates the first number in each text node of `el`, from its value in `from` (or 0) to its value now. */
function animateNode(el: HTMLElement, from: string | undefined) {
  const target = el.textContent ?? '';
  lastText.set(el, target);
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) {
    const t = walker.currentNode as Text;
    if (NUM.test(t.nodeValue ?? '')) nodes.push(t);
  }
  if (!nodes.length) return;
  const fromNum = from ? parse(from.match(NUM)?.[0]) : 0;
  const jobs = nodes.map((node) => {
    const text = node.nodeValue ?? '';
    const m = text.match(NUM)!;
    const raw = m[0];
    const decimals = raw.includes('.') ? raw.split('.')[1]!.length : 0;
    return {
      node,
      pre: text.slice(0, m.index),
      post: text.slice(m.index! + raw.length),
      to: parse(raw),
      commas: raw.includes(','),
      decimals,
      final: text,
    };
  });
  // Only the first node counts from the old value; any others count from 0 (rare: two numbers in one).
  const run = (runs.get(el) ?? 0) + 1;
  runs.set(el, run);
  const wrote = new Map<Text, string>();
  const start = performance.now();
  const dur = 900;
  const ease = (x: number) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x));
  const step = (now: number) => {
    if (runs.get(el) !== run) return; // a newer count on this element took over
    // React changed a node since our last frame: stop and leave its value.
    for (const j of jobs) {
      const w = wrote.get(j.node);
      if (!j.node.isConnected || (w !== undefined && j.node.nodeValue !== w)) return;
    }
    const p = ease((now - start) / dur);
    writing.add(el);
    for (const [i, j] of jobs.entries()) {
      const a = i === 0 ? fromNum : 0;
      const v = a + (j.to - a) * p;
      const s = p >= 1 ? j.final : j.pre + fmt(v, j.decimals, j.commas) + j.post;
      j.node.nodeValue = s;
      wrote.set(j.node, s);
    }
    queueMicrotask(() => writing.delete(el));
    if (p < 1) requestAnimationFrame(step);
    else lastText.set(el, target);
  };
  requestAnimationFrame(step);
}

const parse = (s: string | undefined) => (s ? parseFloat(s.replace(/,/g, '')) || 0 : 0);
function fmt(v: number, decimals: number, commas: boolean) {
  const s = v.toFixed(decimals);
  if (!commas) return s;
  const [i, d] = s.split('.');
  return i!.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (d ? `.${d}` : '');
}
