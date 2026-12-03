'use client';

import * as Dialog from '@radix-ui/react-dialog';
import { AnimatePresence, m } from 'motion/react';
import { useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { toneText } from '@/components/ui/Badge';
import { RevealItem, RevealStagger } from '@/components/ui/Reveal';
import { cn } from '@/lib/cn';

export type Tile = {
  key: string;
  title: string;
  line: string;
  ui: [string, string, string][];
  points: string[];
  span: number;
};

const spanClass: Record<number, string> = {
  1: 'lg:col-span-1',
  2: 'md:col-span-2 lg:col-span-2',
  3: 'md:col-span-2 lg:col-span-3',
};

/** "One workspace" tiles. Each opens a Radix dialog: focus moves in, Escape closes, focus returns. */
export function Bento({
  tiles,
  closeLabel,
  moreLabel,
  dir,
}: {
  tiles: Tile[];
  closeLabel: string;
  moreLabel: string;
  dir: string;
}) {
  const [open, setOpen] = useState<string | null>(null);
  const cur = tiles.find((t) => t.key === open);
  return (
    <Dialog.Root open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
      <RevealStagger
        as="ul"
        role="list"
        stagger={0.07}
        className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2 lg:grid-cols-3"
      >
        {tiles.map((t) => (
          <RevealItem as="li" key={t.key} className={cn('flex', spanClass[t.span])}>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => setOpen(t.key)}
              className="flex w-full cursor-pointer flex-col gap-3.5 rounded-xl border border-line-2 bg-paper p-4 text-start text-ink transition-[border-color,box-shadow,transform] duration-150 ease-out hover:-translate-y-0.5 hover:border-[#9aa39e] hover:shadow-[0_10px_24px_rgba(18,26,22,0.09)] active:translate-y-0 active:scale-[0.99] sm:p-[22px] lg:min-h-[230px]"
            >
              <span className="flex w-full justify-between gap-3">
                <span className="flex flex-col gap-1">
                  <strong className="text-h3 font-semibold tracking-[-0.01em]">
                    <span className="sr-only">{moreLabel} </span>
                    {t.title}
                  </strong>
                  <span className="t-body text-sm text-ink-2">{t.line}</span>
                </span>
                <span
                  aria-hidden="true"
                  className="flex size-7 flex-none items-center justify-center rounded-full border border-line-2 text-ink-2"
                >
                  <Icon name="plus" size={14} strokeWidth={2.4} />
                </span>
              </span>
              <span className="mt-auto flex w-full flex-col gap-1.5 rounded-lg bg-sand-2 px-3 py-2.5 font-ui text-[13px] sm:px-3.5 sm:py-3">
                {t.ui.map(([k, v, tone]) => (
                  <span key={k} className="flex justify-between gap-2.5">
                    <span className="text-ink-2">{k}</span>
                    <strong
                      className={cn(
                        'text-end font-semibold tabular-nums',
                        toneText[tone] ?? 'text-ink',
                      )}
                    >
                      {v}
                    </strong>
                  </span>
                ))}
              </span>
            </button>
          </RevealItem>
        ))}
      </RevealStagger>
      <AnimatePresence>
        {cur ? (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <m.div
                className="fixed inset-0 z-50 bg-[rgba(18,26,22,0.35)]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
              />
            </Dialog.Overlay>
            <Dialog.Content asChild forceMount aria-describedby={undefined}>
              <m.div
                dir={dir}
                lang="en"
                className="fixed start-1/2 top-1/2 z-50 box-border flex w-[calc(100%-32px)] max-w-[520px] -translate-1/2 flex-col gap-3.5 rounded-[14px] bg-paper p-5 shadow-[0_24px_60px_rgba(18,26,22,0.25)] outline-none sm:p-7 rtl:translate-x-1/2"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex justify-between gap-3">
                  <Dialog.Title className="m-0 text-[22px] font-semibold tracking-[-0.01em]">
                    {cur.title}
                  </Dialog.Title>
                  <Dialog.Close
                    aria-label={closeLabel}
                    className="flex size-11 flex-none cursor-pointer items-center justify-center rounded-lg border border-line-2 bg-paper text-ink"
                  >
                    <Icon name="close" size={14} strokeWidth={2.4} />
                  </Dialog.Close>
                </div>
                <ul role="list" className="m-0 flex list-none flex-col p-0">
                  {cur.points.map((p) => (
                    <li
                      key={p}
                      className="t-body flex gap-2.5 border-t border-line-soft py-2.5 text-[15px]"
                    >
                      <Icon
                        name="check"
                        size={16}
                        strokeWidth={2.6}
                        className="mt-1 flex-none text-olive"
                      />
                      {p}
                    </li>
                  ))}
                </ul>
              </m.div>
            </Dialog.Content>
          </Dialog.Portal>
        ) : null}
      </AnimatePresence>
    </Dialog.Root>
  );
}
