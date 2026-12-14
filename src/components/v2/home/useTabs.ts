'use client';

import type { KeyboardEvent } from 'react';

/**
 * Keyboard support for a tab (put it on each tab of a tablist) with automatic activation: arrows move and select (mirrored in
 * right-to-left pages for horizontal lists), Home and End jump to the ends.
 */
export function tabKeys<K extends string>(
  keys: readonly K[],
  current: K,
  select: (k: K) => void,
  orientation: 'horizontal' | 'vertical' = 'horizontal',
) {
  return (e: KeyboardEvent<HTMLElement>) => {
    const rtl = getComputedStyle(e.currentTarget).direction === 'rtl';
    const i = keys.indexOf(current);
    let next = -1;
    const fwd = [rtl ? 'ArrowLeft' : 'ArrowRight'];
    const back = [rtl ? 'ArrowRight' : 'ArrowLeft'];
    if (orientation === 'vertical') {
      fwd.push('ArrowDown');
      back.push('ArrowUp');
    }
    if (fwd.includes(e.key)) next = (i + 1) % keys.length;
    else if (back.includes(e.key)) next = (i - 1 + keys.length) % keys.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = keys.length - 1;
    if (next < 0) return;
    e.preventDefault();
    select(keys[next]!);
    const list = e.currentTarget.closest('[role="tablist"]');
    const tabs = list?.querySelectorAll<HTMLElement>('[role="tab"]');
    tabs?.[next]?.focus();
  };
}
