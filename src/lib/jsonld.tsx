import { CONTACT_EMAIL, links, SITE_NAME, SITE_URL, SOCIAL_LINKS } from './site';
import { absoluteUrl, localePath } from './seo';

type Json = Record<string, unknown>;

export function JsonLd({ data }: { data: Json | Json[] }) {
  // Escape "<" so content can never close the script element.
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const LANGUAGES = ['English', 'Arabic', 'Urdu', 'Spanish', 'French'];

export function organizationLd(
  founders: { name: string; role: string; links?: readonly string[]; photo?: string }[],
  description: string,
): Json {
  const whatsapp = links.whatsapp.startsWith('http') ? links.whatsapp : undefined;
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE_NAME,
    alternateName: ['Coconut OS', 'Coconut OS app'],
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/icon-512.png`,
      width: 512,
      height: 512,
    },
    description,
    email: CONTACT_EMAIL,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: CONTACT_EMAIL,
        url: whatsapp ?? `${SITE_URL}/contact`,
        availableLanguage: LANGUAGES,
      },
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: 'support@coconutos.app',
        availableLanguage: LANGUAGES,
      },
    ],
    ...(SOCIAL_LINKS.length ? { sameAs: SOCIAL_LINKS } : {}),
    founder: founders.map((f) => ({
      '@type': 'Person',
      name: f.name,
      jobTitle: f.role,
      url: `${SITE_URL}/about#founders`,
      ...(f.photo ? { image: `${SITE_URL}${f.photo}` } : {}),
      ...(f.links?.length ? { sameAs: f.links } : {}),
    })),
  };
}

export function websiteLd(locale: string): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: locale,
    publisher: { '@id': ORG_ID },
  };
}

export function breadcrumbLd(locale: string, items: { name: string; path: string }[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: absoluteUrl(localePath(locale, it.path)),
    })),
  };
}

export function faqLd(items: { q: string; a: string }[], locale: string): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: locale,
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a },
    })),
  };
}

export function softwareLd(opts: {
  description: string;
  url: string;
  offers: { name: string; price: string; currency: string; description: string }[];
  /** What a price is for, e.g. "per person per month". */
  unitText?: string;
}): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: SITE_NAME,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web, iOS, Android',
    description: opts.description,
    url: opts.url,
    publisher: { '@id': ORG_ID },
    offers: opts.offers.map((o) => ({
      '@type': 'Offer',
      name: o.name,
      price: o.price,
      priceCurrency: o.currency,
      description: o.description,
      url: opts.url,
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: o.price,
        priceCurrency: o.currency,
        unitText: opts.unitText ?? 'per person per month',
        referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' },
      },
    })),
  };
}

export function articleLd(a: {
  title: string;
  description?: string;
  url: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
  author?: { name: string; url?: string; jobTitle?: string; sameAs?: string[] };
}): Json {
  // Sanity's _updatedAt can be earlier than a publishedAt set by hand; modified is never before published.
  const modified =
    a.dateModified && a.datePublished && Date.parse(a.dateModified) < Date.parse(a.datePublished)
      ? a.datePublished
      : (a.dateModified ?? a.datePublished);
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.description,
    url: a.url,
    mainEntityOfPage: a.url,
    ...(a.image ? { image: [a.image] } : {}),
    datePublished: a.datePublished,
    dateModified: modified,
    author: a.author
      ? {
          '@type': 'Person',
          name: a.author.name,
          ...(a.author.url ? { url: a.author.url } : {}),
          ...(a.author.jobTitle ? { jobTitle: a.author.jobTitle } : {}),
          ...(a.author.sameAs?.length ? { sameAs: a.author.sameAs } : {}),
          worksFor: { '@id': ORG_ID },
        }
      : { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    inLanguage: 'en',
  };
}
