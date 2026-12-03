'use client';

import * as A from '@radix-ui/react-accordion';
import { cn } from '@/lib/cn';

export type AccordionItem = { q: string; a: string };

/** FAQ accordion. Radix handles aria-expanded/controls, Enter/Space and arrow-key movement. */
export function Accordion({
  items,
  defaultOpen = 0,
  className,
}: {
  items: AccordionItem[];
  defaultOpen?: number;
  className?: string;
}) {
  return (
    <A.Root
      type="single"
      collapsible
      defaultValue={defaultOpen >= 0 ? `i${defaultOpen}` : undefined}
      className={cn('border-t border-ink', className)}
    >
      {items.map((it, i) => (
        <A.Item key={it.q} value={`i${i}`} className="border-b border-line">
          <A.Header asChild>
            <h3 className="m-0">
              <A.Trigger className="group t-body flex min-h-16 w-full cursor-pointer items-center justify-between gap-4 bg-transparent py-4 text-start text-[17px] font-semibold text-ink">
                {it.q}
                <span
                  aria-hidden="true"
                  className="flex size-7 flex-none items-center justify-center rounded-full bg-sand text-lg font-medium group-data-[state=open]:bg-lime"
                >
                  <span className="group-data-[state=open]:hidden">+</span>
                  <span className="hidden group-data-[state=open]:inline">−</span>
                </span>
              </A.Trigger>
            </h3>
          </A.Header>
          <A.Content className="overflow-hidden data-[state=closed]:animate-none">
            <p className="t-body m-0 pe-11 pb-5 text-base text-ink-2">{it.a}</p>
          </A.Content>
        </A.Item>
      ))}
    </A.Root>
  );
}
