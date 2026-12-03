'use client';

import { Check, Minus } from 'lucide-react';
import { formatPrice, PLAN_NAMES, PRICES } from '@/content/pricing';
import { PlanTabs } from './PlanTabs';
import { perMonth, usePricing } from './PricingState';

export type Cell = { kind: 'yes' | 'no' | 'text'; text: string };
export type CompareGroup = { title: string; rows: { t: string; cells: Cell[] }[] };

/** Yes: a check. No: a dash at 55% ink. Both carry "Included" / "Not included" for screen readers. */
function CellView({ c }: { c: Cell }) {
  if (c.kind === 'yes')
    return (
      <span className="inline-flex text-olive">
        <Check aria-hidden="true" size={20} strokeWidth={2.4} />
        <span className="sr-only">{c.text}</span>
      </span>
    );
  if (c.kind === 'no')
    return (
      <span data-cell="no" className="inline-flex text-ink/55">
        <Minus aria-hidden="true" size={20} strokeWidth={2.2} />
        <span className="sr-only">{c.text}</span>
      </span>
    );
  return <span>{c.text}</span>;
}

/**
 * Feature comparison. From 768 px: a real table whose plan row (name and price) sticks under the
 * site header while you scroll. Phones: plan tabs (Radix Tabs) above one column of features.
 */
export function PricingTable({
  groups,
  caption,
  featureLabel,
  chooseLabel,
  free,
  per,
}: {
  groups: CompareGroup[];
  caption: string;
  featureLabel: string;
  chooseLabel: string;
  free: string;
  per: string;
}) {
  const { cur, bill } = usePricing();
  const price = (i: number) => formatPrice(cur, perMonth(PRICES[cur][i] ?? 0, bill));
  // Sticky cells (not the row) so it works in every engine; top = the site header's height.
  // The upward white shadow covers the strip between the floating header and the row.
  const stick =
    'sticky top-[74px] z-10 bg-paper lg:top-[80px] shadow-[inset_0_-1px_0_#121a16,0_-16px_0_#fff]';
  return (
    <>
      <table
        data-compare=""
        className="hidden w-full table-fixed border-collapse text-[15px] md:table"
      >
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            <th
              scope="col"
              className={`${stick} w-[34%] py-3 text-start text-sm font-medium text-ink-2`}
            >
              {featureLabel}
            </th>
            {PLAN_NAMES.map((n, i) => (
              <th key={n} scope="col" className={`${stick} w-[16.5%] px-3 py-3 text-start`}>
                <span lang="en" className="block text-base font-semibold">
                  {n}
                </span>
                <span className="block text-sm font-normal text-ink-2 tabular-nums">
                  {price(i)} <span className="sr-only lg:not-sr-only">{i === 0 ? free : per}</span>
                </span>
              </th>
            ))}
          </tr>
        </thead>
        {groups.map((g) => (
          <tbody key={g.title}>
            <tr>
              <th
                colSpan={5}
                scope="colgroup"
                className="pt-8 pb-2.5 text-start text-[15px] font-semibold text-olive"
              >
                {g.title}
              </th>
            </tr>
            {g.rows.map((r) => (
              <tr key={r.t}>
                <th
                  scope="row"
                  className="border-b border-line-soft py-3.5 pe-4 text-start font-medium"
                >
                  {r.t}
                </th>
                {r.cells.map((c, i) => (
                  <td key={i} className="border-b border-line-soft px-3 py-3.5">
                    <CellView c={c} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        ))}
      </table>
      <div className="md:hidden">
        <PlanTabs
          label={chooseLabel}
          plans={[...PLAN_NAMES]}
          prices={PLAN_NAMES.map((_, i) => price(i))}
          panels={PLAN_NAMES.map((_, pi) => (
            <div key={pi} className="flex flex-col">
              {groups.map((g) => (
                <div key={g.title} className="flex flex-col">
                  <h3 className="mt-5 mb-1 text-[15px] font-semibold text-olive">{g.title}</h3>
                  <dl className="m-0">
                    {g.rows.map((r) => (
                      <div
                        key={r.t}
                        className="flex justify-between gap-4 border-b border-line-soft py-3 text-[15px]"
                      >
                        <dt className="font-medium">{r.t}</dt>
                        <dd className="m-0 text-end">
                          <CellView c={r.cells[pi]!} />
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          ))}
        />
      </div>
    </>
  );
}
