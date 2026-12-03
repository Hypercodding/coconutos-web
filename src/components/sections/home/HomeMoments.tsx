import { getTranslations } from 'next-intl/server';
import { Container } from '@/components/ui/Container';
import { Icon } from '@/components/ui/Icon';
import { RevealItem, RevealStagger } from '@/components/ui/Reveal';
import { ChatThread, PhoneFrame, type ChatItem } from '@/components/mock/PhoneChat';
import { cn } from '@/lib/cn';
import { MomentState, MomentsPlayer } from './MomentsPlayer';

const doc =
  'box-border border border-line-2 bg-paper shadow-[0_1px_2px_rgba(18,26,22,0.05)] font-ui';

function Caption({ meta, title }: { meta: string; title: string }) {
  return (
    <figcaption className="flex flex-col gap-0.5">
      <span className="font-mono text-xs font-medium text-muted">{meta}</span>
      <strong className="text-[15px] font-semibold">{title}</strong>
    </figcaption>
  );
}

function Tick({ size = 16, className }: { size?: number; className?: string }) {
  return <Icon name="checkBold" size={size} strokeWidth={3} className={className} />;
}

/** "One deal, three moments": WhatsApp chat, accepted quote, matched payment. Sample data. */
export async function HomeMoments({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'Home.moments' });
  const chat = t.raw('m1.chat') as ChatItem[];
  const lines = t.raw('m2.lines') as { n: string; a: string }[];
  const mobileChat = chat.filter(
    (c) => c.type === 'quote' || (c.type === 'in' && c.time === '10:12'),
  );

  return (
    <section
      aria-label={t('label')}
      className="mt-[clamp(2.5rem,1.75rem+3.333vw,3.5rem)] border-y border-line bg-sand pt-8 pb-10 lg:pt-11 lg:pb-[52px]"
    >
      <Container>
        {/* Desktop: the full three-up composition. The quote and invoice play once when in view. */}
        <MomentsPlayer className="hidden gap-6 xl:grid xl:grid-cols-[314px_minmax(0,452px)_minmax(0,418px)] xl:items-start xl:justify-between">
          <figure className="m-0 flex flex-col gap-3.5">
            <Caption meta={t('m1.meta')} title={t('m1.title')} />
            <div role="img" aria-label={t('m1.phoneLabel')}>
              <div aria-hidden="true">
                <PhoneFrame
                  contact={t('m1.contact')}
                  company={t('m1.company')}
                  initials="FQ"
                  time={t('m1.time')}
                  message={t('m1.message')}
                >
                  <ChatThread items={chat} />
                </PhoneFrame>
              </div>
            </div>
          </figure>

          <figure className="m-0 flex flex-col gap-3.5">
            <Caption meta={t('m2.meta')} title={t('m2.title')} />
            <article
              aria-label={t('m2.docLabel')}
              className={cn(doc, 'flex flex-col gap-[18px] rounded-md px-7 pt-7 pb-6')}
            >
              <div className="flex items-start justify-between gap-3">
                <span className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="flex size-[26px] items-center justify-center rounded-[7px] bg-ink text-xs font-bold text-white"
                  >
                    C
                  </span>
                  <strong className="text-sm">{t('m2.studio')}</strong>
                </span>
                <span className="flex flex-col gap-0.5 text-end">
                  <strong className="text-sm">{t('m2.quoteNo')}</strong>
                  <span className="font-mono text-xs text-muted">{t('m2.valid')}</span>
                </span>
              </div>
              <span className="text-xs leading-normal text-muted">
                {t('m2.forA')}
                <br />
                {t('m2.forB')}
              </span>
              <div className="flex flex-col text-[13px]">
                {lines.map((l) => (
                  <div
                    key={l.n}
                    className="flex justify-between gap-2.5 border-t border-line-soft py-[7px]"
                  >
                    <span>{l.n}</span>
                    <span className="tabular-nums">{l.a}</span>
                  </div>
                ))}
                <div className="flex justify-between border-t border-line-soft py-[7px] text-muted">
                  <span>{t('m2.tax')}</span>
                  <span className="tabular-nums">{t('m2.taxAmt')}</span>
                </div>
                <div className="flex justify-between border-t-[1.5px] border-ink pt-2.5 text-base font-bold">
                  <span>{t('m2.total')}</span>
                  <span className="tabular-nums">{t('m2.totalAmt')}</span>
                </div>
              </div>
              <span className="text-xs text-muted">{t('m2.schedule')}</span>
              <div className="relative mt-1.5 h-[74px]">
                <MomentState
                  from={0}
                  until={1}
                  hidden
                  className="absolute inset-0 flex items-center rounded-[10px] border border-dashed border-line-3 px-3.5 text-[13px] text-muted"
                >
                  {t('m2.sentState')}
                </MomentState>
                <MomentState
                  from={1}
                  until={2}
                  hidden
                  className="absolute inset-0 flex items-center gap-1 rounded-[10px] border border-[#c9d7f8] bg-[#f3f6fe] px-3.5 text-[13px] text-info"
                >
                  <strong>{t('m2.viewedA')}</strong>
                  {t('m2.viewedB')}
                </MomentState>
                <MomentState
                  from={2}
                  className="absolute inset-0 flex items-center gap-3 rounded-[10px] border-[1.5px] border-olive bg-lime-wash px-3.5"
                >
                  <span
                    aria-hidden="true"
                    className="flex size-[30px] flex-none items-center justify-center rounded-full bg-olive text-white"
                  >
                    <Tick />
                  </span>
                  <span className="flex flex-col gap-px">
                    <strong className="text-sm text-olive">{t('m2.accepted')}</strong>
                    <span className="text-xs text-ink-2">{t('m2.acceptedBy')}</span>
                  </span>
                </MomentState>
              </div>
            </article>
          </figure>

          <figure className="m-0 flex flex-col gap-3.5">
            <Caption meta={t('m3.meta')} title={t('m3.title')} />
            <div className="relative flex flex-col">
              <article
                aria-label={t('m3.docLabel')}
                className={cn(doc, 'flex flex-col gap-4 rounded-md px-[26px] pt-[26px] pb-12')}
              >
                <div className="flex items-start justify-between gap-2.5">
                  <span className="flex flex-col gap-0.5">
                    <strong className="text-sm">{t('m3.kind')}</strong>
                    <span className="font-mono text-xs text-muted">{t('m3.no')}</span>
                  </span>
                  <div className="relative h-7 w-28">
                    <MomentState
                      from={0}
                      until={3}
                      hidden
                      className="absolute inset-0 flex items-center justify-center rounded-full bg-warn-soft text-xs font-semibold text-warn"
                    >
                      {t('m3.due')}
                    </MomentState>
                    <MomentState
                      from={3}
                      className="absolute inset-0 flex items-center justify-center gap-1.5 rounded-full bg-olive text-xs font-semibold text-white"
                    >
                      <Tick size={12} />
                      {t('m3.paid')}
                    </MomentState>
                  </div>
                </div>
                <span className="text-xs leading-normal text-muted">
                  {t('m3.billA')}
                  <br />
                  {t('m3.billB')}
                </span>
                <div className="flex flex-col text-[13px]">
                  <div className="flex justify-between border-t border-line-soft py-[7px]">
                    <span>{t('m3.line')}</span>
                    <span className="tabular-nums">{t('m3.lineAmt')}</span>
                  </div>
                  <div className="flex justify-between border-t border-line-soft py-[7px] text-muted">
                    <span>{t('m3.tax')}</span>
                    <span className="tabular-nums">{t('m3.taxAmt')}</span>
                  </div>
                  <div className="flex justify-between border-t-[1.5px] border-ink pt-2.5 text-base font-bold">
                    <span>{t('m3.total')}</span>
                    <span className="tabular-nums">{t('m3.totalAmt')}</span>
                  </div>
                </div>
                <div className="mt-1 flex flex-col gap-1.5 text-xs text-ink-2">
                  <span className="font-semibold text-ink">{t('m3.howPay')}</span>
                  <span>{t('m3.payWays')}</span>
                </div>
              </article>
              <MomentState
                from={4}
                kind="slide"
                className="relative ms-[34px] -me-1.5 -mt-7 flex flex-col gap-2 rounded-[10px] border border-line-2 bg-paper px-[18px] py-4 font-ui shadow-[0_12px_28px_rgba(18,26,22,0.12)]"
              >
                <div className="flex justify-between gap-2 font-mono text-xs text-muted">
                  <span>{t('m3.rcptHead')}</span>
                  <span>{t('m3.rcptTime')}</span>
                </div>
                <strong className="text-[22px] tracking-[-0.01em] tabular-nums">
                  {t('m3.rcptAmt')}
                </strong>
                <span className="text-xs text-ink-2">{t('m3.rcptFrom')}</span>
                <span className="flex items-center gap-1.5 self-start rounded-full bg-lime-soft px-2.5 py-1 text-xs font-semibold text-olive">
                  <Tick size={12} />
                  {t('m3.matched')}
                </span>
              </MomentState>
            </div>
          </figure>
        </MomentsPlayer>

        {/*
          Phones: the compact composition from the 390 px design, one column.
          Tablets: chat on the start side, quote and receipt stacked on the end side.
        */}
        <RevealStagger className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-x-8 xl:hidden">
          <RevealItem as="figure" className="m-0 flex flex-col gap-3 md:row-span-2">
            <Caption meta={t('m1.meta')} title={t('m1.title')} />
            <div className="overflow-hidden rounded-[14px] border border-line-2 bg-wa-bg font-ui">
              <div className="flex items-center gap-2 border-b border-[#e8e4dc] bg-paper px-3 py-2.5">
                <span
                  aria-hidden="true"
                  className="flex size-8 items-center justify-center rounded-full bg-[#dce3de] text-xs font-bold text-ink-2"
                >
                  FQ
                </span>
                <span className="flex flex-col">
                  <strong className="text-sm">{t('m1.contact')}</strong>
                  <span className="text-xs text-muted">{t('m1.company')}</span>
                </span>
              </div>
              <div className="p-3 text-sm">
                <ChatThread items={mobileChat} className="text-sm" />
              </div>
            </div>
          </RevealItem>
          <RevealItem as="figure" className="m-0 flex flex-col gap-3">
            <Caption meta={t('m2.meta')} title={t('m2.title')} />
            <div className="flex flex-col gap-3 rounded-[14px] border border-line-2 bg-paper p-4 font-ui">
              <span className="text-[13px] text-muted">{t('m2.mobileHead')}</span>
              <div className="flex justify-between text-lg font-bold">
                <span>{t('m2.total')}</span>
                <span className="tabular-nums">{t('m2.totalAmt')}</span>
              </div>
              <div className="flex items-center gap-3 rounded-[10px] border-[1.5px] border-olive bg-lime-wash p-3">
                <span
                  aria-hidden="true"
                  className="flex size-[26px] flex-none items-center justify-center rounded-full bg-olive text-white"
                >
                  <Tick size={14} />
                </span>
                <span className="flex flex-col gap-px">
                  <strong className="text-sm text-olive">{t('m2.accepted')}</strong>
                  <span className="text-xs text-ink-2">{t('m2.mobileBy')}</span>
                </span>
              </div>
            </div>
          </RevealItem>
          <RevealItem as="figure" className="m-0 flex flex-col gap-3">
            <Caption meta={t('m3.meta')} title={t('m3.title')} />
            <div className="flex flex-col gap-2 rounded-[14px] border border-line-2 bg-paper p-4 font-ui">
              <div className="flex flex-wrap justify-between gap-x-2 font-mono text-xs text-muted">
                <span>{t('m3.rcptHead')}</span>
                <span>{t('m3.rcptTime')}</span>
              </div>
              <strong className="text-[22px] tabular-nums">{t('m3.rcptAmt')}</strong>
              <span className="self-start rounded-full bg-lime-soft px-2.5 py-1 text-xs font-semibold text-olive">
                {t('m3.matched')}
              </span>
            </div>
          </RevealItem>
        </RevealStagger>
        <p className="m-0 mt-7 font-mono text-xs leading-[1.6] text-muted-2">{t('sample')}</p>
      </Container>
    </section>
  );
}
