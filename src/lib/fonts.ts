import localFont from 'next/font/local';

// Fonts are committed in src/fonts (SIL Open Font License, copied from @fontsource) so the build
// never depends on reaching Google Fonts. next/font still self-hosts and preloads them.
export const plex = localFont({
  src: [
    { path: '../fonts/ibm-plex-sans-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/ibm-plex-sans-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/ibm-plex-sans-latin-600-normal.woff2', weight: '600', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-plex',
  fallback: ['ui-sans-serif', 'system-ui', 'sans-serif'],
});

export const plexMono = localFont({
  src: [
    { path: '../fonts/ibm-plex-mono-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/ibm-plex-mono-latin-500-normal.woff2', weight: '500', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-plex-mono',
  fallback: ['ui-monospace', 'monospace'],
});

// Inter is used only inside the product-screen mockups, as in the design.
export const inter = localFont({
  src: [
    { path: '../fonts/inter-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/inter-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/inter-latin-600-normal.woff2', weight: '600', style: 'normal' },
    { path: '../fonts/inter-latin-700-normal.woff2', weight: '700', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-inter',
  preload: false,
});

// Arabic and Urdu: not preloaded; files download only on pages that use them. Latin text inside
// them falls back to Plex Sans through the font stack in globals.css.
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
  const base = [plex.variable, plexMono.variable, inter.variable];
  if (locale === 'ar' || locale === 'ur') base.push(plexArabic.variable);
  if (locale === 'ur') base.push(nastaliq.variable);
  return base.join(' ');
}
