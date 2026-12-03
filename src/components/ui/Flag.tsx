/** Small round flags for the currency table. Decorative: the currency code is always shown as text. */
const flags: Record<string, React.ReactNode> = {
  US: (
    <>
      <rect width="24" height="24" fill="#fff" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <rect key={i} y={i * 3.7} width="24" height="1.85" fill="#B22234" />
      ))}
      <rect width="12" height="13" fill="#3C3B6E" />
    </>
  ),
  GB: (
    <>
      <rect width="24" height="24" fill="#012169" />
      <path d="M0 0L24 24M24 0L0 24" stroke="#fff" strokeWidth="4" />
      <path d="M0 0L24 24M24 0L0 24" stroke="#C8102E" strokeWidth="1.6" />
      <path d="M12 0v24M0 12h24" stroke="#fff" strokeWidth="7" />
      <path d="M12 0v24M0 12h24" stroke="#C8102E" strokeWidth="4" />
    </>
  ),
  AE: (
    <>
      <rect width="24" height="8" fill="#00732F" />
      <rect y="8" width="24" height="8" fill="#fff" />
      <rect y="16" width="24" height="8" fill="#000" />
      <rect width="7" height="24" fill="#FF0000" />
    </>
  ),
  PK: (
    <>
      <rect width="24" height="24" fill="#01411C" />
      <rect width="6" height="24" fill="#fff" />
      <circle cx="15" cy="12" r="5.5" fill="#fff" />
      <circle cx="16.6" cy="10.8" r="5" fill="#01411C" />
    </>
  ),
};

export function Flag({ code, size = 18 }: { code: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className="flex-none rounded-full"
    >
      <clipPath id={`flag-${code}`}>
        <circle cx="12" cy="12" r="12" />
      </clipPath>
      <g clipPath={`url(#flag-${code})`}>{flags[code]}</g>
      <circle cx="12" cy="12" r="11.5" fill="none" stroke="rgba(20,32,27,0.14)" />
    </svg>
  );
}
