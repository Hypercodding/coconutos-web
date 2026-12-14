'use client';

import { CURRENCIES } from '@/content/pricing';
import { SegRadios } from './SegRadios';
import { usePricing } from './PricingV2State';

/** Hero controls: billing period and currency. */
export function PricingControls({
  s,
}: {
  s: { billing: string; monthly: string; yearly: string; currency: string };
}) {
  const { bill, setBill, cur, setCur } = usePricing();
  return (
    <div className="prc-ctl">
      <SegRadios
        label={s.billing}
        value={bill}
        onChange={setBill}
        options={[
          { v: 'month', t: s.monthly },
          { v: 'year', t: s.yearly },
        ]}
      />
      <SegRadios
        label={s.currency}
        value={cur}
        onChange={setCur}
        mono
        latin
        options={CURRENCIES.map((c) => ({ v: c, t: c }))}
      />
    </div>
  );
}
