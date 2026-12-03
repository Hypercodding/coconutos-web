import type { ComponentPropsWithoutRef } from 'react';
import { Link } from '@/i18n/navigation';
import { isExternal } from '@/lib/site';

/** Locale-aware link for internal paths; plain anchor for hashes, mailto and external URLs. */
export function SmartLink({
  href,
  children,
  ...rest
}: { href: string } & Omit<ComponentPropsWithoutRef<'a'>, 'href'>) {
  if (href.startsWith('#') || isExternal(href)) {
    const ext = isExternal(href) && !href.startsWith('mailto:');
    return (
      <a href={href} {...(ext ? { rel: 'noopener noreferrer' } : {})} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  );
}
