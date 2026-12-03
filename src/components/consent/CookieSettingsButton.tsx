'use client';

import { OPEN_CONSENT_EVENT } from '@/lib/analytics/consent';

/** Footer link-style button that reopens the cookie banner. */
export function CookieSettingsButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={(e) =>
        window.dispatchEvent(
          new CustomEvent(OPEN_CONSENT_EVENT, { detail: { opener: e.currentTarget } }),
        )
      }
      className="flex min-h-11 cursor-pointer items-center bg-transparent p-0 text-[13px] text-muted-2 underline"
    >
      {label}
    </button>
  );
}
