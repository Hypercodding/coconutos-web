import { cn } from '@/lib/cn';

export function Lead({ children, size = 'md', className }: { children: React.ReactNode; size?: 'lg' | 'md'; className?: string }) {
  return (
    <p
      className={cn(
        't-body m-0 text-ink-2',
        size === 'lg' ? 'text-[17px] leading-normal lg:text-xl' : 'text-base lg:text-[17px]',
        className,
      )}
    >
      {children}
    </p>
  );
}
