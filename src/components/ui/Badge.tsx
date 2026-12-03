import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type Tone = 'ok' | 'warn' | 'info' | 'neutral' | 'ai' | 'new' | 'ink' | 'lime';
const tones: Record<Tone, string> = {
  ok: 'bg-lime-soft text-olive',
  warn: 'bg-warn-soft text-warn',
  info: 'bg-info-soft text-info',
  neutral: 'bg-sand text-ink-2',
  ai: 'bg-[#f4effe] text-ai',
  new: 'bg-[#fef3c7] text-warn-ink',
  ink: 'bg-ink text-white',
  lime: 'bg-lime text-ink',
};

export function Badge({
  tone = 'neutral',
  children,
  className,
}: {
  tone?: Tone;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-[3px] text-[13px] font-semibold whitespace-nowrap',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Text colour for a value in the product mockups (colour plus the word itself; never colour alone). */
export const toneText: Record<string, string> = {
  ok: 'text-olive',
  warn: 'text-warn',
  info: 'text-info',
  '': 'text-ink',
  neutral: 'text-ink-2',
};
