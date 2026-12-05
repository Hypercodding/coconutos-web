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
  author?: Author;
};
export type Author = {
  name: string;
  slug?: string;
  role?: string;
  bio?: string;
  links?: string[];
  image?: SanityImage;
};
export type Post = PostCard & {
  _updatedAt: string;
  body?: unknown[];
  categories?: { title: string; slug: string }[];
  seo?: { title?: string; description?: string; ogImage?: SanityImage; noindex?: boolean };
};

const card = `_id, title, "slug": slug.current, excerpt, publishedAt, mainImage, author->{name, "slug": slug.current, role, bio, links, image}`;

export const postsQuery = groq`*[_type == "post" && defined(slug.current) && publishedAt <= now()] | order(publishedAt desc) [0...50] { ${card} }`;
export const postQuery = groq`*[_type == "post" && slug.current == $slug][0] { ${card}, _updatedAt, body, categories[]->{title, "slug": slug.current}, seo }`;
export const slugsQuery = groq`*[_type == "post" && defined(slug.current) && publishedAt <= now() && seo.noindex != true] { "slug": slug.current, _updatedAt }`;
/** Published post count: Blog stays out of the navigation while it is 0. */
export const postCountQuery = groq`count(*[_type == "post" && defined(slug.current) && publishedAt <= now()])`;

export const authorQuery = groq`*[_type == "author" && slug.current == $slug][0] { name, "slug": slug.current, role, bio, links, image, "posts": *[_type == "post" && references(^._id) && defined(slug.current) && publishedAt <= now()] | order(publishedAt desc) { ${card} } }`;
export const authorSlugsQuery = groq`*[_type == "author" && defined(slug.current) && count(*[_type == "post" && references(^._id) && publishedAt <= now()]) > 0] { "slug": slug.current, _updatedAt }`;
