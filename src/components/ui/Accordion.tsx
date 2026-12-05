'use client';

import * as A from '@radix-ui/react-accordion';
import { useState } from 'react';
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
  const [value, setValue] = useState(defaultOpen >= 0 ? `i${defaultOpen}` : '');
  return (
    <A.Root
      type="single"
      collapsible
      value={value}
      onValueChange={setValue}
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
          {/* forceMount keeps every answer in the HTML, so search engines and AI assistants can read
              all of them, not just the one open by default. Closed answers are hidden="until-found":
              out of sight and out of the accessibility tree, but find-in-page can still reveal them,
              and that opens the item. */}
          <A.Content
            forceMount
            hidden={value !== `i${i}`}
            ref={(el) => {
              if (!el) return;
              // React only writes hidden as a boolean; upgrade it in the browser.
              if (el.hidden) el.setAttribute('hidden', 'until-found');
              const open = () => setValue(`i${i}`);
              el.addEventListener('beforematch', open);
              return () => el.removeEventListener('beforematch', open);
            }}
            className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
          >
            <p className="t-body m-0 pe-4 pb-5 text-body text-ink-2 sm:pe-11">{it.a}</p>
          </A.Content>
        </A.Item>
      ))}
    </A.Root>
  );
}
