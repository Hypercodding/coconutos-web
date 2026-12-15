'use client';

import * as Dialog from '@radix-ui/react-dialog';
import * as DM from '@radix-ui/react-dropdown-menu';
import {
  ArrowRight,
  Check,
  ChevronDown,
  CircleUserRound,
  Globe,
  LogIn,
  Menu,
  MessageCircle,
  PanelsTopLeft,
  Workflow,
  X,
  type LucideIcon,
} from 'lucide-react';
import { AnimatePresence, m, useReducedMotion, type Variants } from 'motion/react';
import { useEffect, useState } from 'react';
import { Link, usePathname } from '@/i18n/navigation';
import { LocaleLink } from './LocaleLink';
import { menuLocales } from '@/i18n/pages';
import { dirFor } from '@/i18n/routing';
import { cn } from '@/lib/cn';
import { buttonClass } from '@/components/ui/Button';
import { mirrorRtl } from '@/components/ui/Icon';
import { Wordmark } from '@/components/ui/Logo';
import { EASE_OUT } from '@/components/ui/Reveal';
import { SmartLink } from '@/components/ui/SmartLink';
import { isActive, type ProductIcon } from './nav-config';

export type HeaderStrings = {
  skip: string;
  home: string;
  product: string;
  productPages: string;
  signin: string;
  start: string;
  /** Shorter label for the phone header bar. */
  startShort: string;
  openMenu: string;
  closeMenu: string;
  language: string;
  languageSoon: string;
  mainNav: string;
  product_items: {
    key: string;
    n: string;
    icon: ProductIcon;
    href: string;
    label: string;
    desc: string;
  }[];
  top_items: { key: string; href: string; label: string }[];
  languages: { code: string; name: string }[];
};

const productIcons: Record<ProductIcon, LucideIcon> = {
  how: Workflow,
  whatsapp: MessageCircle,
  portal: PanelsTopLeft,
};

/** Shared glass surface: translucent white, blur, hairline border. */
const glass =
  'border border-[rgba(18,26,22,0.08)] bg-white/75 backdrop-blur-xl backdrop-saturate-[1.6]';
const shadowRest = '0 1px 2px rgba(18,26,22,0.04), 0 4px 14px rgba(18,26,22,0.05)';
const shadowScrolled = '0 1px 2px rgba(18,26,22,0.05), 0 12px 32px rgba(18,26,22,0.12)';
/** The same bar over the dark home hero: smoked glass, light text. */
const glassDark =
  'border border-white/[0.09] bg-[rgba(14,17,14,0.55)] backdrop-blur-xl backdrop-saturate-[1.3]';
const shadowDark = '0 1px 0 rgba(255,255,255,0.03) inset, 0 10px 30px rgba(0,0,0,0.28)';
/** Text and hover tones for bar items, light page vs dark hero. */
const TONE = {
  light: {
    text: 'text-ink',
    item: 'text-ink-2 hover:bg-sand-2 hover:text-ink',
    on: 'bg-sand text-ink',
    open: 'data-[state=open]:bg-sand data-[state=open]:text-ink',
    hover: 'hover:bg-sand-2',
    icon: 'text-ink hover:bg-[rgba(18,26,22,0.06)]',
  },
  dark: {
    text: 'text-[#F5F7F2]',
    item: 'text-[#C9CDC4] hover:bg-white/[0.08] hover:text-[#F5F7F2]',
    on: 'bg-white/[0.1] text-[#F5F7F2]',
    open: 'data-[state=open]:bg-white/[0.1] data-[state=open]:text-[#F5F7F2]',
    hover: 'hover:bg-white/[0.08]',
    icon: 'text-[#F5F7F2] hover:bg-white/[0.08]',
  },
} as const;

/**
 * True while the dark home hero is under the bar. Known from the path on the server (no flash of
 * the light bar on the dark hero), then kept in step with scrolling.
 */
