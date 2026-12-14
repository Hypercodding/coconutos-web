import type { ReactNode } from 'react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { links } from '@/lib/site';
import { SmartLink } from '@/components/ui/SmartLink';
import './how.css';

type Step = {
  short: string;
  t: string;
  d: string;
  you: string[];
  os: string[];
  client: string;
  ai: string;
};
type Pair = [string, string];
type Triple = [string, string, string];
type Mocks = {
  lead: {
    title: string;
    sub: string;
    reply: string;
    score: string;
    owner: string;
    dup: string;
    rows: [string, string, string, string, string][];
  };
  quote: Record<
    | 'title'
    | 'ver'
    | 'opened'
    | 'l1'
    | 'a1'
    | 'l2'
    | 'a2'
    | 'newTag'
    | 'tax'
    | 'taxA'
    | 'total'
    | 'totalA'
    | 'acc'
    | 'accChip',
    string
  >;
  contract: {
    title: string;
    sub: string;
    sched: string;
    parts: [string, string, number][];
    s1: string;
    s1k: string;
    signed: string;
    s2: string;
    s2k: string;
    btn: string;
  };
  project: {
    title: string;
    sub: string;
    view: string;
    ms: Triple[];
    hours: string;
    warn: string;
    hoursV: string;
    load: string;
    ppl: Pair[];
  };
  invoice: {
    title: string;
    sub: string;
    paid: string;
    l1: string;
    a1: string;
    tax: string;
    taxA: string;
    total: string;
    totalA: string;
    tl: Triple[];
    payBy: string;
    pays: string[];
  };
  support: Record<
    'title' | 'from' | 'due' | 'who' | 'q' | 'out' | 'cr' | 'crV' | 'crD' | 'wait',
    string
  >;
};

const KEYS = ['lead', 'quote', 'contract', 'project', 'invoice', 'support'] as const;
const AVATAR_BG: Record<string, string> = { wa: '#25D366', web: '#0B0B0A', ad: '#1877F2' };

