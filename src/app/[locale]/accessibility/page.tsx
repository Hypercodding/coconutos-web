import { getTranslations } from 'next-intl/server';
import { initPage, metadataFor, type LocaleParams } from '@/lib/page';
import { Breadcrumbs } from '@/lib/breadcrumbs';
import { links } from '@/lib/site';
import { PageShell } from '@/components/layout/PageShell';
import { PageHero } from '@/components/sections/PageHero';
import { SectionHeader, Split } from '@/components/sections/SectionHeader';
import { FeatureGrid, type Feature } from '@/components/sections/FeatureGrid';
import { Heading } from '@/components/ui/Heading';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { SmartLink } from '@/components/ui/SmartLink';

export const generateMetadata = metadataFor('a11y', 'A11y');

type Reach = { t: string; v: string; href: string };
const resolve = (href: string) =>
  href === 'whatsapp' ? links.whatsapp : href === 'contact' ? '/contact' : href;

export default async function AccessibilityPage({ params }: LocaleParams) {
  const { locale, cl } = await initPage(params, 'a11y');
  const t = await getTranslations({ locale: cl, namespace: 'A11y' });
  const reach = t.raw('tell.reach') as Reach[];
  return (
    <PageShell
      locale={locale}
      contentLang={cl}
      closing={{ title: t('closing'), lead: t('closingLead') }}
    >
      <Breadcrumbs locale={locale} trail={[{ name: t('meta.title'), path: '/accessibility' }]} />
      <PageHero eyebrow={t('eyebrow')} title={t('h1')} lead={t('lead')} />
      <Section labelledBy="a-std">
        <Split>
          <SectionHeader id="a-std" eyebrow={t('std.eyebrow')} title={t('std.h2')} />
          <FeatureGrid items={t.raw('std.items') as Feature[]} cols={2} numbered={false} />
        </Split>
      </Section>
      <Section tone="sand" labelledBy="a-how" inner="flex flex-col gap-8 lg:gap-14">
        <SectionHeader id="a-how" eyebrow={t('how.eyebrow')} title={t('how.h2')} />
        <FeatureGrid items={t.raw('how.items') as Feature[]} cols={3} />
      </Section>
      <Section labelledBy="a-limits">
        <Split>
          <SectionHeader
            id="a-limits"
            eyebrow={t('gaps.eyebrow')}
            title={t('gaps.h2')}
            lead={t('gaps.lead')}
          />
          <FeatureGrid items={t.raw('gaps.items') as Feature[]} cols={2} numbered={false} />
        </Split>
      </Section>
      <Section space="top-none" labelledBy="a-tell">
        <Reveal className="grid grid-cols-1 gap-8 rounded-[20px] bg-ink p-6 text-white md:p-10 lg:grid-cols-2 lg:gap-14 lg:p-12">
          <div data-dark="" className="contents">
            <div className="flex flex-col gap-3">
              <Heading id="a-tell">{t('tell.h2')}</Heading>
              <p className="t-body m-0 text-lead text-on-dark">{t('tell.body')}</p>
            </div>
            <dl className="m-0 flex flex-col border-t border-ink-2">
              {reach.map((r) => (
                <div
                  key={r.t}
                  className="flex flex-wrap justify-between gap-x-4 gap-y-1 border-b border-ink-2 py-3.5"
                >
                  <dt className="text-on-dark">{r.t}</dt>
                  <dd className="m-0">
                    <SmartLink href={resolve(r.href)} className="font-semibold text-lime">
                      {r.v}
                    </SmartLink>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
        <p className="m-0 mt-5 font-mono text-[13px] text-muted">{t('written')}</p>
      </Section>
    </PageShell>
  );
}
