'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Currency } from '@/content/pricing';

type Bill = 'month' | 'year';
type State = {
  bill: Bill;
  setBill: (b: Bill) => void;
  cur: Currency;
  setCur: (c: Currency) => void;
};

const Ctx = createContext<State | null>(null);

/** Billing period and currency, chosen in the hero; the plan cards and the calculator follow them. */
export function PricingV2State({ children }: { children: ReactNode }) {
  const [bill, setBill] = useState<Bill>('month');
  const [cur, setCur] = useState<Currency>('USD');
  return <Ctx.Provider value={{ bill, setBill, cur, setCur }}>{children}</Ctx.Provider>;
}

export function usePricing() {
  const v = useContext(Ctx);
  if (!v) throw new Error('usePricing outside PricingV2State');
  return v;
}
