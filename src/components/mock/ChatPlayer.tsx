'use client';

import { m, useInView, useReducedMotion } from 'motion/react';
import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { cn } from '@/lib/cn';

type Side = 'day' | 'in' | 'out';
type Play = { shown: number; typing: number };

const TYPING_MS = 600;
const POP_MS = 300;
const GAP_MS = 350;
const DAY_MS = 250;

const PlayContext = createContext<Play | null>(null);

/**
 * Plays a chat once, message by message, when it scrolls into view: typing dots (0.6 s), then the
 * bubble pops in (scale 0.96 → 1, 8 px up, 300 ms). Day separators just fade in. The thread sits at
 * the bottom of the phone (see PhoneFrame), so like a real chat each new message appears above the
 * composer and pushes older ones up. Messages that have not arrived yet are in the DOM but collapsed
 * ([data-pending], see globals.css); with reduced motion or without JS the whole chat shows at once.
 */
export function ChatPlayer({
  sides,
  className,
  children,
}: {
  sides: Side[];
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // The list starts collapsed (nothing has arrived yet), so watch the phone screen around it.
  const screen = useRef<Element | null>(null);
  useLayoutEffect(() => {
    screen.current = ref.current?.parentElement ?? ref.current;
  }, []);
  const inView = useInView(screen, { once: true, amount: 0.4 });
  const reduce = useReducedMotion();
  // shown: how many items are visible; typing: index of the item whose dots are showing, or -1.
  const [play, setPlay] = useState<Play>({ shown: 0, typing: -1 });

  useEffect(() => {
    if (reduce) {
      setPlay({ shown: sides.length, typing: -1 });
      return;
    }
    if (!inView) return;
    const ids: number[] = [];
    let t = 200;
    sides.forEach((side, i) => {
      if (side === 'day') {
        ids.push(window.setTimeout(() => setPlay({ shown: i + 1, typing: -1 }), t));
        t += DAY_MS;
        return;
      }
      ids.push(window.setTimeout(() => setPlay({ shown: i, typing: i }), t));
      t += TYPING_MS;
      ids.push(window.setTimeout(() => setPlay({ shown: i + 1, typing: -1 }), t));
      t += POP_MS + GAP_MS;
    });
    return () => ids.forEach((id) => window.clearTimeout(id));
  }, [inView, reduce, sides]);

  return (
    <div ref={ref} className={className}>
      <PlayContext.Provider value={play}>{children}</PlayContext.Provider>
    </div>
  );
}

/** One chat item. Collapsed until its turn, then typing dots, then the bubble pops in. */
export function ChatStep({
  index,
  side,
  children,
}: {
  index: number;
  side: Side;
  children: ReactNode;
}) {
  const play = useContext(PlayContext);
  const on = !play || index < play.shown;
  const typing = !!play && play.typing === index;
  const origin = side === 'out' ? 1 : side === 'in' ? 0 : 0.5;
  const before =
    side === 'day' ? { opacity: 0, scale: 1, y: 0 } : { opacity: 0, scale: 0.96, y: 8 };
  return (
    <div className="relative flex flex-col" {...(on || typing ? {} : { 'data-pending': '' })}>
      {typing ? (
        <TypingDots side={side} />
      ) : (
        <m.div
          data-reveal=""
          className="flex flex-col"
          style={{ originX: origin, originY: 1 }}
          // Remounts after the typing dots, so it pops in from `before`.
          initial={play ? before : false}
          animate={on ? { opacity: 1, scale: 1, y: 0 } : before}
          transition={{ duration: POP_MS / 1000, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </m.div>
      )}
    </div>
  );
}

/** Three bouncing dots in a bubble, where the next message will appear. Decorative. */
export function TypingDots({ side, className }: { side: Side; className?: string }) {
  return (
    <m.span
      aria-hidden="true"
      data-transient=""
      className={cn(
        'flex h-[26px] items-center gap-[3px] px-2.5',
        side === 'out'
          ? 'self-end rounded-[9px_2px_9px_9px] bg-wa-out'
          : 'self-start rounded-[2px_9px_9px_9px] bg-white',
        className,
      )}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.15 }}
    >
      <span className="typing-dot size-[5px] rounded-full bg-muted-2" />
      <span className="typing-dot size-[5px] rounded-full bg-muted-2" />
      <span className="typing-dot size-[5px] rounded-full bg-muted-2" />
    </m.span>
  );
}
