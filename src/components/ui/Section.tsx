import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Container } from './Container';

type Tone = 'white' | 'sand' | 'dark' | 'lime';
type Space = 'default' | 'roomy' | 'none' | 'top-none' | 'bottom-none';

const tones: Record<Tone, string> = {
  white: 'bg-paper',
  sand: 'bg-sand border-y border-line',
  dark: 'bg-ink text-white',
  /** A page's one lime moment; text stays ink. */
  lime: 'bg-lime text-ink',
};
const spaces: Record<Space, string> = {
  default: 'py-section',
  roomy: 'py-section-roomy',
  none: '',
  'top-none': 'pb-section',
  'bottom-none': 'pt-section',
};

type Props = Omit<ComponentPropsWithoutRef<'section'>, 'children'> & {
  tone?: Tone;
  space?: Space;
  labelledBy?: string;
  inner?: string;
  children: ReactNode;
};

export function Section({
  tone = 'white',
  space = 'default',
  labelledBy,
  className,
  inner,
  children,
  ...rest
}: Props) {
  return (
    <section
      aria-labelledby={labelledBy}
      data-dark={tone === 'dark' ? '' : undefined}
      className={cn(tones[tone], spaces[space], className)}
      {...rest}
    >
      <Container className={inner}>{children}</Container>
    </section>
  );
}
