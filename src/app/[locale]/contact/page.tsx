import { Fragment } from 'react';
import { getTranslations } from 'next-intl/server';
import { initPage, metadataFor, type LocaleParams } from '@/lib/page';
import { Breadcrumbs } from '@/lib/breadcrumbs';
import { getFormStrings } from '@/lib/formStrings';
import { links } from '@/lib/site';
import { PageShell } from '@/components/layout/PageShell';
import { PageHero } from '@/components/sections/PageHero';
import { buttonClass } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { RevealItem, RevealStagger } from '@/components/ui/Reveal';
import { SmartLink } from '@/components/ui/SmartLink';
import { ContactForm } from '@/components/forms/ContactForm';
import { cn } from '@/lib/cn';

export const generateMetadata = metadataFor('contact', 'Contact');

type Way = {
  t: string;
  d: string;
  cta: string;
  href: 'whatsapp' | 'call' | 'support';
  primary: boolean;
};
const hrefFor = { whatsapp: links.whatsapp, call: links.booking, support: links.support };

/** Contact: the form is the main element; the other ways sit beside it (below it on phones). */
export default async function ContactPage({ params }: LocaleParams) {
  const { locale, cl } = await initPage(params, 'contact');
  const t = await getTranslations({ locale: cl, namespace: 'Contact' });
  const f = await getTranslations({ locale: cl, namespace: 'Form' });
  const ways = t.raw('ways') as Way[];
  const mails = t.raw('write.mails') as string[];
  const strings = {
    ...(await getFormStrings(cl)),
    name: f('name'),
    email: f('email'),
    topic: f('topic'),
    topics: f.raw('topics') as string[],
    message: f('message'),
    submit: f('submit'),
    reply: f('reply'),
  };
  return (
    <PageShell
      locale={locale}
      contentLang={cl}
      closing={{ title: t('closing'), lead: t('closingLead'), founders: true }}
    >
      <Breadcrumbs locale={locale} trail={[{ name: t('meta.title'), path: '/contact' }]} />
      <PageHero eyebrow={t('eyebrow')} title={t('h1')} lead={t('lead')} />
      <section aria-label={t('meta.title')} className="pt-10 pb-section lg:pt-14">
        <Container className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
          <div id="write" className="flex flex-col gap-5">
            <h2 id="c-form" className="t-h2 m-0 text-h2">
              {t('write.h2')}
            </h2>
            <ContactForm strings={strings} locale={cl} labelledBy="c-form" />
            <p className="t-body m-0 text-[15px] text-ink-2">
              {t('write.orEmail')}{' '}
              {mails.map((m, i) => (
                <Fragment key={m}>
                  {i > 0 ? (i === mails.length - 1 ? ` ${t('write.or')} ` : ', ') : null}
                  <a
                    href={`mailto:${m}`}
                    className="font-medium whitespace-nowrap text-olive underline underline-offset-4"
                  >
                    {m}
                  </a>
                </Fragment>
              ))}
              .
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="m-0 text-base font-semibold">{t('write.otherWays')}</h2>
            <RevealStagger as="ul" role="list" className="m-0 flex list-none flex-col gap-3 p-0">
              {ways.map((w) => (
                <RevealItem
                  as="li"
                  key={w.t}
                  className={cn(
                    'flex flex-col gap-2 rounded-[18px] border border-line p-5',
                    w.primary ? 'border-transparent bg-lime' : 'bg-paper',
                  )}
                >
                  <h3 className="t-h3 m-0 text-h3">{w.t}</h3>
                  <p className="t-body m-0 text-[15px] text-ink-2">{w.d}</p>
                  <SmartLink
                    href={hrefFor[w.href]}
                    className={buttonClass({
                      variant: w.primary ? 'ink' : 'line',
                      size: 'md',
                      className: 'mt-1.5 min-h-11 self-start rounded-[11px]',
                    })}
                  >
                    {w.cta}
                  </SmartLink>
                </RevealItem>
              ))}
            </RevealStagger>
          </div>
        </Container>
      </section>
    </PageShell>
  );
}
