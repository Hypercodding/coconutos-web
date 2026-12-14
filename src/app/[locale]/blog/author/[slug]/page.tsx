import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { contentLocale } from '@/i18n/pages';
import { Breadcrumbs } from '@/lib/breadcrumbs';
import { JsonLd, ORG_ID } from '@/lib/jsonld';
import { sanityFetch } from '@/lib/sanity/client';
import { authorQuery, authorSlugsQuery, type Author, type PostCard } from '@/lib/sanity/queries';
import { urlFor } from '@/lib/sanity/image';
import { FOUNDERS } from '@/content/founders';
import { absoluteUrl, buildMetadata } from '@/lib/seo';
import { PageShell } from '@/components/layout/PageShell';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Icon } from '@/components/ui/Icon';

type Params = { params: Promise<{ locale: string; slug: string }> };
type AuthorPage = Author & { posts: PostCard[] };

export const revalidate = 3600;
export const dynamicParams = true;

export async function generateStaticParams() {
  const slugs = await sanityFetch<{ slug: string }[]>(authorSlugsQuery, {}, []);
  return slugs.map((s) => ({ locale: 'en', slug: s.slug }));
}

const getAuthor = (slug: string) => sanityFetch<AuthorPage | null>(authorQuery, { slug }, null);

/** Readable label for a profile link: "LinkedIn", "X", "GitHub", else the host name. */
function linkLabel(href: string) {
  try {
    const host = new URL(href).hostname.replace(/^www\./, '');
    if (host.endsWith('linkedin.com')) return 'LinkedIn';
    if (host === 'x.com' || host === 'twitter.com') return 'X';
    if (host === 'github.com') return 'GitHub';
    return host;
  } catch {
    return href;
  }
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params;
  const a = await getAuthor(slug);
  if (!a || a.posts.length === 0) return { robots: { index: false } };
  const t = await getTranslations({ locale: contentLocale('blog', locale), namespace: 'Blog' });
  return buildMetadata({
    locale,
    title: `${a.name}${a.role ? `, ${a.role}` : ''}`,
    description: a.bio || t('author.description', { name: a.name }),
    path: `/blog/author/${slug}`,
    translated: ['en'],
    ogType: 'website',
  });
}

const fmtDate = (iso: string) =>
  new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(
    new Date(iso),
  );

export default async function AuthorPage({ params }: Params) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const cl = contentLocale('blog', locale);
  const a = await getAuthor(slug);
  if (!a || a.posts.length === 0) notFound();
  const t = await getTranslations({ locale: cl, namespace: 'Blog' });
  const url = absoluteUrl(`/blog/author/${slug}`);

  // The Sanity photo wins; otherwise the founder photo from content/founders.ts, matched by name.
  const founder = FOUNDERS.find((f) => f.name === a.name || f.name.split(' ').includes(a.name));
  const photo = a.image?.asset
    ? { src: urlFor(a.image).width(192).height(192).fit('crop').url(), ld: urlFor(a.image).width(400).url() }
    : founder?.photo
      ? { src: founder.photo, ld: absoluteUrl(founder.photo) }
      : null;

  return (
    <PageShell locale={locale} contentLang="en">
      <Breadcrumbs
        locale={locale}
        trail={[
          { name: t('meta.title'), path: '/blog' },
          { name: a.name, path: `/blog/author/${slug}` },
        ]}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          url,
          mainEntity: {
            '@type': 'Person',
            '@id': `${url}#person`,
            name: a.name,
            url,
            ...(a.role ? { jobTitle: a.role } : {}),
            ...(a.bio ? { description: a.bio } : {}),
            ...(photo ? { image: photo.ld } : {}),
            ...(a.links?.length ? { sameAs: a.links } : {}),
            worksFor: { '@id': ORG_ID },
          },
        }}
      />
      <article aria-labelledby="h1" className="pt-9 pb-14 lg:pt-[72px] lg:pb-[104px]">
        <Container className="max-w-[860px]">
          <Link
            href="/blog"
            className="mb-6 inline-flex min-h-11 items-center gap-2 text-[15px] font-medium text-olive"
          >
            <Icon name="back" size={16} />
            {t('back')}
          </Link>
          <Eyebrow>{t('author.eyebrow')}</Eyebrow>
          <div className="mt-4 mb-8 flex items-center gap-5">
            {photo ? (
              <Image
                src={photo.src}
                alt=""
                width={96}
                height={96}
                className="size-24 flex-none rounded-full object-cover"
              />
            ) : null}
            <div>
              <h1 id="h1" className="t-h1 m-0 text-h1">
                {a.name}
              </h1>
              {a.role ? <p className="m-0 mt-1 text-lg text-ink-2">{a.role}, Coconut OS</p> : null}
            </div>
          </div>
          {a.bio ? <p className="t-body m-0 mb-6 max-w-[640px] text-body text-ink-2">{a.bio}</p> : null}
          {a.links?.length ? (
            <ul role="list" aria-label={t('author.links')} className="m-0 mb-10 flex list-none flex-wrap gap-2 p-0">
              {a.links.map((href) => (
                <li key={href}>
                  <a
                    href={href}
                    rel="me noopener"
                    className="inline-flex min-h-11 items-center rounded-full border border-line-3 px-4 text-[15px] font-medium text-ink"
                  >
                    {linkLabel(href)}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
          <h2 className="t-h3 m-0 mb-4 text-h3">{t('author.posts', { name: a.name })}</h2>
          <ul role="list" className="m-0 flex list-none flex-col gap-4 p-0">
            {a.posts.map((p) => (
              <li key={p._id} className="border-t border-line pt-4">
                <Link href={`/blog/${p.slug}`} className="text-xl font-semibold text-ink">
                  {p.title}
                </Link>
                {p.excerpt ? <p className="t-body m-0 mt-1 text-[15px] text-ink-2">{p.excerpt}</p> : null}
                <p className="m-0 mt-1 font-mono text-[13px] text-muted">
                  <time dateTime={p.publishedAt}>{fmtDate(p.publishedAt)}</time>
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </article>
    </PageShell>
  );
}
