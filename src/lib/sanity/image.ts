import { createImageUrlBuilder } from '@sanity/image-url';
import { dataset, projectId } from '@sanity-schema/env';
import type { SanityImage } from './queries';

const builder = createImageUrlBuilder({ projectId: projectId || 'missing', dataset });

/** Sanity image URL (format negotiated by Sanity); next/image then resizes it via remotePatterns. */
export function urlFor(source: SanityImage) {
  return builder
    .image(source as Parameters<typeof builder.image>[0])
    .auto('format')
    .fit('max');
}

/** Intrinsic size from a Sanity asset id like image-<hash>-1200x630-jpg, to prevent layout shift. */
export function imageSize(source: SanityImage): { width: number; height: number } {
  const m = /-(\d+)x(\d+)-/.exec(source.asset?._ref ?? '');
  return m ? { width: Number(m[1]), height: Number(m[2]) } : { width: 1200, height: 675 };
}
