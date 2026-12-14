import type { ReactNode } from 'react';
import { getTranslations } from 'next-intl/server';
import { initPage, metadataFor, type LocaleParams } from '@/lib/page';
import { Breadcrumbs } from '@/lib/breadcrumbs';
import { links } from '@/lib/site';
import { Link } from '@/i18n/navigation';
import { PageShell } from '@/components/layout/PageShell';
import { SmartLink } from '@/components/ui/SmartLink';
import { SecMatrix } from '@/components/v2/security/SecMatrix';
import '@/components/v2/security/security.css';

export const generateMetadata = metadataFor('security', 'SecurityV2');

/** Where security reports go (unchanged from the previous Security page). */
const SECURITY_EMAIL = 'security@coconutos.app';

type Pair = [string, string];

const two = (i: number) => String(i + 1).padStart(2, '0');

const Check = ({ s = true }: { s?: boolean }) => (
  <svg className={s ? 'ico s' : 'ico'} viewBox="0 0 24 24" aria-hidden="true">
    <path d="m5 12 5 5 9-10" />
  </svg>
);
const Sparkle = () => (
  <svg className="ico s" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
  </svg>
);

/** One icon per practice card, in order. */
const PRACTICE_ICONS: ReactNode[] = [
  <>
    <rect x="3" y="4" width="8" height="7" rx="1.5" />
    <rect x="13" y="4" width="8" height="7" rx="1.5" />
    <rect x="3" y="13" width="8" height="7" rx="1.5" />
    <rect x="13" y="13" width="8" height="7" rx="1.5" />
  </>,
  <>
    <rect x="5" y="11" width="14" height="10" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </>,
  <>
    <rect x="7" y="2" width="10" height="20" rx="2" />
    <path d="M10 9h4M10 13h4" />
  </>,
  <>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5" />
    <path d="M17 8h4M17 12h4M17 16h3" />
  </>,
  <>
    <ellipse cx="12" cy="6" rx="7" ry="3" />
    <path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
    <path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" />
  </>,
  <>
    <path d="M3 12s3.5-6 9-6c1.6 0 3 .5 4.2 1.2M21 12s-3.5 6-9 6c-1.6 0-3-.5-4.2-1.2" />
    <path d="M4 4l16 16" />
  </>,
];

