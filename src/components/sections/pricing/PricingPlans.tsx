'use client';

import { AnimatePresence, m } from 'motion/react';
import { useState } from 'react';
import { Badge } from '@/components/ui/Badge';
import { buttonClass } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Icon } from '@/components/ui/Icon';
import { Segmented } from '@/components/ui/Segmented';
import { SmartLink } from '@/components/ui/SmartLink';
import { CURRENCIES, formatPrice, PRICES, type Currency } from '@/content/pricing';
import { cn } from '@/lib/cn';

export type Plan = { name: string; who: string; cta: string; lead: string; features: string[] };
export type PricingStrings = {
  eyebrow: string;
  h1: string;
  lead: string;
  billing: string;
  monthly: string;
  yearly: string;
  save: string;
  currency: string;
  popular: string;
  free: string;
  per: string;
  noCard: string;
  billedM: string;
  billedY: string;
  foot: string;
};

/** Pricing hero with billing and currency toggles (radio groups) and the four plan cards. */
export function PricingPlans({
  s,
  plans,
  signUp,
}: {
  s: PricingStrings;
  plans: Plan[];
  signUp: string;
}) {
  const [bill, setBill] = useState<'month' | 'year'>('month');
  const [cur, setCur] = useState<Currency>('USD');
  const yearly = bill === 'year';

  return (
    <>
      <section aria-labelledby="h1" className="pt-9 lg:pt-[72px]">
        <Container className="flex flex-col gap-5">
          <Eyebrow>{s.eyebrow}</Eyebrow>
          <h1 id="h1" className="t-h1 m-0 max-w-[980px] text-[40px] lg:text-[72px]">
            {s.h1}
          </h1>
          <p className="t-body m-0 max-w-[640px] text-[17px] text-ink-2 lg:text-xl">{s.lead}</p>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <Segmented
              label={s.billing}
              value={bill}
              onValueChange={(v) => setBill(v as 'month' | 'year')}
              options={[
                { value: 'month', label: s.monthly },
                {
                  value: 'year',
                  label: (
                    <>
                      {s.yearly}
                      <span className="rounded-full bg-lime px-[7px] py-0.5 text-xs">{s.save}</span>
                    </>
                  ),
                },
              ]}
            />
            <Segmented
              label={s.currency}
              value={cur}
              onValueChange={(v) => setCur(v as Currency)}
              options={CURRENCIES.map((c) => ({ value: c, label: c, lang: 'en', mono: true }))}
            />
          </div>
        </Container>
      </section>

      <section aria-label={s.eyebrow} className="pt-10 lg:pt-14">
        <Container>
          <ul
            role="list"
            className="m-0 grid list-none grid-cols-1 items-stretch gap-6 p-0 md:grid-cols-2 lg:grid-cols-4 lg:gap-4"
          >
            {plans.map((p, i) => {
              const monthly = PRICES[cur][i] ?? 0;
              const per = yearly ? (monthly * 10) / 12 : monthly;
              const pop = p.name === 'Pro';
              const note =
                i === 0
                  ? s.noCard
                  : yearly
                    ? s.billedY.replace('{p}', formatPrice(cur, monthly * 10))
                    : s.billedM;
              return (
                <li key={p.name} className="flex">
                  <article
                    aria-labelledby={`plan-${i}`}
                    className={cn(
                      'relative box-border flex w-full flex-col gap-[18px] rounded-[18px] px-6 pt-7 pb-6',
                      pop ? 'border-2 border-ink bg-lime-faint' : 'border border-line-3 bg-paper',
                    )}
                  >
                    {pop ? (
                      <Badge tone="ink" className="absolute start-6 -top-[13px]">
                        {s.popular}
                      </Badge>
                    ) : null}
                    <div className="flex flex-col gap-1.5">
                      <h2 id={`plan-${i}`} lang="en" className="m-0 text-xl font-semibold">
                        {p.name}
                      </h2>
                      <p className="t-body m-0 text-sm text-ink-2 lg:min-h-11">{p.who}</p>
                    </div>
                    <div className="flex flex-col gap-1">
                      <p className="m-0 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                        <AnimatePresence mode="popLayout" initial={false}>
                          <m.strong
                            key={`${cur}-${bill}`}
                            dir="ltr"
                            className="text-[44px] leading-none font-semibold tracking-[-0.03em] tabular-nums [unicode-bidi:isolate]"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.2 }}
                          >
                            {formatPrice(cur, per)}
                          </m.strong>
                        </AnimatePresence>
                        <span className="text-sm text-muted">{i === 0 ? s.free : s.per}</span>
                      </p>
                      <p className="m-0 min-h-[18px] text-[13px] text-muted" aria-live="polite">
                        {note}
                      </p>
                    </div>
                    <SmartLink
                      href={signUp}
                      className={buttonClass({
                        variant: pop ? 'lime' : 'line',
                        size: 'md',
                        className: cn(
                          'min-h-[46px] rounded-[11px] py-1.5',
                          !pop && 'border-[#8a938e]',
                        ),
                      })}
                    >
                      {p.cta}
                      <span className="sr-only"> ({p.name})</span>
                    </SmartLink>
                    <div className="border-t border-line pt-4">
                      <p className="t-body m-0 mb-2.5 text-sm font-semibold">{p.lead}</p>
                      <ul
                        role="list"
                        className="t-body m-0 flex list-none flex-col gap-2.5 p-0 text-sm"
                      >
                        {p.features.map((x) => (
                          <li key={x} className="flex gap-2.5">
                            <Icon
                              name="check"
                              size={16}
                              strokeWidth={2.4}
                              className="mt-[3px] flex-none text-olive"
                            />
                            <span>{x}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
          <p className="t-body m-0 mt-5 text-sm text-muted">{s.foot}</p>
        </Container>
      </section>
    </>
  );
}
