'use client';

import * as Tabs from '@radix-ui/react-tabs';
import type { ReactNode } from 'react';

/**
 * Phone layout of the comparison: one plan per tab (Radix Tabs, arrow-key navigation). The tab
 * strip sticks under the site header while the features scroll.
 */
export function PlanTabs({
  label,
  plans,
  prices,
  panels,
  initial = 2,
}: {
  label: string;
  plans: string[];
  prices?: string[];
  panels: ReactNode[];
  initial?: number;
}) {
  return (
    <Tabs.Root defaultValue={`p${initial}`} className="flex flex-col gap-4">
      <Tabs.List
        data-plan-tabs=""
        aria-label={label}
        className="sticky top-[74px] z-10 grid grid-cols-4 rounded-[10px] border border-line-3 bg-sand p-[3px] shadow-[0_6px_16px_rgba(18,26,22,0.06),0_-14px_0_6px_#fff]"
      >
        {plans.map((n, i) => (
          <Tabs.Trigger
            key={n}
            value={`p${i}`}
            lang="en"
            className="flex min-h-12 cursor-pointer flex-col items-center justify-center rounded-lg border-0 bg-transparent px-1 py-1 text-sm font-semibold text-ink data-[state=active]:bg-paper data-[state=active]:shadow-[0_1px_2px_rgba(18,26,22,0.18),0_0_0_1px_#121A16]"
          >
            <span>{n}</span>
            {prices?.[i] ? (
              <span className="text-[13px] font-normal text-ink-2 tabular-nums">{prices[i]}</span>
            ) : null}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {panels.map((p, i) => (
        <Tabs.Content
          key={i}
          value={`p${i}`}
          className="outline-none focus-visible:outline-3 focus-visible:outline-offset-4"
        >
          {p}
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}
