import { getRequestConfig } from 'next-intl/server';
import { hasLocale } from 'next-intl';
import { routing } from './routing';
import home from '../../messages/pages/home.json';
import how from '../../messages/pages/how.json';
import whatsapp from '../../messages/pages/whatsapp.json';
import portal from '../../messages/pages/portal.json';
import pricing from '../../messages/pages/pricing.json';
import security from '../../messages/pages/security.json';
import partners from '../../messages/pages/partners.json';
import contact from '../../messages/pages/contact.json';
import a11y from '../../messages/pages/a11y.json';
import showcase from '../../messages/pages/showcase.json';

type Messages = { [key: string]: string | Messages | unknown };

/** Locale messages over English: a key that is not translated yet shows in English, never as a key path. */
function withFallback(base: Messages, over: Messages): Messages {
  const out: Messages = { ...base };
  for (const [k, v] of Object.entries(over)) {
    const b = base[k];
    out[k] =
      v &&
      typeof v === 'object' &&
      !Array.isArray(v) &&
      b &&
      typeof b === 'object' &&
      !Array.isArray(b)
        ? withFallback(b as Messages, v as Messages)
        : v;
  }
  return out;
}

/**
 * Page copy for the v2 pages lives in messages/pages/<page>.json, one file per page holding every
 * locale ({ en: {...}, ar: {...}, ... }), under its own namespace (HomeV2, HowV2, ...).
 */
const pageFiles: Record<string, Record<string, Messages>> = {
  HomeV2: home,
  HowV2: how,
  WhatsAppV2: whatsapp,
  PortalV2: portal,
  PricingV2: pricing,
  SecurityV2: security,
  PartnersV2: partners,
  ContactV2: contact,
  A11yV2: a11y,
  ShowcaseV2: showcase,
};

function pageMessages(locale: string): Messages {
  const out: Messages = {};
  for (const [ns, file] of Object.entries(pageFiles)) {
    out[ns] =
      locale === routing.defaultLocale ? file.en : withFallback(file.en ?? {}, file[locale] ?? {});
  }
  return out;
}

export default getRequestConfig(async ({ requestLocale, locale: explicit }) => {
  const requested = explicit ?? (await requestLocale);
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  const own = (await import(`../../messages/${locale}.json`)).default as Messages;
  const messages =
    locale === routing.defaultLocale
      ? own
      : withFallback((await import('../../messages/en.json')).default as Messages, own);
  return { locale, messages: { ...messages, ...pageMessages(locale) }, timeZone: 'UTC' };
});
