import { getLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { locales } from '@/i18n/routing';
import { hasPosts } from '@/lib/sanity/client';
import { links } from '@/lib/site';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Wordmark } from '@/components/ui/Logo';
import { CookieSettingsButton } from '@/components/consent/CookieSettingsButton';
import { FooterLanguageLinks } from './FooterLanguageLinks';
import { FounderRow } from './FounderRow';

export type Closing = {
  /** Page-specific headline and one line under it (from the page's messages). */
  title: string;
  lead: string;
  /** The founders row: only on Home, Contact, Security and Design partners. */
  founders?: boolean;
};

/**
 * Dark closing band (per page; left out when `closing` is not given, e.g. 404 and Blog) followed
 * by the site footer. `contentLang` marks the band when the page body is shown in English.
 */
export async function SiteFooter({
  closing,
  contentLang,
}: {
  closing?: Closing | null;
  contentLang?: string;
}) {
  const locale = await getLocale();
  const t = await getTranslations('Footer');
  const names = await getTranslations('Languages');
  const blog = await hasPosts();
  const cols = [
    {
      t: t('product'),
      l: [
        [t('how'), '/how-it-works'],
        [t('wa'), '/whatsapp'],
        [t('portal'), '/client-portal'],
        [t('pricing'), '/pricing'],
      ],
    },
    {
      t: t('company'),
      l: [
        [t('about'), '/about'],
        [t('partners'), '/design-partners'],
        [t('contact'), '/contact'],
        ...(blog ? [[t('blog'), '/blog']] : []),
      ],
    },
    {
      t: t('trust'),
      l: [
        [t('security'), '/security'],
        [t('privacy'), '/privacy'],
        [t('terms'), '/terms'],
        [t('refunds'), '/refunds'],
        [t('dataDeletion'), '/data-deletion'],
        [t('a11y'), '/accessibility'],
      ],
    },
  ];
  const legal = [
    [t('privacy'), '/privacy'],
    [t('terms'), '/terms'],
  ];
  // Untranslated page: the band uses the generic closing, which exists in every language.
  const band: Closing | null | undefined =
    closing && contentLang && contentLang !== locale
      ? { title: t('close'), lead: t('lead'), founders: closing.founders }
      : closing;

  return (
    <>
      {band ? (
        <section
          data-dark=""
          aria-labelledby="f-close"
          className="bg-ink py-section-roomy text-white"
        >
          <Container className="flex flex-col gap-6">
            <h2 id="f-close" className="t-h1 m-0 max-w-[960px] text-h1">
              {band.title}
            </h2>
            <p className="t-body m-0 max-w-[620px] text-lead text-on-dark">{band.lead}</p>
            {band.founders ? <FounderRow tone="dark" /> : null}
            <div className="flex flex-wrap gap-2.5">
              <Button href={links.signUp} variant="lime" block>
                {t('start')}
              </Button>
              <Button href={links.whatsapp} variant="line-dark" block>
                {t('chat')}
              </Button>
            </div>
          </Container>
        </section>
      ) : null}
      <footer className="border-t border-line pt-10 pb-8 lg:pt-14 lg:pb-10">
        <Container className="flex flex-col gap-8">
          <div className="flex flex-wrap justify-between gap-8">
            <div className="flex flex-[1_1_260px] flex-col gap-2.5">
              <Link
                href="/"
                aria-label={t('home')}
                className="flex min-h-11 items-center self-start text-ink no-underline"
              >
                <Wordmark size={28} text={17} />
              </Link>
              <p className="t-body m-0 text-sm text-muted-2">{t('tag')}</p>
            </div>
            <div className="grid flex-[2_1_520px] grid-cols-2 gap-6 md:grid-cols-3">
              {cols.map((c, ci) => (
                <nav
                  key={c.t}
                  aria-labelledby={`f-col-${ci}`}
                  className="flex flex-col gap-0.5 text-sm"
                >
                  {/* A label, not a heading: repeated on every page, it would clutter each page's outline. */}
                  <p id={`f-col-${ci}`} className="m-0 mb-1.5 text-sm font-semibold">
                    {c.t}
                  </p>
                  <ul role="list" className="m-0 list-none p-0">
                    {c.l.map(([label, href]) => (
                      <li key={label}>
                        <Link
                          href={href!}
                          className="flex min-h-11 items-center self-start text-ink-2 no-underline hover:text-ink hover:underline"
                        >
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3.5 text-[13px] text-muted-2">
            <span className="flex flex-wrap items-center gap-x-3">
              <span lang="en" dir="ltr">
                © 2026 Coconut OS
              </span>
              <a
                href="mailto:hello@coconutos.app"
                className="flex min-h-11 items-center text-muted-2 underline"
                lang="en"
                dir="ltr"
              >
                hello@coconutos.app
              </a>
            </span>
            <FooterLanguageLinks
              label={t('language')}
              current={locale}
              languages={locales.map((code) => ({ code, name: names(code) }))}
            />
            <nav aria-label={t('legal')} className="flex flex-wrap gap-x-4 gap-y-1">
              {legal.map(([label, href]) => (
                <Link
                  key={label}
                  href={href!}
                  className="flex min-h-11 min-w-11 items-center justify-center text-muted-2 underline"
                >
                  {label}
                </Link>
              ))}
              <CookieSettingsButton label={t('cookieSettings')} />
            </nav>
          </div>
        </Container>
      </footer>
    </>
  );
}
