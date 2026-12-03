import { NextStudio } from 'next-sanity/studio';
import config from '../../../../sanity.config';

export const dynamic = 'force-static';
export { metadata, viewport } from 'next-sanity/studio';

/** Embedded Sanity Studio. Marked noindex in its layout and disallowed in robots.txt. */
export default function StudioPage() {
  return <NextStudio config={config} />;
}
