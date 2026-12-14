'use client';

import { formatPrice, perMonth, perYear, PLAN_NAMES, POPULAR_PLAN } from '@/content/pricing';
import { SmartLink } from '@/components/ui/SmartLink';
import { usePricing } from './PricingV2State';

export type PlanCopy = { who: string; lead: string; features: string[] };
export type PlanStrings = {
  popular: string;
  per: string;
  forever: string;
  noCard: string;
  billedM: string;
  /** "Billed {p} a year per person" */
  billedY: string;
  cta: string;
};

const fmt = (n: number) => Math.round(n).toLocaleString('en-US');

export function PlanCards({ plans, s, href }: { plans: PlanCopy[]; s: PlanStrings; href: string }) {
  const { bill, cur } = usePricing();
  const yr = bill === 'year';
  return (
    <div className="plans2">
      {PLAN_NAMES.map((name, i) => {
        const p = plans[i];
        if (!p) return null;
        const top = i === POPULAR_PLAN;
        const pm = perMonth(cur, i, yr);
        const id = `prc-plan-${i}`;
        return (
          <article key={name} className="plan2" data-top={top ? 'yes' : 'no'} aria-labelledby={id}>
            <div className="pn">
              <h3 id={id} lang="en">
                {name}
              </h3>
              {top ? <span className="ptag">{s.popular}</span> : null}
            </div>
            <div className="pp">
              {cur !== 'USD' ? (
                <span className="prc-cur" lang="en">
                  {cur}
                </span>
              ) : null}
              <span className="num">{cur === 'USD' ? `$${fmt(pm)}` : fmt(pm)}</span>
              <small>{i === 0 ? s.forever : s.per}</small>
            </div>
            <div className="pbill">
              {i === 0
                ? s.noCard
                : yr
                  ? s.billedY.replace('{p}', formatPrice(cur, perYear(cur, i)))
                  : s.billedM}
            </div>
            <p className="pd">{p.who}</p>
            <ul>
              <li className="prc-li0">{p.lead}</li>
              {p.features.map((f) => (
                <li key={f}>
                  <svg className="ico s" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m5 12 5 5 9-10" />
                  </svg>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <SmartLink className="pcta" href={href}>
              {s.cta}
            </SmartLink>
          </article>
        );
      })}
    </div>
  );
}
