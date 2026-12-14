import { getTranslations } from 'next-intl/server';
import { ogStaticParams, renderOg } from '@/lib/og';

export const alt = 'Coconut OS';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const generateStaticParams = ogStaticParams;

export default async function OgImage() {
  const t = await getTranslations({ locale: 'en', namespace: 'HowV2' });
  return renderOg({ eyebrow: t('meta.title'), title: `${t('h1a')} ${t('h1b')}${t('h1c')}` });
}
