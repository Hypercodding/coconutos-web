import { Badge, type Tone } from '@/components/ui/Badge';
import { cn } from '@/lib/cn';
import { InboxPlayer, InboxRow, TypedText } from './InboxPlayer';

export type InboxRow = { i: string; n: string; m: string; time: string; tag: string; tone: string };

const toneMap: Record<string, Tone> = { ok: 'ok', warn: 'new', neutral: 'neutral' };

/** Shared WhatsApp inbox illustration (sample data). Plays once in view: see InboxPlayer. */
export function InboxMock({
  label,
  title,
  counts,
  rows,
  draftLabel,
  draft,
  send,
  edit,
}: {
  label: string;
  title: string;
  counts: string;
  rows: InboxRow[];
  draftLabel: string;
  draft: string;
  send: string;
  edit: string;
}) {
  return (
    <figure
      data-nosnippet=""
      aria-label={label}
      className="m-0 overflow-hidden rounded-[14px] border border-line-2 bg-paper font-ui text-ink"
    >
      <InboxPlayer>
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 border-b border-line px-3 py-3 sm:px-4">
          <strong className="text-sm">{title}</strong>
          <span className="text-[13px] text-muted">{counts}</span>
        </div>
        <ul role="list" className="relative m-0 list-none overflow-hidden p-0">
          {rows.map((r, i) => (
            <InboxRow
              key={r.i}
              first={i === 0}
              className={cn(
                'flex items-center gap-2.5 border-b border-line-soft px-3 py-3 sm:gap-3 sm:px-4',
                i === 1 ? 'bg-lime-faint' : 'bg-paper',
              )}
            >
              <span
                aria-hidden="true"
                className="hidden size-[34px] flex-none items-center justify-center rounded-full bg-line-soft text-[13px] font-bold text-ink-2 min-[360px]:flex"
              >
                {r.i}
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="flex justify-between gap-2">
                  <strong className="truncate text-sm">{r.n}</strong>
                  <span className="flex-none text-[13px] text-muted">{r.time}</span>
                </span>
                <span className="truncate text-[13px] text-ink-2">{r.m}</span>
              </span>
              <Badge tone={toneMap[r.tone] ?? 'neutral'} className="flex-none">
                {r.tag}
              </Badge>
            </InboxRow>
          ))}
        </ul>
        <div className="flex flex-col gap-2 border-t border-line bg-lime-faint px-3 py-3.5 sm:px-4">
          <span className="font-mono text-[13px] font-medium text-olive">{draftLabel}</span>
          <TypedText text={draft} className="text-sm leading-normal" />
          <span className="flex flex-wrap gap-2">
            <span className="flex h-[34px] items-center rounded-lg bg-ink px-3.5 text-[13px] font-semibold text-white">
              {send}
            </span>
            <span className="flex h-[34px] items-center rounded-lg border border-line-3 px-3.5 text-[13px] font-semibold">
              {edit}
            </span>
          </span>
        </div>
      </InboxPlayer>
    </figure>
  );
}
