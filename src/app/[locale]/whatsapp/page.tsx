import { getTranslations } from 'next-intl/server';
import { initPage, metadataFor, type LocaleParams } from '@/lib/page';
import { Breadcrumbs } from '@/lib/breadcrumbs';
import { nastaliq, plexArabic } from '@/lib/fonts';
import { links } from '@/lib/site';
import { Link } from '@/i18n/navigation';
import { PageShell } from '@/components/layout/PageShell';
import { SmartLink } from '@/components/ui/SmartLink';
import { WaDemo, type ChatCopy, type WaDemoCopy } from '@/components/v2/whatsapp/WaDemo';
import '@/components/v2/whatsapp/whatsapp.css';

export const generateMetadata = metadataFor('whatsapp', 'WhatsAppV2');

type Pair = [string, string];
type InboxRow = [string, string, string, string, string, 'new' | 'paid' | 'person'];

const SEND_URLS = [
  'studio.coconutos.app/q/0092',
  'studio.coconutos.app/c/0036',
  'studio.coconutos.app/i/0170',
  'studio.coconutos.app/i/0158',
  'studio.coconutos.app/p/approve',
  'studio.coconutos.app/b/thu-1600',
];

const two = (i: number) => String(i + 1).padStart(2, '0');

const Check = () => (
  <svg className="ico s" viewBox="0 0 24 24" aria-hidden="true">
    <path d="m5 12 5 5 9-10" />
  </svg>
);

