'use client';

import * as Dialog from '@radix-ui/react-dialog';
import * as DM from '@radix-ui/react-dropdown-menu';
import { AnimatePresence, m } from 'motion/react';
import { useEffect, useState } from 'react';
import { Link, usePathname } from '@/i18n/navigation';
import { dirFor } from '@/i18n/routing';
import { cn } from '@/lib/cn';
import { buttonClass } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Wordmark } from '@/components/ui/Logo';
import { SmartLink } from '@/components/ui/SmartLink';
import { isActive } from './nav-config';

export type HeaderStrings = {
  skip: string;
  home: string;
  product: string;
  productPages: string;
  signin: string;
  start: string;
  openMenu: string;
  closeMenu: string;
  language: string;
  mainNav: string;
  product_items: { key: string; n: string; href: string; label: string; desc: string }[];
  top_items: { key: string; href: string; label: string }[];
  languages: { code: string; name: string }[];
};

const pill = 'relative isolate border border-[rgba(18,26,22,0.09)] bg-white/80';

/**
 * Glass layer behind the header pill: blur and shadow fade in (200 ms) once the page has scrolled
 * past 8 px. Only opacity animates.
 */
function Glass({ on }: { on: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute -inset-px -z-10 rounded-[inherit] border border-[rgba(18,26,22,0.06)] bg-white/40 shadow-[0_1px_2px_rgba(18,26,22,0.04),0_10px_30px_rgba(18,26,22,0.09)] backdrop-blur-[16px] backdrop-saturate-[1.6] transition-opacity duration-200 ease-out',
        on ? 'opacity-100' : 'opacity-0',
      )}
    />
  );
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