function useOnDarkHero(pathname: string) {
  const [dark, setDark] = useState(pathname === '/');
  useEffect(() => {
    const on = () => {
      const el = document.querySelector('[data-hero-tone="dark"]');
      setDark(!!el && el.getBoundingClientRect().bottom > 64);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
    };
  }, [pathname]);
  return dark;
}

function useScrolled(threshold = 8) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > threshold);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [threshold]);
  return scrolled;
}

const popover =
  'z-40 rounded-2xl border border-line bg-paper p-2.5 shadow-[0_18px_48px_rgba(18,26,22,0.14)] outline-none';

/** Round 44 px icon button used in the phone bar and the sheet. */
const iconBtnBase =
  'flex size-11 flex-none cursor-pointer items-center justify-center rounded-full bg-transparent transition-[background-color,transform] duration-150 ease-out active:scale-95';
const iconBtn = `${iconBtnBase} text-ink hover:bg-[rgba(18,26,22,0.06)]`;

/**
 * Menu ⇄ X glyph. `to` is the icon it settles on; with `animate` it rotates and cross-fades in
 * from the other icon. Without it, the settled icon renders still (first paint, reduced motion).
 */
function MenuGlyph({ to, animate }: { to: 'menu' | 'close'; animate: boolean }) {
  const From = to === 'menu' ? X : Menu;
  const To = to === 'menu' ? Menu : X;
  const spin = to === 'menu' ? -90 : 90;
  return (
    <span aria-hidden="true" className="relative block size-[22px]">
      {animate ? (
        <m.span
          className="absolute inset-0"
          initial={{ opacity: 1, rotate: 0 }}
          animate={{ opacity: 0, rotate: spin }}
          transition={{ duration: 0.22, ease: EASE_OUT }}
        >
          <From size={22} strokeWidth={2} />
        </m.span>
      ) : null}
      <m.span
        className="absolute inset-0"
        initial={animate ? { opacity: 0, rotate: -spin } : false}
        animate={{ opacity: 1, rotate: 0 }}
        transition={{ duration: 0.22, ease: EASE_OUT }}
      >
        <To size={22} strokeWidth={2} />
      </m.span>
    </span>
  );
}

/** Staggered reveal for the sheet's rows (fade + 12 px rise; reduced motion: fade only). */
const sheetList: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.035, delayChildren: 0.12 } },
};
const sheetItem: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE_OUT } },
};

