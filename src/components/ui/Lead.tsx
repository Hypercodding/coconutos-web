import { cn } from '@/lib/cn';

export function Lead({
  children,
  size = 'md',
  className,
}: {
  children: React.ReactNode;
  size?: 'lg' | 'md';
  className?: string;
}) {
  return (
    <p
      className={cn(
        't-body measure m-0 text-ink-2',
        size === 'lg' ? 'text-lead' : 'text-body',
        className,
      )}
    >
      {children}
    </p>
  );
}
