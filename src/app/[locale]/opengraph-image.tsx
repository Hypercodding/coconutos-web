import { ImageResponse } from 'next/og';
import { getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';

export const alt = 'CoconutOS';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

/**
 * Brand share image. Uses English copy for every locale: the bundled OG font (no network fetch
 * at build time) has Latin glyphs only, and only Pricing is translated anyway.
 */
export default async function OgImage() {
  const t = await getTranslations({ locale: 'en', namespace: 'Site' });
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        background: '#121A16',
        color: '#FFFFFF',
        padding: 72,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: 18,
            background: '#C8F04A',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 22,
              border: '6px solid #121A16',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 4,
            }}
          >
            <div style={{ width: 6, height: 6, borderRadius: 3, background: '#121A16' }} />
            <div style={{ width: 6, height: 6, borderRadius: 3, background: '#121A16' }} />
            <div style={{ width: 6, height: 6, borderRadius: 3, background: '#121A16' }} />
          </div>
        </div>
        <div style={{ fontSize: 44, fontWeight: 700, letterSpacing: -1 }}>CoconutOS</div>
      </div>
      <div
        style={{
          display: 'flex',
          fontSize: 68,
          fontWeight: 700,
          lineHeight: 1.05,
          letterSpacing: -2,
          maxWidth: 1000,
        }}
      >
        {t('tagline')}
      </div>
      <div
        style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 28, color: '#C8F04A' }}
      >
        <div style={{ width: 14, height: 14, borderRadius: 7, background: '#C8F04A' }} />
        coconutos.com
      </div>
    </div>,
    size,
  );
}
