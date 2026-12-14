'use client';

import { useState } from 'react';
import { formatPrice, perMonth, perYear, PLAN_NAMES, PRICES } from '@/content/pricing';
import { SegRadios } from './SegRadios';
import { usePricing } from './PricingV2State';

export type CalcStrings = {
  teamSize: string;
  fewer: string;
  more: string;
  planL: string;
  calcNote: string;
  /** "{n} people on {p}, billed monthly" */
  headM: string;
  headY: string;
  perMonth: string;
  perMonthY: string;
  perPerson: string;
  monthlyBill: string;
  yearlyBill: string;
  saved: string;
  clientsL: string;
  clientsV: string;
};

const MIN = 1;
const MAX = 200;
const QUICK = [3, 5, 10, 25];
const DOTS = 40;

/** Team-size calculator. Follows the billing period and currency chosen in the hero. */
export function Calculator({ s }: { s: CalcStrings }) {
  const { bill, cur } = usePricing();
  const [people, setPeople] = useState(5);
  const [plan, setPlan] = useState(2);
  const yr = bill === 'year';
  const n = people;
  const setP = (v: number) => setPeople(Math.max(MIN, Math.min(MAX, v)));

  const monthly = PRICES[cur][plan] ?? 0;
  const moTot = n * monthly;
  const yrTot = n * perYear(cur, plan);
  const name = PLAN_NAMES[plan] ?? '';
  const head = (yr ? s.headY : s.headM).replace('{n}', String(n)).replace('{p}', name);
  const money = (v: number) => formatPrice(cur, v);

  return (
    <div className="prc-calc">
      <div className="prc-cp">
        <div>
          <span className="prc-lab" id="prc-size-l">
            {s.teamSize}
          </span>
          <div className="prc-stepr">
            <div className="prc-step" role="group" aria-labelledby="prc-size-l">
              <button type="button" aria-label={s.fewer} onClick={() => setP(n - 1)}>
                <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h14" />
                </svg>
              </button>
              <span className="num" aria-live="polite">
                {n}
              </span>
              <button type="button" aria-label={s.more} onClick={() => setP(n + 1)}>
                <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
            </div>
            <div className="prc-quick">
              {QUICK.map((q) => (
                <button
                  key={q}
                  type="button"
                  className="prc-qb"
                  aria-pressed={n === q}
                  onClick={() => setP(q)}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div>
          <span className="prc-lab" id="prc-plan-l">
            {s.planL}
          </span>
          <SegRadios
            labelledBy="prc-plan-l"
            value={plan}
            onChange={setPlan}
            latin
            options={[1, 2, 3].map((i) => ({ v: i, t: PLAN_NAMES[i] ?? '' }))}
          />
        </div>
        <div className="prc-dots" aria-hidden="true">
          {Array.from({ length: Math.min(n, DOTS) }, (_, i) => (
            <i key={i} />
          ))}
          {n > DOTS ? <span className="num">+{n - DOTS}</span> : null}
        </div>
        <p className="prc-cnote">{s.calcNote}</p>
      </div>
      <div className="prc-rc" aria-live="polite">
        <span className="l">{head}</span>
        <div className="prc-tot">
          <span className="num">{money(yr ? yrTot / 12 : moTot)}</span>
          <small>{yr ? s.perMonthY : s.perMonth}</small>
        </div>
        <dl className="prc-rows">
          <div>
            <dt>{s.perPerson}</dt>
            <dd>
              <span className="num">{money(perMonth(cur, plan, yr))}</span>
            </dd>
          </div>
          <div>
            <dt>{s.monthlyBill}</dt>
            <dd>
              <span className="num">{money(moTot)}</span>
            </dd>
          </div>
          <div>
            <dt>{s.yearlyBill}</dt>
            <dd>
              <span className="num">{money(yrTot)}</span>
            </dd>
          </div>
          <div>
            <dt>{s.saved}</dt>
            <dd>
              <span className="prc-save">
                <span className="num">{money(moTot * 12 - yrTot)}</span>
              </span>
            </dd>
          </div>
          <div>
            <dt>{s.clientsL}</dt>
            <dd>
              <span className="prc-free">
                <svg className="ico s" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m5 12 5 5 9-10" />
                </svg>
                {s.clientsV}
              </span>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
