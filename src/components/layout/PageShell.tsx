import type { ReactNode } from 'react';
import { dirFor } from '@/i18n/routing';
import { SiteFooter } from './SiteFooter';

/**
 * <main> plus the closing band and footer. When the page body is shown in a fallback language
 * (an untranslated page), `contentLang` marks the main content with that language and direction.
 */
export function PageShell({
  children,
  closing,
  contentLang,
  locale,
}: {
  children: ReactNode;
  closing?: string;
  contentLang: string;
  locale: string;
}) {
  const fallback = contentLang !== locale;
  return (
    <>
      <main
        id="main"
        tabIndex={-1}
        className="outline-none"
        {...(fallback ? { lang: contentLang, dir: dirFor(contentLang) } : {})}
      >
        {children}
      </main>
      <SiteFooter title={fallback ? undefined : closing} />
    </>
  );
}
