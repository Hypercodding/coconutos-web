'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Currency } from '@/content/pricing';

type State = {
  cur: Currency;
  setCur: (c: Currency) => void;
  bill: 'month' | 'year';
  setBill: (b: 'month' | 'year') => void;
};

const Ctx = createContext<State | null>(null);

/** Currency and billing period, shared by the plan cards and the compare table's sticky header. */
export function PricingState({ children }: { children: ReactNode }) {
  const [cur, setCur] = useState<Currency>('USD');
  const [bill, setBill] = useState<'month' | 'year'>('month');
  return <Ctx.Provider value={{ cur, setCur, bill, setBill }}>{children}</Ctx.Provider>;
}

export function usePricing(): State {
  const s = useContext(Ctx);
  if (!s) throw new Error('usePricing must be used inside <PricingState>');
  return s;
}

/** Per-person monthly price for a plan, after the yearly discount when billed yearly. */
export const perMonth = (monthly: number, bill: 'month' | 'year') =>
  bill === 'year' ? (monthly * 10) / 12 : monthly;
