import { links } from '@/lib/site';

export type NavKey =
  'how' | 'whatsapp' | 'portal' | 'pricing' | 'security' | 'partners' | 'contact';

export const productNav = [
  { key: 'how', n: '01', href: '/how-it-works', label: 'how', desc: 'howD' },
  { key: 'whatsapp', n: '02', href: '/whatsapp', label: 'wa', desc: 'waD' },
  { key: 'portal', n: '03', href: '/client-portal', label: 'portal', desc: 'portalD' },
] as const;

export const topNav = [
  { key: 'pricing', href: '/pricing', label: 'pricing' },
  { key: 'security', href: '/security', label: 'security' },
  { key: 'partners', href: '/design-partners', label: 'partners' },
  { key: 'contact', href: '/contact', label: 'contact' },
] as const;

export const ctaLinks = links;

export function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(href + '/');
}
