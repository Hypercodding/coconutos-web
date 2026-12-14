import { getTranslations } from 'next-intl/server';
import { Badge } from '@/components/ui/Badge';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';

export type StageKey = 'lead' | 'quote' | 'contract' | 'project' | 'invoice' | 'support';
type KV = { k: string; v: string };
type Line = { n: string; a: string };

const Row = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={cn('flex justify-between gap-3', className)}>{children}</div>
);
const Num = ({ children }: { children: React.ReactNode }) => (
  <span className="flex-none whitespace-nowrap tabular-nums">{children}</span>
);
const Dark = ({ children }: { children: React.ReactNode }) => (
  <span className="flex min-h-[34px] items-center self-start rounded-lg bg-ink px-3.5 py-1.5 text-sm leading-tight font-semibold text-white">
    {children}
  </span>
);
const Title = ({ t, s }: { t: string; s: string }) => (
  <span className="flex flex-col gap-0.5">
    <strong className="text-base">{t}</strong>
    <span className="text-[13px] text-[#55605a]">{s}</span>
  </span>
);

/**
 * One Coconut OS product screen per lifecycle stage (sample data). Rendered on the server and
 * labelled as a figure, so screen readers get a short description rather than every cell.
 */
export async function StageScreen({
  stage,
  locale,
  compact = false,
}: {
  stage: StageKey;
  locale: string;
  compact?: boolean;
}) {
  const t = await getTranslations({ locale, namespace: 'Stage' });
  const pad = compact ? 'p-3.5' : 'p-4 sm:px-[22px] sm:pt-5 sm:pb-[22px]';
  let body: React.ReactNode = null;

  if (stage === 'lead') {
    const fields = t.raw('lead.fields') as KV[];
    body = (
      <div className={cn('flex flex-wrap gap-[18px]', pad)}>
        <div className="flex min-w-0 flex-[1_1_240px] flex-col gap-2.5">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="flex size-9 flex-none items-center justify-center rounded-full bg-info-soft text-sm font-bold text-info"
            >
              FQ
            </span>
            <Title t={t('lead.name')} s={t('lead.role')} />
          </div>
          <div className="max-w-[340px] self-start rounded-[4px_12px_12px_12px] bg-[#f1f3f0] px-3 py-2.5 text-sm leading-[1.45]">
            {t('lead.msg')}
            <span className="mt-1 block text-[13px] text-[#55605a]">{t('lead.msgMeta')}</span>
          </div>
          <span className="text-[13px] text-[#55605a]">{t('lead.auto')}</span>
        </div>
        <div className="flex min-w-0 flex-[1_1_220px] flex-col gap-2 rounded-[10px] border border-[#e8eae6] p-3 sm:p-3.5">
          <span className="text-[13px] font-semibold text-ai">{t('lead.filled')}</span>
          {fields.map((f) => (
            <Row key={f.k} className="border-t border-[#f1f3f0] py-[5px] text-sm">
              <span className="text-[#55605a]">{f.k}</span>
              <strong className="text-end font-semibold">{f.v}</strong>
            </Row>
          ))}
          <span className="mt-1">
            <Dark>{t('lead.convert')}</Dark>
          </span>
        </div>
      </div>
    );
  }

  if (stage === 'quote') {
    const lines = t.raw('quote.lines') as Line[];
    body = (
      <div className={cn('flex flex-col gap-3', pad)}>
        <div className="flex flex-wrap items-start justify-between gap-2">
          <Title t={t('quote.title')} s={t('quote.sub')} />
          <Badge tone="info">{t('quote.viewed')}</Badge>
        </div>
        {/* Fewer, larger rows: the biggest line, the v2 addition, and the rest summed. */}
        <div className="overflow-hidden rounded-[10px] border border-[#e8eae6] text-sm">
          {[lines[2], lines[4]].filter(Boolean).map((l, i) => (
            <Row
              key={l!.n}
              className={cn(
                'px-3 py-2.5',
                i > 0 && 'border-t border-[#f1f3f0]',
                i === 1 && 'bg-lime-wash font-medium text-olive',
              )}
            >
              <span>{l!.n}</span>
              <Num>{l!.a}</Num>
            </Row>
          ))}
          <Row className="border-t border-[#f1f3f0] px-3 py-2.5 text-[#55605a]">
            <span>{t('quote.more')}</span>
            <Num>{t('quote.moreAmt')}</Num>
          </Row>
          <Row className="border-t border-[#e8eae6] px-3 py-2 text-[#55605a]">
            <span>{t('quote.tax')}</span>
            <Num>{t('quote.taxAmt')}</Num>
          </Row>
          <Row className="border-t border-[#e8eae6] px-3 py-3 text-base font-bold">
            <span>{t('quote.total')}</span>
            <Num>{t('quote.totalAmt')}</Num>
          </Row>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <span className="text-[13px] text-[#55605a]">{t('quote.schedule')}</span>
          <Dark>{t('quote.send')}</Dark>
        </div>
      </div>
    );
  }

  if (stage === 'contract') {
    const signers = t.raw('contract.signers') as {
      who: string;
      how: string;
      state: string;
      done: boolean;
    }[];
    body = (
      <div className={cn('flex flex-col gap-3', pad)}>
        <Title t={t('contract.title')} s={t('contract.sub')} />
        {signers.map((s) => (
          <div
            key={s.who}
            className="flex items-center gap-3 rounded-[10px] border border-[#e8eae6] p-3"
          >
            <span
              aria-hidden="true"
              className={cn(
                'flex size-[26px] flex-none items-center justify-center rounded-full text-white',
                s.done ? 'bg-olive' : 'bg-warn',
              )}
            >
              <Icon name={s.done ? 'checkBold' : 'dots'} size={13} strokeWidth={3} />
            </span>
            <span className="flex min-w-0 flex-1 flex-col gap-px">
              <strong className="text-sm">{s.who}</strong>
              <span className="text-[13px] text-[#55605a]">{s.how}</span>
            </span>
            <span
              className={cn(
                'flex-none text-[13px] font-semibold',
                s.done ? 'text-olive' : 'text-warn',
              )}
            >
              {s.state}
            </span>
          </div>
        ))}
        <span className="text-[13px] text-[#55605a]">{t('contract.after')}</span>
      </div>
    );
  }

  if (stage === 'project') {
    const ms = t.raw('project.milestones') as { name: string; note: string; pct: number }[];
    body = (
      <div className={cn('flex flex-col gap-3', pad)}>
        <div className="flex flex-wrap justify-between gap-2">
          <Title t={t('project.title')} s={t('project.sub')} />
          <Badge tone="ok" className="self-start">
            {t('project.badge')}
          </Badge>
        </div>
        {ms.map((m) => (
          <div key={m.name} className="flex flex-col gap-[5px] border-t border-[#f1f3f0] py-2">
            <Row className="gap-2.5 text-sm">
              <strong className="font-semibold">{m.name}</strong>
              <span className="text-[#55605a]">{m.note}</span>
            </Row>
            <div aria-hidden="true" className="h-1.5 rounded-full bg-line-soft">
              <div
                className={cn('h-1.5 rounded-full', m.pct > 0 ? 'bg-olive' : 'bg-[#cbd0c9]')}
                style={{ width: `${m.pct}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (stage === 'invoice') {
    const rem = t.raw('invoice.reminders') as { d: string; s: string }[];
    body = (
      <div className={cn('flex flex-wrap gap-4', pad)}>
        <div className="flex min-w-0 flex-[1_1_240px] flex-col gap-2.5">
          <div className="flex flex-wrap justify-between gap-2">
            <Title t={t('invoice.title')} s={t('invoice.sub')} />
            <Badge tone="ok" className="self-start">
              {t('invoice.badge')}
            </Badge>
          </div>
          <div className="flex flex-col text-sm">
            <Row className="py-1.5">
              <span className="text-[#55605a]">{t('invoice.line')}</span>
              <Num>{t('invoice.lineAmt')}</Num>
            </Row>
            <Row className="border-t border-[#f1f3f0] py-1.5">
              <span className="text-[#55605a]">{t('invoice.tax')}</span>
              <Num>{t('invoice.taxAmt')}</Num>
            </Row>
            <Row className="border-t border-[#e8eae6] py-2 text-base font-bold">
              <span>{t('invoice.total')}</span>
              <Num>{t('invoice.totalAmt')}</Num>
            </Row>
          </div>
          <div className="rounded-[10px] border border-lime-line bg-lime-wash px-3 py-2.5 text-sm leading-[1.45]">
            <strong className="text-olive">{t('invoice.paidTitle')}</strong>
            <span className="block text-[#3f4b45]">{t('invoice.paidSub')}</span>
          </div>
        </div>
        <div className="flex min-w-0 flex-[1_1_200px] flex-col gap-2">
          <span className="text-[13px] font-semibold text-[#55605a]">{t('invoice.remTitle')}</span>
          <ul role="list" className="m-0 flex list-none flex-wrap gap-1.5 p-0">
            {rem.map((r) => (
              <li
                key={r.d}
                className="rounded-full bg-sand px-2.5 py-1 text-[13px] text-[#55605a] line-through"
              >
                {r.d}
              </li>
            ))}
          </ul>
          <span className="text-[13px] text-[#55605a]">{t('invoice.stopped')}</span>
        </div>
      </div>
    );
  }

  if (stage === 'support') {
    body = (
      <div className={cn('flex flex-col gap-3', pad)}>
        <div className="flex flex-wrap justify-between gap-2">
          <Title t={t('support.title')} s={t('support.sub')} />
          <Badge tone="ok" className="self-start">
            {t('support.badge')}
          </Badge>
        </div>
        <div className="flex flex-col gap-[5px]">
          <Row className="text-[13px] text-[#55605a]">
            <span>{t('support.target')}</span>
            <span>{t('support.targetNote')}</span>
          </Row>
          <div aria-hidden="true" className="h-1.5 rounded-full bg-line-soft">
            <div className="h-1.5 w-[30%] rounded-full bg-olive" />
          </div>
        </div>
        <div className="rounded-[10px] border border-[#e8eae6] px-3 py-2.5 text-sm leading-normal">
          <strong>{t('support.who')}</strong> {t('support.reply')}
        </div>
      </div>
    );
  }

  return (
    <div data-nosnippet="" className="w-full overflow-hidden rounded-xl border border-line-2 bg-paper font-ui text-[#14201b]">
      <div className="flex h-10 items-center gap-2.5 border-b border-[#e8eae6] bg-[#fafaf9] px-3.5">
        <span
          aria-hidden="true"
          className="flex size-5 flex-none items-center justify-center rounded-md bg-ink text-[13px] font-bold text-white"
        >
          C
        </span>
        <span className="min-w-0 truncate font-mono text-[13px] text-[#55605a]">
          {t('crumbBase')}
          {t(`crumbs.${stage}`)}
        </span>
      </div>
      {body}
    </div>
  );
}
