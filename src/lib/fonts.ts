import localFont from 'next/font/local';

// Fonts are committed in src/fonts (SIL Open Font License, copied from @fontsource) so the build
// never depends on reaching Google Fonts. next/font still self-hosts and preloads them.
export const geist = localFont({
  src: [
    { path: '../fonts/geist-sans-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/geist-sans-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/geist-sans-latin-600-normal.woff2', weight: '600', style: 'normal' },
    { path: '../fonts/geist-sans-latin-700-normal.woff2', weight: '700', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-geist',
  fallback: ['ui-sans-serif', 'system-ui', 'sans-serif'],
});

// Amounts, IDs, codes and small labels are set in Geist Mono (brand book).
export const geistMono = localFont({
  src: [
    { path: '../fonts/geist-mono-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/geist-mono-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/geist-mono-latin-600-normal.woff2', weight: '600', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-geist-mono',
  fallback: ['ui-monospace', 'monospace'],
});

// Arabic and Urdu: not preloaded; files download only on pages that use them. Latin text inside
// them falls back to Geist through the font stack in globals.css.
export const plexArabic = localFont({
  src: [
    {
      path: '../fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../fonts/ibm-plex-sans-arabic-arabic-500-normal.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../fonts/ibm-plex-sans-arabic-arabic-600-normal.woff2',
      weight: '600',
      style: 'normal',
    },
  ],
  display: 'swap',
  variable: '--font-plex-arabic',
  preload: false,
});

export const nastaliq = localFont({
  src: [
    { path: '../fonts/noto-nastaliq-urdu-arabic-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/noto-nastaliq-urdu-arabic-600-normal.woff2', weight: '600', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-nastaliq',
  preload: false,
});

export function fontVariables(locale: string) {
  const base = [geist.variable, geistMono.variable];
  if (locale === 'ar' || locale === 'ur') base.push(plexArabic.variable);
  if (locale === 'ur') base.push(nastaliq.variable);
  return base.join(' ');
}
