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
}: {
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
          onValueChange={(v) => setCur(v as Currency)}
          options={CURRENCIES.map((c) => ({ value: c, label: c, lang: 'en' }))}
        />
      </div>
      {/* Cells lift 2 px on hover (150 ms); the end cells carry the rounded corners so nothing clips. */}
      <RevealStagger
        as="ul"
        role="list"
        stagger={0.07}
        className="m-0 grid list-none grid-cols-1 rounded-xl border border-line-2 bg-paper p-0 lg:grid-cols-4"
      >
        {plans.map((p, i) => (
          <RevealItem
            as="li"
            key={p.name}
            className={cn(
              'relative flex flex-col gap-3.5 px-[22px] py-6',
              'transition-[transform,box-shadow] duration-150 ease-out hover:z-10 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(18,26,22,0.10)]',
              'first:rounded-t-[11px] last:rounded-b-[11px] lg:first:rounded-none lg:first:rounded-s-[11px] lg:last:rounded-none lg:last:rounded-e-[11px]',
              i > 0 && 'border-t border-line lg:border-s lg:border-t-0',
              p.name === 'Pro' ? 'bg-lime-faint' : 'bg-paper',
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <strong lang="en" className="text-lg font-semibold">
                {p.name}
              </strong>
              {p.name === 'Pro' ? (
                <Badge tone="ok" className="text-[11px]">
                  {strings.trial}
                </Badge>
              ) : null}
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
            <ul role="list" className="m-0 flex list-none flex-col gap-1.5 p-0 text-sm">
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
