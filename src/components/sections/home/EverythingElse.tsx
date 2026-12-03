import {
  FileSignature,
  KanbanSquare,
  MessageCircle,
  PanelsTopLeft,
  ReceiptText,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Icon } from '@/components/ui/Icon';
import { RevealItem, RevealStagger } from '@/components/ui/Reveal';

export type MoreItem = {
  key: string;
  title: string;
  line: string;
  href: string;
  icon: 'quote' | 'whatsapp' | 'portal' | 'projects' | 'invoices' | 'security';
};

const icons: Record<MoreItem['icon'], LucideIcon> = {
  quote: FileSignature,
  whatsapp: MessageCircle,
  portal: PanelsTopLeft,
  projects: KanbanSquare,
  invoices: ReceiptText,
  security: ShieldCheck,
};

/** "Everything else": six short items (icon, title, one line), each linking to its page. No mocks. */
export function EverythingElse({ items }: { items: MoreItem[] }) {
  return (
    <RevealStagger
      as="ul"
      role="list"
      stagger={0.05}
      className="m-0 grid list-none grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line p-0 sm:grid-cols-2 lg:grid-cols-3"
    >
      {items.map((it) => {
        const Ico = icons[it.icon];
        return (
          <RevealItem as="li" key={it.key} y={16} className="flex bg-paper">
            <Link
              href={it.href}
              className="group flex w-full items-start gap-4 p-5 text-ink no-underline transition-colors duration-150 hover:bg-sand-2 sm:p-6"
            >
              <span
                aria-hidden="true"
                className="flex size-11 flex-none items-center justify-center rounded-xl bg-lime-soft text-olive"
              >
                <Ico size={20} strokeWidth={2} />
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-1">
                <strong className="flex items-center gap-1.5 text-[17px] font-semibold">
                  {it.title}
                  <Icon
                    name="arrow"
                    size={16}
                    className="text-muted transition-transform duration-150 ease-out group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                  />
                </strong>
                <span className="t-body text-[15px] text-ink-2">{it.line}</span>
              </span>
            </Link>
          </RevealItem>
        );
      })}
    </RevealStagger>
  );
}
