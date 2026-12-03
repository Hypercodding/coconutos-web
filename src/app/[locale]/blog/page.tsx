import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { initPage, metadataFor, type LocaleParams } from '@/lib/page';
import { Breadcrumbs } from '@/lib/breadcrumbs';
import { sanityFetch } from '@/lib/sanity/client';
import { postsQuery, type PostCard } from '@/lib/sanity/queries';
import { imageSize, urlFor } from '@/lib/sanity/image';
import { getFormStrings } from '@/lib/formStrings';
import { PageShell } from '@/components/layout/PageShell';
import { NewsletterForm } from '@/components/forms/NewsletterForm';
import { PageHero } from '@/components/sections/PageHero';
import { Section } from '@/components/ui/Section';

// ISR: the list refreshes at most hourly, or immediately via /api/revalidate.
export const revalidate = 3600;
export const generateMetadata = metadataFor('blog', 'Blog');

const fmtDate = (iso: string) =>
  new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(
    new Date(iso),
  );

export default async function BlogIndex({ params }: LocaleParams) {
  const { locale, cl } = await initPage(params, 'blog');
  const t = await getTranslations({ locale: cl, namespace: 'Blog' });
  const posts = await sanityFetch<PostCard[]>(postsQuery, {}, []);
  return (
    <PageShell locale={locale} contentLang={cl}>
      <Breadcrumbs locale={locale} trail={[{ name: t('meta.title'), path: '/blog' }]} />
      <PageHero eyebrow={t('eyebrow')} title={t('h1')} lead={t('lead')} />
      <Section
        space="top-none"
        labelledBy="b-list"
        inner="flex flex-col gap-8"
        className="pt-10 lg:pt-14"
      >
        <h2 id="b-list" className="sr-only">
          {t('meta.title')}
        </h2>
        {posts.length === 0 ? (
          <div className="flex max-w-[640px] flex-col gap-5">
            <h3 id="b-notify" className="t-h3 m-0 text-h3">
              {t('notify.h2')}
            </h3>
            <p className="t-body m-0 text-body text-ink-2">{t('empty')}</p>
            <NewsletterForm
              locale={cl}
              labelledBy="b-notify"
              strings={{
                ...(await getFormStrings(cl)),
                email: t('notify.email'),
                submit: t('notify.submit'),
                success: t('notify.success'),
              }}
            />
          </div>
        ) : (
          <ul
            role="list"
            className="m-0 grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-2 lg:grid-cols-3"
          >
            {posts.map((p) => (
              <li key={p._id}>
                <article className="relative flex h-full flex-col gap-3 rounded-2xl border border-line bg-paper p-5 hover:border-line-3">
                  {p.mainImage?.asset ? (
                    <Image
                      src={urlFor(p.mainImage).width(720).url()}
                      alt=""
                      {...imageSize(p.mainImage)}
                      sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
                      className="aspect-[16/9] h-auto w-full rounded-lg object-cover"
                    />
                  ) : null}
                  <h3 className="m-0 text-xl font-semibold">
                    <Link
                      href={`/blog/${p.slug}`}
                      className="text-ink no-underline after:absolute after:inset-0 hover:underline"
                    >
                      {p.title}
                    </Link>
                  </h3>
                  {p.excerpt ? (
                    <p className="t-body m-0 text-[15px] text-ink-2">{p.excerpt}</p>
                  ) : null}
                  <p className="m-0 mt-auto font-mono text-[13px] text-muted">
                    <time dateTime={p.publishedAt}>{fmtDate(p.publishedAt)}</time>
                    {p.author?.name ? ` · ${p.author.name}` : ''}
                  </p>
                </article>
              </li>
            ))}
          </ul>
        )}
      </Section>
    </PageShell>
  );
}
