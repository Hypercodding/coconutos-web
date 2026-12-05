import { getTranslations } from 'next-intl/server';
import { initPage, metadataFor, type LocaleParams } from '@/lib/page';
import { Breadcrumbs } from '@/lib/breadcrumbs';
import { PageShell } from '@/components/layout/PageShell';
import { FaqSection } from '@/components/sections/FaqSection';
import { PageHero } from '@/components/sections/PageHero';
import { SectionHeader, Split } from '@/components/sections/SectionHeader';
import { FeatureGrid, type Feature } from '@/components/sections/FeatureGrid';
import { Panel } from '@/components/ui/Card';
import { Heading } from '@/components/ui/Heading';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';

export const generateMetadata = metadataFor('security', 'Security');

export default async function SecurityPage({ params }: LocaleParams) {
  const { locale, cl } = await initPage(params, 'security');
  const t = await getTranslations({ locale: cl, namespace: 'Security' });
  return (
    <PageShell
      locale={locale}
      contentLang={cl}
      closing={{ title: t('closing'), lead: t('closingLead'), founders: true }}
    >
      <Breadcrumbs locale={locale} trail={[{ name: t('meta.title'), path: '/security' }]} />
      <PageHero eyebrow={t('eyebrow')} title={t('h1')} lead={t('lead')} />
      <Section labelledBy="s-how" inner="flex flex-col gap-8 lg:gap-14">
        <SectionHeader id="s-how" title={t('practice.h2')} />
        <FeatureGrid items={t.raw('practice.items') as Feature[]} cols={3} />
      </Section>
      <Section tone="sand" labelledBy="s-ai">
        <Split>
          <SectionHeader id="s-ai" title={t('ai.h2')} lead={t('ai.lead')} />
          <FeatureGrid items={t.raw('ai.items') as Feature[]} cols={2} />
        </Split>
      </Section>
      <Section tone="lime" labelledBy="s-yours">
        <Split>
          <SectionHeader id="s-yours" title={t('yours.h2')} />
          <FeatureGrid items={t.raw('yours.items') as Feature[]} cols={2} />
        </Split>
      </Section>
      <Section labelledBy="s-not" inner="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6">
        <Reveal>
          <Panel className="h-full">
            <Heading id="s-not" size="h3">
              {t('notClaimed.h2')}
            </Heading>
            <p className="t-body m-0 text-base text-ink-2">{t('notClaimed.body')}</p>
          </Panel>
        </Reveal>
        <Reveal delay={0.08}>
          <Panel tone="dark" className="h-full">
            <Heading size="h3">{t('report.h2')}</Heading>
            <p className="t-body m-0 text-base text-on-dark">
              {t('report.pre')}
              <a href={`mailto:${t('report.email')}`} className="font-semibold text-lime">
                {t('report.email')}
              </a>
              {t('report.post')}
            </p>
          </Panel>
        </Reveal>
      </Section>
      <FaqSection
        id="s-faq" tone="sand"
        title={t('faq.title')}
        items={t.raw('faq.items') as { q: string; a: string }[]}
        locale={cl}
      />
    </PageShell>
  );
}
