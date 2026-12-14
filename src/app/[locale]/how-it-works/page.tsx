import { getTranslations } from 'next-intl/server';
import { initPage, metadataFor, type LocaleParams } from '@/lib/page';
import { Breadcrumbs } from '@/lib/breadcrumbs';
import { PageShell } from '@/components/layout/PageShell';
import { HowV2 } from '@/components/v2/how/HowV2';

export const generateMetadata = metadataFor('how', 'HowV2');

export default async function HowPage({ params }: LocaleParams) {
  const { locale, cl } = await initPage(params, 'how');
  const t = await getTranslations({ locale: cl, namespace: 'HowV2' });
  const footer = await getTranslations({ locale: cl, namespace: 'Footer' });
  return (
    <PageShell
      locale={locale}
      contentLang={cl}
      closing={{ title: t('closing'), lead: footer('lead'), founders: true }}
    >
      <Breadcrumbs locale={locale} trail={[{ name: t('meta.title'), path: '/how-it-works' }]} />
      <HowV2 locale={cl} />
    </PageShell>
  );
}
