'use client';

import { usePathname } from '@/i18n/navigation';
import { LocaleLink } from './LocaleLink';
import { menuLocales } from '@/i18n/pages';
import { cn } from '@/lib/cn';

export function FooterLanguageLinks({
  label,
  current,
  languages,
}: {
  label: string;
  current: string;
  languages: { code: string; name: string }[];
}) {
  const pathname = usePathname();
  const offered = menuLocales(pathname, current) as string[];
  return (
    <ul role="list" aria-label={label} className="m-0 flex list-none flex-wrap gap-1 p-0">
      {languages
        .filter((l) => offered.includes(l.code))
        .map((l) => (
          <li key={l.code}>
            <LocaleLink
              pathname={pathname}
              locale={l.code}
              lang={l.code}
              hrefLang={l.code}
              aria-current={l.code === current ? 'true' : undefined}
              className={cn(
                'flex min-h-11 items-center rounded-full px-2.5 text-[13px] text-ink-2',
                l.code === current ? 'bg-lime-soft font-semibold no-underline' : 'underline',
              )}
            >
              {l.name}
            </LocaleLink>
          </li>
        ))}
    </ul>
  );
}
