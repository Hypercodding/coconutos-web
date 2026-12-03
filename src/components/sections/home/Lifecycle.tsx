'use client';

import * as Tabs from '@radix-ui/react-tabs';
import { useEffect, useState, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type Stage = { key: string; n: string; t: string; d: string; note: string };

function useDesktop() {
  const [desk, setDesk] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const on = () => setDesk(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return desk;
}

/**
 * Lead → Support stage picker. Radix Tabs: arrow keys move between stages (up/down on desktop,
 * left/right on phones), Home/End jump, and the panel is labelled by its tab.
 */
export function Lifecycle({
  stages,
  panels,
  label,
  initial = 'quote',
}: {
  stages: Stage[];
  panels: Record<string, ReactNode>;
  label: string;
  initial?: string;
}) {
  const [value, setValue] = useState(initial);
  const desk = useDesktop();
  return (
    <Tabs.Root
      value={value}
      onValueChange={setValue}
      orientation={desk ? 'vertical' : 'horizontal'}
      activationMode="automatic"
      className="grid grid-cols-1 gap-4 lg:grid-cols-[360px_minmax(0,1fr)] lg:items-start lg:gap-10"
    >
      <Tabs.List
        aria-label={label}
        className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:-mx-10 md:px-10 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:border-line lg:p-0"
      >
        {stages.map((s) => (
          <Tabs.Trigger
            key={s.key}
            value={s.key}
            className={cn(
              'group flex flex-none cursor-pointer items-center gap-2 rounded-full border border-line-3 bg-paper px-4 py-2.5 text-[15px] font-semibold whitespace-nowrap text-ink',
              'data-[state=active]:border-ink data-[state=active]:bg-ink data-[state=active]:text-white',
              'lg:grid lg:w-full lg:grid-cols-[36px_minmax(0,1fr)] lg:items-start lg:gap-1.5 lg:rounded-none lg:border-0 lg:border-b lg:border-line lg:bg-transparent lg:px-3 lg:py-4 lg:text-start lg:whitespace-normal',
              'lg:data-[state=active]:border-line lg:data-[state=active]:bg-sand lg:data-[state=active]:text-ink',
            )}
          >
            <span className="font-mono text-[13px] font-medium text-muted-2 group-data-[state=active]:text-[#d6e6b5] lg:pt-0.5 lg:group-data-[state=active]:text-olive">
              {s.n}
            </span>
            <span className="flex flex-col gap-1">
              <span className="text-[15px] lg:text-lg lg:font-semibold lg:text-ink-2 lg:group-data-[state=active]:text-ink">
                {s.t}
              </span>
              <span
                aria-hidden="true"
                className="t-body hidden text-sm font-normal text-ink-2 lg:group-data-[state=active]:block"
              >
                {s.d}
              </span>
            </span>
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {stages.map((s) => (
        <Tabs.Content
          key={s.key}
          value={s.key}
          className="flex flex-col gap-3.5 outline-none focus-visible:outline-3 focus-visible:outline-offset-4"
        >
          <p className="t-body m-0 text-[15px] text-ink-2 lg:sr-only">{s.d}</p>
          {panels[s.key]}
          <p className="m-0 text-sm text-muted">{s.note}</p>
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}
