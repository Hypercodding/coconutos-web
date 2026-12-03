import { defineRouting } from 'next-intl/routing';

export const locales = ['en', 'ar', 'ur', 'es', 'fr'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const rtlLocales: readonly Locale[] = ['ar', 'ur'];
export const isRtl = (locale: string) => rtlLocales.includes(locale as Locale);
export const dirFor = (locale: string): 'ltr' | 'rtl' => (isRtl(locale) ? 'rtl' : 'ltr');

export const routing = defineRouting({
  locales,
  defaultLocale,
  // English lives at the root (/pricing); other languages are prefixed (/ar/pricing).
  localePrefix: 'as-needed',
  // Detection is enabled here, but middleware.ts only lets it act on "/" (see there).
  localeDetection: true,
});
