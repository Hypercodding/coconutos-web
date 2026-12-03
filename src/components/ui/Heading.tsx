import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

type Size = 'display' | 'h1' | 'h2' | 'h3' | 'h4';
const sizes: Record<Size, string> = {
  display: 't-display text-[40px] lg:text-[84px] lg:leading-none',
  h1: 't-h1 text-[40px] lg:text-[72px]',
  h2: 't-h2 text-[30px] lg:text-[44px]',
  h3: 'text-xl font-semibold lg:text-[22px]',
  h4: 'text-[17px] font-semibold',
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
