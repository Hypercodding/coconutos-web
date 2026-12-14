# Coconut OS marketing site

The public site for Coconut OS: home, product pages, pricing, security, design partners, contact, accessibility and a Sanity-powered blog, in English, Arabic, Urdu, Spanish and French.

## Stack

- **Next.js 15** (App Router, React 19, TypeScript strict), static generation with ISR for the blog. Hosting assumption: **Vercel**.
- **Tailwind CSS v4**: design tokens live in `@theme` in `src/app/globals.css`. Use logical properties only (`ps-`, `me-`, `start-`, `border-s`, …) so RTL works without special cases.
- **next-intl 4**: `/[locale]` routes. English has no prefix (`/pricing`); the others do (`/ar/pricing`). Locale detection and redirects happen only at `/`.
- **Radix UI** primitives (dialog, dropdown menu, accordion, tabs, radio group) and **Motion** (`LazyMotion` + `m`). Reduced motion is respected, and the hero never starts hidden.
- **next/font**: IBM Plex Sans, IBM Plex Mono, IBM Plex Sans Arabic (ar/ur only), Noto Nastaliq Urdu (ur only). All self-hosted.
- **Forms**: react-hook-form + zod on the client, the same zod schema in a Server Action, a honeypot, per-IP rate limiting, and one `sendLead()` that sends through **Resend**.
- **Blog**: Sanity (next-sanity, GROQ, `@portabletext/react`), with the Studio embedded at `/studio`.
- **Analytics**: GA4 through `@next/third-parties` with **Consent Mode v2** (everything denied by default) and a cookie consent dialog.
- **Quality**: ESLint (next + jsx-a11y), Prettier, and Playwright + axe-core.

## Scripts

| Command                             | What it does                                                                                                                                                                              |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm dev`                          | Dev server on http://localhost:3000                                                                                                                                                       |
| `pnpm build` / `pnpm start`         | Production build, then serve it                                                                                                                                                           |
| `pnpm lint`                         | ESLint, including jsx-a11y                                                                                                                                                                |
| `pnpm typecheck`                    | `tsc --noEmit`                                                                                                                                                                            |
| `pnpm format` / `pnpm format:check` | Prettier                                                                                                                                                                                  |
| `pnpm test:e2e`                     | Playwright against the production build (run `pnpm build` first; it starts `pnpm start --port 3200` with `LEADS_DRY_RUN=1`). Set `E2E_BASE_URL` to test a server that is already running. |
| `pnpm shots`                        | Full-page screenshots of Home, Pricing (en, ar) and Contact at 1440 and 390 px into `_shots/`. Needs a running server; set `SHOTS_BASE_URL` (default `http://localhost:3000`).            |

Playwright uses the browsers in `PLAYWRIGHT_BROWSERS_PATH`. To point it at a specific Chromium binary, set `PLAYWRIGHT_CHROMIUM_PATH`.

## Folder structure

```
messages/            UI copy, one JSON file per locale (en is the source of truth)
public/              icons, web manifest
sanity/              Sanity env + schemas (post, author, category, seo, accessibleImage)
sanity.config.ts     Studio config (basePath /studio)
scripts/shots.mjs    screenshot script
tests/               Playwright + axe end-to-end tests
src/
  app/
    [locale]/        every page; layout.tsx holds <html lang dir>, header, consent, JSON-LD
      [placeholder]/ "coming soon" pages (privacy, terms, …), noindex
      blog/          blog index + [slug]
    actions/         Server Actions (leads)
    api/revalidate/  Sanity webhook → on-demand ISR
    studio/          embedded Sanity Studio (noindex, client-only)
    sitemap.ts, robots.ts, not-found.tsx
  components/
    ui/              primitives: Button, Container, Section, Heading, Card, Field, Accordion, Tabs, Icon…
    layout/          SiteHeader, SiteFooter, PageShell
    sections/        page sections (PageHero, FeatureGrid, Steps, home/, pricing/…)
    mock/            product-screen illustrations (chat, quote, inbox, portal)
    forms/           ContactForm, PartnerForm, shared useLeadForm + ErrorSummary
    consent/         ConsentBanner, CookieSettingsButton
    blog/            Portable Text rendering
  content/           non-copy data (prices, plan matrix)
  i18n/              routing, navigation, request config, pages map (which pages are translated)
  lib/               seo, JSON-LD, fonts, site links, leads, analytics, sanity client
  middleware.ts      locale detection only at "/"
```

