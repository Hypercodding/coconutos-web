'use client';

import { useState } from 'react';

/** FAQ disclosure list: one answer open at a time, the first open to start. */
export function PricingFaq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="prc-fl">
      {items.map((it, i) => {
        const on = open === i;
        const bid = `prc-qb${i}`;
        const pid = `prc-qp${i}`;
        return (
          <div className="prc-q" key={it.q}>
            <h3>
              <button
                type="button"
                className="prc-qbtn"
                id={bid}
                aria-expanded={on}
                aria-controls={pid}
                onClick={() => setOpen(on ? -1 : i)}
              >
                <span>{it.q}</span>
                <span className="prc-dot" data-open={on ? 'yes' : 'no'} aria-hidden="true">
                  {on ? '−' : '+'}
                </span>
              </button>
            </h3>
            <div id={pid} role="region" aria-labelledby={bid} hidden={!on}>
              <p className="prc-a">{it.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
