import { getLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { locales } from '@/i18n/routing';
import { links } from '@/lib/site';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Wordmark } from '@/components/ui/Logo';
import { CookieSettingsButton } from '@/components/consent/CookieSettingsButton';
import { FooterLanguageLinks } from './FooterLanguageLinks';

type Founder = { name: string; initials: string; role: string };

/** Dark closing band (page-specific title) followed by the site footer. */
export async function SiteFooter({ title }: { title?: string }) {
  const locale = await getLocale();
  const t = await getTranslations('Footer');
  const names = await getTranslations('Languages');
  const founders: Founder[] = [
    { name: 'Tahir Bhatti', initials: 'TB', role: t('r1') },
    { name: 'Muhammad Hammad', initials: 'MH', role: t('r2') },
    { name: 'Khaleeq Marth', initials: 'KM', role: t('r3') },
  ];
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
        [t('partners'), '/design-partners'],
        [t('contact'), '/contact'],
        [t('blog'), '/blog'],
        [t('careers'), '/careers'],
      ],
    },
    {
      t: t('trust'),
      l: [
        [t('security'), '/security'],
        [t('privacy'), '/privacy'],
        [t('dpa'), '/data-processing'],
        [t('a11y'), '/accessibility'],
      ],
    },
    {
      t: t('help'),
      l: [
        [t('helpc'), '/help'],
        [t('getting'), '/help'],
        [t('excel'), '/help'],
      ],
    },
  ];
  const legal = [
    [t('privacy'), '/privacy'],
    [t('terms'), '/terms'],
    [t('status'), '/status'],
  ];

  return (
    <>
      <section
        data-dark=""
        aria-labelledby="f-close"
        className="bg-ink py-16 text-white lg:py-[120px]"
      >
        <Container className="flex flex-col gap-6">
          <h2
            id="f-close"
            className="t-display m-0 max-w-[960px] text-[40px] lg:text-[72px] lg:leading-[1.04]"
          >
            {title ?? t('close')}
          </h2>
          <p className="t-body m-0 max-w-[620px] text-base text-on-dark lg:text-[17px]">
            {t('lead')}
          </p>
          <ul
            role="list"
            aria-label={t('founders')}
            className="m-0 flex list-none flex-col gap-4 p-0 sm:flex-row sm:flex-wrap sm:gap-x-8"
          >
            {founders.map((p) => (
              <li key={p.name} className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex size-10 flex-none items-center justify-center rounded-full bg-lime text-sm font-bold text-ink"
                >
                  {p.initials}
                </span>
                <span className="flex flex-col gap-0.5">
                  <strong
                    lang="en"
                    dir="ltr"
                    className="text-start text-[15px] font-semibold text-white"
                  >
                    {p.name}
                  </strong>
                  <span className="text-[13px] text-on-dark">{p.role}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2.5">
            <Button href={links.signUp} variant="lime" block className="w-full sm:w-auto">
              {t('start')}
            </Button>
            <Button href={links.whatsapp} variant="line-dark" block className="w-full sm:w-auto">
              {t('chat')}
            </Button>
          </div>
        </Container>
      </section>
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
            <div className="grid flex-[2_1_520px] grid-cols-2 gap-6 lg:grid-cols-4">
              {cols.map((c, ci) => (
                <nav
                  key={c.t}
                  aria-labelledby={`f-col-${ci}`}
                  className="flex flex-col gap-0.5 text-sm"
                >
                  <h2 id={`f-col-${ci}`} className="m-0 mb-1.5 text-sm font-semibold">
                    {c.t}
                  </h2>
                  <ul role="list" className="m-0 list-none p-0">
                    {c.l.map(([label, href]) => (
                      <li key={label}>
                        <Link
                          href={href!}
                          className="flex min-h-8 items-center self-start text-ink-2 no-underline hover:text-ink hover:underline"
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
            <span lang="en" dir="ltr">
              © 2026 CoconutOS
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
                  className="flex min-h-8 items-center text-muted-2 underline"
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
