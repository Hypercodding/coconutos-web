import { CheckList } from '@/components/ui/CheckList';
import { Heading } from '@/components/ui/Heading';
import { Reveal } from '@/components/ui/Reveal';
import { cn } from '@/lib/cn';

export function ChecksPanel({
  id,
  title,
  items,
  tone = 'white',
  delay = 0,
  kicker,
}: {
  id: string;
  title: string;
  /** Small label above the title (e.g. "What you get" above the offer). */
  kicker?: string;
  items: string[];
  tone?: 'white' | 'lime';
  delay?: number;
}) {
  return (
    <Reveal
      delay={delay}
      className={cn(
        'flex flex-col gap-[18px] rounded-[18px] border border-line p-6 lg:p-8',
        tone === 'lime' ? 'border-transparent bg-lime' : 'bg-paper',
      )}
    >
      {kicker ? <p className="m-0 text-[15px] font-semibold">{kicker}</p> : null}
      <Heading id={id} as="h2" size={kicker ? 'h2' : 'h3'}>
        {title}
      </Heading>
      <CheckList items={items} />
    </Reveal>
  );
}