export function HeaderClient({
  locale,
  strings: s,
  signUp,
  signIn,
}: {
  locale: string;
  strings: HeaderStrings;
  signUp: string;
  /** Null while the app is not live: Sign in is hidden everywhere. */
  signIn: string | null;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  // Counts closes, so the trigger's icon animates X → menu after the sheet closes (not on first paint).
  const [closes, setCloses] = useState(0);
  const scrolled = useScrolled();
  const onDark = useOnDarkHero(pathname);
  const tone = TONE[onDark ? 'dark' : 'light'];
  const barShadow = onDark ? shadowDark : scrolled ? shadowScrolled : shadowRest;
  const reduce = useReducedMotion();
  const productActive = s.product_items.some((p) => isActive(pathname, p.href));
  const dir = dirFor(locale);
  const current = s.languages.find((l) => l.code === locale);
  // Only the languages this page is actually translated into (plus the current one).
  const offered = menuLocales(pathname, locale);
  const languages = s.languages.filter((l) => (offered as string[]).includes(l.code));
  const partial = languages.length < s.languages.length;

  const setOpen = (o: boolean) => {
    if (!o && mobileOpen) setCloses((c) => c + 1);
    setMobileOpen(o);
  };
  const close = () => setOpen(false);

  return (
    <header
      data-scrolled={scrolled ? '' : undefined}
      data-tone={onDark ? 'dark' : undefined}
      // Fixed height on phones: the bar shrinks inside it, so nothing below ever moves (no CLS).
      className="sticky top-0 z-30 h-[74px] px-2.5 pt-2.5 sm:px-4 lg:h-auto lg:px-0 lg:pt-4"
    >
      <div className="mx-auto w-full max-w-[1440px] lg:px-10 xl:px-[104px]">
        {/* Desktop */}
        <nav
          aria-label={s.mainNav}
          className={cn(
            'hidden h-16 items-center gap-2 rounded-full ps-5 pe-2 transition-[box-shadow,background-color,border-color] duration-300 ease-out lg:flex xl:gap-5 xl:ps-6',
            onDark ? glassDark : glass,
          )}
          style={{ boxShadow: barShadow }}
        >
          <Link
            href="/"
            aria-label={s.home}
            className={cn('flex min-h-11 items-center no-underline', tone.text)}
          >
            <Wordmark />
          </Link>
          <ul role="list" className="ms-1 flex list-none items-center gap-0.5 p-0 xl:ms-2">
            <li>
              <DM.Root modal={false} dir={dir}>
                <DM.Trigger
                  className={cn(
                    'group flex h-11 cursor-pointer items-center gap-1.5 rounded-full ps-3.5 pe-3 text-[15px] font-medium transition-colors duration-[120ms]',
                    tone.open,
                    productActive ? tone.on : cn('bg-transparent', tone.item),
                  )}
                >
                  {s.product}
                  <ChevronDown
                    aria-hidden="true"
                    size={15}
                    strokeWidth={2.2}
                    className="transition-transform duration-200 ease-out group-data-[state=open]:rotate-180"
                  />
                </DM.Trigger>
                <DM.Portal>
                  <DM.Content
                    align="start"
                    sideOffset={12}
                    aria-label={s.productPages}
                    className={cn(
                      popover,
                      'grid w-[560px] gap-0.5 data-[state=open]:animate-drop-in',
                    )}
                  >
                    {s.product_items.map((p) => {
                      const on = isActive(pathname, p.href);
                      const Ico = productIcons[p.icon];
                      return (
                        <DM.Item key={p.key} asChild>
                          <Link
                            href={p.href}
                            aria-current={on ? 'page' : undefined}
                            className={cn(
                              'flex items-start gap-3.5 rounded-xl p-3 text-ink no-underline outline-none focus-visible:outline-3 focus-visible:outline-ink data-[highlighted]:bg-sand',
                              on && 'bg-lime-wash',
                            )}
                          >
                            <span
                              aria-hidden="true"
                              className="flex size-10 flex-none items-center justify-center rounded-[11px] bg-lime-soft text-olive"
                            >
                              <Ico size={19} strokeWidth={2} />
                            </span>
                            <span className="flex flex-col gap-0.5">
                              <strong className="text-[15px] font-semibold">{p.label}</strong>
                              <span className="t-body text-sm text-ink-2">{p.desc}</span>
                            </span>
                          </Link>
                        </DM.Item>
                      );
                    })}
                  </DM.Content>
                </DM.Portal>
              </DM.Root>
            </li>
            {s.top_items.map((n) => {
              const on = isActive(pathname, n.href);
              return (
                <li key={n.key}>
                  <Link
                    href={n.href}
                    aria-current={on ? 'page' : undefined}
                    className={cn(
                      'flex h-11 items-center rounded-full px-3 text-[15px] font-medium whitespace-nowrap no-underline transition-colors duration-[120ms] xl:px-3.5',
                      on ? tone.on : tone.item,
                    )}
                  >
                    {n.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <span className="flex-1" />
          <DM.Root modal={false} dir={dir}>
            {/* Same shape and hover pill as the Product menu, so it reads as a control. */}
            <DM.Trigger
              className={cn(
                'group flex h-11 min-w-11 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-transparent ps-3 pe-2.5 text-[15px] font-medium transition-colors duration-[120ms]',
                tone.item,
                tone.open,
              )}
            >
              <Globe aria-hidden="true" size={17} strokeWidth={1.8} />
              {/* Visible code stays in the accessible name (WCAG 2.5.3 label in name). */}
              <span>{locale.toUpperCase()}</span>
              <span className="sr-only">{`, ${s.language}: ${current?.name ?? ''}`}</span>
              <ChevronDown
                aria-hidden="true"
                size={15}
                strokeWidth={2.2}
                className="transition-transform duration-200 ease-out group-data-[state=open]:rotate-180"
              />
            </DM.Trigger>
            <DM.Portal>
              <DM.Content
                align="end"
                sideOffset={12}
                aria-label={s.language}
                className={cn(popover, 'w-[240px] p-1.5 data-[state=open]:animate-drop-in')}
              >
                {languages.map((l) => (
                  <DM.Item key={l.code} asChild>
                    <LocaleLink
                      pathname={pathname}
                      locale={l.code}
                      lang={l.code}
                      hrefLang={l.code}
                      aria-current={l.code === locale ? 'true' : undefined}
                      className={cn(
                        'flex min-h-11 items-center justify-between gap-2 rounded-[10px] px-3 text-[15px] text-ink no-underline outline-none data-[highlighted]:bg-sand',
                        l.code === locale ? 'bg-lime-wash font-semibold' : 'font-medium',
                      )}
                    >
                      <span>{l.name}</span>
                      {l.code === locale ? (
                        <Check
                          aria-hidden="true"
                          size={16}
                          strokeWidth={2.4}
                          className="text-olive"
                        />
                      ) : null}
                    </LocaleLink>
                  </DM.Item>
                ))}
                {partial ? (
                  <p className="m-0 px-3 pt-2 pb-1.5 text-[13px] leading-snug text-muted">
                    {s.languageSoon}
                  </p>
                ) : null}
              </DM.Content>
            </DM.Portal>
          </DM.Root>
          {signIn ? (
            <SmartLink
              href={signIn}
              className={cn(
                'flex h-11 items-center rounded-full px-3 text-[15px] font-medium whitespace-nowrap no-underline transition-colors duration-[120ms] xl:px-4',
                tone.text,
                tone.hover,
              )}
            >
              {s.signin}
            </SmartLink>
          ) : null}
          <SmartLink
            href={signUp}
            className={buttonClass({
              variant: 'lime',
              size: 'md',
              className: 'rounded-full! px-5 whitespace-nowrap',
            })}
          >
            {s.start}
          </SmartLink>
        </nav>

        {/* Phone and tablet: a floating glass pill that tightens once the page scrolls. */}
        <Dialog.Root open={mobileOpen} onOpenChange={setOpen}>
          <m.nav
            aria-label={s.mainNav}
            className={cn(
              'relative mx-auto flex max-w-[760px] items-center gap-0.5 rounded-[20px] ps-3 pe-1.5 transition-[background-color,border-color] duration-300 lg:hidden',
              onDark ? glassDark : glass,
            )}
            initial={false}
            animate={{
              height: scrolled ? 54 : 62,
              y: scrolled ? -2 : 0,
              boxShadow: barShadow,
            }}
            transition={{ duration: reduce ? 0 : 0.25, ease: EASE_OUT }}
          >
            <Link
              href="/"
              aria-label={s.home}
              className={cn(
                'flex min-h-11 min-w-0 items-center overflow-hidden no-underline',
                tone.text,
              )}
            >
              <Wordmark
                size={30}
                text={17}
                // The phone CTA is longer in Spanish and French, so the word drops out sooner there.
                textClassName={
                  locale === 'es' || locale === 'fr' ? 'max-[389px]:hidden' : 'max-[359px]:hidden'
                }
              />
            </Link>
            <span className="flex-1" />
            {signIn ? (
              // Narrow phones drop this icon (sign-in is also in the menu) so the logo never collides.
              <SmartLink
                href={signIn}
                aria-label={s.signin}
                title={s.signin}
                className={cn(iconBtnBase, tone.icon, 'max-[419px]:hidden')}
              >
                <CircleUserRound aria-hidden="true" size={23} strokeWidth={1.8} />
              </SmartLink>
            ) : null}
            <SmartLink
              href={signUp}
              className="group flex min-h-11 flex-none items-center px-1 text-ink no-underline"
            >
              <span className="flex min-h-9 items-center rounded-full bg-lime px-3.5 py-0.5 text-sm font-semibold whitespace-nowrap transition-[background-color,transform] duration-[120ms] ease-out group-hover:bg-[#bde33c] group-active:scale-[0.97]">
                {s.startShort}
              </span>
            </SmartLink>
            <Dialog.Trigger aria-label={s.openMenu} className={cn(iconBtnBase, tone.icon)}>
              <MenuGlyph key={closes} to="menu" animate={closes > 0 && !reduce} />
            </Dialog.Trigger>
          </m.nav>
          <AnimatePresence>
            {mobileOpen ? (
              <Dialog.Portal forceMount>
                <Dialog.Overlay asChild forceMount>
                  <m.div
                    className="fixed inset-0 z-40 bg-[rgba(18,26,22,0.3)] lg:hidden"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  />
                </Dialog.Overlay>
                <Dialog.Content asChild forceMount aria-describedby={undefined}>
                  <m.div
                    lang={locale}
                    dir={dir}
                    className="fixed inset-x-0 top-0 z-50 flex h-dvh flex-col bg-paper outline-none lg:hidden"
                    initial={{ y: '-100%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '-100%' }}
                    transition={{ duration: reduce ? 0 : 0.38, ease: EASE_OUT }}
                  >
                    <Dialog.Title className="sr-only">{s.mainNav}</Dialog.Title>
                    {/* Same place and shape as the bar, so the menu button becomes the close button. */}
                    <div className="flex-none px-2.5 pt-2.5 sm:px-4">
                      <div className="mx-auto flex h-[62px] max-w-[760px] items-center gap-0.5 rounded-[20px] border border-transparent ps-3 pe-1.5">
                        <Link
                          href="/"
                          aria-label={s.home}
                          onClick={close}
                          className="flex min-h-11 min-w-0 items-center text-ink no-underline"
                        >
                          <Wordmark size={30} text={17} textClassName="max-[359px]:hidden" />
                        </Link>
                        <span className="flex-1" />
                        <Dialog.Close aria-label={s.closeMenu} className={cn(iconBtn, 'bg-sand')}>
                          <MenuGlyph to="close" animate={!reduce} />
                        </Dialog.Close>
                      </div>
                    </div>

                    <nav
                      aria-label={s.mainNav}
                      className="mx-auto flex min-h-0 w-full max-w-[760px] flex-1 flex-col"
                    >
                      <m.div
                        className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pt-3 pb-6 sm:px-7"
                        variants={sheetList}
                        initial="hidden"
                        animate="show"
                      >
                        <m.p variants={sheetItem} className="t-eyebrow m-0 mb-1.5">
                          {s.product}
                        </m.p>
                        <ul role="list" className="m-0 flex list-none flex-col gap-1 p-0">
                          {s.product_items.map((p) => {
                            const on = isActive(pathname, p.href);
                            const Ico = productIcons[p.icon];
                            return (
                              <m.li key={p.key} variants={sheetItem}>
                                <Link
                                  href={p.href}
                                  aria-current={on ? 'page' : undefined}
                                  onClick={close}
                                  className={cn(
                                    '-mx-2.5 flex min-h-14 items-center gap-3.5 rounded-2xl px-2.5 py-2 text-ink no-underline transition-colors duration-[120ms] active:bg-sand',
                                    on && 'bg-lime-wash',
                                  )}
                                >
                                  <span
                                    aria-hidden="true"
                                    className="flex size-11 flex-none items-center justify-center rounded-xl bg-lime-soft text-olive"
                                  >
                                    <Ico size={20} strokeWidth={2} />
                                  </span>
                                  <span className="flex min-w-0 flex-col gap-0.5">
                                    <strong className="text-lg leading-snug font-semibold">
                                      {p.label}
                                    </strong>
                                    <span className="t-body text-sm text-ink-2">{p.desc}</span>
                                  </span>
                                </Link>
                              </m.li>
                            );
                          })}
                        </ul>
                        <ul role="list" className="m-0 mt-4 list-none border-t border-line p-0">
                          {s.top_items.map((n) => {
                            const on = isActive(pathname, n.href);
                            return (
                              <m.li key={n.key} variants={sheetItem}>
                                <Link
                                  href={n.href}
                                  aria-current={on ? 'page' : undefined}
                                  onClick={close}
                                  className={cn(
                                    'flex min-h-14 items-center justify-between gap-3 border-b border-line-soft text-[22px] tracking-[-0.01em] text-ink no-underline',
                                    on ? 'font-semibold' : 'font-medium',
                                  )}
                                >
                                  <span className="flex items-center gap-2.5">
                                    {n.label}
                                    {on ? (
                                      <span
                                        aria-hidden="true"
                                        className="size-2 rounded-full bg-olive"
                                      />
                                    ) : null}
                                  </span>
                                  <ArrowRight
                                    aria-hidden="true"
                                    size={20}
                                    strokeWidth={1.8}
                                    className={cn('flex-none text-muted', mirrorRtl)}
                                  />
                                </Link>
                              </m.li>
                            );
                          })}
                        </ul>
                        <m.div variants={sheetItem} className="mt-6 flex flex-col gap-2.5">
                          <p className="t-eyebrow m-0 flex items-center gap-1.5">
                            <Globe aria-hidden="true" size={14} strokeWidth={2} />
                            {s.language}
                          </p>
                          <ul
                            role="list"
                            aria-label={s.language}
                            className="m-0 flex list-none flex-wrap gap-2 p-0"
                          >
                            {languages.map((l) => (
                              <li key={l.code}>
                                <LocaleLink
                                  pathname={pathname}
                                  locale={l.code}
                                  lang={l.code}
                                  hrefLang={l.code}
                                  aria-current={l.code === locale ? 'true' : undefined}
                                  className={cn(
                                    'flex min-h-11 items-center gap-1.5 rounded-full border px-4 text-[15px] text-ink no-underline',
                                    l.code === locale
                                      ? 'border-ink bg-lime-wash font-semibold'
                                      : 'border-line-3 font-medium',
                                  )}
                                >
                                  {l.code === locale ? (
                                    <Check
                                      aria-hidden="true"
                                      size={15}
                                      strokeWidth={2.6}
                                      className="text-olive"
                                    />
                                  ) : null}
                                  {l.name}
                                </LocaleLink>
                              </li>
                            ))}
                          </ul>
                          {partial ? (
                            <p className="m-0 text-sm text-muted">{s.languageSoon}</p>
                          ) : null}
                        </m.div>
                      </m.div>
                      <m.div
                        className={cn(
                          'grid flex-none gap-2.5 border-t border-line bg-paper px-5 pt-4 pb-[max(env(safe-area-inset-bottom),16px)] sm:px-7',
                          signIn ? 'grid-cols-2' : 'grid-cols-1',
                        )}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, ease: EASE_OUT, delay: 0.2 }}
                      >
                        {signIn ? (
                          <SmartLink
                            href={signIn}
                            className={buttonClass({
                              variant: 'line',
                              size: 'lg',
                              className: 'rounded-full! px-3',
                            })}
                          >
                            <LogIn
                              aria-hidden="true"
                              size={18}
                              strokeWidth={2}
                              className={mirrorRtl}
                            />
                            {s.signin}
                          </SmartLink>
                        ) : null}
                        <SmartLink
                          href={signUp}
                          className={buttonClass({
                            variant: 'lime',
                            size: 'lg',
                            className: 'rounded-full! px-3',
                          })}
                        >
                          {s.start}
                        </SmartLink>
                      </m.div>
                    </nav>
                  </m.div>
                </Dialog.Content>
              </Dialog.Portal>
            ) : null}
          </AnimatePresence>
        </Dialog.Root>
      </div>
    </header>
  );
}