export function HeaderClient({
  locale,
  strings: s,
  signUp,
  signIn,
}: {
  locale: string;
  strings: HeaderStrings;
  signUp: string;
  signIn: string;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrolled = useScrolled();
  const productActive = s.product_items.some((p) => isActive(pathname, p.href));
  const dir = dirFor(locale);
  const current = s.languages.find((l) => l.code === locale);

  return (
    <>
      <header
        data-scrolled={scrolled ? '' : undefined}
        className="sticky top-0 z-30 px-3 pt-2.5 lg:px-0 lg:pt-4"
      >
        <div className="mx-auto w-full max-w-[1440px] lg:px-10 xl:px-[104px]">
          {/* Desktop */}
          <nav
            aria-label={s.mainNav}
            className={cn('hidden h-16 items-center gap-6 rounded-2xl ps-5 pe-3 lg:flex', pill)}
          >
            <Glass on={scrolled} />
            <Link
              href="/"
              aria-label={s.home}
              className="flex min-h-11 items-center text-ink no-underline"
            >
              <Wordmark />
            </Link>
            <ul role="list" className="ms-2 flex list-none items-center gap-0.5 p-0">
              <li>
                <DM.Root modal={false} dir={dir}>
                  <DM.Trigger
                    className={cn(
                      'group flex h-10 cursor-pointer items-center gap-1.5 rounded-lg ps-3 pe-2.5 text-[15px] font-medium transition-colors duration-[120ms]',
                      'data-[state=open]:bg-sand data-[state=open]:text-ink',
                      productActive
                        ? 'bg-sand text-ink'
                        : 'bg-transparent text-ink-2 hover:text-ink',
                    )}
                  >
                    {s.product}
                    <Icon
                      name="chevronDown"
                      size={14}
                      strokeWidth={2.2}
                      className="transition-transform duration-200 ease-out group-data-[state=open]:rotate-180"
                    />
                  </DM.Trigger>
                  <DM.Portal>
                    <DM.Content
                      align="start"
                      sideOffset={14}
                      aria-label={s.productPages}
                      className={cn(
                        popover,
                        'grid w-[560px] gap-0.5 data-[state=open]:animate-drop-in',
                      )}
                    >
                      {s.product_items.map((p) => {
                        const on = isActive(pathname, p.href);
                        return (
                          <DM.Item key={p.key} asChild>
                            <Link
                              href={p.href}
                              aria-current={on ? 'page' : undefined}
                              className={cn(
                                'flex items-start gap-3.5 rounded-[10px] p-3 text-ink no-underline outline-none focus-visible:outline-3 focus-visible:outline-ink data-[highlighted]:bg-sand',
                                on && 'bg-lime-wash',
                              )}
                            >
                              <span
                                aria-hidden="true"
                                className="flex size-9 flex-none items-center justify-center rounded-[9px] bg-lime-soft font-mono text-xs font-medium text-olive"
                              >
                                {p.n}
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
                        'flex h-10 items-center rounded-lg px-3 text-[15px] font-medium whitespace-nowrap no-underline transition-colors duration-[120ms] hover:bg-sand-2',
                        on ? 'bg-sand text-ink' : 'text-ink-2 hover:text-ink',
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
              <DM.Trigger className="flex h-11 min-w-11 cursor-pointer items-center justify-center gap-1.5 rounded-[10px] bg-transparent px-2.5 font-mono text-sm font-semibold text-ink data-[state=open]:bg-sand">
                <Icon name="globe" size={18} strokeWidth={1.8} />
                {/* Visible code stays in the accessible name (WCAG 2.5.3 label in name). */}
                <span>{locale.toUpperCase()}</span>
                <span className="sr-only">{`, ${s.language}: ${current?.name ?? ''}`}</span>
              </DM.Trigger>
              <DM.Portal>
                <DM.Content
                  align="end"
                  sideOffset={14}
                  className={cn(popover, 'w-[220px] p-1.5 data-[state=open]:animate-drop-in')}
                >
                  {s.languages.map((l) => (
                    <DM.Item key={l.code} asChild>
                      <Link
                        href={pathname}
                        locale={l.code}
                        lang={l.code}
                        hrefLang={l.code}
                        aria-current={l.code === locale ? 'true' : undefined}
                        className={cn(
                          'flex min-h-11 items-center justify-between gap-2 rounded-[9px] px-3 text-[15px] text-ink no-underline outline-none data-[highlighted]:bg-sand',
                          l.code === locale ? 'bg-lime-wash font-semibold' : 'font-medium',
                        )}
                      >
                        <span>{l.name}</span>
                        {l.code === locale ? (
                          <Icon name="check" size={16} strokeWidth={2.4} className="text-olive" />
                        ) : null}
                      </Link>
                    </DM.Item>
                  ))}
                </DM.Content>
              </DM.Portal>
            </DM.Root>
            <SmartLink
              href={signIn}
              className="flex h-11 items-center px-3 text-[15px] font-medium whitespace-nowrap text-ink no-underline"
            >
              {s.signin}
            </SmartLink>
            <SmartLink href={signUp} className={buttonClass({ variant: 'lime', size: 'md' })}>
              {s.start}
            </SmartLink>
          </nav>

          {/* Phone and tablet */}
          <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
            <nav
              aria-label={s.mainNav}
              className={cn('rounded-[14px] ps-3.5 pe-1.5 lg:hidden', pill)}
            >
              <Glass on={scrolled} />
              <div className="flex h-14 items-center gap-1.5">
                <Link
                  href="/"
                  aria-label={s.home}
                  className="flex min-h-11 min-w-0 items-center text-ink no-underline"
                >
                  <Wordmark size={28} text={17} />
                </Link>
                <span className="flex-1" />
                <SmartLink
                  href={signUp}
                  className={buttonClass({
                    variant: 'lime',
                    size: 'md',
                    className: 'px-3 text-sm',
                  })}
                >
                  {s.start}
                </SmartLink>
                <Dialog.Trigger
                  aria-label={s.openMenu}
                  className="flex size-11 flex-none cursor-pointer items-center justify-center rounded-[10px] bg-transparent text-ink"
                >
                  <Icon name="menu" size={22} />
                </Dialog.Trigger>
              </div>
            </nav>
            <AnimatePresence>
              {mobileOpen ? (
                <Dialog.Portal forceMount>
                  <Dialog.Overlay asChild forceMount>
                    <m.div
                      className="fixed inset-0 z-40 bg-[rgba(18,26,22,0.25)] lg:hidden"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.15 }}
                    />
                  </Dialog.Overlay>
                  <Dialog.Content asChild forceMount aria-describedby={undefined}>
                    <m.div
                      lang={locale}
                      className="fixed inset-x-3 top-2.5 z-50 max-h-[calc(100dvh-20px)] overflow-y-auto rounded-[14px] border border-[rgba(18,26,22,0.09)] bg-paper ps-3.5 pe-1.5 shadow-[0_8px_24px_rgba(18,26,22,0.12)] outline-none lg:hidden"
                      initial={{ opacity: 0, y: -24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -16 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Dialog.Title className="sr-only">{s.mainNav}</Dialog.Title>
                      <div className="flex h-14 items-center gap-1.5">
                        <Link
                          href="/"
                          aria-label={s.home}
                          onClick={() => setMobileOpen(false)}
                          className="flex min-h-11 min-w-0 items-center text-ink no-underline"
                        >
                          <Wordmark size={28} text={17} />
                        </Link>
                        <span className="flex-1" />
                        <Dialog.Close
                          aria-label={s.closeMenu}
                          className="flex size-11 flex-none cursor-pointer items-center justify-center rounded-[10px] bg-transparent text-ink"
                        >
                          <Icon name="close" size={22} />
                        </Dialog.Close>
                      </div>
                      <nav
                        aria-label={s.mainNav}
                        className="flex flex-col border-t border-line pe-2 pt-1 pb-3.5"
                      >
                        <ul role="list" className="m-0 list-none p-0">
                          {[...s.product_items, ...s.top_items].map((n) => {
                            const on = isActive(pathname, n.href);
                            return (
                              <li key={n.key}>
                                <Link
                                  href={n.href}
                                  aria-current={on ? 'page' : undefined}
                                  onClick={() => setMobileOpen(false)}
                                  className={cn(
                                    'flex min-h-12 items-center justify-between border-b border-[#f0f1ee] text-[17px] text-ink no-underline',
                                    on ? 'font-semibold' : 'font-medium',
                                  )}
                                >
                                  {n.label}
                                  <Icon
                                    name="arrow"
                                    size={16}
                                    className="text-muted rtl:-scale-x-100"
                                  />
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                        <ul
                          role="list"
                          aria-label={s.language}
                          className="m-0 mt-3.5 flex list-none flex-wrap gap-1.5 p-0"
                        >
                          {s.languages.map((l) => (
                            <li key={l.code}>
                              <Link
                                href={pathname}
                                locale={l.code}
                                lang={l.code}
                                hrefLang={l.code}
                                aria-current={l.code === locale ? 'true' : undefined}
                                className={cn(
                                  'flex min-h-11 items-center rounded-full border px-3.5 text-[15px] text-ink no-underline',
                                  l.code === locale
                                    ? 'border-ink bg-lime-wash font-semibold'
                                    : 'border-line-3 font-medium',
                                )}
                              >
                                {l.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <SmartLink
                          href={signIn}
                          className={buttonClass({
                            variant: 'line',
                            size: 'md',
                            className: 'mt-3 min-h-12 w-full',
                          })}
                        >
                          {s.signin}
                        </SmartLink>
                      </nav>
                    </m.div>
                  </Dialog.Content>
                </Dialog.Portal>
              ) : null}
            </AnimatePresence>
          </Dialog.Root>
        </div>
      </header>
    </>
  );
}
