import { getLocale, getTranslations } from 'next-intl/server';
import { links } from '@/lib/site';
import { locales } from '@/i18n/routing';
import { HeaderClient, type HeaderStrings } from './HeaderClient';
import { productNav, topNav } from './nav-config';

/** Server wrapper: resolves translated strings and hands them to the interactive header. */
export async function SiteHeader() {
  const locale = await getLocale();
  const t = await getTranslations('Nav');
  const names = await getTranslations('Languages');
  const strings: HeaderStrings = {
    skip: t('skip'),
    home: t('home'),
    product: t('product'),
    productPages: t('productPages'),
    signin: t('signin'),
    start: t('start'),
    startShort: t('startShort'),
    openMenu: t('openMenu'),
    closeMenu: t('closeMenu'),
    language: t('language'),
    languageSoon: t('languageSoon'),
    mainNav: t('mainNav'),
    product_items: productNav.map((p) => ({
      key: p.key,
      n: p.n,
      icon: p.icon,
      href: p.href,
      label: t(p.label),
      desc: t(p.desc),
    })),
    top_items: topNav.map((p) => ({ key: p.key, href: p.href, label: t(p.label) })),
    languages: locales.map((code) => ({ code, name: names(code) })),
  };
  return (
    <HeaderClient locale={locale} strings={strings} signUp={links.signUp} signIn={links.signIn} />
  );
}
