import { RevealItem, RevealStagger } from '@/components/ui/Reveal';
import { cn } from '@/lib/cn';

export type TimelineItem = { when: string; t: string; d: string };

/** Four-step timeline; the first (current) step has a lime rule. Steps fade up in turn. */
export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <RevealStagger
      as="ol"
      stagger={0.08}
      className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2 lg:grid-cols-4 lg:gap-6"
    >
      {items.map((s, i) => (
        <RevealItem
          as="li"
          key={s.t}
          className={cn(
            'flex flex-col gap-1.5 border-t-[3px] pt-4',
            i === 0 ? 'border-lime' : 'border-line',
          )}
        >
          <span className="font-mono text-[13px] font-medium text-olive">{s.when}</span>
          <strong className="text-[17px] font-semibold">{s.t}</strong>
          <span className="t-body text-[15px] text-ink-2">{s.d}</span>
        </RevealItem>
      ))}
    </RevealStagger>
  );
}
