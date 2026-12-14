'use client';

import { useRef, type KeyboardEvent } from 'react';

/**
 * The v2 segmented control as a real radio group: one tab stop, arrow keys move and select
 * (mirrored in right-to-left), Home/End jump to the ends. The selected option gets the glass.
 */
export function SegRadios<V extends string | number>({
  options,
  value,
  onChange,
  label,
  labelledBy,
  mono,
  latin,
}: {
  options: { v: V; t: string }[];
  value: V;
  onChange: (v: V) => void;
  label?: string;
  labelledBy?: string;
  /** Currency codes: Geist Mono. */
  mono?: boolean;
  /** Option text is a Latin name (plan, currency) in every language. */
  latin?: boolean;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const idx = Math.max(
    0,
    options.findIndex((o) => o.v === value),
  );

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const rtl = getComputedStyle(e.currentTarget).direction === 'rtl';
    const n = options.length;
    let next = -1;
    if (e.key === 'ArrowDown' || e.key === (rtl ? 'ArrowLeft' : 'ArrowRight')) next = (idx + 1) % n;
    else if (e.key === 'ArrowUp' || e.key === (rtl ? 'ArrowRight' : 'ArrowLeft'))
      next = (idx - 1 + n) % n;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = n - 1;
    if (next < 0) return;
    e.preventDefault();
    const opt = options[next];
    if (!opt) return;
    onChange(opt.v);
    refs.current[next]?.focus();
  };

  return (
    <div className="seg" role="radiogroup" aria-label={label} aria-labelledby={labelledBy}>
      {options.map((o, i) => {
        const on = i === idx;
        return (
          <button
            key={String(o.v)}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={on}
            tabIndex={on ? 0 : -1}
            className={mono ? 'segb prc-sb m' : 'segb prc-sb'}
            lang={latin ? 'en' : undefined}
            onClick={() => onChange(o.v)}
            onKeyDown={onKey}
          >
            {on ? (
              <>
                <span className="lglow" aria-hidden="true" />
                <span className="glass" aria-hidden="true" />
              </>
            ) : null}
            <span>{o.t}</span>
          </button>
        );
      })}
    </div>
  );
}
