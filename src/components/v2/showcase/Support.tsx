'use client';

import { useState } from 'react';
import { gross, usd, type TicketId } from './demo';
import { fmt, tour, useDemo } from './ctx';
import { Ico, N } from './ui';

const META: Record<TicketId, { prio: 'high' | 'normal' | 'low'; due: string }> = {
  t231: { prio: 'high', due: '1h 12m' },
  t229: { prio: 'normal', due: '5h 30m' },
  t226: { prio: 'low', due: '' },
  t318: { prio: 'normal', due: '4h' },
};
const ORDER: TicketId[] = ['t318', 't231', 't229', 't226'];

/** What the team already knows about each client, from the same records the other modules use. */
const CONTEXT: Record<string, { projects: string[]; invoices: string[] }> = {
  'Halcyon Retail': { projects: ['P-0044'], invoices: ['INV-0159'] },
  'Cedar Schools': { projects: ['P-0049'], invoices: ['INV-0157'] },
  'Atlas Foods': { projects: ['P-0052'], invoices: ['INV-0160', 'INV-0149'] },
};

/** Support: tickets with the client's whole record beside them, and an AI draft the team edits. */
export default function Support() {
  const { s, t, focus, setFocus } = useDemo();
  const st = t.support;
  const list = ORDER.filter((id) => s.tickets[id]);
  const openN = list.filter((id) => s.tickets[id] === 'open').length;
  const sel = (
    focus && list.includes(focus as TicketId) ? focus : list.find((id) => s.tickets[id] === 'open')
  ) as TicketId | undefined;

  return (
    <div className="sc-support">
      <header className="sc-mh">
        <h3>{st.h}</h3>
        <p>{fmt(st.sub, { n: openN })}</p>
      </header>
      <div className="sc-split">
        <ul className="sc-list">
          {list.map((id) => {
            const [ref, title, client] = st.tickets[id];
            const state = s.tickets[id]!;
            return (
              <li key={id}>
                <button
                  type="button"
                  className="sc-row"
                  aria-pressed={sel === id}
                  onClick={() => setFocus(id)}
                >
                  <span>
                    <b>{title}</b>
                    <small>
                      <N>{ref}</N> · {client}
                    </small>
                  </span>
                  <em
                    className={`sc-tag ${state === 'open' ? (META[id].prio === 'high' ? 'dang' : 'warn') : 'ok'}`}
                  >
                    {state === 'open' ? st.prio[META[id].prio] : st.st.replied}
                  </em>
                </button>
              </li>
            );
          })}
        </ul>
        <div className="sc-detail">
          {sel ? <Ticket id={sel} key={sel} /> : <p className="sc-ghost">{st.pick}</p>}
        </div>
      </div>
    </div>
  );
}

function Ticket({ id }: { id: TicketId }) {
  const { s, t, act, target } = useDemo();
  const st = t.support;
  const [ref, title, client, message] = st.tickets[id];
  const state = s.tickets[id]!;
  const draft = (st.replies as Record<string, string>)[id];
  const [text, setText] = useState(draft ?? '');

  const ctx: { projects: string[]; invoices: string[] } =
    client === 'Harborview Properties'
      ? {
          projects: s.milestones ? ['P-0058'] : [],
          invoices: s.invoices.map(
            (i) => `${i.id} · ${usd(gross(i.net))} · ${t.finance.st[i.status]}`,
          ),
        }
      : (CONTEXT[client ?? ''] ?? { projects: [] as string[], invoices: [] as string[] });

  return (
    <>
      <p className="sc-ref">
        <N>{ref}</N> · {client}
      </p>
      <h4>{title}</h4>
      <p className="sc-sub">{state === 'open' ? fmt(st.dueIn, { t: META[id].due }) : st.met}</p>
      <blockquote className="sc-msg">{message}</blockquote>

      <div className="sc-ctx">
        <p className="sc-ai-t plain">{st.context}</p>
        <div>
          <span>{st.projects}</span>
          {ctx.projects.length ? ctx.projects.map((p) => <N key={p}>{p}</N>) : '–'}
        </div>
        <div>
          <span>{st.invoices}</span>
          {ctx.invoices.length ? ctx.invoices.map((p) => <N key={p}>{p}</N>) : '–'}
        </div>
      </div>

      {draft && state === 'open' ? (
        <div className="sc-reply">
          <label className="sc-ai-t" htmlFor={`sc-r-${id}`}>
            <Ico n="spark" />
            {st.suggest}
          </label>
          <textarea
            id={`sc-r-${id}`}
            value={text}
            rows={4}
            onChange={(e) => setText(e.target.value)}
          />
          <p className="sc-fine">{t.common.edit}</p>
          <button
            type="button"
            className="sc-b pri"
            disabled={!text.trim()}
            {...tour(`reply-${id}`, target)}
            onClick={() => act({ type: 'reply', id }, st.sentOk)}
          >
            {st.send}
          </button>
        </div>
      ) : state === 'replied' && draft ? (
        <div className="sc-sent">
          <p className="sc-done">
            <Ico n="check" />
            {st.sentOk}
          </p>
          <blockquote className="sc-msg mine">{text || draft}</blockquote>
        </div>
      ) : null}
    </>
  );
}
