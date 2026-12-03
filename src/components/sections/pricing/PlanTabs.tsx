'use client';

import * as Tabs from '@radix-ui/react-tabs';
import type { ReactNode } from 'react';

/** Phone layout of the comparison: one plan per tab (Radix Tabs, arrow-key navigation). */
export function PlanTabs({
  label,
  plans,
  panels,
  initial = 2,
}: {
  label: string;
  plans: string[];
  panels: ReactNode[];
  initial?: number;
}) {
  return (
    <Tabs.Root defaultValue={`p${initial}`} className="flex flex-col gap-4">
      <Tabs.List
        aria-label={label}
        className="grid grid-cols-4 rounded-[10px] border border-line-3 bg-sand p-[3px]"
      >
        {plans.map((n, i) => (
          <Tabs.Trigger
            key={n}
            value={`p${i}`}
            lang="en"
            className="min-h-11 cursor-pointer rounded-lg border-0 bg-transparent text-sm font-semibold text-ink data-[state=active]:bg-paper data-[state=active]:shadow-[0_1px_2px_rgba(18,26,22,0.18),0_0_0_1px_#121A16]"
          >
            {n}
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
