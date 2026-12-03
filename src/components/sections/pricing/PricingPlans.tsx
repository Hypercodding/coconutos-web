'use client';

import { AnimatedPrice } from '@/components/ui/AnimatedPrice';
import { RevealItem, RevealStagger } from '@/components/ui/Reveal';
import { Badge } from '@/components/ui/Badge';
import { buttonClass } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Icon } from '@/components/ui/Icon';
import { Segmented } from '@/components/ui/Segmented';
import { SmartLink } from '@/components/ui/SmartLink';
import { CURRENCIES, formatPrice, planHref, PRICES, type Currency } from '@/content/pricing';
import { perMonth, usePricing } from './PricingState';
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
  const { bill, setBill, cur, setCur } = usePricing();
  const yearly = bill === 'year';

  return (
    <>
      <section aria-labelledby="h1" className="pt-[clamp(2rem,1.25rem+3.333vw,4.5rem)]">
        <Container className="flex flex-col gap-5">
          <Eyebrow>{s.eyebrow}</Eyebrow>
          <h1 id="h1" className="t-h1 m-0 max-w-[980px] text-h1">
            {s.h1}
          </h1>
          <p className="t-body m-0 max-w-[640px] text-lead text-ink-2">{s.lead}</p>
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
                      <span className="rounded-full bg-lime px-[7px] py-0.5 text-[13px]">
                        {s.save}
                      </span>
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
          <RevealStagger
            as="ul"
            role="list"
            stagger={0.07}
            className="m-0 grid list-none grid-cols-1 items-stretch gap-6 p-0 md:grid-cols-2 xl:grid-cols-4 xl:gap-4"
          >
            {plans.map((p, i) => {
              const monthly = PRICES[cur][i] ?? 0;
              const per = perMonth(monthly, bill);
              const pop = p.name === 'Pro';
              const note =
                i === 0
                  ? s.noCard
                  : yearly
                    ? s.billedY.replace('{p}', formatPrice(cur, monthly * 10))
                    : s.billedM;
              return (
                <RevealItem as="li" key={p.name} className="flex">
                  <article
                    aria-labelledby={`plan-${i}`}
                    className={cn(
                      'relative box-border flex w-full flex-col gap-[18px] rounded-[18px] px-6 pt-7 pb-6',
                      'transition-[transform,box-shadow] duration-150 ease-out hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(18,26,22,0.10)]',
                      // The page's one lime moment (#11): the recommended plan on a lime field, ink text.
                      pop ? 'border-2 border-ink bg-lime' : 'border border-line-3 bg-paper',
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
                      <p className="t-body m-0 text-[15px] text-ink-2 xl:min-h-11">{p.who}</p>
                    </div>
                    <div className="flex flex-col gap-1">
                      <p className="m-0 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                        <AnimatedPrice
                          cur={cur}
                          value={per}
                          className="text-[44px] leading-none font-semibold tracking-[-0.03em]"
                        />
                        <span className={cn('text-sm', pop ? 'text-ink-2' : 'text-muted')}>
                          {i === 0 ? s.free : s.per}
                        </span>
                      </p>
                      <p
                        className={cn(
                          'm-0 min-h-[18px] text-sm',
                          pop ? 'text-ink-2' : 'text-muted',
                        )}
                        aria-live="polite"
                      >
                        {note}
                      </p>
                    </div>
                    <SmartLink
                      href={planHref(i, signUp)}
                      className={buttonClass({
                        variant: pop ? 'ink' : 'line',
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
                    <div className={cn('border-t pt-4', pop ? 'border-ink/20' : 'border-line')}>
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
                </RevealItem>
              );
            })}
          </RevealStagger>
          <p className="t-body m-0 mt-5 text-sm text-ink-2">{s.foot}</p>
        </Container>
      </section>
    </>
  );
}
