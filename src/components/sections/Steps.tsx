import { CheckList } from '@/components/ui/CheckList';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { Lead } from '@/components/ui/Lead';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { StageScreen, type StageKey } from '@/components/mock/StageScreen';
import { Split } from './SectionHeader';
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

/** How-it-works step sections: copy on one side, the matching product screen on the other. */
export function Steps({
  steps,
  locale,
  of,
  clientSees,
}: {
  steps: Step[];
  locale: string;
  of: string;
  clientSees: string;
}) {
  return (
    <>
      {steps.map((s, i) => (
        <Section
          key={s.key}
          id={`step-${s.key}`}
          labelledBy={`h-${s.key}`}
          tone={i % 2 ? 'sand' : 'white'}
          className={cn('border-t border-line', i % 2 ? 'border-b-0' : '')}
        >
          <Split tablet>
            <Reveal className="flex flex-col gap-4">
              <Eyebrow>
                {s.n} {of} · {s.short}
              </Eyebrow>
              <Heading id={`h-${s.key}`}>{s.t}</Heading>
              <Lead>{s.d}</Lead>
              <CheckList items={s.points} size="sm" />
              <p
                className={cn(
                  't-body m-0 mt-1 rounded-[10px] border border-line px-3.5 py-3 text-sm text-ink-2',
                  i % 2 ? 'bg-paper' : 'bg-lime-faint',
                )}
              >
                <strong className="text-ink">{clientSees}</strong> {s.client}
              </p>
            </Reveal>
            <Reveal y={12} delay={0.08}>
              <StageScreen stage={s.key as StageKey} locale={locale} />
            </Reveal>
          </Split>
        </Section>
      ))}
    </>
  );
}
