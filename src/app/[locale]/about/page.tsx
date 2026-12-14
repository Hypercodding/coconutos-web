import { getTranslations } from 'next-intl/server';
import { initPage, metadataFor, type LocaleParams } from '@/lib/page';
import { Breadcrumbs } from '@/lib/breadcrumbs';
import { JsonLd, ORG_ID } from '@/lib/jsonld';
import { absoluteUrl, localePath } from '@/lib/seo';
import { PageShell } from '@/components/layout/PageShell';
import { FounderRow } from '@/components/layout/FounderRow';
import { PageHero } from '@/components/sections/PageHero';
import { SectionHeader, Split } from '@/components/sections/SectionHeader';
import { FeatureGrid, type Feature } from '@/components/sections/FeatureGrid';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';

// The SEO title already names Coconut OS in every language, so skip the " · Coconut OS" suffix.
export const generateMetadata = metadataFor('about', 'About', { absoluteTitle: true });

/**
 * Who Coconut OS is: the page search engines and AI assistants use to pin down the entity.
 * The first sentence of the lead is the one-line definition (Site.definition).
 */
export default async function AboutPage({ params }: LocaleParams) {
  const { locale, cl } = await initPage(params, 'about');
  const t = await getTranslations({ locale: cl, namespace: 'About' });
  const site = await getTranslations({ locale: cl, namespace: 'Site' });
  const facts = t.raw('facts.items') as { t: string; d: string }[];
  return (
    <PageShell
      locale={locale}
      contentLang={cl}
      closing={{ title: t('closing'), lead: t('closingLead') }}
    >
      <Breadcrumbs locale={locale} trail={[{ name: t('meta.title'), path: '/about' }]} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          url: absoluteUrl(localePath(locale, '/about')),
          name: t('meta.seoTitle'),
          inLanguage: cl,
          about: { '@id': ORG_ID },
          mainEntity: { '@id': ORG_ID },
        }}
      />
      <PageHero eyebrow={t('eyebrow')} title={t('h1')} lead={site('definition')} />
      <Section labelledBy="a-story">
        <Split>
          <SectionHeader id="a-story" title={t('story.h2')} />
          <Reveal className="flex flex-col gap-4">
            {(t.raw('story.body') as string[]).map((para) => (
              <p key={para} className="t-body m-0 text-body text-ink-2">
                {para}
              </p>
            ))}
          </Reveal>
        </Split>
      </Section>
      <Section tone="sand" labelledBy="a-facts">
        <Split>
          <SectionHeader id="a-facts" title={t('facts.h2')} />
          <Reveal>
            <dl className="m-0 border-t border-ink">
              {facts.map((f) => (
                <div
                  key={f.t}
                  className="grid gap-1 border-b border-line py-4 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-6"
                >
                  <dt className="text-[15px] font-semibold text-ink">{f.t}</dt>
                  <dd className="t-body m-0 text-body text-ink-2">{f.d}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </Split>
      </Section>
      <Section labelledBy="a-how" inner="flex flex-col gap-8 lg:gap-14">
        <SectionHeader id="a-how" title={t('principles.h2')} />
        <FeatureGrid items={t.raw('principles.items') as Feature[]} cols={2} />
      </Section>
      <Section tone="lime" labelledBy="founders">
        <Split>
          <SectionHeader id="founders" title={t('founders.h2')} lead={t('founders.lead')} />
          <Reveal>
            <FounderRow className="sm:flex-col" />
          </Reveal>
        </Split>
      </Section>
    </PageShell>
  );
}
