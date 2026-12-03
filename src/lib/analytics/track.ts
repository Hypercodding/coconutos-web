'use client';

type Gtag = (...args: unknown[]) => void;

/**
 * Tiny analytics helper. A no-op when GA is not configured or not loaded.
 * Consent Mode decides what Google may store; with analytics denied, GA sends cookieless pings only.
 */
export function track(
  event: string,
  params: Record<string, string | number | boolean | undefined> = {},
) {
  if (typeof window === 'undefined') return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (!process.env.NEXT_PUBLIC_GA_ID || typeof gtag !== 'function') return;
  gtag('event', event, params);
}
