import type { Locale } from './routing';
import { locales } from './routing';

/**
 * Every marketing page, its path (without locale) and the locales its *content* is translated into.
 * Nav and footer are translated into all locales; page bodies only where listed here.
 * Untranslated page/locale pairs render English content with lang="en", are noindex,
 * and are left out of the sitemap and of hreflang alternates.
 */
export const pages = {
  home: { path: '/', translated: ['en'] },
  how: { path: '/how-it-works', translated: ['en'] },
  whatsapp: { path: '/whatsapp', translated: ['en'] },
  portal: { path: '/client-portal', translated: ['en'] },
  pricing: { path: '/pricing', translated: ['en', 'ar', 'es'] },
  security: { path: '/security', translated: ['en'] },
  partners: { path: '/design-partners', translated: ['en'] },
  contact: { path: '/contact', translated: ['en'] },
  a11y: { path: '/accessibility', translated: ['en'] },
  blog: { path: '/blog', translated: ['en'] },
} as const satisfies Record<string, { path: string; translated: readonly Locale[] }>;

export type PageKey = keyof typeof pages;

/** Placeholder routes linked from the footer. Always noindex, never in the sitemap. */
export const comingSoon = [
  'privacy',
  'terms',
  'data-processing',
  'careers',
  'help',
  'status',
] as const;
export type ComingSoonKey = (typeof comingSoon)[number];

export function isTranslated(page: PageKey, locale: string): boolean {
  return (pages[page].translated as readonly string[]).includes(locale);
}

/** Locale used for a page's body copy: the request locale if translated, else English. */
export function contentLocale(page: PageKey, locale: string): Locale {
  return isTranslated(page, locale) ? (locale as Locale) : 'en';
}

export const allLocales = locales;
