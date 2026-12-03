'use client';

import { useState } from 'react';
import { AnimatedPrice } from '@/components/ui/AnimatedPrice';
import { RevealItem, RevealStagger } from '@/components/ui/Reveal';
import { Segmented } from '@/components/ui/Segmented';
import { Badge } from '@/components/ui/Badge';
import { Heading } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import { CURRENCIES, PRICES, type Currency } from '@/content/pricing';
import { cn } from '@/lib/cn';

export type TeaserPlan = { name: string; who: string; features: string[] };

/** Home page plan strip with a currency toggle (USD / PKR / AED). */
export function PlanCards({
  id,
  title,
  plans,
  strings,
  dir,
}: {
  dir?: 'ltr' | 'rtl';
  id: string;
  title: string;
  plans: TeaserPlan[];
  strings: { currency: string; trial: string; free: string; per: string };
}) {
  const [cur, setCur] = useState<Currency>('USD');
  return (
    <div className="flex flex-col gap-6 lg:gap-11">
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
      {/* Cells lift 2 px on hover (150 ms); the end cells carry the rounded corners so nothing clips. */}
      <RevealStagger
        as="ul"
        role="list"
        stagger={0.07}
        className="m-0 grid list-none grid-cols-1 gap-3 p-0 md:grid-cols-2 lg:grid-cols-4 lg:gap-0"
      >
        {plans.map((p, i) => (
          <RevealItem
            as="li"
            key={p.name}
            className={cn(
              'relative flex flex-col gap-3.5 rounded-xl border border-line-2 px-5 py-5 sm:px-[22px] sm:py-6',
              'transition-[transform,box-shadow] duration-150 ease-out hover:z-10 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(18,26,22,0.10)]',
              // Desktop: one strip with shared hairlines; the end cells carry the rounded corners.
              'lg:rounded-none lg:first:rounded-s-xl lg:last:rounded-e-xl',
              i > 0 && 'lg:-ms-px lg:border-s-line',
              p.name === 'Pro' ? 'bg-lime-faint' : 'bg-paper',
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <strong lang="en" className="text-lg font-semibold">
                {p.name}
              </strong>
              {p.name === 'Pro' ? <Badge tone="ok">{strings.trial}</Badge> : null}
            </div>
            <span className="flex items-baseline gap-1.5">
              <AnimatedPrice
                cur={cur}
                value={PRICES[cur][i] ?? 0}
                className="text-[34px] font-semibold tracking-[-0.02em]"
              />
              <span className="text-[13px] text-muted-2">
                {i === 0 ? strings.free : strings.per}
              </span>
            </span>
            <span className="t-body text-sm text-ink-2">{p.who}</span>
            <ul role="list" className="t-body m-0 flex list-none flex-col gap-1.5 p-0 text-sm">
              {p.features.map((x) => (
                <li key={x} className="flex gap-2">
                  <Icon
                    name="check"
                    size={16}
                    strokeWidth={2.6}
                    className="mt-0.5 flex-none text-olive"
                  />
                  {x}
                </li>
              ))}
            </ul>
          </RevealItem>
        ))}
      </RevealStagger>
    </div>
  );
}
