import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  Ellipsis,
  Globe,
  Menu,
  MessageCircle,
  Minus,
  Plus,
  X,
  type LucideIcon,
  type LucideProps,
} from 'lucide-react';
import { cn } from '@/lib/cn';

/**
 * UI icons from Lucide (ISC, 24 px grid, tree-shaken per icon). Brand marks (app logo, flags) stay
 * hand-drawn in Logo.tsx and Flag.tsx. Lucide has no brand icons, so "whatsapp" is the generic chat
 * bubble the design already used.
 */
const icons = {
  check: Check,
  checkBold: Check,
  whatsapp: MessageCircle,
  globe: Globe,
  chevronDown: ChevronDown,
  chevronRight: ChevronRight,
  back: ChevronLeft,
  plus: Plus,
  minus: Minus,
  close: X,
  menu: Menu,
  arrow: ArrowRight,
  alert: CircleAlert,
  dots: Ellipsis,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof icons;

/** Icons that point along the reading direction; they flip in right-to-left text. */
const directional = new Set<IconName>(['chevronRight', 'back', 'arrow']);

/**
 * Mirrors in RTL. Uses :dir() rather than an ancestor [dir=rtl] selector, so an icon inside an
 * LTR island (an English mock on an Arabic page) is not flipped.
 */
export const mirrorRtl = '[&:dir(rtl)]:-scale-x-100';

type Props = Omit<LucideProps, 'name' | 'ref'> & {
  name: IconName;
  size?: number;
  strokeWidth?: number;
  /** Give a label only when the icon carries meaning on its own; otherwise it is hidden. */
  label?: string;
  /** Flip directional icons in RTL (default true). */
  mirror?: boolean;
};

export function Icon({
  name,
  size = 18,
  strokeWidth = 2,
  label,
  mirror = true,
  className,
  ...rest
}: Props) {
  const Cmp = icons[name];
  return (
    <Cmp
      size={size}
      strokeWidth={name === 'checkBold' ? Math.max(strokeWidth, 3) : strokeWidth}
      focusable="false"
      className={cn('flex-none', mirror && directional.has(name) && mirrorRtl, className)}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
      {...rest}
    />
  );
}