## Adding a page

1. Add the page to `pages` in `src/i18n/pages.ts` with its path and the locales its body is translated into (usually `['en']` to start).
2. Add a namespace for its copy to `messages/en.json`, including `meta.title` and `meta.description`.
3. Create `src/app/[locale]/<path>/page.tsx`:

   ```tsx
   export const generateMetadata = metadataFor('mypage', 'MyPage');

   export default async function Page({ params }: LocaleParams) {
     const { locale, cl } = await initPage(params, 'mypage');
     const t = await getTranslations({ locale: cl, namespace: 'MyPage' });
     return (
       <PageShell locale={locale} contentLang={cl} closing={t('closing')}>
         <Breadcrumbs locale={locale} trail={[{ name: t('meta.title'), path: '/mypage' }]} />
         <PageHero eyebrow={t('eyebrow')} title={t('h1')} lead={t('lead')} />…
       </PageShell>
     );
   }
   ```

   `initPage` enables static rendering. `cl` is the content locale: English when the page is not translated yet.

4. Link it from `src/components/layout/nav-config.ts` if it belongs in the header or footer.
5. Add the route to `ROUTES` in `tests/site.spec.ts`.

Keep one `h1` per page, give each section an `aria-labelledby` heading, and put every string in `messages/`.

## Adding or finishing a translation

- **Nav, footer, consent dialog and 404** are translated in all five locales.
- **Page bodies** are translated only where `pages` in `src/i18n/pages.ts` says so. Today that is only Pricing, in `ar` and `es`.

To translate a page into a locale:

1. Copy its namespace from `messages/en.json` into `messages/<locale>.json` and translate it. Keep the same keys.
2. Add the locale to that page's `translated` list in `src/i18n/pages.ts`.

That one change makes the page:

- render in that language;
- become indexable;
- appear in `sitemap.xml`;
- get hreflang alternates.

Until then, the page renders in English with `lang="en"` on `<main>`, is `noindex`, and its canonical points at the English URL.

To add a new locale:

1. Add it to `locales` in `src/i18n/routing.ts`, and add it to `rtlLocales` if it is RTL.
2. Add `messages/<locale>.json` with at least the common namespaces (Nav, Footer, Languages, Consent, NotFound, Site).
3. Add the language's native name to `Languages`.
4. If it needs its own script font, add the font in `src/lib/fonts.ts`.

Arabic and Urdu copy, including the consent and 404 strings, should be reviewed by a native speaker before launch.

## Environment variables

All are optional. See `.env.example` for the full annotated list. Set them on Vercel per environment.

