import { getTranslations } from 'next-intl/server';
import { initPage, metadataFor, type LocaleParams } from '@/lib/page';
import { Breadcrumbs } from '@/lib/breadcrumbs';
import { getFormStrings } from '@/lib/formStrings';
import { links } from '@/lib/site';
import { PageShell } from '@/components/layout/PageShell';
import { CtaRow, HeroNote, PageHero } from '@/components/sections/PageHero';
import { SectionHeader, Split } from '@/components/sections/SectionHeader';
import { ChecksPanel } from '@/components/sections/ChecksPanel';
import { Timeline, type TimelineItem } from '@/components/sections/Timeline';
import { Button } from '@/components/ui/Button';
import { CheckList } from '@/components/ui/CheckList';
import { Icon } from '@/components/ui/Icon';
import { Section } from '@/components/ui/Section';
import { PartnerForm } from '@/components/forms/PartnerForm';
import { FounderRow } from '@/components/layout/FounderRow';
import { PARTNER_PLACES_LEFT, PARTNER_PLACES_TOTAL } from '@/content/partners';

export const generateMetadata = metadataFor('partners', 'Partners');

export default async function PartnersPage({ params }: LocaleParams) {
  const { locale, cl } = await initPage(params, 'partners');
  const t = await getTranslations({ locale: cl, namespace: 'Partners' });
  const strings = {
    ...(await getFormStrings(cl)),
    name: t('form.name'),
    email: t('form.email'),
    company: t('form.company'),
    size: t('form.size'),
    sizeOptions: t.raw('form.sizeOptions') as string[],
    choose: t('form.choose'),
    tools: t('form.tools'),
    toolsHint: t('form.toolsHint'),
    wa: t('form.wa'),
    waHint: t('form.waHint'),
    why: t('form.why'),
    submit: t('form.submit'),
    reply: t('form.reply'),
    success: t('form.success'),
  };
  return (
    <PageShell
      locale={locale}
      contentLang={cl}
      closing={{ title: t('closing'), lead: t('closingLead') }}
    >
      <Breadcrumbs locale={locale} trail={[{ name: t('meta.title'), path: '/design-partners' }]} />
      <PageHero eyebrow={t('eyebrow')} title={t('h1')} lead={t('lead')}>
        <CtaRow>
          <Button href="#apply" block>
            {t('apply')}
          </Button>
          <Button href={links.whatsapp} variant="line" block>
            <Icon name="whatsapp" className="text-olive" />
            {t('ask')}
          </Button>
        </CtaRow>
        {PARTNER_PLACES_LEFT !== null ? (
          <p data-places-left="" className="m-0 text-base font-semibold text-ink">
            {t('placesLeft', { left: PARTNER_PLACES_LEFT, total: PARTNER_PLACES_TOTAL })}
          </p>
        ) : null}
        <HeroNote>{t('note')}</HeroNote>
        <div className="mt-4 flex flex-col gap-3 border-t border-line pt-6">
          <p className="m-0 text-[15px] font-semibold">{t('founders')}</p>
          <FounderRow />
        </div>
      </PageHero>
      <Section
        aria-label={t('dealLabel')}
        space="bottom-none"
        inner="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6"
      >
        <ChecksPanel
          id="d-get"
          kicker={t('get.h2')}
          title={t('get.offer')}
          items={t.raw('get.points') as string[]}
          tone="lime"
        />
        <ChecksPanel
          id="d-ask"
          title={t('askUs.h2')}
          items={t.raw('askUs.points') as string[]}
          delay={0.08}
        />
      </Section>
      <Section labelledBy="d-time" inner="flex flex-col gap-8 lg:gap-14">
        <SectionHeader id="d-time" title={t('timeline.h2')} />
        <Timeline items={t.raw('timeline.items') as TimelineItem[]} />
      </Section>
      <Section tone="sand" labelledBy="d-fit">
        <Split even>
          <SectionHeader id="d-fit" title={t('fit.h2')} />
          <CheckList items={t.raw('fit.points') as string[]} />
        </Split>
      </Section>
      <Section labelledBy="d-apply">
        <Split>
          <SectionHeader id="d-apply" title={t('form.h2')} lead={t('form.lead')} />
          <PartnerForm strings={strings} locale={cl} labelledBy="d-apply" />
        </Split>
      </Section>
    </PageShell>
  );
}
