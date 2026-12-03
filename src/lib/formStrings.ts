import { getTranslations } from 'next-intl/server';
import type { FormStrings } from '@/components/forms/useLeadForm';

export async function getFormStrings(locale: string): Promise<FormStrings> {
  const t = await getTranslations({ locale, namespace: 'Form' });
  return {
    summaryOne: t('summaryOne'),
    summaryMany: t.raw('summaryMany') as string,
    errors: t.raw('errors') as Record<string, string>,
    success: t('success'),
    failed: t('failed'),
    rateLimited: t('rateLimited'),
    sending: t('sending'),
    optional: t('optional'),
    honeypot: t('honeypot'),
    privacy: t.raw('privacy') as string,
    privacyLink: t('privacyLink'),
  };
}
