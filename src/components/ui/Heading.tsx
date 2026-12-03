import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

type Size = 'display' | 'h1' | 'h2' | 'h3' | 'h4';
const sizes: Record<Size, string> = {
  display: 't-display text-display',
  h1: 't-h1 text-h1',
  h2: 't-h2 text-h2',
  h3: 't-h3 text-h3',
  h4: 'text-body font-semibold',
};

type Props = {
  as?: 'h1' | 'h2' | 'h3' | 'h4';
  size?: Size;
  id?: string;
  className?: string;
  children: ReactNode;
};

export function Heading({ as = 'h2', size, id, className, children }: Props) {
  const Tag = as;
  return (
    <Tag
      id={id}
      className={cn('m-0 text-balance', sizes[size ?? (as === 'h1' ? 'h1' : as)], className)}
    >
      {children}
    </Tag>
  );
}
