import { getTranslations } from 'next-intl/server';
import { Badge } from '@/components/ui/Badge';
import { Flag } from '@/components/ui/Flag';
import { Heading } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import { Lead } from '@/components/ui/Lead';
import { Reveal, RevealItem, RevealStagger } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { SectionHeaderWide } from '@/components/sections/SectionHeader';

type Row = { flag: string; cur: string; tax: string; ids: string; pay: string };

const DarkBtn = ({ children }: { children: React.ReactNode }) => (
  <span className="flex h-9 items-center rounded-lg bg-ink px-3.5 text-[13px] font-semibold text-white">
    {children}
  </span>
);
const LineBtn = ({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <span
    className={`flex h-9 items-center rounded-lg border border-line-3 px-3.5 text-[13px] font-semibold ${className}`}
  >
    {children}
  </span>
);

/** "Built for how client work actually happens": sticky intro, WhatsApp send card, tax ledger. */
export async function LocalSection({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'Home.local' });
  const facts = t.raw('facts') as { k: string; v: string }[];
  const rows = t.raw('ledger.rows') as Row[];
  const receives = t.raw('send.receives') as string[];
  return (
    <Section
      tone="sand"
      space="roomy"
      labelledBy="local"
      className="border-b-0"
      inner="grid grid-cols-1 gap-8 lg:grid-cols-[384px_minmax(0,1fr)] lg:gap-16"
    >
      <Reveal className="flex flex-col gap-5 lg:sticky lg:top-[120px] lg:self-start">
        <Heading id="local">{t('h2')}</Heading>
        <Lead>{t('lead')}</Lead>
        <dl className="m-0 mt-2 hidden flex-col border-t border-line-2 lg:flex">
          {facts.map((f) => (
            <div key={f.k} className="flex justify-between gap-4 border-b border-line-2 py-3">
              <dt className="pt-[3px] font-mono text-xs font-medium text-muted">{f.k}</dt>
              <dd className="m-0 text-end text-sm font-medium">{f.v}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
      <RevealStagger className="flex flex-col gap-4" stagger={0.08}>
        <RevealItem
          as="article"
          aria-label={t('send.label')}
          className="flex flex-col gap-[18px] rounded-xl border border-line-2 bg-paper p-4 font-ui lg:px-7 lg:py-[26px]"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <span className="flex min-w-0 flex-[1_1_200px] flex-col gap-[3px]">
              <strong className="text-base leading-snug">{t('send.title')}</strong>
              <span className="text-xs text-muted">{t('send.from')}</span>
            </span>
            <span
              role="group"
              aria-label={t('send.langLabel')}
              className="flex flex-none gap-0.5 rounded-[9px] bg-line-soft p-[3px]"
            >
              <span className="rounded-[7px] bg-paper px-2.5 py-[5px] text-xs font-semibold shadow-[0_1px_2px_rgba(18,26,22,0.12)]">
                {t('send.english')}
              </span>
              <span className="hidden rounded-[7px] px-2.5 py-[5px] text-xs font-semibold text-ink-2 sm:inline">
                {t('send.other')}
              </span>
            </span>
          </div>
          <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-[minmax(0,1fr)_240px] lg:grid-cols-1 xl:grid-cols-[minmax(0,1fr)_240px]">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold text-ai">{t('send.draftLabel')}</span>
              <p className="m-0 rounded-[10px] border border-ai-line bg-ai-soft px-3.5 py-3 text-sm leading-[1.6] sm:px-4 sm:py-3.5 sm:text-[15px]">
                {t('send.draft')}
              </p>
              <div className="flex flex-wrap gap-2">
                <DarkBtn>{t('send.send')}</DarkBtn>
                <LineBtn>{t('send.edit')}</LineBtn>
              </div>
            </div>
            <div className="flex flex-col gap-2.5 rounded-[10px] border border-[#e8eae6] p-3.5 text-xs leading-[1.45] text-ink-2">
              <strong className="text-xs text-ink">{t('send.receivesTitle')}</strong>
              {receives.map((r) => (
                <span key={r}>{r}</span>
              ))}
            </div>
          </div>
        </RevealItem>
        <RevealItem
          as="article"
          aria-label={t('ledger.label')}
          className="overflow-hidden rounded-xl border border-line-2 bg-paper font-ui"
        >
          <table className="w-full border-collapse text-[13px] leading-[1.45]">
            <thead className="hidden bg-[#fafaf9] md:table-header-group">
              <tr className="border-b border-[#e8eae6] font-mono text-xs text-muted">
                <th scope="col" className="w-[110px] px-[18px] py-3 text-start font-medium">
                  {t('ledger.hCur')}
                </th>
                <th scope="col" className="w-[150px] px-3 py-3 text-start font-medium">
                  {t('ledger.hTax')}
                </th>
                <th scope="col" className="px-3 py-3 text-start font-medium">
                  {t('ledger.hPay')}
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr
                  key={r.cur}
                  className={`flex flex-col gap-1 px-4 py-3.5 md:table-row md:p-0 ${i > 0 ? 'border-t border-line-soft' : ''}`}
                >
                  <th scope="row" className="p-0 text-start md:px-[18px] md:py-3.5">
                    <span className="flex items-center gap-2">
                      <Flag code={r.flag} />
                      <strong>{r.cur}</strong>
                      <span className="font-normal text-ink-2 md:hidden">
                        · {r.tax} · {r.ids}
                      </span>
                    </span>
                  </th>
                  <td className="hidden p-0 md:table-cell md:px-3 md:py-3.5">
                    <strong className="font-semibold">{r.tax}</strong>
                    <span className="block text-xs text-muted">{r.ids}</span>
                  </td>
                  <td className="p-0 text-ink-2 md:px-3 md:py-3.5">
                    <span className="md:hidden">{t('ledger.payPrefix')} </span>
                    {r.pay}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </RevealItem>
        <RevealItem
          as="article"
          aria-label={t('matched.label')}
          className="flex items-center gap-3.5 rounded-xl border border-line-2 bg-paper px-[18px] py-4 font-ui"
        >
          <span
            aria-hidden="true"
            className="flex size-9 flex-none items-center justify-center rounded-full bg-lime-soft text-olive"
          >
            <Icon name="checkBold" size={18} strokeWidth={2.6} />
          </span>
          <span className="flex flex-1 flex-col gap-0.5">
            <strong className="text-sm">{t('matched.title')}</strong>
            <span className="text-xs text-muted">{t('matched.sub')}</span>
          </span>
        </RevealItem>
        <dl className="m-0 flex flex-col border-t border-line-2 lg:hidden">
          {facts.map((f) => (
            <div key={f.k} className="flex justify-between gap-4 border-b border-line-2 py-3">
              <dt className="pt-[3px] font-mono text-xs font-medium text-muted">{f.k}</dt>
              <dd className="m-0 text-end text-sm font-medium">{f.v}</dd>
            </div>
          ))}
        </dl>
      </RevealStagger>
    </Section>
  );
}

export async function AiSection({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'Home.ai' });
  const rules = t.raw('rules') as { n: string; t: string }[];
  return (
    <Section
      tone="sand"
      space="roomy"
      labelledBy="r-ai"
      className="border-b-0"
      inner="flex flex-wrap items-start gap-x-16 gap-y-6 lg:gap-y-11"
    >
      <Reveal className="flex flex-[1_1_360px] flex-col gap-5">
        <Heading id="r-ai">{t('h2')}</Heading>
        <Lead>{t('lead')}</Lead>
        <ol className="m-0 flex list-none flex-col border-t border-line-2 p-0">
          {rules.map((r) => (
            <li
              key={r.n}
              className="t-body grid grid-cols-[32px_minmax(0,1fr)] gap-2 border-b border-line-2 py-3.5 text-[15px]"
            >
              <span
                aria-hidden="true"
                className="pt-[3px] font-mono text-xs font-medium text-muted-2"
              >
                {r.n}
              </span>
              <span>{r.t}</span>
            </li>
          ))}
        </ol>
      </Reveal>
      <Reveal className="flex-[1_1_460px]" delay={0.1}>
        <article
          aria-label={t('card.label')}
          className="flex flex-col gap-3.5 rounded-xl border border-line-2 bg-paper p-4 font-ui sm:p-6"
        >
          <div className="flex flex-wrap justify-between gap-2">
            <span className="flex flex-col gap-0.5">
              <strong className="text-[15px]">{t('card.title')}</strong>
              <span className="text-xs text-muted-2">{t('card.sub')}</span>
            </span>
            <Badge tone="warn" className="self-start">
              {t('card.badge')}
            </Badge>
          </div>
          <div className="flex flex-col gap-2 rounded-[10px] border border-ai-line bg-ai-soft p-4">
            <span className="text-xs font-semibold text-ai">{t('card.draftLabel')}</span>
            <p className="m-0 text-sm leading-[1.6]">{t('card.draft')}</p>
            <span className="text-xs text-muted-2">{t('card.source')}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <DarkBtn>{t('card.send')}</DarkBtn>
            <LineBtn>{t('card.edit')}</LineBtn>
            <LineBtn className="border-ai-line bg-[#f4effe] text-ai">{t('card.rewrite')}</LineBtn>
          </div>
        </article>
      </Reveal>
    </Section>
  );
}

export async function SecurityList({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'Home.security' });
  const items = t.raw('items') as { n: string; t: string; d: string }[];
  return (
    <Section space="roomy" labelledBy="r-sec" inner="flex flex-col gap-6 lg:gap-11">
      <SectionHeaderWide id="r-sec" title={t('h2')} lead={t('lead')} />
      <RevealStagger
        as="dl"
        stagger={0.06}
        className="m-0 grid grid-cols-1 gap-x-10 border-t border-ink md:grid-cols-2 lg:grid-cols-3"
      >
        {items.map((s) => (
          <RevealItem
            key={s.n}
            y={16}
            className="flex flex-col gap-1.5 border-b border-line-2 pt-5 pb-[22px]"
          >
            <dt className="flex items-baseline gap-2.5">
              <span aria-hidden="true" className="font-mono text-xs font-medium text-muted-2">
                {s.n}
              </span>
              <strong className="text-[17px] font-semibold">{s.t}</strong>
            </dt>
            <dd className="t-body m-0 text-[15px] text-ink-2">{s.d}</dd>
          </RevealItem>
        ))}
      </RevealStagger>
      <p className="t-body m-0 text-sm text-muted-2">{t('note')}</p>
    </Section>
  );
}
