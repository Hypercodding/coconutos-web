import { getTranslations } from 'next-intl/server';
import { initPage, metadataFor, type LocaleParams } from '@/lib/page';
import { Breadcrumbs } from '@/lib/breadcrumbs';
import { links } from '@/lib/site';
import { PageShell } from '@/components/layout/PageShell';
import { FaqSection } from '@/components/sections/FaqSection';
import { CtaRow, PageHero } from '@/components/sections/PageHero';
import { SectionHeader, Split } from '@/components/sections/SectionHeader';
import { FeatureGrid, type Feature } from '@/components/sections/FeatureGrid';
import { Button } from '@/components/ui/Button';
import { CheckList } from '@/components/ui/CheckList';
import { Container } from '@/components/ui/Container';
import { Icon } from '@/components/ui/Icon';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { PortalMock, type PortalTile } from '@/components/mock/PortalMock';

export const generateMetadata = metadataFor('portal', 'Portal');

export default async function PortalPage({ params }: LocaleParams) {
  const { locale, cl } = await initPage(params, 'portal');
  const t = await getTranslations({ locale: cl, namespace: 'Portal' });
  const nav = await getTranslations({ locale: cl, namespace: 'Footer' });
  return (
    <PageShell
      locale={locale}
      contentLang={cl}
      closing={{ title: t('closing'), lead: t('closingLead') }}
    >
      <Breadcrumbs locale={locale} trail={[{ name: t('meta.title'), path: '/client-portal' }]} />
      <PageHero eyebrow={t('eyebrow')} title={t('h1')} lead={t('lead')}>
        <CtaRow>
          <Button href={links.signUp} block>
            {nav('start')}
          </Button>
          <Button href={links.whatsapp} variant="line" block>
            <Icon name="whatsapp" className="text-olive" />
            {nav('chat')}
          </Button>
        </CtaRow>
      </PageHero>
      <section aria-label={t('mock.label')} className="pt-10 pb-2 lg:pt-16 lg:pb-4">
        <Container>
          <Reveal delay={0.1}>
            <PortalMock
              url={t('mock.url')}
              studio={t('mock.studio')}
              forLine={t('mock.for')}
              greeting={t('mock.greeting')}
              tiles={t.raw('mock.tiles') as PortalTile[]}
              reviewTitle={t('mock.reviewTitle')}
              reviewSub={t('mock.reviewSub')}
              review={t('mock.review')}
              approvals={[0, 1, 2].map((n) => t('mock.approvals', { n }))}
            />
          </Reveal>
        </Container>
      </section>
      <Section
        tone="lime"
        labelledBy="p-sign"
        inner="flex flex-col gap-8 lg:gap-14"
        className="mt-section"
      >
        <SectionHeader id="p-sign" title={t('sign.h2')} />
        <FeatureGrid items={t.raw('sign.items') as Feature[]} cols={3} numbered />
      </Section>
      <Section labelledBy="p-do" inner="flex flex-col gap-8 lg:gap-14">
        <SectionHeader id="p-do" title={t('can.h2')} />
        <FeatureGrid items={t.raw('can.items') as Feature[]} cols={3} />
      </Section>
      <Section tone="sand" labelledBy="p-brand">
        <Split even>
          <SectionHeader id="p-brand" title={t('brand.h2')} lead={t('brand.lead')} />
          <CheckList items={t.raw('brand.points') as string[]} />
        </Split>
      </Section>
      <FaqSection
        id="p-faq"
        title={t('faq.title')}
        items={t.raw('faq.items') as { q: string; a: string }[]}
        locale={cl}
      />
    </PageShell>
  );
}
