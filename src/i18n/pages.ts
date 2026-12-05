import type { Locale } from './routing';
import { locales } from './routing';

/**
 * Every marketing page, its path (without locale) and the locales its *content* is translated into.
 * Nav and footer are translated into all locales; page bodies only where listed here.
 * Untranslated page/locale pairs render English content with lang="en", are noindex,
 * and are left out of the sitemap and of hreflang alternates.
 */
/**
 * When the marketing pages' copy last changed (sitemap lastmod). Bump it when you change page copy,
 * so search engines know to re-crawl; leaving it stale is better than faking freshness.
 */
export const PAGES_UPDATED = '2026-12-05';

/** Every page is translated into every site language. */
const ALL = locales;

export const pages = {
  home: { path: '/', translated: ALL },
  how: { path: '/how-it-works', translated: ALL },
  whatsapp: { path: '/whatsapp', translated: ALL },
  portal: { path: '/client-portal', translated: ALL },
  pricing: { path: '/pricing', translated: ALL },
  security: { path: '/security', translated: ALL },
  partners: { path: '/design-partners', translated: ALL },
  contact: { path: '/contact', translated: ALL },
  a11y: { path: '/accessibility', translated: ALL },
  blog: { path: '/blog', translated: ALL },
  about: { path: '/about', translated: ALL },
} as const satisfies Record<string, { path: string; translated: readonly Locale[] }>;

export type PageKey = keyof typeof pages;

/**
 * Placeholder routes for pages that are not written yet. Always noindex, never in the sitemap, and
 * not linked from anywhere until they exist.
 */
export const comingSoon = ['data-processing', 'careers', 'help', 'status'] as const;
export type ComingSoonKey = (typeof comingSoon)[number];

export function isTranslated(page: PageKey, locale: string): boolean {
  return (pages[page].translated as readonly string[]).includes(locale);
}

/** Locale used for a page's body copy: the request locale if translated, else English. */
export function contentLocale(page: PageKey, locale: string): Locale {
  return isTranslated(page, locale) ? (locale as Locale) : 'en';
}

/**
 * Locales a path's body is translated into, for the language menus. Blog posts count as the blog;
 * anything not in the map (legal pages, 404, placeholders) is English only.
 */
export function localesForPath(pathname: string): readonly Locale[] {
  const page = Object.values(pages).find(
    (p) => p.path === pathname || (p.path !== '/' && pathname.startsWith(`${p.path}/`)),
  );
  return page ? page.translated : ['en'];
}

/** The language menu for a path: its translated locales, plus the current one (always shown). */
export function menuLocales(pathname: string, current: string): Locale[] {
  const avail = localesForPath(pathname) as readonly string[];
  return locales.filter((l) => l === current || avail.includes(l));
}

export const allLocales = locales;
