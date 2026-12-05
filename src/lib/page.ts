import { getTranslations, setRequestLocale } from 'next-intl/server';
import { contentLocale, type PageKey } from '@/i18n/pages';
import { pageMetadata } from './seo';

export type LocaleParams = { params: Promise<{ locale: string }> };

/** Common page bootstrap: enables static rendering and resolves the content language. */
export async function initPage(params: LocaleParams['params'], page: PageKey) {
  const { locale } = await params;
  setRequestLocale(locale);
  return { locale, cl: contentLocale(page, locale) };
}

/** generateMetadata for a page whose messages namespace has meta.title / meta.description. */
export function metadataFor(
  page: PageKey,
  namespace: string,
  opts: { absoluteTitle?: boolean } = {},
) {
  return async function generateMetadata({ params }: LocaleParams) {
    const { locale } = await params;
    const t = await getTranslations({ locale: contentLocale(page, locale), namespace });
    // meta.seoTitle is the search-result title (keyword first); meta.title stays the short page name
    // used in breadcrumbs and menus.
    const title = t.has('meta.seoTitle') ? t('meta.seoTitle') : t('meta.title');
    return pageMetadata(page, locale, title, t('meta.description'), opts);
  };
}