| Variable                                                      | Purpose                                                    | Default                                   |
| ------------------------------------------------------------- | ---------------------------------------------------------- | ----------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`                                        | Origin for canonical, hreflang, sitemap and OG URLs        | `https://coconutos.app`                   |
| `NEXT_PUBLIC_APP_URL`                                         | App origin; Sign in links to `<APP_URL>/sign-in`           | unset: Sign in is hidden                  |
| `NEXT_PUBLIC_SIGNUP_URL`                                      | Start free target                                          | `/contact`                                |
| `NEXT_PUBLIC_WHATSAPP_URL`                                    | "Chat with us on WhatsApp" target (e.g. `https://wa.me/…`) | `/contact`                                |
| `NEXT_PUBLIC_BOOKING_URL`                                     | "Pick a time" target                                       | `/contact#write`                          |
| `RESEND_API_KEY`                                              | Sends leads by email                                       | unset: dev logs; prod errors              |
| `LEADS_TO_EMAIL`                                              | Lead recipient                                             | `hello@coconutos.app`                     |
| `LEADS_FROM_EMAIL`                                            | Sender (verified Resend domain)                            | `Coconut OS website <leads@coconutos.app>` |
| `LEADS_DRY_RUN`                                               | `1` = log instead of send, even in production (tests only) | unset                                     |
| `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET` | Blog content source                                        | unset: empty blog / `production`          |
| `SANITY_API_READ_TOKEN`                                       | Read token for private datasets                            | unset                                     |
| `SANITY_REVALIDATE_SECRET`                                    | Secret for the Sanity webhook to `/api/revalidate`         | unset: the webhook returns 500            |
| `NEXT_PUBLIC_GA_ID`                                           | GA4 measurement ID; enables GA and the consent dialog      | unset: no analytics                       |

`NEXT_PUBLIC_*` values are inlined at build time, so redeploy after changing them.

## Content the founders supply

These live in code, not in `messages/*.json`, because they are facts rather than copy.

- **Founder photos.** Add square photos, at least 400×400 px, as `public/founders/tahir.jpg`, `public/founders/muhammad.jpg` and `public/founders/khaleeq.jpg`. Then set `photo: '/founders/<name>.jpg'` on each entry in `src/content/founders.ts`. Without a photo the row shows initials.
- **Design-partner places.** `PARTNER_PLACES_LEFT` in `src/content/partners.ts` is `null`, which hides the counter. Set it to a real number (for example `12`) to show "12 of 20 places left".
- **Legal pages.** `/privacy` and `/terms` are drafts marked "Draft – pending legal review" and stay `noindex`. The governing-law clause in Terms is a marked TODO. Have them reviewed, then remove the draft note and `noindex` in `src/app/[locale]/privacy/page.tsx` and `terms/page.tsx`.
- **Sign in.** Set `NEXT_PUBLIC_APP_URL` once the app is live; until then Sign in is hidden.

## Integrations

### Leads

`src/lib/leads/sendLead.ts` is the only place that delivers leads. Both forms go through `src/app/actions/leads.ts`, which:

1. validates on the server;
2. drops honeypot submissions silently;
3. rate-limits to 5 submissions per IP per 10 minutes.

The rate limiter is in memory, so on Vercel it only protects a single warm instance. Move it to Upstash Redis (`@upstash/ratelimit`) before relying on it.

### Blog and Sanity

1. Create a Sanity project and set `NEXT_PUBLIC_SANITY_PROJECT_ID`.
2. Add your site origin and `http://localhost:3000` to the project's CORS origins, with credentials allowed.
3. Open `/studio` to write posts.
4. Create a webhook in Sanity that POSTs to `https://<site>/api/revalidate`, filtered to `_type in ["post","author","category"]`, with the projection `{_type, "slug": slug.current}` and the secret from `SANITY_REVALIDATE_SECRET`.

Pages also revalidate every hour on their own.

Posts are English only for now (`/blog/<slug>`). Each post has SEO fields (title, description, OG image, noindex), and image alt text is required unless the image is marked decorative.

### Analytics and consent

When `NEXT_PUBLIC_GA_ID` is set:

- An inline script in `<head>` sets Consent Mode v2 defaults to `denied` for `ad_storage`, `analytics_storage`, `ad_user_data` and `ad_personalization`, and re-applies a stored choice.
- GA loads after hydration via `@next/third-parties`.
- A non-modal consent dialog offers Accept all, Reject all and Settings with equal prominence. The choice is stored for 180 days in the `coconut_consent` cookie.

"Cookie settings" in the footer reopens the dialog at any time.

To send events, use `track(event, params)` from `src/lib/analytics/track.ts`. The contact and design-partner forms already fire `generate_lead` on success.
