import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { RevealItem, RevealStagger } from './Reveal';

type Cols = 2 | 3 | 4;
const colClass: Record<Cols, string> = {
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-2 lg:grid-cols-3',
  4: 'md:grid-cols-2 lg:grid-cols-4',
};

/**
 * Hairline grid of cards (1 px gaps on a line-coloured ground), as used across the inner pages.
 * The card contents fade up one after another when the grid scrolls into view; the white cards
 * themselves stay put so the hairlines never flash.
 */
export function CardGrid({
  cols = 3,
  children,
  className,
  as = 'ul',
}: {
  cols?: Cols;
  children: ReactNode;
  className?: string;
  as?: 'ul' | 'dl';
}) {
  return (
    <RevealStagger
      as={as}
      role={as === 'ul' ? 'list' : undefined}
      className={cn(
        'm-0 grid list-none grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line p-0',
        colClass[cols],
        className,
      )}
    >
      {children}
    </RevealStagger>
  );
}

export function Card({
  n,
  title,
  children,
  as = 'li',
}: {
  n?: string;
  title: ReactNode;
  children?: ReactNode;
  as?: 'li' | 'div';
}) {
  const Tag = as;
  return (
    <Tag className="bg-paper p-5 sm:p-6">
      <RevealItem className="flex h-full flex-col gap-2">
        {n ? (
          <span
            className="flex size-7 items-center justify-center rounded-full bg-lime-soft text-sm font-semibold text-olive"
            aria-hidden="true"
          >
            {Number(n)}
          </span>
        ) : null}
        <strong className="text-body font-semibold">{title}</strong>
        {children ? <span className="t-body text-[15px] text-ink-2">{children}</span> : null}
      </RevealItem>
    </Tag>
  );
}

/** Rounded bordered panel. */
export function Panel({
  children,
  className,
  tone = 'white',
}: {
  children: ReactNode;
  className?: string;
  tone?: 'white' | 'lime' | 'dark';
}) {
  return (
    <div
      data-dark={tone === 'dark' ? '' : undefined}
      className={cn(
        'flex flex-col gap-2.5 rounded-2xl p-5 sm:p-7',
        tone === 'white' && 'border border-line bg-paper',
        tone === 'lime' && 'border border-line bg-lime-faint',
        tone === 'dark' && 'bg-ink text-white',
        className,
      )}
    >
      {children}
    </div>
  );
}