const Check = ({ className = 'ico s' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path d="m5 12 5 5 9-10" />
  </svg>
);
const Arrow = () => (
  <svg className="ico s flip" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
const Sparkle = ({ two = false }: { two?: boolean }) => (
  <svg className="ico s" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
    {two ? <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" /> : null}
  </svg>
);
const Glass = () => (
  <>
    <span className="lglow" aria-hidden="true" />
    <span className="glass" aria-hidden="true" />
  </>
);

function Mock({ i, M }: { i: number; M: Mocks }): ReactNode {
  switch (KEYS[i]) {
    case 'lead': {
      const m = M.lead;
      return (
        <>
          <div className="hw-mh">
            <div>
              <b>{m.title}</b>
              <small>{m.sub}</small>
            </div>
            <span className="chip warn">{m.reply}</span>
          </div>
          <div className="hw-mb">
            {m.rows.map(([k, name, ch, msg, tm], r) => (
              <div key={name} className="hw-lr" data-on={r === 0 ? 'yes' : 'no'}>
                <span className="hw-av" style={{ background: AVATAR_BG[k] }}>
                  <svg className="ico s" viewBox="0 0 24 24" aria-hidden="true">
                    {k === 'wa' ? <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19.3z" /> : null}
                    {k === 'web' ? (
                      <>
                        <circle cx="12" cy="12" r="9" />
                        <path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z" />
                      </>
                    ) : null}
                    {k === 'ad' ? (
                      <>
                        <path d="M4 10v4h3l6 4V6L7 10z" />
                        <path d="M17 9a4 4 0 0 1 0 6" />
                      </>
                    ) : null}
                  </svg>
                </span>
                <div style={{ minWidth: 0 }}>
                  <b>{name}</b>
                  <span className="m">
                    {ch} · {msg}
                  </span>
                </div>
                <span className="tm">{tm}</span>
              </div>
            ))}
            <div className="hw-chips">
              <span className="chip">
                {m.score} <span className="num">82</span>
              </span>
              <span className="chip">{m.owner}</span>
              <span className="chip ok">{m.dup}</span>
            </div>
          </div>
        </>
      );
    }
    case 'quote': {
      const m = M.quote;
      return (
        <>
          <div className="hw-mh">
            <div>
              <b className="num">{m.title}</b>
              <small>{m.ver}</small>
            </div>
            <span className="chip">
              <svg className="ico s" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              {m.opened}
            </span>
          </div>
          <div className="hw-mb" style={{ gap: 0 }}>
            <div className="hw-qr">
              <span className="lab">{m.l1}</span>
              <span className="num">{m.a1}</span>
            </div>
            <div className="hw-qr">
              <span className="lab">
                {m.l2}
                <span className="chip ok">{m.newTag}</span>
              </span>
              <span className="num">{m.a2}</span>
            </div>
            <div className="hw-qr tx">
              <span className="lab">{m.tax}</span>
              <span className="num">{m.taxA}</span>
            </div>
            <div className="hw-qr tot">
              <span>{m.total}</span>
              <span className="num">{m.totalA}</span>
            </div>
            <div className="hw-foot">
              <span>{m.acc}</span>
              <span className="chip ok">
                <Check />
                {m.accChip}
              </span>
            </div>
          </div>
        </>
      );
    }
    case 'contract': {
      const m = M.contract;
      return (
        <>
          <div className="hw-mh">
            <div>
              <b className="num">{m.title}</b>
              <small>{m.sub}</small>
            </div>
            <span className="chip">PDF</span>
          </div>
          <div className="hw-mb">
            <span className="hw-lbl">{m.sched}</span>
            <div className="hw-sched">
              {m.parts.map(([v, t, f]) => (
                <div key={t} style={{ flex: f }}>
                  <b className="num">{v}</b>
                  {t}
                </div>
              ))}
            </div>
            <div>
              <div className="hw-sig">
                <span className="ini">FQ</span>
                <div>
                  <b>{m.s1}</b>
                  <small>{m.s1k}</small>
                </div>
                <span className="chip ok">
                  <Check />
                  {m.signed}
                </span>
              </div>
              <div className="hw-sig">
                <span className="ini">AY</span>
                <div>
                  <b>{m.s2}</b>
                  <small>{m.s2k}</small>
                </div>
                <span className="mini dk">{m.btn}</span>
              </div>
            </div>
          </div>
        </>
      );
    }
    case 'project': {
      const m = M.project;
      return (
        <>
          <div className="hw-mh">
            <div>
              <b>{m.title}</b>
              <small>{m.sub}</small>
            </div>
            <span className="chip">{m.view}</span>
          </div>
          <div className="hw-mb">
            <div>
              {m.ms.map(([s, t, k]) => (
                <div key={t}>
                  <div className="hw-ms">
                    <span className="hw-dot" data-s={s}>
                      {s === 'done' ? (
                        <svg
                          className="ico"
                          style={{ width: 11, height: 11, strokeWidth: 2.5 }}
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path d="m5 12 5 5 9-10" />
                        </svg>
                      ) : null}
                    </span>
                    <span>{t}</span>
                    <span className="k">{k}</span>
                  </div>
                  {s === 'now' ? (
                    <div className="hw-bar" style={{ margin: '0 0 6px', marginInlineStart: 32 }}>
                      <b className="l" style={{ width: '58%' }} />
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
            <div className="hw-two">
              <div className="hw-box">
                <div className="row">
                  <span>{m.hours}</span>
                  <span className="chip warn">{m.warn}</span>
                </div>
                <div className="hw-bar">
                  <b style={{ width: '75%' }} />
                </div>
                <span className="num" style={{ fontSize: 13, color: '#6B6A64' }}>
                  {m.hoursV}
                </span>
              </div>
              <div className="hw-box">
                <div className="row">
                  <span>{m.load}</span>
                </div>
                {m.ppl.map(([n, v]) => {
                  const pct = parseInt(v, 10);
                  return (
                    <div key={n} className="hw-ppl">
                      <span>{n}</span>
                      <div className="hw-bar">
                        <b
                          className={pct > 100 ? 'w' : undefined}
                          style={{ width: `${Math.min(100, pct)}%` }}
                        />
                      </div>
                      <span className="num">{v}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </>
      );
    }
    case 'invoice': {
      const m = M.invoice;
      return (
        <>
          <div className="hw-mh">
            <div>
              <b className="num">{m.title}</b>
              <small>{m.sub}</small>
            </div>
            <span className="chip ok">
              <Check />
              {m.paid}
            </span>
          </div>
          <div className="hw-mb" style={{ gap: 0 }}>
            <div className="hw-qr">
              <span>{m.l1}</span>
              <span className="num">{m.a1}</span>
            </div>
            <div className="hw-qr tx">
              <span>{m.tax}</span>
              <span className="num">{m.taxA}</span>
            </div>
            <div className="hw-qr tot">
              <span>{m.total}</span>
              <span className="num">{m.totalA}</span>
            </div>
            <ol className="hw-tl" style={{ marginTop: 6 }}>
              {m.tl.map(([s, t, k]) => (
                <li key={t} data-s={s}>
                  <span className="p" />
                  <span>{t}</span>
                  <span className="k">{k}</span>
                </li>
              ))}
            </ol>
            <div className="hw-pays" style={{ marginTop: 10 }}>
              <span className="hw-lbl">{m.payBy}</span>
              {m.pays.map((p) => (
                <span key={p} className="pb2">
                  {p}
                </span>
              ))}
            </div>
          </div>
        </>
      );
    }
    case 'support': {
      const m = M.support;
      return (
        <>
          <div className="hw-mh">
            <div>
              <b className="num">{m.title}</b>
              <small>{m.from}</small>
            </div>
            <span className="chip warn">
              <svg className="ico s" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
              {m.due}
            </span>
          </div>
          <div className="hw-mb">
            <div className="hw-bub">
              <small>{m.who}</small>
              {m.q}
            </div>
            <div className="hw-arrow">
              <Arrow />
              <span>{m.out}</span>
            </div>
            <div className="hw-cr">
              <div>
                <b>{m.cr}</b>
                <small>
                  <span className="num">{m.crV}</span> · {m.crD}
                </small>
              </div>
              <span className="chip warn">{m.wait}</span>
            </div>
          </div>
        </>
      );
    }
    default:
      return null;
  }
}

/** How it works, v2 design (SiteHowV2): hero with one sample job, six steps, assistant, setup. */
export async function HowV2({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'HowV2' });
  const track = t.raw('track') as Triple[];
  const steps = t.raw('steps') as Step[];
  const mockLabels = t.raw('mockLabels') as string[];
  const M = t.raw('m') as Mocks;
  const drafts = t.raw('drafts') as string[];
  const rules = t.raw('rules') as Pair[];
  const setup = t.raw('setup') as Pair[];

  return (
    <div className="v2">
      {/* HERO + the job at a glance */}
      <section className="hero hw-hero" aria-labelledby="hw-h1">
        <div className="wrap">
          <div className="top">
            <span className="eyebrow">{t('eyebrow')}</span>
            <h1 id="hw-h1" style={{ marginTop: 16 }}>
              {t('h1a')} <span className="hl">{t('h1b')}</span>
              {t('h1c')}
            </h1>
            <p className="lead-p">{t('lead')}</p>
            <div className="ctas">
              <SmartLink className="btn lead" href={links.signUp}>
                {t('cta')}
              </SmartLink>
              <Link className="btn ghost" href="/client-portal">
                {t('cta2')}
                <Arrow />
              </Link>
            </div>
            <div className="note">{t('note')}</div>
          </div>
          <div className="hw-job" data-nosnippet="">
            <Glass />
            <div className="hw-jobhead">
              <div>
                <span className="eyebrow">{t('jobK')}</span>
                <h2>{t('jobT')}</h2>
                <p>{t('jobD')}</p>
              </div>
              <span className="hw-sample">{t('sample')}</span>
            </div>
            <ol className="hw-track" aria-label={t('jobK')}>
              {track.map(([title, code, st], i) => (
                <li key={KEYS[i]}>
                  <a className="hw-node" href={`#hw-${KEYS[i]}`} data-now={i === 3 ? 'yes' : 'no'}>
                    <span className="top">
                      <span className="n">0{i + 1}</span>
                      {i === 3 ? <span className="hw-now">{t('now')}</span> : null}
                    </span>
                    <b>{title}</b>
                    <span className="code num">{code}</span>
                    <span className="st">{st}</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* THE JOURNEY: vertical timeline */}
      <section aria-labelledby="hw-tl" style={{ paddingTop: 96 }}>
        <div className="wrap">
          <div className="sechead">
            <div>
              <span className="eyebrow">{t('tlK')}</span>
              <h2 className="h2" id="hw-tl" style={{ marginTop: 12 }}>
                {t('tlH')}
              </h2>
            </div>
            <p className="lead-p">{t('tlP')}</p>
          </div>
          <div className="hw-steps">
            {steps.map((s, i) => {
              const key = KEYS[i];
              const n = `0${i + 1}`;
              return (
                <article
                  key={key}
                  className="hw-step"
                  id={`hw-${key}`}
                  aria-labelledby={`hw-h-${key}`}
                >
                  <div className="hw-rail">
                    <span className="hw-badge">
                      <Glass />
                      <span className="num">{n}</span>
                    </span>
                    <span className="hw-short">{s.short}</span>
                  </div>
                  <div className="hw-copy">
                    <span className="eyebrow">
                      <span className="num">{n} / 06</span> · {s.short}
                    </span>
                    <h2 id={`hw-h-${key}`}>{s.t}</h2>
                    <p className="d">{s.d}</p>
                    <div className="hw-split">
                      <div className="hw-col">
                        <h3>{t('lYou')}</h3>
                        <ul>
                          {s.you.map((x) => (
                            <li key={x}>
                              <svg className="ico s" viewBox="0 0 24 24" aria-hidden="true">
                                <circle cx="12" cy="8" r="3.5" />
                                <path d="M5 20c.9-3.6 3.6-5.6 7-5.6s6.1 2 7 5.6" />
                              </svg>
                              <span>{x}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="hw-col os">
                        <h3>{t('lOs')}</h3>
                        <ul>
                          {s.os.map((x) => (
                            <li key={x}>
                              <Check />
                              <span>{x}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <p className="hw-client">
                      <svg className="ico s" viewBox="0 0 24 24" aria-hidden="true">
                        <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
                        <path d="M11 18.5h2" />
                      </svg>
                      <span>
                        <b>{t('lClient')}</b> {s.client}
                      </span>
                    </p>
                  </div>
                  <div className="hw-stage">
                    <Glass />
                    <div
                      className="hw-mock"
                      role="img"
                      aria-label={mockLabels[i]}
                      data-nosnippet=""
                    >
                      <Mock i={i} M={M} />
                    </div>
                    <div className="hw-ai">
                      <div className="t">
                        <Sparkle two />
                        <span>{t('lAi')}</span>
                      </div>
                      <p>{s.ai}</p>
                      <div className="bt">
                        <span className="mini aib">{t('bReview')}</span>
                        <span className="mini">{t('bEdit')}</span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ASSISTANT: draft only */}
      <section className="aisec" aria-labelledby="hw-ai" data-dark="">
        <div className="wrap">
          <div className="sechead">
            <div>
              <span className="eyebrow">{t('aiK')}</span>
              <h2 className="h2" id="hw-ai" style={{ marginTop: 12 }}>
                {t('aiH')}
              </h2>
            </div>
            <div>
              <p className="lead-p">{t('aiP')}</p>
              <ul className="hw-drafts">
                {drafts.map((d) => (
                  <li key={d} className="chip ai">
                    <Sparkle />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="rules" style={{ marginTop: 0 }}>
            {rules.map(([title, d]) => (
              <div key={title}>
                <b>{title}</b>
                {d}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SETUP */}
      <section aria-labelledby="hw-setup">
        <div className="wrap">
          <div className="sechead">
            <div>
              <span className="eyebrow">{t('setK')}</span>
              <h2 className="h2" id="hw-setup" style={{ marginTop: 12 }}>
                {t('setH')}
              </h2>
            </div>
            <p className="lead-p">{t('setP')}</p>
          </div>
          <ol className="hw-setup">
            {setup.map(([title, d], i) => (
              <li key={title} className="hw-sc">
                <span className="no">{i + 1}</span>
                <b>{title}</b>
                <span className="d">{d}</span>
              </li>
            ))}
          </ol>
          <div className="hw-ctas">
            <SmartLink className="btn lead" href={links.signUp}>
              {t('cta')}
            </SmartLink>
            <Link className="btn ghost" href="/contact">
              {t('cta3')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
