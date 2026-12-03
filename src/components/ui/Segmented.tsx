'use client';

import * as RG from '@radix-ui/react-radio-group';
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type SegmentOption = { value: string; label: ReactNode; lang?: string; mono?: boolean };

/**
 * Segmented toggle built on Radix RadioGroup: role=radiogroup, arrow keys move between options,
 * and the selected option is shown with a white chip and an ink outline (not colour alone).
 */
export function Segmented({
  label,
  value,
  onValueChange,
  options,
  className,
  size = 'md',
  dir,
}: {
  label: string;
  value: string;
  onValueChange: (v: string) => void;
  options: SegmentOption[];
  className?: string;
  /** Reading direction when it differs from the page's (English content on an RTL page). */
  dir?: 'ltr' | 'rtl';
  size?: 'sm' | 'md';
}) {
  return (
    <RG.Root
      aria-label={label}
      value={value}
      onValueChange={onValueChange}
      orientation="horizontal"
      dir={dir}
      className={cn('inline-flex rounded-[10px] border border-line-3 bg-sand p-[3px]', className)}
    >
      {options.map((o) => (
        <RG.Item
          key={o.value}
          value={o.value}
          lang={o.lang}
          className={cn(
            'flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border-0 bg-transparent px-3.5 text-sm font-semibold text-ink transition-[background-color,box-shadow,transform] duration-150 ease-out active:scale-[0.97]',
            'data-[state=checked]:bg-paper data-[state=checked]:shadow-[0_1px_2px_rgba(18,26,22,0.18),0_0_0_1px_#121A16]',
            size === 'md' ? 'min-h-11' : 'min-h-9',
            o.mono && 'min-w-[52px] font-mono',
          )}
        >
          {o.label}
        </RG.Item>
      ))}
    </RG.Root>
  );
}
