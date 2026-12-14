'use client';

import { useId, useRef, useState, type KeyboardEvent } from 'react';

export type ChatCopy = {
  name: string;
  day1: string;
  day2: string;
  c1: string;
  s1: string;
  c2: string;
  s2: string;
  c3: string;
  qL: string;
  qT: string;
  qM: string;
  qB: string;
  iL: string;
  iT: string;
  iM: string;
  iB: string;
};

export type WaDemoCopy = {
  figLabel: string;
  bizNo: string;
  langLabel: string;
  sample: string;
  langNames: Record<string, string>;
  recPath: string;
  recSrc: string;
  recSrcV: string;
  recCh: string;
  recChV: string;
  recLang: string;
  /** [text, reference, day, time] */
  tl: [string, string, string, string][];
  recAi: string;
};

const rtl = (l: string) => l === 'ar' || l === 'ur';

const DocIcon = () => (
  <svg className="ico s" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M14 3H6v18h12V7z" />
    <path d="M14 3v4h4M9 13h6M9 17h4" />
  </svg>
);
const ReceiptIcon = () => (
  <svg className="ico s" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z" />
    <path d="M9 8h6M9 12h6" />
  </svg>
);

/**
 * Hero demo: a WhatsApp thread next to the client's record in Coconut OS. The tabs under it switch
 * the language the client writes in (English, Urdu, Arabic, plus the page language for es/fr).
 */
export function WaDemo({
  locale,
  copy: t,
  chat,
  fontClass,
}: {
  locale: string;
  /** next/font variables for the Arabic and Urdu chat on pages whose own locale does not load them. */
  fontClass: string;
  copy: WaDemoCopy;
  chat: Record<string, ChatCopy>;
}) {
  const opts = ['en', 'ur', 'ar'];
  if (locale === 'es' || locale === 'fr') opts.unshift(locale);
  const [sel, setSel] = useState(opts.includes(locale) ? locale : 'en');
  const C = chat[sel]!;
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKey(e: KeyboardEvent<HTMLButtonElement>) {
    const i = tabs.current.indexOf(e.currentTarget);
    const back = rtl(locale) ? 'ArrowRight' : 'ArrowLeft';
    const fwd = rtl(locale) ? 'ArrowLeft' : 'ArrowRight';
    let n = -1;
    if (e.key === fwd) n = (i + 1) % opts.length;
    else if (e.key === back) n = (i - 1 + opts.length) % opts.length;
    else if (e.key === 'Home') n = 0;
    else if (e.key === 'End') n = opts.length - 1;
    if (n < 0) return;
    e.preventDefault();
    setSel(opts[n]!);
    tabs.current[n]?.focus();
  }

  return (
    <div>
      <figure className="wa-stage" aria-label={t.figLabel} data-nosnippet="" style={{ margin: 0 }}>
        <span className="lglow" aria-hidden="true" />
        <span className="glass" aria-hidden="true" />
        <div
          className="wa-pair"
          role="tabpanel"
          id={`${id}-panel`}
          aria-labelledby={`${id}-tab-${sel}`}
        >
          <div className={`wa-chat ${fontClass}`}>
            <div className="wa-ch">
              <span className="wa-av" aria-hidden="true">
                NR
              </span>
              <span>
                <b>Nadia Rahman</b>
                <small>Harbour Properties</small>
              </span>
              <span className="wa-biz">{t.bizNo}</span>
            </div>
            <div className="wa-thread" lang={sel} dir={rtl(sel) ? 'rtl' : 'ltr'}>
              <span className="wa-day">{C.day1}</span>
              <div className="wa-b">
                {C.c1}
                <span className="wa-t">10:04</span>
              </div>
              <div className="wa-b out">
                <span className="wa-doc">
                  <span className="in">
                    <span className="lb">
                      <DocIcon />
                      {C.qL} · <span className="num">Q-0092</span>
                    </span>
                    <span className="tt">{C.qT}</span>
                    <span className="mt">
                      <span className="num">USD 8,400</span> · <span className="num">3</span> {C.qM}
                    </span>
                  </span>
                  <span className="go">{C.qB}</span>
                </span>
                {C.s1}
                <span className="wa-t">15:31</span>
              </div>
              <div className="wa-b">
                {C.c2}
                <span className="wa-t">16:02</span>
              </div>
              <span className="wa-day">{C.day2}</span>
              <div className="wa-b out">
                <span className="wa-doc">
                  <span className="in">
                    <span className="lb">
                      <ReceiptIcon />
                      {C.iL} · <span className="num">INV-0170</span>
                    </span>
                    <span className="tt">
                      {C.iT} · <span className="num">40%</span>
                    </span>
                    <span className="mt">
                      <span className="num">USD 3,360</span> · {C.iM}
                    </span>
                  </span>
                  <span className="go">{C.iB}</span>
                </span>
                {C.s2}
                <span className="wa-t">09:12</span>
              </div>
              <div className="wa-b">
                {C.c3}
                <span className="wa-t">09:40</span>
              </div>
            </div>
          </div>
          <div className="wa-rec">
            <div className="wa-rbar">
              <span className="tile" aria-hidden="true">
                <b />
              </span>
              <span>{t.recPath}</span>
            </div>
            <div className="wa-rbody">
              <div className="wa-who">
                <span className="wa-av" aria-hidden="true">
                  NR
                </span>
                <span>
                  <b>Nadia Rahman</b>
                  <small>Harbour Properties</small>
                </span>
              </div>
              <dl className="wa-facts">
                <div>
                  <dt>{t.recSrc}</dt>
                  <dd>{t.recSrcV}</dd>
                </div>
                <div>
                  <dt>{t.recCh}</dt>
                  <dd>{t.recChV}</dd>
                </div>
                <div>
                  <dt>{t.recLang}</dt>
                  <dd>
                    <span className="chip ok">{t.langNames[sel]}</span>
                  </dd>
                </div>
              </dl>
              <ol className="wa-tl">
                {t.tl.map(([x, ref, day, time]) => (
                  <li key={x} className="done">
                    <span className="dot" aria-hidden="true" />
                    <div>
                      <div className="x">{x}</div>
                      <div className="m">
                        {ref ? <span className="ref">{ref}</span> : null}
                        <span>
                          {day} <span className="num">{time}</span>
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="wa-ai">
                <svg className="ico s" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
                </svg>
                <span>{t.recAi}</span>
              </div>
            </div>
          </div>
        </div>
      </figure>
      <div className="wa-under">
        <p className="wa-seglbl" aria-hidden="true">
          {t.langLabel}
        </p>
        <div className="seg" role="tablist" aria-label={t.langLabel}>
          <span className="seglabel" aria-hidden="true">
            {t.langLabel}
          </span>
          {opts.map((k, i) => {
            const on = k === sel;
            return (
              <button
                key={k}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                onKeyDown={onKey}
                id={`${id}-tab-${k}`}
                aria-selected={on}
                aria-controls={`${id}-panel`}
                tabIndex={on ? 0 : -1}
                className="segb"
                lang={k}
                onClick={() => setSel(k)}
              >
                {on ? (
                  <>
                    <span className="lglow" aria-hidden="true" />
                    <span className="glass" aria-hidden="true" />
                  </>
                ) : null}
                <span>{chat[k]!.name}</span>
              </button>
            );
          })}
        </div>
        <p className="sample">{t.sample}</p>
      </div>
    </div>
  );
}
