'use client';

import { useState } from 'react';
import { SmartLink } from '@/components/ui/SmartLink';
import { Glass, Seg, type HomeT } from './text';
import { tabKeys } from './useTabs';

type Props = Pick<
  HomeT,
  | 'priceH'
  | 'priceLead'
  | 'billAria'
  | 'monthly'
  | 'yearly'
  | 'topTag'
  | 'per'
  | 'forever'
  | 'noCard'
  | 'billedYear'
  | 'billedMonth'
  | 'planD'
  | 'planF'
  | 'calcY'
  | 'calcM'
  | 'fullLink'
  | 'cta'
>;

/** Plan name, monthly price, yearly price per month (USD per person). */
const PLANS = [
  ['Free', 0, 0],
  ['Starter', 18, 15],
  ['Pro', 35, 29],
  ['Business', 60, 50],
] as const;
const BILLS = ['month', 'year'] as const;
type Bill = (typeof BILLS)[number];

/** Pricing teaser: four plans with a monthly / yearly switch. */
export function HomePricing({ t, rtl, signUp }: { t: Props; rtl: boolean; signUp: string }) {
  const [bill, setBill] = useState<Bill>('year');
  const yr = bill === 'year';
  const onKey = tabKeys(BILLS, bill, setBill);
  const label: Record<Bill, string> = { month: t.monthly, year: t.yearly };

  return (
    <section className="price2" aria-labelledby="pricing">
      <div className="wrap">
        <div className="sechead">
          <div>
            <h2 className="h2" id="pricing">
              {t.priceH}
            </h2>
          </div>
          <div className="phead">
            <p className="lead-p">{t.priceLead}</p>
            <div className="seg sm" role="tablist" aria-label={t.billAria}>
              {BILLS.map((k) => {
                const sel = k === bill;
                return (
                  <button
                    key={k}
                    id={`bill-tab-${k}`}
                    type="button"
                    role="tab"
                    className="segb"
                    aria-selected={sel}
                    aria-controls="bill-panel"
                    tabIndex={sel ? 0 : -1}
                    onClick={() => setBill(k)}
                    onKeyDown={onKey}
                  >
                    {sel ? <Glass /> : null}
                    <span>{label[k]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
        <div id="bill-panel" role="tabpanel" aria-labelledby={`bill-tab-${bill}`}>
          <div className="plans2">
            {PLANS.map(([n, m, y], i) => {
              const top = n === 'Pro';
              const x = rtl ? `[[$${m * 10}]]` : `$${m * 10}`;
              const billed =
                m === 0 ? t.noCard : yr ? t.billedYear.replace('{x}', x) : t.billedMonth;
              return (
                <div key={n} className="plan2" data-top={top ? 'yes' : 'no'}>
                  <div className="pn">
                    <h3 lang="en" dir="ltr">
                      {n}
                    </h3>
                    {top ? <span className="ptag">{t.topTag}</span> : null}
                  </div>
                  <div className="pp">
                    <span className="num">{m === 0 ? '$0' : `$${yr ? y : m}`}</span>
                    <small>{m === 0 ? t.forever : t.per}</small>
                  </div>
                  <div className="pbill">
                    <Seg s={billed} />
                  </div>
                  <p className="pd">{t.planD[i]}</p>
                  <ul>
                    {t.planF[i]!.map((f) => (
                      <li key={f}>
                        <svg className="ico s" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="m5 12 5 5 9-10" />
                        </svg>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <SmartLink className="pcta" href={signUp}>
                    {t.cta}
                  </SmartLink>
                </div>
              );
            })}
          </div>
          <div className="pfoot">
            <p>
              <Seg s={yr ? t.calcY : t.calcM} />
            </p>
            <SmartLink href="/pricing">
              {t.fullLink}{' '}
              <svg className="ico s flip" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </SmartLink>
          </div>
        </div>
      </div>
    </section>
  );
}
