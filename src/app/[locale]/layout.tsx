import type { Metadata, Viewport } from 'next';
import { GoogleAnalytics } from '@next/third-parties/google';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { ReactNode } from 'react';
import { routing, dirFor } from '@/i18n/routing';
import { fontVariables } from '@/lib/fonts';
import { SITE_NAME, SITE_URL, X_HANDLE } from '@/lib/site';
import { FOUNDERS } from '@/content/founders';
import { JsonLd, organizationLd, websiteLd } from '@/lib/jsonld';
import { consentBootstrapScript } from '@/lib/analytics/consent';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { MotionProvider } from '@/components/ui/MotionProvider';
import { V2Motion } from '@/components/v2/V2Motion';
import { ConsentBanner } from '@/components/consent/ConsentBanner';

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: '#FFFFFF',
  width: 'device-width',
  initialScale: 1,
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Footer' });
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: SITE_NAME, template: `%s · ${SITE_NAME}` },
    description: t('tag'),
    applicationName: SITE_NAME,
    formatDetection: { telephone: false, email: false, address: false },
    icons: {
      icon: [
        { url: '/favicon.ico?v=2', sizes: 'any' },
        { url: '/icon.svg?v=2', type: 'image/svg+xml' },
      ],
      apple: '/apple-icon.png?v=2',
    },
    manifest: '/manifest.webmanifest',
    ...(X_HANDLE ? { twitter: { site: `@${X_HANDLE}` } } : {}),
    // Search Console and Bing Webmaster Tools ownership tags, set in Vercel when the accounts exist.
    verification: {
      ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
        ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
        : {}),
      ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
        ? { other: { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } }
        : {}),
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const tc = await getTranslations('Consent');
  const tn = await getTranslations('Nav');
  const consent = {
    title: tc('title'),
    body: tc('body'),
    accept: tc('accept'),
    reject: tc('reject'),
    settings: tc('settings'),
    save: tc('save'),
    necessary: tc('necessary'),
    necessaryD: tc('necessaryD'),
    analytics: tc('analytics'),
    analyticsD: tc('analyticsD'),
    ads: tc('ads'),
    adsD: tc('adsD'),
    alwaysOn: tc('alwaysOn'),
    close: tc('close'),
    privacy: tc('privacy'),
  };
  // Structured data is always in English, so the founders' roles are too.
  const te = await getTranslations({ locale: 'en', namespace: 'Footer' });
  const founders = FOUNDERS.map((f) => ({
    name: f.name,
    role: te(f.role),
    links: f.links,
    photo: f.photo,
  }));
  const ts = await getTranslations({ locale: 'en', namespace: 'Site' });

  return (
    // suppressHydrationWarning: the home hero's inline script may mark <html> with data-intro
    // before React hydrates (it only touches this element's own attributes).
    <html
      lang={locale}
      dir={dirFor(locale)}
      className={fontVariables(locale)}
      suppressHydrationWarning
    >
      <head>
        {GA_ID ? (
          <script
            id="consent-default"
            dangerouslySetInnerHTML={{ __html: consentBootstrapScript() }}
          />
        ) : null}
        <noscript>
          <style>
            {
              '[data-reveal]{opacity:1!important;transform:none!important}[data-transient]{opacity:0!important}[data-pending]{display:flex!important}'
            }
          </style>
        </noscript>
      </head>
      <body>
        <NextIntlClientProvider messages={{}}>
          <MotionProvider dir={dirFor(locale)}>
            {/* Skip link is the first tab stop; the consent banner (when shown) is the second. */}
            <a
              href="#main"
              className="fixed start-4 top-[-200px] z-[60] rounded-[10px] bg-ink px-4 py-3 text-[15px] font-semibold text-white no-underline focus:top-3"
            >
              {tn('skip')}
            </a>
            <ConsentBanner strings={consent} autoShow={Boolean(GA_ID)} dir={dirFor(locale)} />
            <SiteHeader />
            {children}
            <V2Motion />
          </MotionProvider>
        </NextIntlClientProvider>
        <JsonLd data={[organizationLd(founders, ts('definition')), websiteLd(locale)]} />
        {GA_ID ? <GoogleAnalytics gaId={GA_ID} /> : null}
      </body>
    </html>
  );
}
