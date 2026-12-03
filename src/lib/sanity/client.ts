import 'server-only';
import { createClient, type QueryParams } from 'next-sanity';
import { apiVersion, dataset, isSanityConfigured, projectId } from '@sanity-schema/env';

const client = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: true,
      token: process.env.SANITY_API_READ_TOKEN || undefined,
      perspective: 'published',
    })
  : null;

/** Cache tag used by /api/revalidate. */
export const SANITY_TAG = 'sanity';

/**
 * GROQ fetch with ISR. Returns `fallback` when Sanity is not configured or unreachable,
 * so the site (and `next build`) works without a CMS.
 */
export async function sanityFetch<T>(
  query: string,
  params: QueryParams = {},
  fallback: T,
  revalidate = 3600,
): Promise<T> {
  if (!client) return fallback;
  try {
    return await client.fetch<T>(query, params, { next: { revalidate, tags: [SANITY_TAG] } });
  } catch (err) {
    console.error('[sanity] fetch failed', err);
    return fallback;
  }
}

/** True once at least one post is published (Blog is hidden from the navigation until then). */
export async function hasPosts(): Promise<boolean> {
  const { postCountQuery } = await import('./queries');
  return (await sanityFetch<number>(postCountQuery, {}, 0)) > 0;
}
