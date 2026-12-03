import { cn } from '@/lib/cn';

export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <p className={cn('t-eyebrow m-0', className)}>{children}</p>;
}
