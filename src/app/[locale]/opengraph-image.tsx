import { getTranslations } from 'next-intl/server';
import { ogStaticParams, renderOg } from '@/lib/og';

export const alt = 'Coconut OS';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const generateStaticParams = ogStaticParams;

/** Home share image: the brand line. Other pages have their own (see lib/og.tsx). */
export default async function OgImage() {
  const t = await getTranslations({ locale: 'en', namespace: 'Site' });
  return renderOg({ title: t('tagline') });
}
