import { getTranslations } from 'next-intl/server';
import { initPage, metadataFor, type LocaleParams } from '@/lib/page';
import { Breadcrumbs } from '@/lib/breadcrumbs';
import { PageShell } from '@/components/layout/PageShell';
import { PageHero } from '@/components/sections/PageHero';
import { SectionHeader } from '@/components/sections/SectionHeader';
import { FeatureGrid, type Feature } from '@/components/sections/FeatureGrid';
import { Steps, type Step } from '@/components/sections/Steps';
import { Section } from '@/components/ui/Section';

export const generateMetadata = metadataFor('how', 'How');

export default async function HowPage({ params }: LocaleParams) {
  const { locale, cl } = await initPage(params, 'how');
  const t = await getTranslations({ locale: cl, namespace: 'How' });
  const stages = t.raw('stages') as Step[];
  return (
    <PageShell locale={locale} contentLang={cl} closing={t('closing')}>
      <Breadcrumbs locale={locale} trail={[{ name: t('meta.title'), path: '/how-it-works' }]} />
      <PageHero
        eyebrow={t('eyebrow')}
        title={t('h1')}
        lead={t('lead')}
        className="pb-14 lg:pb-[104px]"
      >
        <nav aria-label={t('jump')} className="mt-2">
          <ul role="list" className="m-0 flex list-none flex-wrap gap-2 p-0">
            {stages.map((s) => (
              <li key={s.key}>
                <a
                  href={`#step-${s.key}`}
                  className="flex min-h-11 items-center gap-2 rounded-full border border-line bg-paper ps-1.5 pe-3.5 text-sm font-medium text-ink no-underline hover:border-line-3"
                >
                  <span
                    aria-hidden="true"
                    className="flex size-6 items-center justify-center rounded-full bg-lime-soft font-mono text-[11px] font-medium text-olive"
                  >
                    {s.n}
                  </span>
                  {s.short}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>
      <Steps steps={stages} locale={cl} of={t('of')} clientSees={t('clientSees')} />
      <Section tone="sand" labelledBy="h-setup" inner="flex flex-col gap-8 lg:gap-14">
        <SectionHeader
          id="h-setup"
          eyebrow={t('setup.eyebrow')}
          title={t('setup.h2')}
          lead={t('setup.lead')}
        />
        <FeatureGrid items={t.raw('setup.items') as Feature[]} cols={4} />
      </Section>
    </PageShell>
  );
}
