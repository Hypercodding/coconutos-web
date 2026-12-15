import type { ReactNode } from 'react';
import type { ModuleId } from './demo';

/** Line icons, 24-unit grid, drawn with currentColor. */
const PATHS: Record<
  | ModuleId
  | 'spark'
  | 'check'
  | 'close'
  | 'reset'
  | 'play'
  | 'pause'
  | 'prev'
  | 'next'
  | 'chev'
  | 'wa'
  | 'lock',
  ReactNode
> = {
  today: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </>
  ),
  sales: <path d="M3 4h18l-7 8v6l-4 2v-8z" />,
  projects: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M9 4v16M15 4v16" />
    </>
  ),
  finance: (
    <>
      <path d="M14 3H6v18h12V7z" />
      <path d="M14 3v4h4M9 13h6M9 17h4" />
    </>
  ),
  support: <path d="M4 5h16v11H9l-5 4z" />,
  portal: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
    </>
  ),
  spark: (
    <>
      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
      <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
    </>
  ),
  check: <path d="M5 12.5l4.5 4.5L19 7" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  reset: (
    <>
      <path d="M4 12a8 8 0 1 0 2.3-5.6" />
      <path d="M4 4v5h5" />
    </>
  ),
  play: <path d="M8 5v14l11-7z" />,
  pause: <path d="M8 5v14M16 5v14" />,
  prev: <path d="M15 5l-7 7 7 7" />,
  next: <path d="M9 5l7 7-7 7" />,
  chev: <path d="M9 6l6 6-6 6" />,
  wa: <path d="M4 20l1.3-3.9A8 8 0 1 1 8 18.8z" />,
  lock: (
    <>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </>
  ),
};

export type IconName = keyof typeof PATHS;

export function Ico({ n, className = '' }: { n: IconName; className?: string }) {
  return (
    <svg className={`sc-ico ${className}`} viewBox="0 0 24 24" aria-hidden="true">
      {PATHS[n]}
    </svg>
  );
}

/** Numbers, amounts and IDs: Geist Mono, isolated so they read left to right in Arabic and Urdu. */
export function N({ children }: { children: ReactNode }) {
  return (
    <bdi className="sc-n" dir="ltr">
      {children}
    </bdi>
  );
}

export function Avatar({ name, tone = 0 }: { name: string; tone?: number }) {
  const init = name
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join('');
  return (
    <span className={`sc-av t${tone % 4}`} aria-hidden="true">
      {init}
    </span>
  );
}
