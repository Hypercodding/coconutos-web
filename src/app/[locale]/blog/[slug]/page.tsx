import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { contentLocale } from '@/i18n/pages';
import { Breadcrumbs } from '@/lib/breadcrumbs';
import { articleLd, JsonLd } from '@/lib/jsonld';
import { sanityFetch } from '@/lib/sanity/client';
import { postQuery, slugsQuery, type Post } from '@/lib/sanity/queries';
import { urlFor } from '@/lib/sanity/image';
import { absoluteUrl, buildMetadata, localePath } from '@/lib/seo';
import { PageShell } from '@/components/layout/PageShell';
import { PostBody, SanityFigure } from '@/components/blog/PostBody';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Icon } from '@/components/ui/Icon';

type Params = { params: Promise<{ locale: string; slug: string }> };

export const revalidate = 3600;
// Posts published after the build are rendered on first request, then cached (ISR).
export const dynamicParams = true;

export async function generateStaticParams() {
  const slugs = await sanityFetch<{ slug: string }[]>(slugsQuery, {}, []);
  return slugs.map((s) => ({ locale: 'en', slug: s.slug }));
}

const getPost = (slug: string) => sanityFetch<Post | null>(postQuery, { slug }, null);

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = await getPost(slug);
  if (!post) return { robots: { index: false } };
  const title = post.seo?.title || post.title;
  const description = post.seo?.description || post.excerpt || '';
  const og = post.seo?.ogImage?.asset ? post.seo.ogImage : post.mainImage;
  return buildMetadata({
    locale,
    title,
    description,
    path: `/blog/${slug}`,
    translated: ['en'],
    noindex: Boolean(post.seo?.noindex),
    ogType: 'article',
    images: og?.asset ? [urlFor(og).width(1200).height(630).fit('crop').url()] : undefined,
  });
}

export default async function PostPage({ params }: Params) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const cl = contentLocale('blog', locale);
  const post = await getPost(slug);
  if (!post) notFound();
  const t = await getTranslations({ locale: cl, namespace: 'Blog' });
  const url = absoluteUrl(localePath('en', `/blog/${slug}`));
  const date = new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(post.publishedAt));

  return (
    <PageShell locale={locale} contentLang={cl}>
      <Breadcrumbs
        locale={locale}
        trail={[
          { name: t('meta.title'), path: '/blog' },
          { name: post.title, path: `/blog/${slug}` },
        ]}
      />
      <JsonLd
        data={articleLd({
          title: post.title,
          description: post.seo?.description || post.excerpt,
          url,
          image: post.mainImage?.asset
            ? urlFor(post.mainImage).width(1200).url()
            : absoluteUrl('/opengraph-image'),
          datePublished: post.publishedAt,
          dateModified: post._updatedAt,
          author: post.author
            ? {
                name: post.author.name,
                url: post.author.slug ? absoluteUrl(`/blog/author/${post.author.slug}`) : undefined,
                jobTitle: post.author.role,
                sameAs: post.author.links,
              }
            : undefined,
        })}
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
          <Eyebrow>{t('eyebrow')}</Eyebrow>
          <h1 id="h1" className="t-h1 mt-4 mb-5 text-h1">
            {post.title}
          </h1>
          <p className="m-0 font-mono text-[13px] text-muted">
            {t('published')} <time dateTime={post.publishedAt}>{date}</time>
            {post.author?.name ? (
              <>
                {` · ${t('by')} `}
                {post.author.slug ? (
                  <Link href={`/blog/author/${post.author.slug}`} rel="author" className="underline">
                    {post.author.name}
                  </Link>
                ) : (
                  post.author.name
                )}
                {post.author.role ? `, ${post.author.role}` : ''}
              </>
            ) : null}
          </p>
          {post.mainImage ? <SanityFigure value={post.mainImage} priority /> : null}
          {post.body ? <PostBody value={post.body} /> : null}
        </Container>
      </article>
    </PageShell>
  );
}
