import type { ReactNode } from 'react';
import { getTranslations } from 'next-intl/server';
import { Container } from '@/components/ui/Container';
import { dirFor } from '@/i18n/routing';
import { SiteFooter, type Closing } from './SiteFooter';

/**
 * <main> plus the closing band and footer. When the page body is shown in a fallback language
 * (an untranslated page), `contentLang` marks the main content with that language and direction.
 */
export async function PageShell({
  children,
  closing,
  contentLang,
  locale,
}: {
  children: ReactNode;
  /** The page's closing band; leave out for none (404, Blog, legal pages). */
  closing?: Closing;
  contentLang: string;
  locale: string;
}) {
  const fallback = contentLang !== locale;
  const nav = fallback ? await getTranslations({ locale, namespace: 'Nav' }) : null;
  return (
    <>
      <main
        id="main"
        tabIndex={-1}
        className="outline-none"
        {...(fallback ? { lang: contentLang, dir: dirFor(contentLang) } : {})}
      >
        {nav ? (
          // Untranslated page: say so in the visitor's language, above the English body.
          <Container className="pt-4 lg:pt-6">
            <p
              lang={locale}
              dir={dirFor(locale)}
              data-english-note=""
              className="m-0 inline-flex rounded-full bg-sand px-3.5 py-1.5 text-sm text-ink-2"
            >
              {nav('englishOnly')}
            </p>
          </Container>
        ) : null}
        {children}
      </main>
      <SiteFooter closing={closing} contentLang={contentLang} />
    </>
  );
}
