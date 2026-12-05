import type { Metadata } from 'next';
import { defaultLocale, type Locale } from '@/i18n/routing';
import { isTranslated, pages, type PageKey } from '@/i18n/pages';
import { SITE_NAME, SITE_URL } from './site';

const OG_LOCALE: Record<Locale, string> = {
  en: 'en_US',
  ar: 'ar_AR',
  ur: 'ur_PK',
  es: 'es_ES',
  fr: 'fr_FR',
};

/** Path for a locale under the "as-needed" prefix strategy: English has no prefix. */
export function localePath(locale: string, path: string) {
  if (locale === defaultLocale) return path;
  return path === '/' ? `/${locale}` : `/${locale}${path}`;
}

export const absoluteUrl = (path: string) => `${SITE_URL}${path === '/' ? '' : path}` || SITE_URL;

type BuildArgs = {
  locale: string;
  title: string;
  description: string;
  /** Path without locale, e.g. "/pricing". */
  path: string;
  /** Locales this exact URL exists translated in. Defaults to the page map when `page` is given. */
  translated: readonly string[];
  noindex?: boolean;
  ogType?: 'website' | 'article';
  absoluteTitle?: boolean;
  images?: string[];
};

export function buildMetadata({
  locale,
  title,
  description,
  path,
  translated,
  noindex,
  ogType = 'website',
  absoluteTitle,
  images,
}: BuildArgs): Metadata {
  const isLocalized = translated.includes(locale);
  const ownUrl = absoluteUrl(localePath(locale, path));
  // Untranslated combinations point canonical at the English page and carry no hreflang.
  const canonical = isLocalized ? ownUrl : absoluteUrl(localePath(defaultLocale, path));
  const languages: Record<string, string> = {};
  if (isLocalized && translated.length > 1) {
    for (const l of translated) languages[l] = absoluteUrl(localePath(l, path));
    languages['x-default'] = absoluteUrl(localePath(defaultLocale, path));
  }
  const robotsIndex = isLocalized && !noindex;
  // Page-level openGraph replaces the file-based image, so point at the generated one explicitly.
  // Marketing pages have their own share image next to them (app/[locale]/<page>/opengraph-image.tsx);
  // anything else (legal, placeholders, authors) uses the home one.
  const hasOwnOg = Object.values(pages).some((p) => p.path === path);
  const ogPath = localePath(locale, hasOwnOg ? path : '/');
  const ogImages = images ?? [
    absoluteUrl(`${ogPath === '/' ? '' : ogPath}/opengraph-image`),
  ];
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical, ...(Object.keys(languages).length ? { languages } : {}) },
    robots: robotsIndex ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: {
      type: ogType,
      siteName: SITE_NAME,
      title,
      description,
      url: ownUrl,
      locale: OG_LOCALE[(isLocalized ? locale : defaultLocale) as Locale],
      images: ogImages,
    },
    twitter: { card: 'summary_large_image', title, description, images: ogImages },
  };
}

export function pageMetadata(
  page: PageKey,
  locale: string,
  title: string,
  description: string,
  opts: Partial<BuildArgs> = {},
) {
  return buildMetadata({
    locale,
    title,
    description,
    path: pages[page].path,
    translated: pages[page].translated,
    ...opts,
  });
}

export { isTranslated };
