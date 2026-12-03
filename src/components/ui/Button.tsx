import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/cn';
import { isExternal } from '@/lib/site';

export type ButtonVariant = 'lime' | 'ink' | 'line' | 'ghost' | 'line-dark';
export type ButtonSize = 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 rounded-xl font-semibold leading-tight no-underline text-center transition-[background-color,border-color,box-shadow,color,transform] duration-[120ms] ease-out active:scale-[0.98] disabled:active:scale-100 cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 select-none';
const variants: Record<ButtonVariant, string> = {
  lime: 'bg-lime text-ink hover:bg-[#bde33c]',
  ink: 'bg-ink text-white hover:bg-[#26302b]',
  line: 'border border-line-3 bg-paper text-ink hover:border-[#8a938e]',
  ghost: 'bg-transparent text-ink hover:bg-sand',
  'line-dark': 'border border-[#8a938e] bg-transparent text-white hover:border-white',
};
const sizes: Record<ButtonSize, string> = {
  // 44 px minimum target everywhere; lg is 48 px on phones and 52 px from sm up.
  md: 'min-h-11 px-4 text-[15px] rounded-[10px]',
  lg: 'min-h-12 px-5 text-base sm:min-h-[52px] sm:px-6',
};

type Common = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /**
   * Phone layout inside a flex-wrap row: buttons share the row when they fit and grow to fill it;
   * a button that does not fit wraps onto its own full-width line. From sm up they keep their width.
   */
  block?: boolean;
  className?: string;
  children: ReactNode;
};

type AsLink = Common & { href: string } & Omit<
    ComponentPropsWithoutRef<'a'>,
    'href' | 'className' | 'children'
  >;
type AsButton = Common & { href?: undefined } & Omit<
    ComponentPropsWithoutRef<'button'>,
    'className' | 'children'
  >;

export function buttonClass({
  variant = 'lime',
  size = 'lg',
  block,
  className,
}: Omit<Common, 'children'>) {
  return cn(
    base,
    variants[variant],
    sizes[size],
    block && 'flex-[1_1_auto] sm:flex-none',
    className,
  );
}

/** One button primitive: renders a locale-aware Link, a plain anchor (hash/external) or a button. */
export function Button(props: AsLink | AsButton) {
  const { variant, size, block, className, children, ...rest } = props;
  const cls = buttonClass({ variant, size, block, className });
  if (typeof props.href === 'string') {
    const { href, ...anchor } = rest as AsLink;
    if (href.startsWith('#') || isExternal(href)) {
      const ext = isExternal(href) && !href.startsWith('mailto:');
      return (
        <a href={href} className={cls} {...(ext ? { rel: 'noopener noreferrer' } : {})} {...anchor}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={cls} {...anchor}>
        {children}
      </Link>
    );
  }
  const { type = 'button', ...button } = rest as AsButton;
  return (
    <button type={type} className={cls} {...button}>
      {children}
    </button>
  );
}
