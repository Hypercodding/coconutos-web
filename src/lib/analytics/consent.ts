/** Consent state, stored in a first-party cookie so the server and the inline bootstrap can read it. */
export const CONSENT_COOKIE = 'coconut_consent';
export const CONSENT_VERSION = 1;
export const CONSENT_MAX_AGE = 60 * 60 * 24 * 180; // 180 days
export const OPEN_CONSENT_EVENT = 'coconut:open-consent';

export type Consent = { analytics: boolean; ads: boolean };

export function serializeConsent(c: Consent) {
  return `v${CONSENT_VERSION}.a${c.analytics ? 1 : 0}.d${c.ads ? 1 : 0}`;
}

export function parseConsent(raw: string | undefined | null): Consent | null {
  if (!raw) return null;
  const m = /^v(\d+)\.a([01])\.d([01])$/.exec(decodeURIComponent(raw));
  if (!m || Number(m[1]) !== CONSENT_VERSION) return null;
  return { analytics: m[2] === '1', ads: m[3] === '1' };
}

export function readConsentCookie(): Consent | null {
  if (typeof document === 'undefined') return null;
  const hit = document.cookie.split('; ').find((c) => c.startsWith(CONSENT_COOKIE + '='));
  return parseConsent(hit?.split('=')[1]);
}

export function writeConsentCookie(c: Consent) {
  const secure = location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${CONSENT_COOKIE}=${serializeConsent(c)}; Path=/; Max-Age=${CONSENT_MAX_AGE}; SameSite=Lax${secure}`;
}

/** Google Consent Mode v2 signals for a choice. */
export function consentSignals(c: Consent) {
  const v = (on: boolean) => (on ? 'granted' : 'denied');
  return {
    analytics_storage: v(c.analytics),
    ad_storage: v(c.ads),
    ad_user_data: v(c.ads),
    ad_personalization: v(c.ads),
  } as const;
}

/**
 * Inline bootstrap, runs in <head> before any Google tag: defaults everything to denied, then
 * re-applies a stored choice so returning visitors are measured from the first page view.
 */
export function consentBootstrapScript() {
  return `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
gtag('consent','default',{ad_storage:'denied',analytics_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',wait_for_update:500});
gtag('set','ads_data_redaction',true);gtag('set','url_passthrough',false);
try{var m=document.cookie.match(/(?:^|; )${CONSENT_COOKIE}=v${CONSENT_VERSION}\\.a([01])\\.d([01])/);if(m){var a=m[1]==='1'?'granted':'denied',d=m[2]==='1'?'granted':'denied';gtag('consent','update',{analytics_storage:a,ad_storage:d,ad_user_data:d,ad_personalization:d});}}catch(e){}`;
}
