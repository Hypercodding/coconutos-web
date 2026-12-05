import { getTranslations } from 'next-intl/server';
import { initPage, metadataFor, type LocaleParams } from '@/lib/page';
import { Breadcrumbs } from '@/lib/breadcrumbs';
import { links } from '@/lib/site';
import { PageShell } from '@/components/layout/PageShell';
import { FaqSection } from '@/components/sections/FaqSection';
import { CtaRow, HeroNote } from '@/components/sections/PageHero';
import { SectionHeader, Split } from '@/components/sections/SectionHeader';
import { FeatureGrid, type Feature } from '@/components/sections/FeatureGrid';
import { Button } from '@/components/ui/Button';
import { CheckList } from '@/components/ui/CheckList';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Lead } from '@/components/ui/Lead';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { ChatThread, PhoneFrame, type ChatItem } from '@/components/mock/PhoneChat';
import { InboxMock, type InboxRow } from '@/components/mock/InboxMock';

export const generateMetadata = metadataFor('whatsapp', 'WhatsApp');

export default async function WhatsAppPage({ params }: LocaleParams) {
  const { locale, cl } = await initPage(params, 'whatsapp');
  const t = await getTranslations({ locale: cl, namespace: 'WhatsApp' });
  return (
    <PageShell
      locale={locale}
      contentLang={cl}
      closing={{ title: t('closing'), lead: t('closingLead') }}
    >
      <Breadcrumbs locale={locale} trail={[{ name: t('meta.title'), path: '/whatsapp' }]} />
      <section aria-labelledby="h1" className="pt-[clamp(2rem,1.25rem+3.333vw,4.5rem)]">
        <Container className="grid grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,1fr)_340px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
          <div className="flex flex-col gap-5">
            <Eyebrow>{t('eyebrow')}</Eyebrow>
            <h1 id="h1" className="t-h1 m-0 text-h1">
              {t('h1')}
            </h1>
            <Lead size="lg" className="max-w-[560px]">
              {t('lead')}
            </Lead>
            <CtaRow>
              <Button href={links.signUp} block>
                {t('start')}
              </Button>
              <Button href="/pricing" variant="line" block>
                {t('pricing')}
              </Button>
            </CtaRow>
            <HeroNote>{t('note')}</HeroNote>
          </div>
          {/* The phone has its own frame, so no grey card behind it. */}
          <figure className="m-0 py-2">
            <div role="img" aria-label={t('mock.label')} className="flex justify-center">
              <div aria-hidden="true" className="max-[360px]:[zoom:0.84]">
                <PhoneFrame
                  contact={t('mock.contact')}
                  company={t('mock.company')}
                  initials="NR"
                  time={t('mock.time')}
                >
                  <ChatThread items={t.raw('mock.chat') as ChatItem[]} play />
                </PhoneFrame>
              </div>
            </div>
          </figure>
        </Container>
      </section>

      <Section labelledBy="w-send" inner="flex flex-col gap-8 lg:gap-14">
        <SectionHeader id="w-send" title={t('send.h2')} lead={t('send.lead')} />
        <FeatureGrid items={t.raw('send.items') as Feature[]} cols={3} />
      </Section>

      <Section tone="lime" labelledBy="w-inbox">
        <Split align="center" tablet>
          <div className="flex flex-col gap-5">
            <SectionHeader id="w-inbox" title={t('inbox.h2')} lead={t('inbox.lead')} />
            <CheckList items={t.raw('inbox.points') as string[]} />
          </div>
          <Reveal>
            <InboxMock
              label={t('inbox.mock.label')}
              title={t('inbox.mock.title')}
              counts={t('inbox.mock.counts')}
              rows={t.raw('inbox.mock.rows') as InboxRow[]}
              draftLabel={t('inbox.mock.draftLabel')}
              draft={t('inbox.mock.draft')}
              send={t('inbox.mock.send')}
              edit={t('inbox.mock.edit')}
            />
          </Reveal>
        </Split>
      </Section>

      <Section labelledBy="w-rules" inner="flex flex-col gap-8 lg:gap-14">
        <SectionHeader id="w-rules" title={t('rules.h2')} />
        <FeatureGrid items={t.raw('rules.items') as Feature[]} cols={3} />
      </Section>
      <FaqSection
        id="w-faq" tone="sand"
        title={t('faq.title')}
        items={t.raw('faq.items') as { q: string; a: string }[]}
        locale={cl}
      />
    </PageShell>
  );
}
