import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import { CtaRow, PageHero } from '@/components/sections/PageHero';
import { Button } from '@/components/ui/Button';
import { SiteFooter } from '@/components/layout/SiteFooter';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations({ locale: await getLocale(), namespace: 'NotFound' });
  return { title: t('title'), robots: { index: false, follow: true } };
}

/** Branded 404 inside the site chrome, in the visitor's language. */
export default async function NotFound() {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: 'NotFound' });
  const nav = await getTranslations({ locale, namespace: 'Nav' });
  return (
    <>
      <main id="main" tabIndex={-1} className="outline-none">
        <PageHero eyebrow="404" title={t('h1')} lead={t('lead')} className="pb-section-roomy">
          <CtaRow>
            <Button href="/" block>
              {t('home')}
            </Button>
            <Button href="/pricing" variant="line" block>
              {nav('pricing')}
            </Button>
            <Button href="/contact" variant="line" block>
              {nav('contact')}
            </Button>
          </CtaRow>
        </PageHero>
      </main>
      <SiteFooter />
    </>
  );
}
