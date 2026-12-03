export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://coconutos.com').replace(
  /\/$/,
  '',
);
export const SITE_NAME = 'CoconutOS';

/**
 * Outbound links that are not decided yet are configurable. Defaults keep people on this site
 * (the contact page) rather than pointing at URLs that may not exist.
 */
export const links = {
  signUp: process.env.NEXT_PUBLIC_SIGNUP_URL || '/contact',
  signIn: process.env.NEXT_PUBLIC_SIGNIN_URL || '/contact',
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_URL || '/contact',
  booking: process.env.NEXT_PUBLIC_BOOKING_URL || '/contact#write',
  help: '/help',
};

export const isExternal = (href: string) => /^https?:\/\//.test(href) || href.startsWith('mailto:');
