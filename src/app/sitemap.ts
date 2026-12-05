import type { MetadataRoute } from 'next';
import { pages, PAGES_UPDATED } from '@/i18n/pages';
import { defaultLocale } from '@/i18n/routing';
import { absoluteUrl, localePath } from '@/lib/seo';
import { sanityFetch } from '@/lib/sanity/client';
import { authorSlugsQuery, slugsQuery } from '@/lib/sanity/queries';

export const revalidate = 3600;

/** Only translated page/locale pairs are listed; each carries its hreflang alternates. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [];
  for (const page of Object.values(pages)) {
    const translated = page.translated as readonly string[];
    const languages =
      translated.length > 1
        ? Object.fromEntries([
            ...translated.map((l) => [l, absoluteUrl(localePath(l, page.path))]),
            ['x-default', absoluteUrl(localePath(defaultLocale, page.path))],
          ])
        : undefined;
    for (const l of translated) {
      entries.push({
        url: absoluteUrl(localePath(l, page.path)),
        lastModified: PAGES_UPDATED,
        ...(languages ? { alternates: { languages } } : {}),
      });
    }
  }
  const posts = await sanityFetch<{ slug: string; _updatedAt?: string; noindex?: boolean }[]>(
    slugsQuery,
    {},
    [],
  );
  for (const p of posts) {
    if (p.noindex) continue;
    entries.push({
      url: absoluteUrl(`/blog/${p.slug}`),
      lastModified: p._updatedAt,
    });
  }
  const authors = await sanityFetch<{ slug: string; _updatedAt?: string }[]>(
    authorSlugsQuery,
    {},
    [],
  );
  for (const a of authors) {
    entries.push({ url: absoluteUrl(`/blog/author/${a.slug}`), lastModified: a._updatedAt });
  }
  return entries;
}
