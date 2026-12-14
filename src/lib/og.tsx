import { ImageResponse } from 'next/og';
import { getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';

/**
 * Share images (Open Graph / Twitter). One template; each page passes its own name and headline,
 * so a link shared in WhatsApp, LinkedIn or Slack shows what the page is about.
 * The copy is English in every locale: the bundled OG font has Latin glyphs only.
 */
export const OG_SIZE = { width: 1200, height: 630 };

export function ogStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

function Mark() {
  return (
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
  );
}

export function renderOg({ eyebrow, title }: { eyebrow?: string; title: string }) {
  const long = title.length > 60;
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
        <Mark />
        <div style={{ fontSize: 44, fontWeight: 700, letterSpacing: -1 }}>Coconut OS</div>
        {eyebrow ? (
          <div
            style={{
              display: 'flex',
              marginLeft: 12,
              padding: '8px 18px',
              borderRadius: 999,
              border: '2px solid #3A463F',
              fontSize: 26,
              color: '#C8F04A',
            }}
          >
            {eyebrow}
          </div>
        ) : null}
      </div>
      <div
        style={{
          display: 'flex',
          fontSize: long ? 56 : 68,
          fontWeight: 700,
          lineHeight: 1.05,
          letterSpacing: -2,
          maxWidth: 1040,
        }}
      >
        {title}
      </div>
      <div
        style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 28, color: '#C8F04A' }}
      >
        <div style={{ width: 14, height: 14, borderRadius: 7, background: '#C8F04A' }} />
        coconutos.app
      </div>
    </div>,
    OG_SIZE,
  );
}

/** Default export for a page's opengraph-image.tsx: the page name as the pill, its H1 as the title. */
export function pageOg(namespace: string) {
  return async function OgImage() {
    const t = await getTranslations({ locale: 'en', namespace });
    return renderOg({ eyebrow: t('meta.title'), title: t('h1') });
  };
}
