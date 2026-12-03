'use client';

import * as A from '@radix-ui/react-accordion';
import { cn } from '@/lib/cn';
import { Icon } from './Icon';

export type AccordionItem = { q: string; a: string };

/**
 * FAQ accordion. Radix handles aria-expanded/controls, Enter/Space and arrow-key movement.
 * Answers open and close with a CSS height animation on --radix-accordion-content-height
 * (240 / 200 ms); the global reduced-motion rule makes it instant.
 */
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
              <A.Trigger className="group t-body flex min-h-16 w-full cursor-pointer items-center justify-between gap-4 bg-transparent py-4 text-start text-body font-semibold text-ink transition-colors duration-[120ms] hover:text-olive">
                {it.q}
                <span
                  aria-hidden="true"
                  className="flex size-7 flex-none items-center justify-center rounded-full bg-sand text-lg font-medium transition-[background-color,transform] duration-200 ease-out group-active:scale-90 group-data-[state=open]:bg-lime"
                >
                  <Icon
                    name="plus"
                    size={16}
                    strokeWidth={2.4}
                    className="transition-transform duration-200 ease-out group-data-[state=open]:rotate-45"
                  />
                </span>
              </A.Trigger>
            </h3>
          </A.Header>
          <A.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
            <p className="t-body m-0 pe-4 pb-5 text-body text-ink-2 sm:pe-11">{it.a}</p>
          </A.Content>
        </A.Item>
      ))}
    </A.Root>
  );
}
