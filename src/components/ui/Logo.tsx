/** CoconutOS mark: lime ground, black ring, three dots (from brand/app-icon). Decorative. */
export function LogoMark({ size = 30 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      aria-hidden="true"
      focusable="false"
      className="flex-none"
    >
      <rect width="120" height="120" rx="27" fill="#C8F04A" />
      <circle cx="60" cy="60" r="31" fill="none" stroke="#121A16" strokeWidth="9" />
      <circle cx="60" cy="49" r="7.5" fill="#121A16" />
      <circle cx="49.5" cy="66" r="7.5" fill="#121A16" />
      <circle cx="70.5" cy="66" r="7.5" fill="#121A16" />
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
