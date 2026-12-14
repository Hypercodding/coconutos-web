import { getTranslations } from 'next-intl/server';
import { initPage, metadataFor, type LocaleParams } from '@/lib/page';
import { Breadcrumbs } from '@/lib/breadcrumbs';
import { links } from '@/lib/site';
import { PageShell } from '@/components/layout/PageShell';
import { SmartLink } from '@/components/ui/SmartLink';
import '@/components/v2/a11y/a11y.css';

export const generateMetadata = metadataFor('a11y', 'A11yV2');

/** The accessibility contact address the site has always published. */
const A11Y_EMAIL = 'accessibility@coconutos.app';

const pad = (i: number) => `0${i + 1}`;

/**
 * The phone layout sets the table to display:block, which drops implicit table semantics in some
 * browsers, so every part carries its role explicitly. jsx-a11y wrongly treats <td> as interactive
 * (it maps to gridcell), hence the spread.
 */
const cell = { role: 'cell' } as const;

type Pair = [string, string];
/** Issue, detail, where, status, status kind ("test" | "plan"), planned fix. */
type Row = [string, string, string, string, string, string];

export default async function AccessibilityPage({ params }: LocaleParams) {
  const { locale, cl } = await initPage(params, 'a11y');
  const t = await getTranslations({ locale: cl, namespace: 'A11yV2' });
  const foot = await getTranslations({ locale: cl, namespace: 'Footer' });
  const cols = t.raw('cols') as string[];
  const rows = t.raw('rows') as Row[];
  const toc = [
    ['ax-std', t('stdH')],
    ['ax-check', t('chkH')],
    ['ax-issues', t('issH')],
    ['ax-report', t('repH')],
  ] as const;

  return (
    <PageShell
      locale={locale}
      contentLang={cl}
      closing={{ title: t('closing'), lead: foot('lead'), founders: true }}
    >
      <Breadcrumbs locale={locale} trail={[{ name: t('meta.title'), path: '/accessibility' }]} />
      <div className="v2">
        <section className="hero ax-hero" aria-labelledby="ax-h1">
          <div className="wrap ax-hg">
            <div>
              <span className="eyebrow ax-eb">{t('eyebrow')}</span>
              <h1 id="ax-h1">
                {t('h1a')} <span className="hl">{t('h1b')}</span>
                {t('h1c')}
              </h1>
              <p className="lead-p">{t('lead')}</p>
            </div>
            <aside className="ax-glance" aria-labelledby="ax-gl-h">
              <h2 id="ax-gl-h" className="ax-glh">
                {t('glance')}
              </h2>
              <dl>
                {(t.raw('gl') as Pair[]).map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </section>

        <div className="ax-body">
          <div className="wrap ax-cols">
            <nav className="ax-toc" aria-labelledby="ax-toc-h">
              <h2 id="ax-toc-h" className="ax-toch">
                {t('tocH')}
              </h2>
              <ol>
                {toc.map(([id, label], i) => (
                  <li key={id}>
                    <a href={`#${id}`}>
                      <span className="num" aria-hidden="true">
                        {pad(i)}
                      </span>
                      <span>{label}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="ax-art">
              <section className="ax-sec" id="ax-std" aria-labelledby="ax-std-h">
                <h2 id="ax-std-h">
                  <span className="ax-sn num" aria-hidden="true">
                    01
                  </span>
                  <span>{t('stdH')}</span>
                </h2>
                <p>{t('stdP')}</p>
                <dl className="ax-std">
                  {(t.raw('std') as Pair[]).map(([a, b]) => (
                    <div key={a}>
                      <dt>{a}</dt>
                      <dd>{b}</dd>
                    </div>
                  ))}
                </dl>
              </section>

              <section className="ax-sec" id="ax-check" aria-labelledby="ax-check-h">
                <h2 id="ax-check-h">
                  <span className="ax-sn num" aria-hidden="true">
                    02
                  </span>
                  <span>{t('chkH')}</span>
                </h2>
                <p>{t('chkP')}</p>
                <ol className="ax-steps">
                  {(t.raw('chk') as Pair[]).map(([a, b], i) => (
                    <li key={a}>
                      <span className="ax-badge num" aria-hidden="true">
                        {pad(i)}
                      </span>
                      <div>
                        <strong>{a}</strong>
                        <span className="ax-d">{b}</span>
                      </div>
                    </li>
                  ))}
                </ol>
                <h3>{t('expH')}</h3>
                <ul className="ax-exp">
                  {(t.raw('exp') as string[]).map((x) => (
                    <li key={x}>
                      <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M5 12.5l4.2 4.2L19 7" />
                      </svg>
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="ax-sec" id="ax-issues" aria-labelledby="ax-issues-h">
                <h2 id="ax-issues-h">
                  <span className="ax-sn num" aria-hidden="true">
                    03
                  </span>
                  <span>{t('issH')}</span>
                </h2>
                <p>{t('issP')}</p>
                <div className="ax-tw">
                  <table className="ax-tbl" role="table">
                    <caption>{t('cap')}</caption>
                    <thead role="rowgroup">
                      <tr role="row">
                        {cols.map((c) => (
                          <th key={c} scope="col" role="columnheader">
                            {c}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody role="rowgroup">
                      {rows.map(([title, d, where, status, k, fix]) => (
                        <tr key={title} role="row">
                          <th scope="row" role="rowheader">
                            <strong>{title}</strong>
                            <span className="ax-td">{d}</span>
                          </th>
                          <td {...cell} data-l={cols[1]}>
                            {where}
                          </td>
                          <td {...cell} data-l={cols[2]}>
                            <span className="ax-st" data-k={k}>
                              {status}
                            </span>
                          </td>
                          <td {...cell} data-l={cols[3]}>
                            {fix}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="ax-note">
                  <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M14 3H6v18h12V7z" />
                    <path d="M14 3v4h4M9 13h6M9 17h4" />
                  </svg>
                  <div>
                    <b>{t('pdfT')}</b>
                    <span>{t('pdfD')}</span>
                  </div>
                </div>
              </section>

              <section className="ax-sec ax-rep" id="ax-report" aria-labelledby="ax-report-h">
                <div className="ax-box">
                  <div>
                    <h2 id="ax-report-h">{t('repH')}</h2>
                    <p>{t('repP')}</p>
                    <a className="btn dark" href={`mailto:${A11Y_EMAIL}`}>
                      <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <path d="M3.5 6.5l8.5 6.5 8.5-6.5" />
                      </svg>
                      {t('emailBtn')}
                    </a>
                    <p>{t('fmtP')}</p>
                  </div>
                  <div>
                    <dl className="ax-reach">
                      <div>
                        <dt>{t('rEmail')}</dt>
                        <dd>
                          <a href={`mailto:${A11Y_EMAIL}`} dir="ltr">
                            {A11Y_EMAIL}
                          </a>
                        </dd>
                      </div>
                      <div>
                        <dt>{t('rWa')}</dt>
                        <dd>
                          <SmartLink href={links.whatsapp}>{t('vWa')}</SmartLink>
                        </dd>
                      </div>
                      <div>
                        <dt>{t('rPost')}</dt>
                        <dd>{t('vPost')}</dd>
                      </div>
                    </dl>
                    <h3>{t('helpH')}</h3>
                    <ul>
                      {(t.raw('help') as string[]).map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <p className="ax-meta">{t('written')}</p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
