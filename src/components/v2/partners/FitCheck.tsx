'use client';

import { useState } from 'react';

/** "Is it for you": tick what is true, see a score. Nothing is sent anywhere. */
export function FitCheck({
  items,
  of,
  msgs,
  go,
}: {
  items: string[];
  of: string;
  /** Message for 0, 1, 2 and 3+ ticks. */
  msgs: [string, string, string, string];
  go: string;
}) {
  const [on, setOn] = useState<boolean[]>(() => items.map(() => false));
  const n = on.filter(Boolean).length;
  const msg = msgs[Math.min(n, 3)];
  return (
    <div className="pt-fitg">
      <ul className="pt-checks">
        {items.map((text, i) => (
          <li key={text}>
            <button
              type="button"
              role="checkbox"
              className="pt-chk"
              aria-checked={on[i] ? 'true' : 'false'}
              onClick={() => setOn((prev) => prev.map((v, j) => (j === i ? !v : v)))}
            >
              <span className="pt-box" aria-hidden="true">
                <svg className="ico" viewBox="0 0 24 24">
                  <path d="M5 12.5l4.2 4.2L19 7" />
                </svg>
              </span>
              <span>{text}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="pt-score">
        <span className="lglow" aria-hidden="true" />
        <span className="glass" aria-hidden="true" />
        <div className="pt-scorein">
          <div className="pt-sc" aria-live="polite" aria-atomic="true">
            <div className="pt-big">
              <span className="num">
                {n}/{items.length}
              </span>
            </div>
            <div className="pt-of">{of}</div>
            <p className="pt-msg">{msg}</p>
          </div>
          <a className="btn dark" href="#apply">
            {go}
            <svg className="ico flip" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}
