export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.coconutos.app').replace(
  /\/$/,
  '',
);
export const SITE_NAME = 'Coconut OS';

/**
 * Outbound links that are not decided yet are configurable. Defaults keep people on this site
 * (the contact page) rather than pointing at URLs that may not exist.
 */
const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || '').replace(/\/$/, '');

export const links = {
  signUp: process.env.NEXT_PUBLIC_SIGNUP_URL || '/contact',
  /** The app's sign-in page. Null until NEXT_PUBLIC_APP_URL is set: "Sign in" is then hidden. */
  signIn: APP_URL ? `${APP_URL}/sign-in` : null,
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_URL || '/contact',
  booking: process.env.NEXT_PUBLIC_BOOKING_URL || '/contact#write',
  support: 'mailto:support@coconutos.app',
};

export const isExternal = (href: string) => /^https?:\/\//.test(href) || href.startsWith('mailto:');

const list = (v?: string) =>
  (v || '')
    .split(',')
    .map((x) => x.trim())
    .filter(Boolean);

/**
 * Official profiles (LinkedIn company page, X, Instagram, Crunchbase…), comma-separated in
 * NEXT_PUBLIC_SOCIAL_LINKS. They become Organization.sameAs, which is how search engines and AI
 * assistants confirm which "Coconut OS" this is.
 */
export const SOCIAL_LINKS = list(process.env.NEXT_PUBLIC_SOCIAL_LINKS);
/** X handle without "@", for twitter:site. */
export const X_HANDLE = (process.env.NEXT_PUBLIC_X_HANDLE || '').replace(/^@/, '');
export const CONTACT_EMAIL = 'hello@coconutos.app';
