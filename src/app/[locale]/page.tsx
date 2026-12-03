import { getTranslations } from 'next-intl/server';
import { dirFor } from '@/i18n/routing';
import { initPage, metadataFor, type LocaleParams } from '@/lib/page';
import { PageShell } from '@/components/layout/PageShell';
import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeaderWide } from '@/components/sections/SectionHeader';
import { PlanCards, type TeaserPlan } from '@/components/sections/PlanCards';
import { HomeHero } from '@/components/sections/home/HomeHero';
import { HomeMoments } from '@/components/sections/home/HomeMoments';
import { Lifecycle, type Stage } from '@/components/sections/home/Lifecycle';
import { Bento, type Tile } from '@/components/sections/home/Bento';
import { AiSection, LocalSection, SecurityList } from '@/components/sections/home/HomeSections';
import { StageScreen, type StageKey } from '@/components/mock/StageScreen';

export const generateMetadata = metadataFor('home', 'Home', { absoluteTitle: true });

export default async function HomePage({ params }: LocaleParams) {
  const { locale, cl } = await initPage(params, 'home');
  const t = await getTranslations({ locale: cl, namespace: 'Home' });
  const stages = t.raw('life.stages') as Stage[];
  const panels = Object.fromEntries(
    await Promise.all(
      stages.map(
        async (s) =>
          [s.key, <StageScreen key={s.key} stage={s.key as StageKey} locale={cl} />] as const,
      ),
    ),
  );
  const tiles = t.raw('tiles.items') as Tile[];
  const plans = t.raw('pricing.plans') as TeaserPlan[];

  return (
    <PageShell
      locale={locale}
      contentLang={cl}
      closing={{ title: t('closing'), lead: t('closingLead'), founders: true }}
    >
      <HomeHero locale={cl} />
      <HomeMoments locale={cl} />

      <Section space="roomy" labelledBy="life" inner="flex flex-col gap-6 lg:gap-11">
        <Reveal className="grid grid-cols-1 items-end gap-4 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-16">
          <h2 id="life" className="t-h2 m-0 text-h2">
            {t('life.h2')}
          </h2>
          <p className="t-body measure m-0 text-body text-ink-2">{t('life.lead')}</p>
        </Reveal>
        <Reveal delay={0.08}>
          <Lifecycle stages={stages} panels={panels} label={t('life.tabsLabel')} dir={dirFor(cl)} />
        </Reveal>
      </Section>

      <LocalSection locale={cl} />

      <Section space="roomy" labelledBy="r-all" inner="flex flex-col gap-6 lg:gap-11">
        <SectionHeaderWide id="r-all" title={t('tiles.h2')} lead={t('tiles.lead')} />
        <Bento
          tiles={tiles}
          closeLabel={t('tiles.close')}
          moreLabel={t('tiles.more')}
          dir={dirFor(cl)}
        />
      </Section>

      <AiSection locale={cl} />
      <SecurityList locale={cl} />

      <Section
        tone="sand"
        space="roomy"
        labelledBy="r-price"
        className="border-b-0"
        inner="flex flex-col gap-6 lg:gap-11"
      >
        <PlanCards
          dir={dirFor(cl)}
          id="r-price"
          title={t('pricing.h2')}
          plans={plans}
          strings={{
            currency: t('pricing.currency'),
            trial: t('pricing.trial'),
            free: t('pricing.free'),
            per: t('pricing.per'),
          }}
        />
        <p className="t-body m-0 text-sm text-muted-2">{t('pricing.foot')}</p>
      </Section>
    </PageShell>
  );
}
