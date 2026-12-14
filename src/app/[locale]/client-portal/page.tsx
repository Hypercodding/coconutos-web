import { getTranslations } from 'next-intl/server';
import { initPage, metadataFor, type LocaleParams } from '@/lib/page';
import { Breadcrumbs } from '@/lib/breadcrumbs';
import { PageShell } from '@/components/layout/PageShell';
import { PortalV2 } from '@/components/v2/portal/PortalV2';

export const generateMetadata = metadataFor('portal', 'PortalV2');

export default async function PortalPage({ params }: LocaleParams) {
  const { locale, cl } = await initPage(params, 'portal');
  const t = await getTranslations({ locale: cl, namespace: 'PortalV2' });
  const footer = await getTranslations({ locale: cl, namespace: 'Footer' });
  return (
    <PageShell
      locale={locale}
      contentLang={cl}
      closing={{ title: t('closing'), lead: footer('lead'), founders: true }}
    >
      <Breadcrumbs locale={locale} trail={[{ name: t('meta.title'), path: '/client-portal' }]} />
      <PortalV2 locale={cl} />
    </PageShell>
  );
}
