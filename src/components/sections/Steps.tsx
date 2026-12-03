import type { ReactNode } from 'react';
import { CheckList } from '@/components/ui/CheckList';
import { Heading } from '@/components/ui/Heading';
import { Lead } from '@/components/ui/Lead';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { StageScreen, type StageKey } from '@/components/mock/StageScreen';
import { cn } from '@/lib/cn';

export type Step = {
  key: string;
  n: string;
  short: string;
  t: string;
  d: string;
  points: string[];
  client: string;
};

/**
 * How-it-works step sections: copy on one side, the matching product screen on the other. From
 * 1024 px the sides alternate, so six steps do not read as one repeated block. `interlude` is
 * rendered after the step at `interludeAfter` (a break in the run, e.g. a big-number row).
 */
export function Steps({
  steps,
  locale,
  stepOf,
  clientSees,
  interlude,
  interludeAfter = 2,
}: {
  steps: Step[];
  locale: string;
  /** "Step {n} of {total}" */
  stepOf: string;
  clientSees: string;
  interlude?: ReactNode;
  interludeAfter?: number;
}) {
  return (
    <>
      {steps.map((s, i) => {
        const flip = i % 2 === 1;
        return (
          <div key={s.key}>
            <Section
              id={`step-${s.key}`}
              labelledBy={`h-${s.key}`}
              className="border-t border-line"
            >
              <div
                className={cn(
                  'grid grid-cols-1 items-start gap-8 md:grid-cols-2 lg:gap-14',
                  flip
                    ? 'lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]'
                    : 'lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]',
                )}
              >
                <Reveal className={cn('flex flex-col gap-4', flip && 'lg:order-2')}>
                  <p className="m-0 text-[15px] font-semibold text-olive">
                    {stepOf
                      .replace('{n}', String(Number(s.n)))
                      .replace('{total}', String(steps.length))}{' '}
                    · {s.short}
                  </p>
                  <Heading id={`h-${s.key}`}>{s.t}</Heading>
                  <Lead>{s.d}</Lead>
                  <CheckList items={s.points} size="sm" />
                  <p className="t-body m-0 mt-1 rounded-[10px] border border-line bg-sand-2 px-3.5 py-3 text-[15px] text-ink-2">
                    <strong className="text-ink">{clientSees}</strong> {s.client}
                  </p>
                </Reveal>
                <Reveal y={12} delay={0.08} className={cn(flip && 'lg:order-1')}>
                  <StageScreen stage={s.key as StageKey} locale={locale} />
                </Reveal>
              </div>
            </Section>
            {i === interludeAfter ? interlude : null}
          </div>
        );
      })}
    </>
  );
}

/** A row of big numbers on the lime band: only true facts already stated on the site. */
export function BigNumbers({ label, items }: { label: string; items: { v: string; t: string }[] }) {
  return (
    <section aria-label={label} className="bg-lime py-section text-[#2c3d07]">
      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-8 lg:px-10 xl:px-[104px]">
        <ul
          role="list"
          className="m-0 grid list-none grid-cols-2 gap-x-6 gap-y-8 p-0 lg:grid-cols-4"
        >
          {items.map((it) => (
            <li key={it.t} className="flex flex-col gap-2 border-t-2 border-[#2c3d07] pt-4">
              <strong className="text-[clamp(3rem,2rem+4vw,5.5rem)] leading-none font-semibold tracking-[-0.04em] tabular-nums">
                {it.v}
              </strong>
              <span className="t-body text-[15px] lg:text-base">{it.t}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
