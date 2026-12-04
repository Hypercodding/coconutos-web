import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { comingSoon, type ComingSoonKey } from '@/i18n/pages';
import { routing } from '@/i18n/routing';
import { PageShell } from '@/components/layout/PageShell';
import { CtaRow, PageHero } from '@/components/sections/PageHero';
import { Button } from '@/components/ui/Button';

type Params = { params: Promise<{ locale: string; placeholder: string }> };

/** Footer destinations that are not written yet (privacy, terms, ...). Always noindex. */
export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    comingSoon.map((placeholder) => ({ locale, placeholder })),
  );
}

const isKnown = (s: string): s is ComingSoonKey => (comingSoon as readonly string[]).includes(s);

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, placeholder } = await params;
  if (!isKnown(placeholder)) return { robots: { index: false } };
  const t = await getTranslations({ locale, namespace: 'ComingSoon' });
  return { title: t(`pages.${placeholder}`), robots: { index: false, follow: true } };
}

export default async function ComingSoonPage({ params }: Params) {
  const { locale, placeholder } = await params;
  setRequestLocale(locale);
  if (!isKnown(placeholder)) notFound();
  const t = await getTranslations({ locale, namespace: 'ComingSoon' });
  return (
    <PageShell locale={locale} contentLang={locale}>
      <PageHero
        eyebrow={t('eyebrow')}
        title={t(`pages.${placeholder}`)}
        lead={t('lead')}
        className="pb-section-roomy"
      >
        <CtaRow>
          <Button href="/contact" block>
            {t('cta')}
          </Button>
          <Button href="/" variant="line" block>
            {t('home')}
          </Button>
        </CtaRow>
      </PageHero>
    </PageShell>
  );
}
