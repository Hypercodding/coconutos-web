'use client';

import dynamic from 'next/dynamic';

// The Studio is browser-only: rendering it on the server would pull jsdom into the server bundle.
const Studio = dynamic(() => import('./Studio'), {
  ssr: false,
  loading: () => <p style={{ padding: 24, fontFamily: 'system-ui' }}>Loading Studio…</p>,
});

export function StudioClient() {
  return <Studio />;
}
