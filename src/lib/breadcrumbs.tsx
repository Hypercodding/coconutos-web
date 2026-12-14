import { SITE_NAME } from './site';
import { breadcrumbLd, JsonLd } from './jsonld';

/** BreadcrumbList JSON-LD for inner pages (Coconut OS › Page › ...). */
export function Breadcrumbs({
  locale,
  trail,
}: {
  locale: string;
  trail: { name: string; path: string }[];
}) {
  return <JsonLd data={breadcrumbLd(locale, [{ name: SITE_NAME, path: '/' }, ...trail])} />;
}
