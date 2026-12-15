import type { ReactNode } from 'react';
import { getTranslations } from 'next-intl/server';
import { links } from '@/lib/site';
import { SmartLink } from '@/components/ui/SmartLink';
import './portal.css';

type Pair = [string, string];
type Triple = [string, string, string];
type Flow = { k: string; t?: string; d: string; btn?: string; done: string; pays?: string[] };

const URL_SAMPLE = 'studio.coconutos.app/p/harborview';
const STUDIO = 'Coconut Studio';

const Svg = ({ children, s = true }: { children: ReactNode; s?: boolean }) => (
  <svg className={s ? 'ico s' : 'ico'} viewBox="0 0 24 24" aria-hidden="true">
    {children}
  </svg>
);
const Check = ({ s = true }: { s?: boolean }) => (
  <Svg s={s}>
    <path d="m5 12 5 5 9-10" />
  </Svg>
);
const Lock = () => (
  <>
    <rect x="5" y="11" width="14" height="10" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </>
);
const Glass = () => (
  <>
    <span className="lglow" aria-hidden="true" />
    <span className="glass" aria-hidden="true" />
  </>
);
const Code = ({ start = false }: { start?: boolean }) => (
  <div className="pp-code" style={start ? { justifyContent: 'flex-start' } : undefined}>
    {['4', '8', '1', '9', '2'].map((d, i) => (
      <i key={i}>{d}</i>
    ))}
    <i className="on">7</i>
  </div>
);

/** Icons for the six facts under the hero, in order. */
const FACT_ICONS: ReactNode[] = [
  <>
    <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
    <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
  </>,
  <>
    <rect x="5" y="11" width="14" height="10" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 7.5-2" />
  </>,
  <path key="p55" d="m5 12 5 5 9-10" />,
  <path key="p56" d="M4 6a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />,
  <>
    <path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z" />
    <path d="M9 8h6M9 12h6" />
  </>,
  <>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="4" />
    <path d="m5.6 5.6 3.6 3.6M14.8 14.8l3.6 3.6M18.4 5.6l-3.6 3.6M9.2 14.8l-3.6 3.6" />
  </>,
];

/** Icons for "what your client can do", in order. */
const CAN_ICONS: ReactNode[] = [
  <path key="p70" d="m5 12 5 5 9-10" />,
  <>
    <path d="M4 20h4L19 9l-4-4L4 16z" />
    <path d="m13 7 4 4" />
  </>,
  <>
    <path d="M3 17c3-3 5-8 7-8s-1 8 1 8 3-4 4-4 1 3 3 3h3" />
    <path d="M3 21h18" />
  </>,
  <>
    <rect x="2.5" y="5" width="19" height="14" rx="2" />
    <path d="M2.5 10h19M6 15h4" />
  </>,
  <path key="p83" d="M4 5h16v11H9l-5 4z" />,
  <path key="p84" d="M4 6a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />,
];

const Sparkles = () => (
  <Svg>
    <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
    <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
  </Svg>
);