export default async function SecurityPage({ params }: LocaleParams) {
  const { locale, cl } = await initPage(params, 'security');
  const t = await getTranslations({ locale: cl, namespace: 'SecurityV2' });
  const f = await getTranslations({ locale: cl, namespace: 'Footer' });

  const pills = t.raw('pills') as string[];
  const set = t.raw('set') as [string, string, string][];
  const practice = t.raw('practice') as Pair[];
  const flow = t.raw('flow') as Pair[];
  const ai = t.raw('ai') as Pair[];
  const log = t.raw('log') as [string, string, string, string, string][];
  const have = t.raw('have') as string[];

  return (
    <PageShell
      locale={locale}
      contentLang={cl}
      closing={{ title: t('closing'), lead: f('lead'), founders: true }}
    >
      <Breadcrumbs locale={locale} trail={[{ name: t('meta.title'), path: '/security' }]} />
      <div className="v2 sec-page">
        <section className="hero sec-hero" aria-labelledby="sec-h1">
          <div className="wrap sec-top">
            <div>
              <span className="eyebrow">{t('eyebrow')}</span>
              <h1 id="sec-h1" style={{ marginTop: 14 }}>
                {t('h1a')} <span className="hl">{t('h1b')}</span>
              </h1>
              <p className="lead-p">{t('lead')}</p>
              <div className="ctas">
                <SmartLink className="btn lead" href={links.signUp}>
                  {t('cta')}
                </SmartLink>
                <Link className="btn ghost" href="/contact">
                  {t('cta2')}
                </Link>
              </div>
              <div className="sec-pills">
                {pills.map((p) => (
                  <span key={p} className="chip">
                    <Check />
                    {p}
                  </span>
                ))}
              </div>
            </div>
            <figure className="sec-stage" aria-label={t('setLabel')} data-nosnippet="">
              <span className="lglow" aria-hidden="true" />
              <span className="glass" aria-hidden="true" />
              <div className="sec-set">
                <div className="sec-sbar">
                  <span className="tile" aria-hidden="true">
                    <b />
                  </span>
                  <span>{t('setPath')}</span>
                </div>
                <div className="sec-sh">
                  <b>{t('setTitle')}</b>
                  <small>{t('setSub')}</small>
                </div>
                <ul className="sec-srows">
                  {set.map(([title, d, k]) => {
                    const btn = k.startsWith('btn:');
                    return (
                      <li key={title} className="sec-srow">
                        <div>
                          <b>{title}</b>
                          <span className="d">{d}</span>
                        </div>
                        {btn ? (
                          <span className="mini">{k.slice(4)}</span>
                        ) : (
                          <span className="sec-ctl">
                            <span>{k === 'on' ? t('on') : t('off')}</span>
                            <span
                              className="sec-tg"
                              data-on={k === 'on' ? 'yes' : 'no'}
                              aria-hidden="true"
                            />
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </figure>
          </div>
        </section>

        <section className="sec-mxsec" aria-labelledby="sec-mx">
          <div className="wrap">
            <div className="sechead">
              <div>
                <span className="eyebrow">{t('mxEy')}</span>
                <h2 id="sec-mx" className="h2" style={{ marginTop: 12 }}>
                  {t('mxH')}
                </h2>
              </div>
              <p className="lead-p">{t('mxP')}</p>
            </div>
            <SecMatrix
              dataLabel={t('mxData')}
              viewAs={t('viewAs')}
              roles={t.raw('roles') as string[]}
              rows={t.raw('rows') as string[]}
              labels={{ y: t('lgY'), o: t('lgO'), n: t('lgN'), s: t('lgS') }}
              shorts={{ y: t('shY'), o: t('shO'), n: t('shN'), s: t('shS') }}
            />
            <div className="sec-aiband">
              <Sparkle />
              <span>{t('mxAi')}</span>
            </div>
          </div>
        </section>

        <section aria-labelledby="sec-how">
          <div className="wrap">
            <div className="sechead">
              <div>
                <span className="eyebrow">{t('prEy')}</span>
                <h2 id="sec-how" className="h2" style={{ marginTop: 12 }}>
                  {t('prH')}
                </h2>
              </div>
              <p className="lead-p">{t('prP')}</p>
            </div>
            <ul className="sec-prac">
              {practice.map(([title, d], i) => (
                <li key={title} className="sec-pc">
                  <div className="hd">
                    <span className="ic">
                      <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                        {PRACTICE_ICONS[i]}
                      </svg>
                    </span>
                    <span className="n" aria-hidden="true">
                      {two(i)}
                    </span>
                  </div>
                  <h3>{title}</h3>
                  <p>{d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="sec-yours" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="sechead">
              <div>
                <span className="eyebrow">{t('flEy')}</span>
                <h2 id="sec-yours" className="h2" style={{ marginTop: 12 }}>
                  {t('flH')}
                </h2>
              </div>
              <p className="lead-p">{t('flP')}</p>
            </div>
            <div className="sec-flow">
              <span className="lglow" aria-hidden="true" />
              <span className="glass" aria-hidden="true" />
              <ol className="sec-fl">
                {flow.map(([title, d], i) => (
                  <li
                    key={title}
                    className="sec-fs"
                    data-last={i === 4 ? 'yes' : 'no'}
                    {...(i === 4 ? { 'data-dark': '' } : {})}
                  >
                    <span className="n" aria-hidden="true">
                      <span>{two(i)}</span>
                      {i < 4 ? (
                        <svg className="ico s flip" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                      ) : null}
                    </span>
                    <b>{title}</b>
                    <p>{d}</p>
                    {i === 3 ? (
                      <span className="sec-fmt">
                        <span>CSV</span>
                        <span>JSON</span>
                      </span>
                    ) : null}
                    {i === 4 ? (
                      <span className="sec-stats">
                        <span className="sec-stat">
                          <span className="num">30</span>
                          <small>{t('st1')}</small>
                        </span>
                        <span className="sec-stat">
                          <span className="num">35</span>
                          <small>{t('st2')}</small>
                        </span>
                      </span>
                    ) : null}
                  </li>
                ))}
              </ol>
            </div>
            <ul className="sec-two">
              <li>
                <span className="ic">
                  <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="9" cy="8" r="3.5" />
                    <path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5" />
                    <path d="M16 11l2 2 4-4" />
                  </svg>
                </span>
                <div>
                  <b>{t('y1t')}</b>
                  <span className="d">{t('y1d')}</span>
                </div>
              </li>
              <li>
                <span className="ic">
                  <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M5.6 5.6l12.8 12.8" />
                  </svg>
                </span>
                <div>
                  <b>{t('y2t')}</b>
                  <span className="d">{t('y2d')}</span>
                </div>
              </li>
            </ul>
          </div>
        </section>

        <section className="aisec" data-dark="" aria-labelledby="sec-ai">
          <div className="wrap sec-aisplit">
            <div>
              <span className="eyebrow">{t('aiEy')}</span>
              <h2 id="sec-ai" className="h2" style={{ marginTop: 12 }}>
                {t('aiH')}
              </h2>
              <p className="lead-p" style={{ marginTop: 18 }}>
                {t('aiP')}
              </p>
              <ol className="sec-ail">
                {ai.map(([title, d], i) => (
                  <li key={title}>
                    <span className="n" aria-hidden="true">
                      {two(i)}
                    </span>
                    <div>
                      <b>{title}</b>
                      <span className="d">{d}</span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <div className="sec-dcard" data-nosnippet="">
                <div className="t">
                  <span>
                    <svg className="ico s" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
                      <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
                    </svg>
                    {t('dLabel')}
                  </span>
                  <span className="chip warn">{t('dNot')}</span>
                </div>
                <div className="to">{t('dTo')}</div>
                <p>{t('dText')}</p>
                <div className="bt">
                  <span className="mini dk" aria-hidden="true">
                    {t('dSend')}
                  </span>
                  <span className="mini" aria-hidden="true">
                    {t('dEdit')}
                  </span>
                  <span className="hint">{t('dHint')}</span>
                </div>
                <ol className="sec-log">
                  {log.map(([ini, who, what, time, k]) => (
                    <li key={time}>
                      <span className={`av ${k}`} aria-hidden="true">
                        {ini}
                      </span>
                      <span>
                        <b style={{ fontWeight: 600 }}>{who}</b> · {what}
                      </span>
                      <span className="num">{time}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="sec-train">
                <svg className="ico s" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                <span>{t('trainNote')}</span>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="sec-hon">
          <div className="wrap">
            <div className="sechead">
              <div>
                <span className="eyebrow">{t('hvEy')}</span>
                <h2 id="sec-hon" className="h2" style={{ marginTop: 12 }}>
                  {t('hvH')}
                </h2>
              </div>
              <p className="lead-p">{t('hvP')}</p>
            </div>
            <div className="sec-hon">
              <div className="sec-have">
                <h3>{t('haveT')}</h3>
                <ul className="sec-hl">
                  {have.map((h) => (
                    <li key={h}>
                      <span className="ck" aria-hidden="true">
                        <Check s={false} />
                      </span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="sec-side">
                <div className="sec-not">
                  <h3>{t('notT')}</h3>
                  <p>{t('notD')}</p>
                  <div className="chips" aria-hidden="true">
                    <span>SOC 2</span>
                    <span>ISO 27001</span>
                  </div>
                </div>
                <div className="sec-bug" data-dark="">
                  <h3>{t('bugT')}</h3>
                  <p>{t('bugD')}</p>
                  <a className="mail" href={`mailto:${SECURITY_EMAIL}`}>
                    <svg className="ico s" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M4 6h16v12H4z" />
                      <path d="m4 7 8 6 8-6" />
                    </svg>
                    <span className="mono">{SECURITY_EMAIL}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
