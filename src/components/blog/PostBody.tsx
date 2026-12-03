import { PortableText, type PortableTextComponents } from '@portabletext/react';
import Image from 'next/image';
import type { SanityImage } from '@/lib/sanity/queries';
import { imageSize, urlFor } from '@/lib/sanity/image';

export function SanityFigure({ value, priority }: { value: SanityImage; priority?: boolean }) {
  if (!value?.asset) return null;
  const { width, height } = imageSize(value);
  return (
    <figure className="m-0 my-8 flex flex-col gap-2">
      <Image
        src={urlFor(value).url()}
        alt={value.decorative ? '' : (value.alt ?? '')}
        width={width}
        height={height}
        priority={priority}
        sizes="(min-width: 1024px) 720px, 100vw"
        className="h-auto w-full rounded-xl border border-line"
      />
      {value.caption ? (
        <figcaption className="text-sm text-muted">{value.caption}</figcaption>
      ) : null}
    </figure>
  );
}

/**
 * Portable Text with accessible output: body headings start at h2 (the title is the only h1),
 * links are real anchors (external ones say so), images require alt text in the schema.
 */
const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className="t-body my-5 text-[17px] text-ink-2">{children}</p>,
    h2: ({ children }) => (
      <h2 className="t-h2 mt-12 mb-4 text-[clamp(1.5rem,1.333rem+0.741vw,2rem)]">{children}</h2>
    ),
    h3: ({ children }) => <h3 className="mt-10 mb-3 text-[22px] font-semibold">{children}</h3>,
    h4: ({ children }) => <h4 className="mt-8 mb-2 text-lg font-semibold">{children}</h4>,
    blockquote: ({ children }) => (
      <blockquote className="t-body my-6 border-s-4 border-lime ps-5 text-lg text-ink">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="t-body my-5 list-disc ps-6 text-[17px] text-ink-2">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="t-body my-5 list-decimal ps-6 text-[17px] text-ink-2">{children}</ol>
    ),
  },
  marks: {
    link: ({ value, children }) => {
      const href = String((value as { href?: string })?.href ?? '#');
      const external = /^https?:\/\//.test(href);
      return (
        <a
          href={href}
          className="font-medium text-olive underline"
          {...(external ? { rel: 'noopener noreferrer' } : {})}
        >
          {children}
        </a>
      );
    },
  },
  types: {
    accessibleImage: ({ value }) => <SanityFigure value={value as SanityImage} />,
    image: ({ value }) => <SanityFigure value={value as SanityImage} />,
  },
};

export function PostBody({ value }: { value: unknown[] }) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return <PortableText value={value as any} components={components} />;
}