export default async function WhatsAppPage({ params }: LocaleParams) {
  const { locale, cl } = await initPage(params, 'whatsapp');
  const t = await getTranslations({ locale: cl, namespace: 'WhatsAppV2' });
  const f = await getTranslations({ locale: cl, namespace: 'Footer' });

  const demo: WaDemoCopy = {
    figLabel: t('figLabel'),
    bizNo: t('bizNo'),
    langLabel: t('langLabel'),
    sample: t('sample'),
    langNames: t.raw('langNames') as Record<string, string>,
    recPath: t('recPath'),
    recSrc: t('recSrc'),
    recSrcV: t('recSrcV'),
    recCh: t('recCh'),
    recChV: t('recChV'),
    recLang: t('recLang'),
    tl: t.raw('tl') as WaDemoCopy['tl'],
    recAi: t('recAi'),
  };
  const send = t.raw('send') as Pair[];
  const steps = t.raw('steps') as Pair[];
  const inbox = t.raw('inbox') as InboxRow[];
  const rules = t.raw('rules') as Pair[];

  return (
    <PageShell locale={locale} contentLang={cl} closing={{ title: t('closing'), lead: f('lead') }}>
      <Breadcrumbs locale={locale} trail={[{ name: t('meta.title'), path: '/whatsapp' }]} />
      <div className="v2 wa-page">
        <section className="hero wa-hero" aria-labelledby="wa-h1">
          <div className="wrap wa-top">
            <div>
              <span className="eyebrow">{t('eyebrow')}</span>
              <h1 id="wa-h1" style={{ marginTop: 14 }}>
                {t('h1a')} <span className="hl">{t('h1b')}</span>
              </h1>
              <p className="lead-p">{t('lead')}</p>
              <div className="ctas">
                <SmartLink className="btn lead" href={links.signUp}>
                  {t('cta')}
                </SmartLink>
                <Link className="btn ghost" href="/pricing">
                  {t('cta2')}
                </Link>
              </div>
              <div className="wa-badge">
                <svg className="ico s" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                <span>{t('note')}</span>
              </div>
            </div>
            <WaDemo
              locale={cl}
              copy={demo}
              chat={t.raw('chat') as Record<string, ChatCopy>}
              fontClass={`${plexArabic.variable} ${nastaliq.variable}`}
            />
          </div>
        </section>

        <section aria-labelledby="wa-send">
          <div className="wrap">
            <div className="sechead">
              <div>
                <span className="eyebrow">{t('sendEy')}</span>
                <h2 id="wa-send" className="h2" style={{ marginTop: 12 }}>
                  {t('sendH')}
                </h2>
              </div>
              <p className="lead-p">{t('sendP')}</p>
            </div>
            <ul className="wa-send" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {send.map(([title, d], i) => (
                <li key={title} className="wa-card">
                  <span className="wa-link" data-nosnippet="">
                    <svg className="ico s" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
                      <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
                    </svg>
                    <span>{SEND_URLS[i]}</span>
                  </span>
                  <h3>{title}</h3>
                  <p>{d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="wa-leadsec" aria-labelledby="wa-lead">
          <div className="wrap split">
            <div>
              <span className="eyebrow">{t('leadEy')}</span>
              <h2 id="wa-lead" className="h2" style={{ marginTop: 12 }}>
                {t('leadH')}
              </h2>
              <p className="lead-p" style={{ marginTop: 18 }}>
                {t('leadP')}
              </p>
              <ol className="wa-steps">
                {steps.map(([title, d], i) => (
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
            <div className="wa-inbox" data-nosnippet="">
              <div className="wa-ih">
                <b>{t('inboxT')}</b>
                <small>
                  <span className="num">3</span> {t('unassigned')} · <span className="num">2</span>{' '}
                  {t('mine')}
                </small>
              </div>
              <ul className="wa-rows">
                {inbox.map(([ini, name, msg, time, tag, k]) => (
                  <li key={ini} className="wa-row" data-hot={k === 'new' ? 'yes' : 'no'}>
                    <span className="wa-av" aria-hidden="true">
                      {ini}
                    </span>
                    <span style={{ minWidth: 0 }}>
                      <span className="top">
                        <b>{name}</b>
                        <span className="mono">{time}</span>
                      </span>
                      <span className="msg">{msg}</span>
                    </span>
                    <span className={k === 'person' ? 'chip' : 'chip ok'}>{tag}</span>
                  </li>
                ))}
              </ul>
              <div className="wa-draft">
                <div className="t">
                  <svg className="ico s" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
                    <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
                  </svg>
                  <span>{t('draftL')}</span>
                </div>
                <p>{t('draftP')}</p>
                <div className="bt" aria-hidden="true">
                  <span className="mini dk">{t('sendB')}</span>
                  <span className="mini">{t('editB')}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="wa-rules">
          <div className="wrap">
            <div className="sechead">
              <div>
                <span className="eyebrow">{t('rulesEy')}</span>
                <h2 id="wa-rules" className="h2" style={{ marginTop: 12 }}>
                  {t('rulesH')}
                </h2>
              </div>
              <p className="lead-p">{t('rulesP')}</p>
            </div>
            <div className="wa-win">
              <span className="lglow" aria-hidden="true" />
              <span className="glass" aria-hidden="true" />
              <div className="wa-bar">
                <div className="a">
                  <span className="k">{t('winK1')}</span>
                  <b>{t('winA')}</b>
                  <small>{t('winAs')}</small>
                </div>
                <div className="b">
                  <span className="k">
                    <span className="num">0–24h</span>
                  </span>
                  <b>{t('winB')}</b>
                </div>
                <div className="c">
                  <span className="k">
                    <span className="num">24h+</span>
                  </span>
                  <b>{t('winC')}</b>
                  <span className="tpl">
                    <Check />
                    {t('winTpl')}
                  </span>
                </div>
              </div>
              <div className="wa-opts">
                <span className="chip">
                  <Check />
                  {t('opt1')}
                </span>
                <span className="chip">
                  <svg className="ico s" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6 6l12 12M18 6 6 18" />
                  </svg>
                  {t('opt2')}
                </span>
                <span className="chip">
                  <svg className="ico s" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 6h16v12H4z" />
                    <path d="m4 7 8 6 8-6" />
                  </svg>
                  {t('opt3')}
                </span>
              </div>
            </div>
            <ul className="wa-rules" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {rules.map(([title, d], i) => (
                <li key={title} className="wa-rule">
                  <span className="n" aria-hidden="true">
                    {two(i)}
                  </span>
                  <h3>{title}</h3>
                  <p>{d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
