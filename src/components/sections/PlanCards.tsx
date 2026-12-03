'use client';

import { useState } from 'react';
import { AnimatedPrice } from '@/components/ui/AnimatedPrice';
import { RevealItem, RevealStagger } from '@/components/ui/Reveal';
import { Segmented } from '@/components/ui/Segmented';
import { Badge } from '@/components/ui/Badge';
import { buttonClass } from '@/components/ui/Button';
import { Heading } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import { SmartLink } from '@/components/ui/SmartLink';
import { CURRENCIES, PRICES, planHref, type Currency } from '@/content/pricing';
import { cn } from '@/lib/cn';

/** Same plan strings as /pricing (Pricing.plans), so the two never drift apart. */
export type TeaserPlan = {
  name: string;
  who: string;
  cta: string;
  lead: string;
  features: string[];
};

/** Home page plan strip with a currency toggle (USD / PKR / AED) and a button per plan. */
export function PlanCards({
  id,
  title,
  plans,
  strings,
  dir,
  signUp,
}: {
  dir?: 'ltr' | 'rtl';
  id: string;
  title: string;
  plans: TeaserPlan[];
  strings: { currency: string; trial: string; free: string; per: string };
  signUp: string;
}) {
  const [cur, setCur] = useState<Currency>('USD');
  return (
    <div className="flex flex-col gap-6 lg:gap-10">
      <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-4">
        <Heading id={id} className="flex-[1_1_560px]">
          {title}
        </Heading>
        <Segmented
          label={strings.currency}
          value={cur}
          dir={dir}
          onValueChange={(v) => setCur(v as Currency)}
          options={CURRENCIES.map((c) => ({ value: c, label: c, lang: 'en' }))}
        />
      </div>
      <RevealStagger
        as="ul"
        role="list"
        stagger={0.07}
        className="m-0 grid list-none grid-cols-1 gap-3 p-0 md:grid-cols-2 lg:grid-cols-4"
      >
        {plans.map((p, i) => {
          const pop = p.name === 'Pro';
          return (
            <RevealItem
              as="li"
              key={p.name}
              className={cn(
                'relative flex flex-col gap-3 rounded-xl px-5 py-5 sm:px-[22px] sm:py-6',
                'transition-[transform,box-shadow] duration-150 ease-out hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(18,26,22,0.10)]',
                pop ? 'border-2 border-ink bg-paper' : 'border border-line-2 bg-paper',
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <strong lang="en" className="text-lg font-semibold">
                  {p.name}
                </strong>
                {pop ? <Badge tone="ok">{strings.trial}</Badge> : null}
              </div>
              <span className="flex items-baseline gap-1.5">
                <AnimatedPrice
                  cur={cur}
                  value={PRICES[cur][i] ?? 0}
                  className="text-[34px] font-semibold tracking-[-0.02em]"
                />
                <span className="text-sm text-ink-2">{i === 0 ? strings.free : strings.per}</span>
              </span>
              <span className="t-body text-[15px] text-ink-2">{p.who}</span>
              <span className="hidden border-t border-line pt-3 text-sm font-semibold md:block">
                {p.lead}
              </span>
              <ul
                role="list"
                className="t-body m-0 hidden list-none flex-col gap-1.5 p-0 text-[15px] md:flex"
              >
                {p.features.slice(0, 3).map((x) => (
                  <li key={x} className="flex gap-2">
                    <Icon
                      name="check"
                      size={16}
                      strokeWidth={2.6}
                      className="mt-1 flex-none text-olive"
                    />
                    {x}
                  </li>
                ))}
              </ul>
              <SmartLink
                href={planHref(i, signUp)}
                className={buttonClass({
                  variant: pop ? 'lime' : 'line',
                  size: 'md',
                  className: 'mt-auto min-h-11 w-full rounded-[11px]',
                })}
              >
                {p.cta}
                <span className="sr-only"> ({p.name})</span>
              </SmartLink>
            </RevealItem>
          );
        })}
      </RevealStagger>
    </div>
  );
}
