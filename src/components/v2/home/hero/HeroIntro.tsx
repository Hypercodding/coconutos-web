'use client';

import { useLayoutEffect } from 'react';
import { INTRO_KEY, INTRO_TOTAL } from './timeline';

/** A pending stop, so a Strict Mode unmount/remount (dev) does not cut the intro short. */
let pendingStop: ReturnType<typeof setTimeout> | null = null;

function stop() {
  const d = document.documentElement;
  d.removeAttribute('data-intro');
  d.removeAttribute('data-intro-t');
}

/**
 * Playback controller for the hero intro. On a full page load the hero's inline script has already
 * decided (before first paint) and set `html[data-intro="play"]`. Arriving by client-side
 * navigation, that script does not run, so the same decision is made here before paint. Either
 * way the attribute is removed when the intro ends or the hero unmounts, leaving the final state.
 */
export function HeroIntro() {
  useLayoutEffect(() => {
    const d = document.documentElement;
    if (pendingStop) {
      clearTimeout(pendingStop);
      pendingStop = null;
    }
    if (d.getAttribute('data-intro') !== 'play') {
      try {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        if (sessionStorage.getItem(INTRO_KEY)) return;
        sessionStorage.setItem(INTRO_KEY, '1');
      } catch {
        return; // No storage: just show the finished hero.
      }
      d.setAttribute('data-intro', 'play');
      d.setAttribute('data-intro-t', String(Date.now()));
    }
    const started = Number(d.getAttribute('data-intro-t')) || Date.now();
    const timer = setTimeout(stop, Math.max(0, INTRO_TOTAL - (Date.now() - started)));
    return () => {
      clearTimeout(timer);
      pendingStop = setTimeout(stop, 0);
    };
  }, []);
  return null;
}
