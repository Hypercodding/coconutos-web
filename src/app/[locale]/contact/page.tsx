import { getTranslations } from 'next-intl/server';
import { initPage, metadataFor, type LocaleParams } from '@/lib/page';
import { Breadcrumbs } from '@/lib/breadcrumbs';
import { getFormStrings } from '@/lib/formStrings';
import { links } from '@/lib/site';
import { PageShell } from '@/components/layout/PageShell';
import { PageHero } from '@/components/sections/PageHero';
import { SectionHeader, Split } from '@/components/sections/SectionHeader';
import { buttonClass } from '@/components/ui/Button';
import { RevealItem, RevealStagger } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { SmartLink } from '@/components/ui/SmartLink';
import { ContactForm } from '@/components/forms/ContactForm';
import { cn } from '@/lib/cn';

export const generateMetadata = metadataFor('contact', 'Contact');

type Way = {
  k: string;
  t: string;
  d: string;
  cta: string;
  href: 'whatsapp' | 'call' | 'help';
  primary: boolean;
};
const hrefFor = { whatsapp: links.whatsapp, call: links.booking, help: links.help };

export default async function ContactPage({ params }: LocaleParams) {
  const { locale, cl } = await initPage(params, 'contact');
  const t = await getTranslations({ locale: cl, namespace: 'Contact' });
  const f = await getTranslations({ locale: cl, namespace: 'Form' });
  const ways = t.raw('ways') as Way[];
  const mails = t.raw('write.mails') as { t: string; e: string }[];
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
    <PageShell locale={locale} contentLang={cl} closing={t('closing')}>
      <Breadcrumbs locale={locale} trail={[{ name: t('meta.title'), path: '/contact' }]} />
      <PageHero eyebrow={t('eyebrow')} title={t('h1')} lead={t('lead')}>
        <RevealStagger
          as="ul"
          role="list"
          delay={0.1}
          className="m-0 mt-4 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2 lg:grid-cols-3 lg:gap-6"
        >
          {ways.map((w) => (
            <RevealItem
              as="li"
              key={w.k}
              className={cn(
                'flex flex-col gap-2.5 rounded-[18px] border border-line p-5 sm:p-7',
                w.primary ? 'bg-lime-faint' : 'bg-paper',
              )}
            >
              <span className="font-mono text-xs font-medium text-olive">{w.k}</span>
              <h2 className="t-h3 m-0 text-h3">{w.t}</h2>
              <p className="t-body m-0 flex-1 text-body text-ink-2">{w.d}</p>
              <SmartLink
                href={hrefFor[w.href]}
                className={buttonClass({
                  variant: w.primary ? 'lime' : 'line',
                  size: 'md',
                  className: 'mt-2 min-h-12 w-full rounded-[11px]',
                })}
              >
                {w.cta}
              </SmartLink>
            </RevealItem>
          ))}
        </RevealStagger>
      </PageHero>
      <Section id="write" tone="sand" labelledBy="c-form" className="mt-section border-b-0">
        <Split>
          <div className="flex flex-col gap-7">
            <SectionHeader id="c-form" eyebrow={t('write.eyebrow')} title={t('write.h2')} />
            <dl className="m-0 flex flex-col border-t border-ink">
              {mails.map((m) => (
                <div
                  key={m.e}
                  className="flex flex-wrap justify-between gap-x-4 gap-y-1 border-b border-line py-3.5"
                >
                  <dt className="text-[15px] text-ink-2">{m.t}</dt>
                  <dd className="m-0">
                    <a
                      href={`mailto:${m.e}`}
                      className="font-mono text-[15px] font-medium text-olive underline underline-offset-4"
                    >
                      {m.e}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <ContactForm strings={strings} locale={cl} labelledBy="c-form" />
        </Split>
      </Section>
    </PageShell>
  );
}
