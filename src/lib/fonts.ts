import {
  IBM_Plex_Mono,
  IBM_Plex_Sans,
  IBM_Plex_Sans_Arabic,
  Inter,
  Noto_Nastaliq_Urdu,
} from 'next/font/google';

// All fonts are self-hosted by next/font at build time; nothing is fetched from Google at runtime.
export const plex = IBM_Plex_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-plex',
});

export const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-plex-mono',
});

// Inter is used only inside the product-screen mockups, as in the design.
export const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-inter',
  preload: false,
});

// Arabic and Urdu: not preloaded. The @font-face rules are tiny; the font files are only
// downloaded on pages that actually use them (html[lang=ar] / html[lang=ur]).
export const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-plex-arabic',
  preload: false,
});

export const nastaliq = Noto_Nastaliq_Urdu({
  subsets: ['arabic'],
  weight: ['400', '600'],
  display: 'swap',
  variable: '--font-nastaliq',
  preload: false,
});

export function fontVariables(locale: string) {
  const base = [plex.variable, plexMono.variable, inter.variable];
  if (locale === 'ar' || locale === 'ur') base.push(plexArabic.variable);
  if (locale === 'ur') base.push(nastaliq.variable);
  return base.join(' ');
}
