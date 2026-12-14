'use client';

import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { LevelIcon, MX, type Level } from './levels';

/** Phone view of the access matrix: pick a role, see what it can reach. */
export function SecRoles({
  viewAs,
  roles,
  rows,
  shorts,
  staffNote,
}: {
  viewAs: string;
  roles: string[];
  rows: string[];
  shorts: Record<Level, string>;
  staffNote: string;
}) {
  const [ri, setRi] = useState(0);
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKey(e: KeyboardEvent<HTMLButtonElement>) {
    const rtl = getComputedStyle(e.currentTarget).direction === 'rtl';
    const fwd = rtl ? 'ArrowLeft' : 'ArrowRight';
    const back = rtl ? 'ArrowRight' : 'ArrowLeft';
    const i = tabs.current.indexOf(e.currentTarget);
    let n = -1;
    if (e.key === fwd) n = (i + 1) % roles.length;
    else if (e.key === back) n = (i - 1 + roles.length) % roles.length;
    else if (e.key === 'Home') n = 0;
    else if (e.key === 'End') n = roles.length - 1;
    if (n < 0) return;
    e.preventDefault();
    setRi(n);
    tabs.current[n]?.focus();
  }

  return (
    <>
      <div className="seg" role="tablist" aria-label={viewAs}>
        {roles.map((r, i) => {
          const on = i === ri;
          return (
            <button
              key={r}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              onKeyDown={onKey}
              id={`${id}-tab-${i}`}
              aria-selected={on}
              aria-controls={`${id}-panel`}
              tabIndex={on ? 0 : -1}
              className="segb"
              onClick={() => setRi(i)}
            >
              {on ? (
                <>
                  <span className="lglow" aria-hidden="true" />
                  <span className="glass" aria-hidden="true" />
                </>
              ) : null}
              <span>{r}</span>
            </button>
          );
        })}
      </div>
      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${ri}`}>
        <ul className="sec-plist">
          {rows.map((r, j) => {
            const k = MX[j]![ri] as Level;
            return (
              <li key={r}>
                <span>{r}</span>
                <span className="lbl">
                  <LevelIcon k={k} size="sm" />
                  <span>{shorts[k]}</span>
                </span>
              </li>
            );
          })}
        </ul>
        {ri === 6 ? <p className="sec-staffnote">{staffNote}</p> : null}
      </div>
    </>
  );
}
