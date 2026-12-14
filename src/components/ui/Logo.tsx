/**
 * Coconut OS mark: the ring (current text colour) filled with brand lime, three ink dots. The favicon and app icons (public/) use the same mark. Decorative.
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
      <circle cx="60" cy="60" r="31" fill="#C8F04A" stroke="currentColor" strokeWidth="9" />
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
        className={`font-semibold tracking-[-0.01em] whitespace-nowrap ${textClassName ?? ''}`}
        style={{ fontSize: text }}
      >
        Coconut OS
      </strong>
    </span>
  );
}
