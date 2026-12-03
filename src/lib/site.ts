export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://coconutos.com').replace(
  /\/$/,
  '',
);
export const SITE_NAME = 'CoconutOS';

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
  support: 'mailto:support@coconutos.com',
};

export const isExternal = (href: string) => /^https?:\/\//.test(href) || href.startsWith('mailto:');
