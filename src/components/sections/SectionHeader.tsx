import type { ReactNode } from 'react';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { Lead } from '@/components/ui/Lead';
import { Reveal } from '@/components/ui/Reveal';
import { cn } from '@/lib/cn';

export function SectionHeader({
  id,
  eyebrow,
  title,
  lead,
  className,
}: {
  id: string;
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  className?: string;
}) {
  return (
    <Reveal className={cn('flex flex-col gap-3.5', className)}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <Heading id={id} className="max-w-[860px]">
        {title}
      </Heading>
      {lead ? <Lead className="max-w-[620px]">{lead}</Lead> : null}
    </Reveal>
  );
}

/** Heading on the start side and a short lead on the end side (home page pattern). */
export function SectionHeaderWide({
  id,
  title,
  lead,
  className,
}: {
  id: string;
  title: ReactNode;
  lead?: ReactNode;
  className?: string;
}) {
  return (
    <Reveal className={cn('flex flex-wrap items-end justify-between gap-x-16 gap-y-4', className)}>
      <Heading id={id} className="flex-[1_1_480px]">
        {title}
      </Heading>
      {lead ? <Lead className="flex-[1_1_320px] lg:flex-[0_1_400px]">{lead}</Lead> : null}
    </Reveal>
  );
}

/** 5fr / 7fr split used across inner pages; stacks on phones. */
export function Split({
  children,
  className,
  align = 'start',
  even,
  tablet,
}: {
  children: ReactNode;
  className?: string;
  align?: 'start' | 'center';
  even?: boolean;
  /** Already two columns on tablets (md), e.g. copy beside a product screen. */
  tablet?: boolean;
}) {
  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-8 lg:gap-14',
        tablet && 'md:grid-cols-2',
        even ? 'lg:grid-cols-2' : 'lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]',
        align === 'center' ? 'items-center' : 'items-start',
        className,
      )}
    >
      {children}
    </div>
  );
}
