import type { ReactNode } from 'react';

/** Access per data row, one letter per role (owner … our staff): y full, o own, n none, s staff. */
export const MX = ['yonnnns', 'yoynoos', 'ynnynos', 'ynnynns', 'ynynons'];
export type Level = 'y' | 'o' | 'n' | 's';

export function LevelIcon({ k, size }: { k: Level; size?: 'sm' }) {
  const box = size === 'sm' ? { width: 24, height: 24 } : undefined;
  const ico = size === 'sm' ? { width: 13, height: 13 } : undefined;
  const paths: Record<Level, ReactNode> = {
    y: <path d="m5 12 5 5 9-10" />,
    o: (
      <>
        <circle cx="12" cy="9" r="3.5" />
        <path d="M5.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5" />
      </>
    ),
    n: <path d="M7 12h10" />,
    s: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v4l3 2" />
      </>
    ),
  };
  return (
    <span className={`sec-c ${k}`} style={box} aria-hidden="true">
      <svg className="ico" viewBox="0 0 24 24" aria-hidden="true" style={ico}>
        {paths[k]}
      </svg>
    </span>
  );
}
