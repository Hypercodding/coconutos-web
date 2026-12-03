import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Container } from './Container';

type Tone = 'white' | 'sand' | 'dark';
type Space = 'default' | 'roomy' | 'none' | 'top-none' | 'bottom-none';

const tones: Record<Tone, string> = {
  white: 'bg-paper',
  sand: 'bg-sand border-y border-line',
  dark: 'bg-ink text-white',
};
const spaces: Record<Space, string> = {
  default: 'py-14 lg:py-[104px]',
  roomy: 'py-14 lg:py-28',
  none: '',
  'top-none': 'pb-14 lg:pb-[104px]',
  'bottom-none': 'pt-14 lg:pt-[104px]',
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
