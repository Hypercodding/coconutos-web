import { getTranslations } from 'next-intl/server';
import { dirFor } from '@/i18n/routing';
import { contentLocale } from '@/i18n/pages';
import { initPage, metadataFor, type LocaleParams } from '@/lib/page';
import { links } from '@/lib/site';
import { PageShell } from '@/components/layout/PageShell';
import { FaqSection } from '@/components/sections/FaqSection';
import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { SmartLink } from '@/components/ui/SmartLink';
import { Icon } from '@/components/ui/Icon';
import { SectionHeaderWide } from '@/components/sections/SectionHeader';
import { PlanCards, type TeaserPlan } from '@/components/sections/PlanCards';
import { HomeHero } from '@/components/sections/home/HomeHero';
import { HomeMoments } from '@/components/sections/home/HomeMoments';
import { Lifecycle, type Stage } from '@/components/sections/home/Lifecycle';
import { EverythingElse, type MoreItem } from '@/components/sections/home/EverythingElse';
import { StageScreen, type StageKey } from '@/components/mock/StageScreen';

export const generateMetadata = metadataFor('home', 'Home', { absoluteTitle: true });

/** Home: hero, three moments, lifecycle, everything else, pricing teaser, close. */
export default async function HomePage({ params }: LocaleParams) {
  const { locale, cl } = await initPage(params, 'home');
  const t = await getTranslations({ locale: cl, namespace: 'Home' });
  // Plan copy comes from the pricing page, in the pricing page's language for this locale.
  const pricingLang = cl === locale ? contentLocale('pricing', locale) : cl;
  const tp = await getTranslations({ locale: pricingLang, namespace: 'Pricing' });
  const stages = t.raw('life.stages') as Stage[];
  const panels = Object.fromEntries(
    await Promise.all(
      stages.map(
        async (s) =>
          [s.key, <StageScreen key={s.key} stage={s.key as StageKey} locale={cl} />] as const,
      ),
    ),
  );
  const more = t.raw('more.items') as MoreItem[];
  const plans = tp.raw('plans') as TeaserPlan[];

  return (
    <PageShell
      locale={locale}
      contentLang={cl}
      closing={{ title: t('closing'), lead: t('closingLead'), founders: true }}
    >
      <HomeHero locale={cl} />
      <HomeMoments locale={cl} />

      <Section space="roomy" labelledBy="life">
        <Reveal>
          <Lifecycle
            stages={stages}
            panels={panels}
            label={t('life.tabsLabel')}
            dir={dirFor(cl)}
            intro={
              <div className="grid grid-cols-1 items-end gap-4 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-16">
                <h2 id="life" className="t-h2 m-0 text-h2">
                  {t('life.h2')}
                </h2>
                <p className="t-body measure m-0 text-body text-ink-2">{t('life.lead')}</p>
              </div>
            }
          />
        </Reveal>
      </Section>

      <Section space="top-none" labelledBy="r-more" inner="flex flex-col gap-6 lg:gap-10">
        <SectionHeaderWide id="r-more" title={t('more.h2')} lead={t('more.lead')} />
        <EverythingElse items={more} />
      </Section>

      <Section
        tone="sand"
        space="roomy"
        labelledBy="r-price"
        className="border-b-0"
        inner="flex flex-col gap-6"
      >
        <PlanCards
          dir={dirFor(cl)}
          id="r-price"
          title={t('pricing.h2')}
          plans={plans}
          signUp={links.signUp}
          strings={{
            currency: t('pricing.currency'),
            trial: t('pricing.trial'),
            free: t('pricing.free'),
            per: t('pricing.per'),
          }}
        />
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
          <p className="t-body m-0 max-w-[720px] text-sm text-ink-2">{tp('foot')}</p>
          <SmartLink
            href="/pricing#compare"
            className="flex min-h-11 items-center gap-1.5 font-semibold text-ink underline underline-offset-4"
          >
            {t('pricing.compare')}
            <Icon name="arrow" size={16} />
          </SmartLink>
        </div>
      </Section>
      <FaqSection
        id="h-faq"
        title={t('faq.title')}
        items={t.raw('faq.items') as { q: string; a: string }[]}
        locale={cl}
      />
    </PageShell>
  );
}
