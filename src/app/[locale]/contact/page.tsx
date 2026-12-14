import { getTranslations } from 'next-intl/server';
import { initPage, metadataFor, type LocaleParams } from '@/lib/page';
import { Breadcrumbs } from '@/lib/breadcrumbs';
import { getFormStrings } from '@/lib/formStrings';
import { links } from '@/lib/site';
import { PageShell } from '@/components/layout/PageShell';
import { SmartLink } from '@/components/ui/SmartLink';
import { ContactFormV2 } from '@/components/v2/contact/ContactFormV2';
import '@/components/v2/contact/contact.css';

export const generateMetadata = metadataFor('contact', 'ContactV2');

/** The addresses the site already uses, in the order of the design's labels. */
const EMAILS = [
  'hello@coconutos.app',
  'support@coconutos.app',
  'security@coconutos.app',
  'press@coconutos.app',
];
/** Team-size values sent with the lead, matching the design's options. */
const SIZE_VALUES = ['1', '2-5', '6-15', '16-50', '50+'];
/** Example times in the decorative booking card. */
const SLOTS = ['10:00', '11:30', '13:00', '14:30', '16:00', '17:30'];
/**
 * "Open the help centre": there is no help centre yet (/help is a coming-soon page, which the site
 * never links to), so the button goes to support by email, as the old page did.
 */
const HELP_HREF = links.support;

const Arrow = () => (
  <svg className="ico s flip" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default async function ContactPage({ params }: LocaleParams) {
  const { locale, cl } = await initPage(params, 'contact');
  const t = await getTranslations({ locale: cl, namespace: 'ContactV2' });
  const footer = await getTranslations({ locale: cl, namespace: 'Footer' });
  const r = (k: string) => t.raw(k) as string;
  const list = (k: string) => t.raw(k) as string[];
  const steps = t.raw('steps') as { t: string; d: string }[];

  const strings = {
    ...(await getFormStrings(cl)),
    optional: r('optional'),
    formEy: r('formEy'),
    formH: r('formH'),
    formP: r('formP'),
    name: r('name'),
    email: r('email'),
    company: r('company'),
    size: r('size'),
    choose: r('choose'),
    sizes: list('sizes').map((x, i) => ({ v: SIZE_VALUES[i] ?? x, t: x })),
    msg: r('msg'),
    msgHint: r('msgHint'),
    send: r('send'),
    replyNote: r('replyNote'),
    reqNote: r('reqNote'),
  };

  return (
    <PageShell
      locale={locale}
      contentLang={cl}
      closing={{ title: r('close'), lead: footer('lead'), founders: true }}
    >
      <Breadcrumbs locale={locale} trail={[{ name: r('meta.title'), path: '/contact' }]} />
      <div className="v2 con">
        <section className="hero con-hero" aria-labelledby="con-h1">
          <div className="wrap">
            <div className="top">
              <span className="eyebrow">{r('eyebrow')}</span>
              <h1 id="con-h1" style={{ marginTop: 18 }}>
                {r('h1a')} <span className="hl">{r('h1b')}</span>
              </h1>
              <p className="lead-p">{r('lead')}</p>
              <ul className="con-facts">
                {list('facts').map((f) => (
                  <li key={f} className="chip">
                    <i aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="con-main" aria-label={r('mainLabel')}>
          <div className="wrap">
            <div className="con-grid">
              <div id="write">
                <ContactFormV2 s={strings} locale={cl} />
              </div>

              <aside className="con-aside" aria-labelledby="con-other-h">
                <h2 id="con-other-h">{r('otherH')}</h2>
                <div className="con-way">
                  <span className="k">
                    <i className="wa" aria-hidden="true" />
                    {r('waK')}
                  </span>
                  <h3>{r('waT')}</h3>
                  <p>{r('waD')}</p>
                  <SmartLink className="btn lead" href={links.whatsapp}>
                    {r('waCta')}
                    <Arrow />
                  </SmartLink>
                </div>
                <div className="con-way">
                  <span className="k">{r('helpK')}</span>
                  <h3>{r('helpT')}</h3>
                  <p>{r('helpD')}</p>
                  <SmartLink className="btn ghost" href={HELP_HREF}>
                    {r('helpCta')}
                  </SmartLink>
                </div>
                <div className="con-way">
                  <span className="k">{r('mailK')}</span>
                  <dl className="con-mails">
                    {list('mails').map((m, i) => (
                      <div key={m}>
                        <dt>{m}</dt>
                        <dd>
                          <a className="mono" href={`mailto:${EMAILS[i]}`}>
                            {EMAILS[i]}
                          </a>
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section className="con-next" aria-labelledby="con-next-h">
          <div className="wrap">
            <div className="sechead">
              <div>
                <span className="eyebrow">{r('nextEy')}</span>
                <h2 className="h2" id="con-next-h" style={{ marginTop: 12 }}>
                  {r('nextH')}
                </h2>
              </div>
              <p className="lead-p">{r('nextP')}</p>
            </div>
            <ol className="con-steps">
              {steps.map((s, i) => (
                <li key={s.t}>
                  <span className="n" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="con-demo" aria-labelledby="con-demo-h">
          <div className="wrap">
            <div className="con-dc">
              <div>
                <span className="eyebrow">{r('demoEy')}</span>
                <h2 id="con-demo-h">{r('demoH')}</h2>
                <p>{r('demoP')}</p>
                <ul className="con-dl">
                  {list('demoL').map((d) => (
                    <li key={d}>
                      <svg className="ico s" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="m5 12 5 5 9-10" />
                      </svg>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
                <SmartLink className="btn lead" href={links.booking}>
                  {r('demoCta')}
                  <Arrow />
                </SmartLink>
              </div>
              <div className="con-cal" aria-hidden="true">
                <div className="bar">
                  <i />
                  <i />
                  <i />
                </div>
                <div className="con-cb">
                  <div className="con-ch">
                    <span className="av">
                      <b />
                    </span>
                    <div>
                      <strong>{r('calT')}</strong>
                      <small>{r('calS')}</small>
                    </div>
                  </div>
                  <div className="con-days">
                    {list('days').map((d, i) => (
                      <span key={d} className="con-day" data-on={i === 1 ? 'yes' : 'no'}>
                        {d}
                      </span>
                    ))}
                  </div>
                  <div className="con-sl">{r('calSlots')}</div>
                  <div className="con-slots">
                    {SLOTS.map((x, i) => (
                      <span key={x} className="con-slot" data-on={i === 3 ? 'yes' : 'no'}>
                        <span className="num">{x}</span>
                      </span>
                    ))}
                  </div>
                  <div className="con-cf">
                    <span>{r('calNote')}</span>
                    <span className="mini dk">{r('calBtn')}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
