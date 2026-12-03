import { Icon } from '@/components/ui/Icon';
import { PLAN_NAMES } from '@/content/pricing';
import { PlanTabs } from './PlanTabs';

export type Cell = { kind: 'yes' | 'no' | 'text'; text: string };
export type CompareGroup = { title: string; rows: { t: string; cells: Cell[] }[] };

function CellView({ c }: { c: Cell }) {
  if (c.kind === 'yes')
    return (
      <span className="inline-flex text-olive">
        <Icon name="check" size={18} strokeWidth={2.4} label={c.text} />
      </span>
    );
  if (c.kind === 'no')
    return (
      <span className="text-muted">
        <span aria-hidden="true">—</span>
        <span className="sr-only">{c.text}</span>
      </span>
    );
  return <span>{c.text}</span>;
}

/**
 * Feature comparison. Desktop: a real table with row and column headers. Phones: one plan at a
 * time behind tabs, so nothing scrolls sideways at 320 px (WCAG 1.4.10).
 */
export function PricingTable({
  groups,
  caption,
  featureLabel,
  chooseLabel,
}: {
  groups: CompareGroup[];
  caption: string;
  featureLabel: string;
  chooseLabel: string;
}) {
  return (
    <>
      <table className="hidden w-full table-fixed border-collapse text-[15px] lg:table">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="sticky top-[88px] bg-paper">
            <th
              scope="col"
              className="w-[36%] border-b border-ink py-3.5 text-start text-[13px] font-medium text-muted"
            >
              {featureLabel}
            </th>
            {PLAN_NAMES.map((n) => (
              <th
                key={n}
                scope="col"
                lang="en"
                className="w-[16%] border-b border-ink px-3 py-3.5 text-start text-base font-semibold"
              >
                {n}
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
                className="t-eyebrow pt-7 pb-2.5 text-start text-xs text-olive"
              >
                {g.title}
              </th>
            </tr>
            {g.rows.map((r) => (
              <tr key={r.t}>
                <th
                  scope="row"
                  className="border-b border-line-soft py-[13px] pe-4 text-start font-medium"
                >
                  {r.t}
                </th>
                {r.cells.map((c, i) => (
                  <td key={i} className="border-b border-line-soft px-3 py-[13px]">
                    <CellView c={c} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        ))}
      </table>
      <div className="lg:hidden">
        <PlanTabs
          label={chooseLabel}
          plans={[...PLAN_NAMES]}
          panels={PLAN_NAMES.map((_, pi) => (
            <div key={pi} className="flex flex-col">
              {groups.map((g) => (
                <div key={g.title} className="flex flex-col">
                  <h3 className="t-eyebrow mt-3 mb-1.5 text-xs text-olive">{g.title}</h3>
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
