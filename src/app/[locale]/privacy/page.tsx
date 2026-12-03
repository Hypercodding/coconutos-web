import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { buildMetadata } from '@/lib/seo';
import type { LocaleParams } from '@/lib/page';
import { PageShell } from '@/components/layout/PageShell';
import { LegalPage } from '@/components/sections/LegalPage';

/** Draft privacy page: English only and noindex until it has had legal review. */
export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: 'en', namespace: 'Legal.privacy' });
  return buildMetadata({
    locale,
    title: t('meta.title'),
    description: t('meta.description'),
    path: '/privacy',
    translated: ['en'],
    noindex: true,
  });
}

export default async function PrivacyPage({ params }: LocaleParams) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <PageShell locale={locale} contentLang="en">
      <LegalPage doc="privacy" />
    </PageShell>
  );
}
