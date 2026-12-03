import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { FOUNDERS } from '@/content/founders';
import { cn } from '@/lib/cn';

/** The three founders: photo when there is one (see content/founders.ts), initials otherwise. */
export async function FounderRow({
  tone = 'light',
  className,
}: {
  tone?: 'light' | 'dark';
  className?: string;
}) {
  const t = await getTranslations('Footer');
  const dark = tone === 'dark';
  return (
    <ul
      role="list"
      aria-label={t('founders')}
      className={cn(
        'm-0 flex list-none flex-col gap-4 p-0 sm:flex-row sm:flex-wrap sm:gap-x-8',
        className,
      )}
    >
      {FOUNDERS.map((p) => (
        <li key={p.name} className="flex items-center gap-3">
          {p.photo ? (
            <Image
              src={p.photo}
              alt=""
              width={48}
              height={48}
              sizes="48px"
              className="size-12 flex-none rounded-full object-cover"
            />
          ) : (
            <span
              aria-hidden="true"
              className="flex size-12 flex-none items-center justify-center rounded-full bg-lime text-[15px] font-bold text-ink"
            >
              {p.initials}
            </span>
          )}
          <span className="flex flex-col gap-0.5">
            <strong
              lang="en"
              dir="ltr"
              className={cn(
                'text-start text-[15px] font-semibold',
                dark ? 'text-white' : 'text-ink',
              )}
            >
              {p.name}
            </strong>
            <span className={cn('text-sm', dark ? 'text-on-dark' : 'text-ink-2')}>{t(p.role)}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
