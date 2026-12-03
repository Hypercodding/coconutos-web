import type { ReactNode } from 'react';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { Lead } from '@/components/ui/Lead';
import { cn } from '@/lib/cn';

/** Inner-page hero. Never animated: the h1 is the LCP element and must render immediately. */
export function PageHero({
  eyebrow,
  title,
  lead,
  children,
  className,
  titleClass,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  className?: string;
  titleClass?: string;
}) {
  return (
    <section
      aria-labelledby="h1"
      className={cn('pt-[clamp(2rem,1.25rem+3.333vw,4.5rem)]', className)}
    >
      <Container className="flex flex-col gap-5">
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <Heading as="h1" id="h1" className={cn('max-w-[1040px]', titleClass)}>
          {title}
        </Heading>
        {lead ? (
          <Lead size="lg" className="max-w-[660px]">
            {lead}
          </Lead>
        ) : null}
        {children}
      </Container>
    </section>
  );
}

export function CtaRow({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('mt-1.5 flex flex-wrap gap-2.5 sm:gap-3', className)}>{children}</div>;
}

export function MonoNote({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn('m-0 font-mono text-[13px] leading-[1.6] text-muted sm:text-sm', className)}>
      {children}
    </p>
  );
}
