import type { ComponentPropsWithoutRef, ElementType } from 'react';
import { cn } from '@/lib/cn';

type Props<T extends ElementType> = { as?: T; className?: string } & Omit<
  ComponentPropsWithoutRef<T>,
  'as' | 'className'
>;

/** Page width: 1440 max, 104 px gutters on desktop, 20 px on phones. */
export function Container<T extends ElementType = 'div'>({ as, className, ...rest }: Props<T>) {
  const Tag = (as ?? 'div') as ElementType;
  return (
    <Tag
      className={cn('mx-auto w-full max-w-[1440px] px-5 md:px-10 xl:px-[104px]', className)}
      {...rest}
    />
  );
}
