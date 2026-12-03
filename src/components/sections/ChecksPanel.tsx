import { CheckList } from '@/components/ui/CheckList';
import { Heading } from '@/components/ui/Heading';
import { cn } from '@/lib/cn';

export function ChecksPanel({
  id,
  title,
  items,
  tone = 'white',
}: {
  id: string;
  title: string;
  items: string[];
  tone?: 'white' | 'lime';
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-[18px] rounded-[18px] border border-line p-6 lg:p-8',
        tone === 'lime' ? 'bg-lime-faint' : 'bg-paper',
      )}
    >
      <Heading id={id} as="h2" size="h3">
        {title}
      </Heading>
      <CheckList items={items} />
    </div>
  );
}
