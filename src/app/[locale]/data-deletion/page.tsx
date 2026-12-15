import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { buildMetadata } from '@/lib/seo';
import type { LocaleParams } from '@/lib/page';
import { locales } from '@/i18n/routing';
import { PageShell } from '@/components/layout/PageShell';
import { LegalPage } from '@/components/sections/LegalPage';

/** Draft data deletion page, in every site language; noindex until it has had legal review. */
export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Legal.dataDeletion' });
  return buildMetadata({
    locale,
    title: t('meta.title'),
    description: t('meta.description'),
    path: '/data-deletion',
    translated: locales,
    noindex: true,
  });
}

export default async function DataDeletionPage({ params }: LocaleParams) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <PageShell locale={locale} contentLang={locale}>
      <LegalPage doc="dataDeletion" />
    </PageShell>
  );
}
