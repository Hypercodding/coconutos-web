'use client';

import { useEffect, useId, useState } from 'react';
import { track } from '@/lib/analytics/track';
import { cn } from '@/lib/cn';
import { Ico } from '../../showcase/ui';
import { Seg, strip, type HomeT } from '../text';
import { tabKeys } from '../useTabs';

type Props = Pick<
  HomeT,
  | 'aiH'
  | 'aiLead'
  | 'ai1h'
  | 'ai1p'
  | 'ai2h'
  | 'ai2p'
  | 'ai2t'
  | 'ai2w'
  | 'ai3h'
  | 'ai3p'
  | 'ai4h'
  | 'ai4p'
  | 'ai4s1'
  | 'ai4f2'
  | 'ai4s2'
  | 'send'
  | 'edit'
  | 'shorter'
  | 'aiX'
>;

const KEYS = ['brief', 'draft', 'ask', 'import'] as const;
type Key = (typeof KEYS)[number];
const URL: Record<Key, string> = {
  brief: 'studio.coconutos.app/today',
  draft: 'studio.coconutos.app/finance/INV-0158',
  ask: 'studio.coconutos.app/ask',
  import: 'studio.coconutos.app/setup/import',
};

const fill = (s: string, v: Record<string, string>) =>
  s.replace(/\{(\w+)\}/g, (m, k: string) => v[k] ?? m);
const act = (action: string) => track('demo_action', { section: 'ai', action });

/**
 * AI with a person in charge: four things the AI does, each one working in a product frame. The
 * drafts never leave: every "send" is a demo state that says so.
 */
export function HomeAiX({ t }: { t: Props }) {
  const [tab, setTab] = useState<Key>('brief');
  const uid = useId();
  const x = t.aiX;
  const heads: Record<Key, [string, string]> = {
    brief: [t.ai1h, t.ai1p],
    draft: [t.ai2h, t.ai2p],
    ask: [t.ai3h, t.ai3p],
    import: [t.ai4h, t.ai4p],
  };
  const onKey = tabKeys(KEYS, tab, setTab, 'vertical');

  return (
    <section className="hs hs-dark hs-ai" aria-labelledby="hm-ai">
      <div className="wrap">
        <div className="sechead hs-head">
          <div>
            <p className="eyebrow">{x.eyebrow}</p>
            <h2 className="h2" id="hm-ai">
              {t.aiH}
            </h2>
          </div>
          <p className="lead-p">{t.aiLead}</p>
        </div>

        <div className="hs-console" data-nosnippet="">
          <div
            className="hs-tabs"
            role="tablist"
            aria-label={x.tabsAria}
            aria-orientation="vertical"
          >
            {KEYS.map((k, i) => (
              <button
                key={k}
                id={`${uid}-${k}`}
                type="button"
                role="tab"
                className="hs-tab"
                aria-selected={tab === k}
                aria-controls={`${uid}-panel`}
                tabIndex={tab === k ? 0 : -1}
                onClick={() => setTab(k)}
                onKeyDown={onKey}
              >
                <span className="hs-tn" aria-hidden="true">
                  0{i + 1}
                </span>
                <span className="hs-tt">
                  <b>{heads[k][0]}</b>
                  <span>{heads[k][1]}</span>
                </span>
              </button>
            ))}
          </div>

          <div className="sc-frame hs-frame">
            <div className="sc-bar" aria-hidden="true">
              <i />
              <i />
              <i />
              <span className="sc-url" dir="ltr">
                {URL[tab]}
              </span>
            </div>
            <div
              className="hs-panel"
              id={`${uid}-panel`}
              role="tabpanel"
              aria-labelledby={`${uid}-${tab}`}
              key={tab}
            >
              {tab === 'brief' ? <Brief x={x} /> : null}
              {tab === 'draft' ? <Draft t={t} /> : null}
              {tab === 'ask' ? <Ask x={x} /> : null}
              {tab === 'import' ? <Import t={t} /> : null}
            </div>
          </div>
        </div>

        <div className="hs-foot">
          <ul className="hs-guard">
            {x.guard.map((g, i) => (
              <li key={g}>
                <Ico n={i === 0 ? 'check' : i === 1 ? 'lock' : 'close'} />
                {g}
              </li>
            ))}
          </ul>
          <p className="hs-label">{x.label}</p>
        </div>
      </div>
    </section>
  );
}

type X = HomeT['aiX'];

function Brief({ x }: { x: X }) {
  const [who, setWho] = useState(1);
  const p = x.people[who] ?? ['', ''];
  return (
    <div className="hs-brief">
      <div className="hs-chips" role="group" aria-label={x.peopleAria}>
        {x.people.map(([n, r], i) => (
          <button
            key={n}
            type="button"
            className="hs-chip"
            aria-pressed={who === i}
            onClick={() => {
              setWho(i);
              act('brief_person');
            }}
          >
            <span className={`sc-av t${i}`} aria-hidden="true">
              {n?.[0]}
            </span>
            {n} <small>{r}</small>
          </button>
        ))}
      </div>
      <div className="hs-aicard" aria-live="polite" key={who}>
        <p className="sc-ai-t">
          <Ico n="spark" />
          {fill(x.briefFor, { name: p[0] ?? '', role: p[1] ?? '' })}
        </p>
        <p className="hs-aitext">
          <Seg s={x.briefs[who] ?? ''} />
        </p>
      </div>
    </div>
  );
}

