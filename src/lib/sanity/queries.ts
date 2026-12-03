import { groq } from 'next-sanity';

export type SanityImage = {
  asset?: { _ref: string };
  alt?: string;
  decorative?: boolean;
  caption?: string;
  hotspot?: unknown;
  crop?: unknown;
};
export type PostCard = {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  publishedAt: string;
  mainImage?: SanityImage;
  author?: { name: string };
};
export type Post = PostCard & {
  _updatedAt: string;
  body?: unknown[];
  categories?: { title: string; slug: string }[];
  seo?: { title?: string; description?: string; ogImage?: SanityImage; noindex?: boolean };
};

const card = `_id, title, "slug": slug.current, excerpt, publishedAt, mainImage, author->{name}`;

export const postsQuery = groq`*[_type == "post" && defined(slug.current) && publishedAt <= now()] | order(publishedAt desc) [0...50] { ${card} }`;
export const postQuery = groq`*[_type == "post" && slug.current == $slug][0] { ${card}, _updatedAt, body, categories[]->{title, "slug": slug.current}, seo }`;
export const slugsQuery = groq`*[_type == "post" && defined(slug.current) && publishedAt <= now() && seo.noindex != true] { "slug": slug.current, _updatedAt }`;
/** Published post count: Blog stays out of the navigation while it is 0. */
export const postCountQuery = groq`count(*[_type == "post" && defined(slug.current) && publishedAt <= now()])`;
