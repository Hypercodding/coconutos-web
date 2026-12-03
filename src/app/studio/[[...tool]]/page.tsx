import { StudioClient } from './StudioClient';

export const dynamic = 'force-static';

/** Embedded Sanity Studio. Marked noindex in its layout and disallowed in robots.txt. */
export default function StudioPage() {
  return <StudioClient />;
}