/** Client portal, v2 design (SitePortalV2). */
export async function PortalV2({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'PortalV2' });
  const nav = t.raw('nav') as string[];
  const tiles = t.raw('tiles') as Triple[];
  const facts = t.raw('facts') as Pair[];
  const sign = t.raw('sign') as Pair[];
  const devices = t.raw('devices') as Pair[];
  const can = t.raw('can') as Pair[];
  const fa = t.raw('fa') as Flow;
  const fs = t.raw('fs') as Flow;
  const fp = t.raw('fp') as Flow;
  const inL = t.raw('inL') as string[];
  const outL = t.raw('outL') as string[];
  const pts = t.raw('pts') as string[];
  const done = (text: string) => (
    <div className="pp-done">
      <Check />
      <span>{text}</span>
    </div>
  );
  const stepText = (i: number) => (
    <>
      <span className="n">
        <span className="num">0{i + 1}</span>
      </span>
      <b>{sign[i]![0]}</b>
      <p>{sign[i]![1]}</p>
    </>
  );

  return (
    <div className="v2">
      {/* HERO */}
      <section className="hero pp-hero" aria-labelledby="pp-h1">
        <div className="wrap">
          <div className="pp-hgrid">
            <div>
              <span className="eyebrow">{t('eyebrow')}</span>
              <h1 id="pp-h1">
                {t('h1a')} <span className="hl">{t('h1b')}</span>
              </h1>
              <p className="lead-p">{t('lead')}</p>
              <div className="pp-ctas">
                <SmartLink className="btn lead" href={links.signUp}>
                  {t('cta')}
                </SmartLink>
                <SmartLink className="btn ghost" href={links.whatsapp}>
                  <Svg s={false}>
                    <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19.3z" />
                  </Svg>
                  {t('cta2')}
                </SmartLink>
              </div>
              <p className="pp-note">{t('note')}</p>
            </div>
            <div data-nosnippet="">
              <div className="pp-pane" role="img" aria-label={t('mockLabel')}>
                <Glass />
                <div className="pp-win">
                  <div className="pvia">
                    <Svg>
                      <Lock />
                    </Svg>
                    <span>
                      {t('via')} · <span className="num">{URL_SAMPLE}</span> · {t('nopw')}
                    </span>
                  </div>
                  <div className="ph">
                    <span className="tile">CS</span>
                    <div>
                      <b style={{ fontWeight: 500 }}>{STUDIO}</b>
                      <small>{t('brandSub')}</small>
                    </div>
                  </div>
                  <div className="pp-nav">
                    {nav.map((n, i) => (
                      <span key={n} className="pi" data-on={i === 0 ? 'yes' : 'no'}>
                        {n}
                      </span>
                    ))}
                  </div>
                  <div className="pp-body">
                    <div className="pp-hi">{t('hi')}</div>
                    <div className="pp-tiles">
                      {tiles.map(([k, v, s], i) => (
                        <div key={k} className="pp-tile" data-hot={i === 0 ? 'yes' : 'no'}>
                          <span className="l">{k}</span>
                          <b {...(i === 0 ? { 'data-approvals': '' } : {})}>{v}</b>
                          <small>{s}</small>
                        </div>
                      ))}
                    </div>
                    <div className="pp-row">
                      <div className="thumbs">
                        <i />
                        <i />
                        <i />
                      </div>
                      <div>
                        <b>{t('rowT')}</b>
                        <small>{t('rowS')}</small>
                      </div>
                      <span className="mini dk">{t('review')}</span>
                    </div>
                    <div className="pp-row">
                      <span
                        className="ico"
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: 8,
                          background: '#F1F1EC',
                          display: 'grid',
                          placeItems: 'center',
                        }}
                      >
                        <Svg>
                          <path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z" />
                          <path d="M9 8h6M9 12h6" />
                        </Svg>
                      </span>
                      <div>
                        <b>{t('row2T')}</b>
                        <small>{t('row2S')}</small>
                      </div>
                      <span className="chip ok">{t('row2C')}</span>
                    </div>
                  </div>
                </div>
              </div>
              <p className="pp-sample">{t('sample')}</p>
            </div>
          </div>
          <ul className="pp-facts">
            {facts.map(([title, d], i) => (
              <li key={title}>
                <span className="ic">
                  <Svg>{FACT_ICONS[i]}</Svg>
                </span>
                <b>{title}</b>
                <span className="d">{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SIGNING IN */}
      <section aria-labelledby="pp-sign" style={{ paddingTop: 96 }}>
        <div className="wrap">
          <div className="sechead">
            <div>
              <span className="eyebrow">{t('signK')}</span>
              <h2 className="h2" id="pp-sign" style={{ marginTop: 12 }}>
                {t('signH')}
              </h2>
            </div>
            <p className="lead-p">{t('signP')}</p>
          </div>
          <ol className="pp-steps">
            <li className="pp-step">
              <div className="pp-vis" aria-hidden="true" data-nosnippet="">
                <div className="pp-wa">
                  <small>{STUDIO}</small>
                  {t('waMsg')}
                  <span className="lnk num">{URL_SAMPLE}</span>
                </div>
              </div>
              {stepText(0)}
            </li>
            <li className="pp-step">
              <div className="pp-vis" aria-hidden="true">
                <Code />
                <div className="pp-cap">{t('codeL')}</div>
              </div>
              {stepText(1)}
            </li>
            <li className="pp-step">
              <div className="pp-vis" aria-hidden="true">
                {devices.map(([d, k]) => (
                  <div key={d} className="pp-dev">
                    <Svg>
                      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
                      <path d="M11 18.5h2" />
                    </Svg>
                    <span>{d}</span>
                    <small>{k}</small>
                  </div>
                ))}
                <div className="pp-cap">{t('signedFor')}</div>
              </div>
              {stepText(2)}
            </li>
          </ol>
        </div>
      </section>

      {/* WHAT YOUR CLIENT SEES */}
      <section aria-labelledby="pp-see" className="pp-band">
        <div className="wrap pp-see">
          <div className="pp-phwrap" data-nosnippet="">
            <span className="lglow" aria-hidden="true" />
            <div className="pp-phone" role="img" aria-label={t('phoneLabel')}>
              <div className="pp-scr">
                <div className="pp-sb">
                  <span className="num">9:41</span>
                  <span className="pp-isl" />
                  <span className="num">5G</span>
                </div>
                <div className="pp-url">
                  <svg
                    className="ico"
                    style={{ width: 11, height: 11 }}
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <Lock />
                  </svg>
                  <span className="num">{URL_SAMPLE}</span>
                </div>
                <div className="pp-pbrand">
                  <span className="tile">CS</span>
                  <div>
                    <b>{STUDIO}</b>
                    <small>{t('pTitle')}</small>
                  </div>
                </div>
                <div className="pp-pb">
                  <h3>{t('pItem')}</h3>
                  <div className="pp-art">
                    <i
                      style={{
                        insetInlineStart: 14,
                        top: 14,
                        width: 40,
                        height: 10,
                        background: '#C2410C',
                      }}
                    />
                    <i style={{ insetInlineEnd: 14, top: 16, width: 90, height: 6 }} />
                    <i
                      style={{
                        insetInlineStart: 14,
                        top: 46,
                        width: 160,
                        height: 14,
                        background: '#C9C8BF',
                      }}
                    />
                    <i style={{ insetInlineStart: 14, top: 68, width: 120, height: 8 }} />
                    <i
                      style={{
                        insetInlineStart: 14,
                        top: 96,
                        width: 90,
                        height: 26,
                        background: '#0B0B0A',
                      }}
                    />
                    <i style={{ insetInlineEnd: 14, top: 46, width: 70, height: 76 }} />
                    <span className="pp-pin">1</span>
                  </div>
                  <div className="pp-cmt">
                    <b>1 · Daniel</b> {t('pPin')}
                  </div>
                  <div className="pp-pbtn dk">{t('pApprove')}</div>
                  <div className="pp-pbtn">{t('pChanges')}</div>
                  <div className="pp-pnext">
                    <span>{t('pNext')}</span>
                    <span>{t('pNext1')}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div>
            <span className="eyebrow">{t('seeK')}</span>
            <h2 className="h2" id="pp-see" style={{ marginTop: 12 }}>
              {t('seeH')}
            </h2>
            <p className="lead-p" style={{ margin: '16px 0 28px' }}>
              {t('seeP')}
            </p>
            <ul className="pp-can">
              {can.map(([title, d], i) => (
                <li key={title}>
                  <span className="ic">
                    <Svg s={false}>{CAN_ICONS[i]}</Svg>
                  </span>
                  <div>
                    <b>{title}</b>
                    <span className="d">{d}</span>
                  </div>
                </li>
              ))}
            </ul>
            <div className="pp-help" data-nosnippet="">
              <div className="t">
                <Sparkles />
                <span>{t('helpT')}</span>
              </div>
              <p className="q">{t('helpQ')}</p>
              <p className="a">{t('helpA')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* APPROVE, SIGN, PAY */}
      <section aria-labelledby="pp-flow">
        <div className="wrap">
          <div className="sechead">
            <div>
              <span className="eyebrow">{t('flowK')}</span>
              <h2 className="h2" id="pp-flow" style={{ marginTop: 12 }}>
                {t('flowH')}
              </h2>
            </div>
            <p className="lead-p">{t('flowP')}</p>
          </div>
          <div className="pp-flow" data-nosnippet="">
            <div className="pp-fc">
              <Glass />
              <div className="pp-fin">
                <span className="pp-fk">
                  <span className="no">1</span>
                  {fa.k}
                </span>
                <h3>{fa.t}</h3>
                <div className="thumbs" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
                <p>{fa.d}</p>
                <span className="mini dk" style={{ alignSelf: 'flex-start' }}>
                  {fa.btn}
                </span>
                {done(fa.done)}
              </div>
            </div>
            <div className="pp-fc">
              <Glass />
              <div className="pp-fin">
                <span className="pp-fk">
                  <span className="no">2</span>
                  {fs.k}
                </span>
                <h3>{fs.t}</h3>
                <div aria-hidden="true">
                  <Code start />
                </div>
                <p>{fs.d}</p>
                {done(fs.done)}
              </div>
            </div>
            <div className="pp-fc">
              <Glass />
              <div className="pp-fin">
                <span className="pp-fk">
                  <span className="no">3</span>
                  {fp.k}
                </span>
                <h3>
                  <span className="num">INV-0157</span>
                </h3>
                <div className="pp-amt num">USD 9,957.44</div>
                <div className="pp-pays">
                  {(fp.pays ?? []).map((p) => (
                    <span key={p} className="pb2">
                      {p}
                    </span>
                  ))}
                </div>
                <p>{fp.d}</p>
                {done(fp.done)}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRIVACY */}
      <section aria-labelledby="pp-priv" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sechead">
            <div>
              <span className="eyebrow">{t('privK')}</span>
              <h2 className="h2" id="pp-priv" style={{ marginTop: 12 }}>
                {t('privH')}
              </h2>
            </div>
            <p className="lead-p">{t('privP')}</p>
          </div>
          <div className="pp-priv">
            <div className="pp-pc">
              <h3>
                <Svg s={false}>
                  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                  <circle cx="12" cy="12" r="3" />
                </Svg>
                {t('inT')}
              </h3>
              <ul>
                {inL.map((x) => (
                  <li key={x}>
                    <Check />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="pp-pc no">
              <h3>
                <Svg s={false}>
                  <Lock />
                </Svg>
                {t('outT')}
              </h3>
              <ul>
                {outL.map((x) => (
                  <li key={x}>
                    <Svg>
                      <path d="M6 6l12 12M18 6 6 18" />
                    </Svg>
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
              <div className="blur" aria-hidden="true">
                <span data-v="USD ••••••" />
                <span data-v="38% ••" />
                <span data-v="•••• ••••" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* YOUR BRAND */}
      <section aria-labelledby="pp-brand" className="pp-band pp-band-top">
        <div className="wrap pp-brand">
          <div>
            <span className="eyebrow">{t('brandK')}</span>
            <h2 className="h2" id="pp-brand" style={{ marginTop: 12 }}>
              {t('brandH')}
            </h2>
            <p className="lead-p" style={{ marginTop: 16 }}>
              {t('brandP')}
            </p>
            <ul className="pp-pts">
              {pts.map((x) => (
                <li key={x}>
                  <Check s={false} />
                  <span>{x}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="pp-stack" aria-hidden="true" data-nosnippet="">
            <div className="pp-bcard">
              <div className="hd">
                <Svg>
                  <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19.3z" />
                </Svg>
                <span>{t('bWa')}</span>
              </div>
              <div className="bd">
                <span className="pp-logo">CS</span>
                <div>
                  <b>{STUDIO}</b>
                  <small>{t('bWaMsg')}</small>
                </div>
              </div>
            </div>
            <div className="pp-bcard">
              <div className="hd">
                <Svg>
                  <path d="M14 3H6v18h12V7z" />
                  <path d="M14 3v4h4" />
                </Svg>
                <span>PDF</span>
              </div>
              <div className="bd">
                <span className="pp-logo">CS</span>
                <div>
                  <b>{t('bPdf')}</b>
                  <small>{t('bPdfSub')}</small>
                </div>
                <div className="pp-sw">
                  <i style={{ background: '#C2410C' }} />
                  <i style={{ background: '#0B0B0A' }} />
                  <i style={{ background: '#FAFAF7' }} />
                </div>
              </div>
            </div>
            <div className="pp-bcard">
              <div className="hd">
                <Svg>
                  <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
                  <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
                </Svg>
                <span className="num">{URL_SAMPLE}</span>
              </div>
              <div className="bd">
                <span className="pp-logo">CS</span>
                <div>
                  <b>{STUDIO}</b>
                  <small>{t('brandSub')}</small>
                </div>
                <span className="chip">{t('bFree')}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
