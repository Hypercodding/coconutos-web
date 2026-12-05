import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';
import { ChatPlayer, ChatStep } from './ChatPlayer';

export type ChatItem =
  | { type: 'day'; text: string }
  | { type: 'in' | 'out'; text: string; time: string }
  | {
      type: 'quote';
      title: string;
      pre: string;
      amount: string;
      post: string;
      time: string;
      cta: string;
    }
  | { type: 'accepted'; title: string; text: string; time: string }
  | {
      type: 'doc';
      text: string;
      time: string;
      kind: string;
      title: string;
      sub: string;
      cta: string;
    };

const inB = 'self-start rounded-[2px_9px_9px_9px] bg-white';
const outB = 'self-end rounded-[9px_2px_9px_9px] bg-wa-out';

function Time({ children }: { children: string }) {
  return <span className="block text-end text-[13px] text-muted-2">{children}</span>;
}

const sideOf = (it: ChatItem) => (it.type === 'day' ? 'day' : it.type === 'in' ? 'in' : 'out');

/**
 * A WhatsApp-style conversation. Product illustration: the figure around it carries the description.
 * With `play`, the messages appear one by one when the chat scrolls into view (see ChatPlayer).
 */
export function ChatThread({
  items,
  className,
  play,
}: {
  items: ChatItem[];
  className?: string;
  play?: boolean;
}) {
  const list = cn('flex flex-col gap-1.5 text-[13px] leading-[1.4]', className);
  const bubbles = items.map((it, i) => {
    const node = renderItem(it, i);
    return play ? (
      <ChatStep key={i} index={i} side={sideOf(it)}>
        {node}
      </ChatStep>
    ) : (
      node
    );
  });
  return play ? (
    <ChatPlayer sides={items.map(sideOf)} className={list}>
      {bubbles}
    </ChatPlayer>
  ) : (
    <div className={list}>{bubbles}</div>
  );
}

function renderItem(it: ChatItem, i: number) {
  if (it.type === 'day')
    return (
      <span
        key={i}
        className="self-center rounded-[7px] bg-white px-2.5 py-[3px] text-[13px] text-muted"
      >
        {it.text}
      </span>
    );
  if (it.type === 'in' || it.type === 'out')
    return (
      <div
        key={i}
        className={cn('max-w-[82%] px-2.5 pt-[7px] pb-[5px]', it.type === 'in' ? inB : outB)}
      >
        {it.text}
        <Time>{it.time}</Time>
      </div>
    );
  if (it.type === 'quote')
    return (
      <div key={i} className={cn('w-[82%] overflow-hidden', outB)}>
        <div className="flex flex-col gap-[3px] px-2.5 pt-2 pb-1">
          <strong>{it.title}</strong>
          <span>
            {it.pre}
            <strong>{it.amount}</strong>
            {it.post}
          </span>
          <Time>{it.time}</Time>
        </div>
        <div className="border-t border-[rgba(18,26,22,0.08)] p-2 text-center font-semibold text-olive">
          {it.cta}
        </div>
      </div>
    );
  if (it.type === 'accepted')
    return (
      <div key={i} className={cn('w-[82%] px-2.5 pt-[7px] pb-[5px]', outB)}>
        <strong className="text-olive">{it.title}</strong>
        <span className="block">{it.text}</span>
        <Time>{it.time}</Time>
      </div>
    );
  if (it.type !== 'doc') return null;
  return (
    <div key={i} className={cn('max-w-[84%] px-2.5 pt-[7px] pb-[5px]', outB)}>
      <span className="-mx-1 -mt-0.5 mb-1.5 block overflow-hidden rounded-[7px] border border-[#e3e7e0] bg-[#f4f6f2]">
        <span className="block px-2.5 py-2">
          <span className="block font-mono text-[13px] font-medium text-olive">{it.kind}</span>
          <strong className="block text-[13px]">{it.title}</strong>
          <span className="block text-[13px] text-muted">{it.sub}</span>
        </span>
        <span className="block border-t border-[#e3e7e0] bg-white p-[7px] text-center text-[13px] font-semibold text-[#026c9c]">
          {it.cta}
        </span>
      </span>
      {it.text}
      <Time>{it.time}</Time>
    </div>
  );
}

/** iPhone-like frame around a WhatsApp chat (300 × 652 screen, like the design). */
export function PhoneFrame({
  contact,
  company,
  initials,
  time,
  message,
  children,
}: {
  contact: string;
  company: string;
  initials: string;
  time: string;
  message?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      data-nosnippet=""
      dir="ltr"
      lang="en"
      className="relative mx-auto box-border h-[666px] w-[314px] flex-none rounded-[48px] bg-[#111] p-[7px] font-ui text-[#111b21] shadow-[0_0_0_1px_#2b2b2b,0_20px_40px_rgba(18,26,22,0.18)]"
    >
      <div className="flex h-[652px] w-[300px] flex-col overflow-hidden rounded-[41px] bg-wa-bg">
        <div
          aria-hidden="true"
          className="relative flex h-10 flex-none items-center justify-between bg-white px-7 text-[13px] font-semibold"
        >
          <span>{time}</span>
          <span className="absolute start-1/2 top-2.5 h-[26px] w-[90px] -translate-x-1/2 rounded-full bg-[#111]" />
          <span className="flex items-center gap-1">
            <span className="h-2.5 w-4 rounded-[3px] border border-[#111]" />
          </span>
        </div>
        <div className="flex flex-none items-center gap-2 border-b border-[#e8e4dc] bg-white px-3 pt-1.5 pb-2.5">
          <Icon name="back" size={16} strokeWidth={2.2} mirror={false} className="text-[#14201b]" />
          <span
            aria-hidden="true"
            className="flex size-[30px] items-center justify-center rounded-full bg-[#dce3de] text-[13px] font-bold text-ink-2"
          >
            {initials}
          </span>
          <span className="flex flex-col">
            <strong className="text-[13px]">{contact}</strong>
            <span className="text-[13px] text-muted">{company}</span>
          </span>
        </div>
        {/*
          The thread is anchored to the bottom: the newest message always sits fully above the
          composer, and older ones slide up and fade out under the contact header.
        */}
        <div
          data-phone-screen=""
          className="flex min-h-0 flex-1 flex-col justify-end overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0,#000_44px)] px-2.5 pt-2.5 pb-2"
        >
          {children}
        </div>
        {message ? (
          <div
            data-phone-composer=""
            className="flex flex-none items-center gap-1.5 px-2.5 pt-2 pb-1"
          >
            <span className="flex h-[30px] flex-1 items-center rounded-full bg-white px-3 text-[13px] text-muted-2">
              {message}
            </span>
            <span aria-hidden="true" className="size-[30px] rounded-full bg-olive" />
          </div>
        ) : null}
        <div aria-hidden="true" className="flex h-[25px] flex-none items-end justify-center pb-2">
          <span className="h-[5px] w-[110px] rounded-full bg-[#111]" />
        </div>
      </div>
    </div>
  );
}
