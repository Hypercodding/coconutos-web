import { cn } from '@/lib/cn';

export type PortalTile = { k: string; v: string; s: string; tone: string };

const tileTone: Record<string, string> = {
  warn: 'border-[#fde7c3] bg-[#fffbf2] [&_.s]:text-warn-ink',
  ok: 'border-line bg-paper [&_.s]:text-olive',
  neutral: 'border-line bg-paper [&_.s]:text-ink-2',
};

/** Browser-window illustration of a client portal (sample data). */
export function PortalMock({
  url,
  studio,
  forLine,
  greeting,
  tiles,
  reviewTitle,
  reviewSub,
  review,
}: {
  url: string;
  studio: string;
  forLine: string;
  greeting: string;
  tiles: PortalTile[];
  reviewTitle: string;
  reviewSub: string;
  review: string;
}) {
  return (
    <div
      dir="ltr"
      className="overflow-hidden rounded-2xl border border-line-2 bg-paper font-ui text-ink shadow-[0_24px_60px_rgba(18,26,22,0.10)]"
    >
      <div
        aria-hidden="true"
        className="flex h-10 items-center gap-2 border-b border-line bg-sand px-3.5"
      >
        <span className="size-2.5 rounded-full bg-[#d5d9d3]" />
        <span className="size-2.5 rounded-full bg-[#d5d9d3]" />
        <span className="size-2.5 rounded-full bg-[#d5d9d3]" />
        <span className="mx-auto flex h-6 max-w-[320px] flex-1 items-center justify-center rounded-md border border-line bg-paper font-mono text-xs text-muted">
          {url}
        </span>
      </div>
      <div className="flex flex-col gap-[18px] p-[18px] lg:px-8 lg:py-7">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="flex size-8 items-center justify-center rounded-[9px] bg-ink text-[15px] font-bold text-white"
          >
            C
          </span>
          <span className="flex flex-col">
            <strong className="text-[15px]">{studio}</strong>
            <span className="text-xs text-muted">{forLine}</span>
          </span>
        </div>
        <strong className="text-[22px] tracking-[-0.02em]">{greeting}</strong>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {tiles.map((t) => (
            <div
              key={t.k}
              className={cn('flex flex-col gap-1.5 rounded-xl border p-3.5', tileTone[t.tone])}
            >
              <span className="text-xs font-semibold text-muted">{t.k}</span>
              <strong className="text-[15px]">{t.v}</strong>
              <span className="s text-[13px]">{t.s}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between gap-3 rounded-xl border border-lime-line bg-lime-faint p-3.5">
          <span className="flex flex-col gap-0.5">
            <strong className="text-sm">{reviewTitle}</strong>
            <span className="text-[13px] text-ink-2">{reviewSub}</span>
          </span>
          <span className="flex h-[34px] flex-none items-center rounded-lg bg-ink px-3.5 text-[13px] font-semibold text-white">
            {review}
          </span>
        </div>
      </div>
    </div>
  );
}
