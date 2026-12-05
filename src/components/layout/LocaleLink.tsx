'use client';

import type { ComponentProps } from 'react';
import { defaultLocale } from '@/i18n/routing';

/**
 * Where a language link should go. English has no prefix, so it links straight to "/pricing"
 * rather than "/en/pricing" (which only redirects). Blog posts are written in English only, so
 * another language goes to that language's blog index instead of an English post in a foreign shell.
 */
export function localeHref(pathname: string, locale: string) {
  const path = locale !== defaultLocale && pathname.startsWith('/blog/') ? '/blog' : pathname;
  if (locale === defaultLocale) return path;
  return path === '/' ? `/${locale}` : `/${locale}${path}`;
}

/**
 * A language link: a plain anchor that also stores the choice in next-intl's NEXT_LOCALE cookie,
 * so "/" does not send the visitor back to the language they just left.
 */
export function LocaleLink({
  pathname,
  locale,
  onClick,
  children,
  ...props
}: Omit<ComponentProps<'a'>, 'href'> & { pathname: string; locale: string }) {
  return (
    <a
      {...props}
      href={localeHref(pathname, locale)}
      onClick={(e) => {
        document.cookie = `NEXT_LOCALE=${locale};path=/;SameSite=lax`;
        onClick?.(e);
      }}
    >
      {children}
    </a>
  );
}
