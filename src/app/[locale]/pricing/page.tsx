import { getTranslations } from 'next-intl/server';
import { initPage, metadataFor, type LocaleParams } from '@/lib/page';
import { Breadcrumbs } from '@/lib/breadcrumbs';
import { faqLd, JsonLd, softwareLd } from '@/lib/jsonld';
import { absoluteUrl, localePath } from '@/lib/seo';
import { links } from '@/lib/site';
import { CURRENCIES, MATRIX, PLAN_NAMES, POPULAR_PLAN, PRICES } from '@/content/pricing';
import { PageShell } from '@/components/layout/PageShell';
import { SmartLink } from '@/components/ui/SmartLink';
import { PricingV2State } from '@/components/v2/pricing/PricingV2State';
import { PricingControls } from '@/components/v2/pricing/PricingControls';
import { PlanCards, type PlanCopy, type PlanStrings } from '@/components/v2/pricing/PlanCards';
import { Calculator, type CalcStrings } from '@/components/v2/pricing/Calculator';
import { PricingFaq } from '@/components/v2/pricing/PricingFaq';
import '@/components/v2/pricing/pricing.css';

export const generateMetadata = metadataFor('pricing', 'PricingV2');

const Check = ({ className = 'ico' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path d="m5 12 5 5 9-10" />
  </svg>
);
const Arrow = () => (
  <svg className="ico s flip" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
const EXTRA_ICONS = [
  <svg key="wa" className="ico" viewBox="0 0 24 24">
    <path d="M4 18.5 5.3 14A8 8 0 1 1 9 18.4z" />
  </svg>,
  <svg key="card" className="ico" viewBox="0 0 24 24">
    <rect x="3" y="6" width="18" height="12" rx="2" />
    <path d="M3 10h18" />
  </svg>,
  <svg key="tax" className="ico" viewBox="0 0 24 24">
    <path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" />
    <path d="M9 8h6M9 12h6" />
  </svg>,
  <Check key="none" />,
];

const CALC_KEYS = [
  'teamSize',
  'fewer',
  'more',
  'planL',
  'calcNote',
  'headM',
  'headY',
  'perMonth',
  'perMonthY',
  'perPerson',
  'monthlyBill',
  'yearlyBill',
  'saved',
  'clientsL',
  'clientsV',
] as const satisfies readonly (keyof CalcStrings)[];

export default async function PricingPage({ params }: LocaleParams) {
  const { locale, cl } = await initPage(params, 'pricing');
  const t = await getTranslations({ locale: cl, namespace: 'PricingV2' });
  const footer = await getTranslations({ locale: cl, namespace: 'Footer' });
  // Raw strings throughout: the copy is plain text with our own {n}/{p} placeholders, not ICU.
  const r = (k: string) => t.raw(k) as string;

  const plans = t.raw('plans') as PlanCopy[];
  const steps = t.raw('steps') as { k: string; d: string; s: string }[];
  const groups = t.raw('groups') as { title: string; rows: string[] }[];
  const vals = t.raw('vals') as Record<string, string>;
  const extras = t.raw('extras') as { t: string; d: string }[];
  const faq = t.raw('faq') as { q: string; a: string }[];

  const planStrings: PlanStrings = {
    popular: r('popular'),
    per: r('per'),
    forever: r('forever'),
    noCard: r('noCard'),
    billedM: r('billedM'),
    billedY: r('billedY'),
    cta: r('cta'),
  };
  const calcStrings = Object.fromEntries(CALC_KEYS.map((k) => [k, r(k)])) as CalcStrings;

  const url = absoluteUrl(localePath(cl === locale ? locale : 'en', '/pricing'));

  return (
    <PageShell
      locale={locale}
      contentLang={cl}
      closing={{ title: r('close'), lead: footer('lead'), founders: true }}
    >
      <Breadcrumbs locale={locale} trail={[{ name: r('meta.title'), path: '/pricing' }]} />
      <JsonLd
        data={[
          softwareLd({
            description: r('lead'),
            url,
            // Every currency the page offers, so "how much is it in PKR" has an answer in the data too.
            offers: CURRENCIES.flatMap((cur) =>
              PLAN_NAMES.map((name, i) => ({
                name: `${name} (${cur})`,
                price: String(PRICES[cur][i]),
                currency: cur,
                description: plans[i]?.who ?? '',
              })),
            ),
            unitText: r('per'),
          }),
          faqLd(faq, cl),
        ]}
      />
      <div className="v2 prc">
        <PricingV2State>
          <section className="hero prc-hero" aria-labelledby="prc-h1">
            <div className="wrap">
              <div className="top">
                <span className="eyebrow">{r('eyebrow')}</span>
                <h1 id="prc-h1" style={{ marginTop: 18 }}>
                  {r('h1a')} <span className="hl">{r('h1b')}</span>
                </h1>
                <p className="lead-p">{r('lead')}</p>
                <div className="ctas">
                  <SmartLink className="btn lead" href={links.signUp}>
                    {r('cta')}
                  </SmartLink>
                  <a className="btn ghost" href="#compare">
                    {r('cmpCta')}
                  </a>
                </div>
                <PricingControls
                  s={{
                    billing: r('billing'),
                    monthly: r('monthly'),
                    yearly: r('yearly'),
                    currency: r('currency'),
                  }}
                />
              </div>
            </div>
          </section>

          <section className="prc-plans" aria-label={r('plansLabel')}>
            <div className="wrap">
              <PlanCards plans={plans} s={planStrings} href={links.signUp} />
              <div className="prc-foot">
                <p>{r('foot')}</p>
              </div>
            </div>
          </section>

          <section className="prc-beta" aria-labelledby="prc-beta-h">
            <div className="wrap">
              <div className="prc-bcard">
                <span className="lglow" aria-hidden="true" />
                <span className="glass" aria-hidden="true" />
                <div>
                  <span className="eyebrow">{r('betaEy')}</span>
                  <h2 id="prc-beta-h">{r('betaH')}</h2>
                  <p>{r('betaP')}</p>
                  <SmartLink className="btn dark" href={links.signUp}>
                    {r('cta')}
                    <Arrow />
                  </SmartLink>
                </div>
                <ol className="prc-tl">
                  {steps.map((s, i) => (
                    <li key={s.k}>
                      <span className="k">
                        <i className={i === 0 ? 'd l' : 'd'} />
                        {s.k}
                      </span>
                      <b>{s.d}</b>
                      <span className="s">{s.s}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>

          <section className="prc-calcs" aria-labelledby="prc-calc-h">
            <div className="wrap">
              <div className="sechead">
                <div>
                  <span className="eyebrow">{r('calcEy')}</span>
                  <h2 className="h2" id="prc-calc-h" style={{ marginTop: 12 }}>
                    {r('calcH')}
                  </h2>
                </div>
                <p className="lead-p">{r('calcP')}</p>
              </div>
              <Calculator s={calcStrings} />
            </div>
          </section>
        </PricingV2State>

        <section className="prc-cmp" id="compare" aria-labelledby="prc-cmp-h">
          <div className="wrap">
            <div className="sechead">
              <div>
                <h2 className="h2" id="prc-cmp-h">
                  {r('compare')}
                </h2>
              </div>
              <p className="lead-p">{r('compareP')}</p>
            </div>
            <p className="prc-swipe">
              <Arrow />
              {r('swipe')}
            </p>
            <div className="prc-tw">
              {/* Scrolls sideways on phones: focusable so keyboard users can scroll it too. */}
              {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
              <div className="prc-scroll" tabIndex={0} role="region" aria-labelledby="prc-cmp-h">
                <table className="prc-t" data-compare="">
                  <caption className="prc-sr">{r('tableCap')}</caption>
                  <colgroup>
                    <col className="f" />
                    <col />
                    <col />
                    <col />
                    <col />
                  </colgroup>
                  <thead>
                    <tr>
                      <th scope="col" className="f">
                        {r('feature')}
                      </th>
                      {PLAN_NAMES.map((n, j) => (
                        <th
                          key={n}
                          scope="col"
                          lang="en"
                          data-pro={j === POPULAR_PLAN ? 'yes' : 'no'}
                        >
                          {n}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  {groups.map((g, gi) => (
                    <tbody key={g.title}>
                      <tr className="g">
                        <th scope="rowgroup">{g.title}</th>
                        <td colSpan={4} />
                      </tr>
                      {g.rows.map((rt, ri) => (
                        <tr key={rt}>
                          <th scope="row">{rt}</th>
                          {(MATRIX[gi]?.[ri] ?? []).map((x, j) => (
                            <td
                              key={j}
                              data-pro={j === POPULAR_PLAN ? 'yes' : 'no'}
                              data-cell={x === 1 ? 'yes' : x === 0 ? 'no' : 'text'}
                            >
                              {x === 1 ? (
                                <>
                                  <Check />
                                  <span className="prc-sr">{r('included')}</span>
                                </>
                              ) : x === 0 ? (
                                <>
                                  <span className="prc-no" aria-hidden="true">
                                    —
                                  </span>
                                  <span className="prc-sr">{r('notIncluded')}</span>
                                </>
                              ) : (
                                <span>{vals[x] ?? x}</span>
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  ))}
                </table>
              </div>
            </div>
          </div>
        </section>

        <section className="prc-xs" aria-labelledby="prc-x-h">
          <div className="wrap">
            <div className="sechead">
              <div>
                <span className="eyebrow">{r('xEyebrow')}</span>
                <h2 className="h2" id="prc-x-h" style={{ marginTop: 12 }}>
                  {r('xTitle')}
                </h2>
              </div>
              <p className="lead-p">{r('xLead')}</p>
            </div>
            <div className="prc-xg">
              {extras.map((e, i) => (
                <div key={e.t} className="prc-x" data-last={i === extras.length - 1 ? 'yes' : 'no'}>
                  <span className="ic" aria-hidden="true">
                    {EXTRA_ICONS[i]}
                  </span>
                  <h3>{e.t}</h3>
                  <p>{e.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="prc-faq-h">
          <div className="wrap">
            <div className="prc-fg">
              <div>
                <h2 className="h2" id="prc-faq-h">
                  {r('faqTitle')}
                </h2>
                <p className="lead-p">
                  {r('faqPre')}
                  <SmartLink href={links.whatsapp}>{r('faqLink')}</SmartLink>
                  {r('faqPost')}
                </p>
              </div>
              <PricingFaq items={faq} />
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
