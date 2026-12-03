'use client';

import { AnimatePresence, m } from 'motion/react';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import {
  OPEN_CONSENT_EVENT,
  consentSignals,
  readConsentCookie,
  writeConsentCookie,
  type Consent,
} from '@/lib/analytics/consent';
import { Link } from '@/i18n/navigation';
import { buttonClass } from '@/components/ui/Button';

export type ConsentStrings = {
  title: string;
  body: string;
  accept: string;
  reject: string;
  settings: string;
  save: string;
  necessary: string;
  necessaryD: string;
  analytics: string;
  analyticsD: string;
  ads: string;
  adsD: string;
  alwaysOn: string;
  close: string;
  privacy: string;
};

type Gtag = (...args: unknown[]) => void;

function applyConsent(c: Consent) {
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof gtag === 'function') gtag('consent', 'update', consentSignals(c));
}

/**
 * Non-modal consent dialog (role="dialog", aria-modal="false"): it never traps focus and the page
 * stays usable. Accept, Reject and Settings have equal visual weight. It is fixed-position, so it
 * cannot shift layout, and it only mounts after hydration, so it is never the LCP element.
 */
export function ConsentBanner({
  strings: s,
  autoShow,
  dir,
}: {
  strings: ConsentStrings;
  autoShow: boolean;
  dir: string;
}) {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<'main' | 'settings'>('main');
  const [choice, setChoice] = useState<Consent>({ analytics: false, ads: false });
  const [manual, setManual] = useState(false);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const id = useId();

  useEffect(() => {
    const stored = readConsentCookie();
    if (stored) setChoice(stored);
    else if (autoShow) setOpen(true);
    const onOpen = (e: Event) => {
      openerRef.current = (e as CustomEvent<{ opener?: HTMLElement }>).detail?.opener ?? null;
      setChoice(readConsentCookie() ?? { analytics: false, ads: false });
      setManual(true);
      setView('main');
      setOpen(true);
    };
    window.addEventListener(OPEN_CONSENT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, onOpen);
  }, [autoShow]);

  // When opened on request, move focus into the dialog. On first visit we do not steal focus,
  // so the skip link stays the first tab stop; the banner is the next one after it.
  useEffect(() => {
    if (open && manual) titleRef.current?.focus();
  }, [open, manual, view]);

  const close = useCallback(() => {
    setOpen(false);
    setManual(false);
    openerRef.current?.focus();
    openerRef.current = null;
  }, []);

  const decide = useCallback(
    (c: Consent) => {
      writeConsentCookie(c);
      applyConsent(c);
      setChoice(c);
      close();
    },
    [close],
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape' && (manual || readConsentCookie())) {
      e.stopPropagation();
      close();
    }
  };

  const btn = buttonClass({
    variant: 'line',
    size: 'md',
    className: 'flex-1 border-ink px-3 text-sm',
  });

  return (
    <AnimatePresence>
      {open ? (
        <m.div
          role="dialog"
          aria-modal="false"
          aria-labelledby={`${id}-t`}
          aria-describedby={`${id}-d`}
          dir={dir}
          onKeyDown={onKeyDown}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="fixed inset-x-3 bottom-3 z-50 flex max-h-[calc(100dvh-24px)] flex-col gap-3 overflow-y-auto rounded-2xl border border-line-2 bg-paper p-5 shadow-[0_18px_48px_rgba(18,26,22,0.18)] sm:inset-x-auto sm:start-4 sm:bottom-4 sm:w-[420px]"
        >
          <h2
            id={`${id}-t`}
            ref={titleRef}
            tabIndex={-1}
            className="m-0 text-base font-semibold outline-none"
          >
            {s.title}
          </h2>
          <p id={`${id}-d`} className="t-body m-0 text-sm text-ink-2">
            {s.body}{' '}
            <Link href="/privacy" className="font-medium text-ink underline underline-offset-4">
              {s.privacy}
            </Link>
          </p>
          {view === 'settings' ? (
            <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
              <legend className="sr-only">{s.settings}</legend>
              <div className="flex items-start justify-between gap-3 rounded-[10px] bg-sand p-3">
                <span className="flex flex-col gap-0.5">
                  <strong className="text-sm">{s.necessary}</strong>
                  <span className="text-[13px] text-ink-2">{s.necessaryD}</span>
                </span>
                <span className="flex-none text-[13px] font-semibold text-olive">{s.alwaysOn}</span>
              </div>
              {(
                [
                  ['analytics', s.analytics, s.analyticsD],
                  ['ads', s.ads, s.adsD],
                ] as const
              ).map(([key, label, desc]) => (
                <label
                  key={key}
                  className="flex cursor-pointer items-start gap-3 rounded-[10px] border border-line p-3"
                >
                  <input
                    type="checkbox"
                    checked={choice[key]}
                    onChange={(e) => setChoice((c) => ({ ...c, [key]: e.target.checked }))}
                    className="mt-0.5 size-5 flex-none accent-[#3F6212]"
                    aria-describedby={`${id}-${key}`}
                  />
                  <span className="flex flex-col gap-0.5">
                    <strong className="text-sm">{label}</strong>
                    <span id={`${id}-${key}`} className="text-[13px] text-ink-2">
                      {desc}
                    </span>
                  </span>
                </label>
              ))}
            </fieldset>
          ) : null}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className={btn}
              onClick={() => decide({ analytics: false, ads: false })}
            >
              {s.reject}
            </button>
            {view === 'settings' ? (
              <button type="button" className={btn} onClick={() => decide(choice)}>
                {s.save}
              </button>
            ) : (
              <button type="button" className={btn} onClick={() => setView('settings')}>
                {s.settings}
              </button>
            )}
            <button
              type="button"
              className={btn}
              onClick={() => decide({ analytics: true, ads: true })}
            >
              {s.accept}
            </button>
          </div>
        </m.div>
      ) : null}
    </AnimatePresence>
  );
}