function Draft({ t }: { t: Props }) {
  const x = t.aiX;
  const [text, setText] = useState(strip(t.ai2w));
  const [mode, setMode] = useState<'read' | 'edit' | 'sent'>('read');
  const [short, setShort] = useState(false);

  return (
    <div className="hs-draft">
      <div className="hs-mail">
        <p className="hs-mail-h">
          <span>Crescent Clinics · Dr. Elena</span>
          <span className="sc-tag dang">INV-0158 · 7 d</span>
        </p>
        <div className="hs-aicard">
          <p className="sc-ai-t">
            <Ico n="spark" />
            {mode === 'edit' ? x.editing : t.ai2t}
          </p>
          {mode === 'edit' ? (
            <textarea
              aria-label={t.ai2t}
              rows={4}
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
          ) : (
            <p className="hs-aitext">{text}</p>
          )}
        </div>
        {mode === 'sent' ? (
          <div className="hs-row">
            <p className="sc-done" role="status">
              <Ico n="check" />
              {x.sent}
            </p>
            <button
              type="button"
              className="sc-b"
              onClick={() => {
                setMode('read');
                act('draft_undo');
              }}
            >
              {x.undo}
            </button>
          </div>
        ) : (
          <div className="hs-row">
            {mode === 'edit' ? (
              <button type="button" className="sc-b pri" onClick={() => setMode('read')}>
                {x.done}
              </button>
            ) : (
              <>
                <button
                  type="button"
                  className="sc-b pri"
                  disabled={!text.trim()}
                  onClick={() => {
                    setMode('sent');
                    act('draft_send');
                  }}
                >
                  {t.send}
                </button>
                <button
                  type="button"
                  className="sc-b"
                  onClick={() => {
                    setMode('edit');
                    act('draft_edit');
                  }}
                >
                  {t.edit}
                </button>
                <button
                  type="button"
                  className="sc-b ai"
                  aria-pressed={short}
                  onClick={() => {
                    setText(strip(short ? t.ai2w : x.short));
                    setShort(!short);
                    act('draft_shorter');
                  }}
                >
                  <Ico n="spark" />
                  {short ? x.undo : t.shorter}
                </button>
              </>
            )}
          </div>
        )}
        <p className="sc-fine">{x.nothingSent}</p>
      </div>
    </div>
  );
}

function Ask({ x }: { x: X }) {
  const [q, setQ] = useState(0);
  const rows = x.ans[q] ?? [];
  return (
    <div className="hs-ask">
      <div className="hs-askbox">
        <Ico n="spark" />
        <span key={q} className="hs-type">
          {x.qs[q]}
        </span>
        <kbd dir="ltr">⌘J</kbd>
      </div>
      <div className="hs-chips">
        {x.qs.map((s, i) => (
          <button
            key={s}
            type="button"
            className="hs-chip q"
            aria-pressed={q === i}
            onClick={() => {
              setQ(i);
              act('ask_question');
            }}
          >
            {s}
          </button>
        ))}
      </div>
      <ul className="hs-ans" aria-live="polite" key={q}>
        {rows.map(([a, b], i) => (
          <li key={a} style={{ ['--i' as string]: i }}>
            <span>{a}</span>
            <bdi className="sc-n" dir="ltr">
              {b}
            </bdi>
          </li>
        ))}
      </ul>
      <p className="sc-fine">
        <Ico n="lock" /> {x.scope}
      </p>
    </div>
  );
}

function Import({ t }: { t: Props }) {
  const x = t.aiX;
  const [st, setSt] = useState<'idle' | 'mapping' | 'done'>('idle');
  useEffect(() => {
    if (st !== 'mapping') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const id = setTimeout(() => setSt('done'), reduced ? 0 : 1700);
    return () => clearTimeout(id);
  }, [st]);

  return (
    <div className="hs-import">
      <div className="hs-files">
        <div className="hs-file">
          <b dir="ltr">clients_2026.xlsx</b>
          <span>{strip(t.ai4s1)}</span>
        </div>
        <Ico n="next" className="flip" />
        <div className={cn('hs-file', st === 'done' && 'ok')}>
          <b>{t.ai4f2}</b>
          <span>{st === 'done' ? <Seg s={t.ai4s2} /> : '—'}</span>
        </div>
      </div>
      {st === 'idle' ? (
        <button
          type="button"
          className="sc-b ai hs-map"
          onClick={() => {
            setSt('mapping');
            act('import_map');
          }}
        >
          <Ico n="spark" />
          {x.map}
        </button>
      ) : (
        <>
          <ul className={cn('hs-cols', st)} aria-label={x.colsAria}>
            {x.cols.map(([a, b], i) => (
              <li key={a} style={{ ['--i' as string]: i }}>
                <span dir="ltr">{a}</span>
                <Ico n="next" className="flip" />
                <b>{b}</b>
                <Ico n="check" className="ok" />
              </li>
            ))}
          </ul>
          <div className="hs-row" aria-live="polite">
            {st === 'mapping' ? (
              <p className="sc-fine">{x.mapping}</p>
            ) : (
              <>
                <p className="sc-done">
                  <Ico n="check" />
                  <span>
                    {t.ai4f2} · <Seg s={t.ai4s2} />
                  </span>
                </p>
                <button type="button" className="sc-b" onClick={() => setSt('idle')}>
                  {x.again}
                </button>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}
