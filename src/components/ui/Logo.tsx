/**
 * CoconutOS mark: the ring and three dots on their own, in the current text colour (ink on light,
 * white on dark). The lime-square version stays as the app icon and favicon. Decorative.
 */
export function LogoMark({ size = 30 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="16 16 88 88"
      aria-hidden="true"
      focusable="false"
      className="flex-none"
    >
      <circle cx="60" cy="60" r="31" fill="none" stroke="currentColor" strokeWidth="9" />
      <circle cx="60" cy="49" r="7.5" fill="currentColor" />
      <circle cx="49.5" cy="66" r="7.5" fill="currentColor" />
      <circle cx="70.5" cy="66" r="7.5" fill="currentColor" />
    </svg>
  );
}

export function Wordmark({
  size = 30,
  text = 18,
  textClassName,
}: {
  size?: number;
  text?: number;
  /** Extra classes for the word, e.g. to hide it on the narrowest phones. */
  textClassName?: string;
}) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark size={size} />
      <strong
        lang="en"
        dir="ltr"
        className={`font-semibold tracking-[-0.01em] ${textClassName ?? ''}`}
        style={{ fontSize: text }}
      >
        CoconutOS
      </strong>
    </span>
  );
}
