import { cn } from '@/lib/cn';
import { Icon } from './Icon';

export function CheckList({
  items,
  size = 'md',
  className,
}: {
  items: string[];
  size?: 'sm' | 'md';
  className?: string;
}) {
  return (
    <ul
      role="list"
      className={cn(
        't-body m-0 flex list-none flex-col p-0',
        size === 'md' ? 'gap-3 text-base' : 'gap-2.5 text-[15px]',
        className,
      )}
    >
      {items.map((x) => (
        <li key={x} className="flex gap-3">
          <Icon
            name="check"
            size={16}
            strokeWidth={2.4}
            className="mt-[5px] flex-none text-olive"
          />
          <span>{x}</span>
        </li>
      ))}
    </ul>
  );
}
