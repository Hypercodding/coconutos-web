import { getTranslations } from 'next-intl/server';
import { initPage, metadataFor, type LocaleParams } from '@/lib/page';
import { Breadcrumbs } from '@/lib/breadcrumbs';
import { PageShell } from '@/components/layout/PageShell';
import { PageHero } from '@/components/sections/PageHero';
import { SectionHeader } from '@/components/sections/SectionHeader';
import { FeatureGrid, type Feature } from '@/components/sections/FeatureGrid';
import { BigNumbers, Steps, type Step } from '@/components/sections/Steps';
import { StepChips } from '@/components/sections/StepChips';
import { Section } from '@/components/ui/Section';

export const generateMetadata = metadataFor('how', 'How');

export default async function HowPage({ params }: LocaleParams) {
  const { locale, cl } = await initPage(params, 'how');
  const t = await getTranslations({ locale: cl, namespace: 'How' });
  const stages = t.raw('stages') as Step[];
  return (
    <PageShell
      locale={locale}
      contentLang={cl}
      closing={{ title: t('closing'), lead: t('closingLead') }}
    >
      <Breadcrumbs locale={locale} trail={[{ name: t('meta.title'), path: '/how-it-works' }]} />
      <PageHero eyebrow={t('eyebrow')} title={t('h1')} lead={t('lead')} className="pb-section">
        <StepChips
          label={t('jump')}
          steps={stages.map((s) => ({ key: s.key, n: s.n, short: s.short }))}
        />
      </PageHero>
      <Steps
        steps={stages}
        locale={cl}
        stepOf={t.raw('stepOf') as string}
        clientSees={t('clientSees')}
        interlude={
          <BigNumbers
            label={t('numbers.label')}
            items={t.raw('numbers.items') as { v: string; t: string }[]}
          />
        }
      />
      <Section tone="sand" labelledBy="h-setup" inner="flex flex-col gap-8 lg:gap-14">
        <SectionHeader id="h-setup" title={t('setup.h2')} lead={t('setup.lead')} />
        <FeatureGrid items={t.raw('setup.items') as Feature[]} cols={4} numbered />
      </Section>
    </PageShell>
  );
}
