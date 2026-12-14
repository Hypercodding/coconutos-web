import { getTranslations } from 'next-intl/server';
import { initPage, metadataFor, type LocaleParams } from '@/lib/page';
import { Breadcrumbs } from '@/lib/breadcrumbs';
import { getFormStrings } from '@/lib/formStrings';
import { Link } from '@/i18n/navigation';
import { PageShell } from '@/components/layout/PageShell';
import { FitCheck } from '@/components/v2/partners/FitCheck';
import { PartnerFormV2 } from '@/components/v2/partners/PartnerFormV2';
import { PARTNER_PLACES_TOTAL } from '@/content/partners';
import '@/components/v2/partners/partners.css';

export const generateMetadata = metadataFor('partners', 'PartnersV2');

const pad = (i: number) => `0${i + 1}`;

function Check() {
  return (
    <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12.5l4.2 4.2L19 7" />
    </svg>
  );
}

function Numbered({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map((x, i) => (
        <li key={x}>
          <span className="pt-n num">{pad(i)}</span>
          <span>{x}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function PartnersPage({ params }: LocaleParams) {
  const { locale, cl } = await initPage(params, 'partners');
  const t = await getTranslations({ locale: cl, namespace: 'PartnersV2' });
  const foot = await getTranslations({ locale: cl, namespace: 'Footer' });
  const sizes = t.raw('sizes') as string[];
  const steps = t.raw('steps') as [string, string, string][];
  const strings = {
    ...(await getFormStrings(cl)),
    optional: t('opt'),
    name: t('fName'),
    email: t('fEmail'),
    company: t('fCo'),
    size: t('fSize'),
    choose: sizes[0] ?? '',
    sizeOptions: sizes.slice(1),
    tools: t('fTools'),
    toolsHint: t('fToolsH'),
    wa: t('fWa'),
    waHint: t('fWaH'),
    why: t('fWhy'),
    submit: t('submit'),
    reply: t('reply'),
    success: t('success'),
  };
  const places = (
    <>
      <span className="num">{PARTNER_PLACES_TOTAL}</span> {t('places')}
    </>
  );

  return (
    <PageShell
      locale={locale}
      contentLang={cl}
      closing={{ title: t('closing'), lead: foot('lead'), founders: true }}
    >
      <Breadcrumbs locale={locale} trail={[{ name: t('meta.title'), path: '/design-partners' }]} />
      <div className="v2">
        <section className="hero pt-hero" aria-labelledby="pt-h1">
          <div className="wrap pt-hg">
            <div>
              <span className="eyebrow pt-eb">{t('eyebrow')}</span>
              <h1 id="pt-h1">
                {t('h1a')} <span className="hl">{t('h1b')}</span>
                {t('h1c')}
              </h1>
              <p className="lead-p">{t('lead')}</p>
              <div className="pt-ctas">
                <a className="btn lead" href="#apply">
                  {t('apply')}
                </a>
                <Link className="btn ghost" href="/contact">
                  {t('askQ')}
                </Link>
              </div>
              <p className="pt-note">
                {places} · {t('betaDates')}
              </p>
            </div>
            <div className="pt-offer">
              <span className="lglow" aria-hidden="true" />
              <span className="glass" aria-hidden="true" />
              <div className="pt-sheet">
                <div className="pt-shtop">
                  <span className="pt-sht">{t('offT')}</span>
                  <span className="pt-seats">{places}</span>
                </div>
                <div className="pt-plan">{t('plan')}</div>
                <div className="pt-row">
                  <div>
                    <div className="pt-rl">{t('r1l')}</div>
                    <div className="pt-rs">{t('r1s')}</div>
                  </div>
                  <div className="pt-price">
                    <span className="num">USD 0</span>
                  </div>
                </div>
                <div className="pt-row">
                  <div>
                    <div className="pt-rl">{t('r2l')}</div>
                    <div className="pt-rs">{t('r2s')}</div>
                  </div>
                  <div className="pt-price">
                    <s className="num" aria-hidden="true">
                      35
                    </s>
                    <span className="num">USD {t('half')}</span>
                  </div>
                </div>
                <ul className="pt-perks">
                  {(t.raw('perks') as string[]).map((p) => (
                    <li key={p}>
                      <Check />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-shfoot">
                  <span className="pt-live">
                    <i aria-hidden="true" />
                    {t('status')}
                  </span>
                  <span>{t('betaDates')}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="pt-fit" aria-labelledby="pt-fit-h">
          <div className="wrap">
            <div className="sechead">
              <div>
                <span className="eyebrow pt-eb">{t('fitEb')}</span>
                <h2 className="h2" id="pt-fit-h" style={{ marginTop: 14 }}>
                  {t('fitH')}
                </h2>
              </div>
              <p className="lead-p">{t('fitLead')}</p>
            </div>
            <FitCheck
              items={t.raw('fit') as string[]}
              of={t('fitOf')}
              msgs={[t('msg0'), t('msg1'), t('msg2'), t('msg3')]}
              go={t('fitGo')}
            />
          </div>
        </section>

        <section className="pt-gg" aria-labelledby="pt-gg-h">
          <div className="wrap">
            <div className="sechead">
              <div>
                <span className="eyebrow pt-eb">{t('ggEb')}</span>
                <h2 className="h2" id="pt-gg-h" style={{ marginTop: 14 }}>
                  {t('ggH')}
                </h2>
              </div>
            </div>
            <div className="pt-ggg">
              <div className="pt-card pt-get">
                <h3>{t('getH')}</h3>
                <Numbered items={t.raw('get') as string[]} />
              </div>
              <div className="pt-card pt-ask">
                <h3>{t('askH')}</h3>
                <Numbered items={t.raw('ask') as string[]} />
              </div>
            </div>
          </div>
        </section>

        <section className="pt-tl" aria-labelledby="pt-tl-h">
          <div className="wrap">
            <div className="sechead">
              <div>
                <span className="eyebrow pt-eb">{t('tlEb')}</span>
                <h2 className="h2" id="pt-tl-h" style={{ marginTop: 14 }}>
                  {t('tlH')}
                </h2>
              </div>
            </div>
            <ol className="pt-steps">
              {steps.map(([when, title, d], i) => (
                <li
                  key={title}
                  className="pt-step"
                  data-now={i === 0 ? 'yes' : 'no'}
                  data-end={i === steps.length - 1 ? 'yes' : 'no'}
                >
                  <span className="pt-dot" aria-hidden="true" />
                  <span className="pt-when">{when}</span>
                  <strong>{title}</strong>
                  <span className="pt-d">{d}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="pt-apply" aria-labelledby="pt-ap-h">
          <div className="wrap pt-apg">
            <div className="pt-apl">
              <span className="eyebrow pt-eb">{t('apEb')}</span>
              <h2 className="h2" id="pt-ap-h">
                {t('apH')}
              </h2>
              <p className="lead-p">{t('apLead')}</p>
              <div className="pt-next">
                <h3>{t('nextH')}</h3>
                <ol>
                  {(t.raw('next') as string[]).map((x, i) => (
                    <li key={x}>
                      <span className="num">{pad(i)}</span>
                      <span>{x}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            <PartnerFormV2 strings={strings} locale={cl} labelledBy="pt-ap-h" />
          </div>
        </section>
      </div>
    </PageShell>
  );
}
