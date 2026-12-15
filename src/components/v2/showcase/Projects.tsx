'use client';

import { MILESTONES, day, gross, usd, type MsId } from './demo';
import { fmt, tour, useDemo } from './ctx';
import { Avatar, Ico, N } from './ui';

const OTHERS = [
  { id: 'indus', ref: 'P-0052', client: 'Atlas Foods', health: 'risk', done: 1, total: 4 },
  { id: 'cedar', ref: 'P-0049', client: 'Cedar Schools', health: 'track', done: 3, total: 4 },
  { id: 'halcyon', ref: 'P-0044', client: 'Halcyon Retail', health: 'ongoing', done: 4, total: 12 },
] as const;

/** Projects: Harborview's P-0058 appears the moment its contract is signed, with milestones from the quote. */
export default function Projects() {
  const { s, t, focus, setFocus } = useDemo();
  const pt = t.projects;
  const ms = s.milestones;
  const doneN = ms ? MILESTONES.filter((m) => ms[m.id] === 'done').length : 0;
  const sel = focus ?? (ms ? 'p58' : 'indus');

  return (
    <div className="sc-projects">
      <header className="sc-mh">
        <h3>{pt.h}</h3>
        <p>{fmt(pt.sub, { n: 3 + (ms ? 1 : 0) })}</p>
      </header>
      <div className="sc-split">
        <ul className="sc-list">
          {ms ? (
            <li>
              <button
                type="button"
                className="sc-row"
                aria-pressed={sel === 'p58'}
                onClick={() => setFocus('p58')}
              >
                <span>
                  <b>{t.sales.needs.margalla[0]}</b>
                  <small>
                    <N>P-0058</N> · Harborview Properties
                  </small>
                </span>
                <em className="sc-tag ok">{doneN ? pt.health.track : pt.health.new}</em>
              </button>
            </li>
          ) : (
            <li className="sc-ghost">{pt.pending}</li>
          )}
          {OTHERS.map((p) => (
            <li key={p.id}>
              <button
                type="button"
                className="sc-row"
                aria-pressed={sel === p.id}
                onClick={() => setFocus(p.id)}
              >
                <span>
                  <b>{pt.others[p.id][0]}</b>
                  <small>
                    <N>{p.ref}</N> · {p.client}
                  </small>
                </span>
                <em
                  className={`sc-tag ${p.health === 'risk' ? 'warn' : p.health === 'track' ? 'ok' : ''}`}
                >
                  {pt.health[p.health]}
                </em>
              </button>
            </li>
          ))}
        </ul>
        <div className="sc-detail">
          {sel === 'p58' && ms ? (
            <P58 />
          ) : (
            <Other id={(OTHERS.find((o) => o.id === sel) ?? OTHERS[0]).id} />
          )}
        </div>
      </div>
    </div>
  );
}

function P58() {
  const { s, t, act, target, locale } = useDemo();
  const pt = t.projects;
  const ms = s.milestones!;
  const doneN = MILESTONES.filter((m) => ms[m.id] === 'done').length;
  const nextDue = MILESTONES.find((m) => ms[m.id] !== 'done');

  const finish = (id: MsId) => {
    const share = MILESTONES.find((m) => m.id === id)!.share;
    const inv = `INV-${String(161 + s.invoices.length).padStart(4, '0')}`;
    act({ type: 'milestone', id }, share ? fmt(pt.billedOk, { inv }) : pt.doneOk);
  };

  return (
    <>
      <p className="sc-ref">
        <N>P-0058</N> · Harborview Properties
      </p>
      <h4>{t.sales.needs.margalla[0]}</h4>
      <div className="sc-meta">
        <span>
          {pt.pm}: <Avatar name="Sara Javed" tone={2} /> Sara Javed
        </span>
        <span>{pt.team}: Ryan Cole, Lena Fischer</span>
      </div>
      <p className="sc-prog">
        <span>{fmt(pt.progress, { done: doneN, total: MILESTONES.length })}</span>
        <i className="sc-pbar" style={{ ['--p' as string]: String(doneN / MILESTONES.length) }} />
      </p>
      <ol className="sc-ms">
        {MILESTONES.map((m) => {
          const state = ms[m.id];
          const can = state === 'active' || state === 'waiting';
          return (
            <li key={m.id} className={state} {...tour(`ms-${m.id}`, target)}>
              <span className="sc-dot" aria-hidden="true">
                {state === 'done' ? <Ico n="check" /> : null}
              </span>
              <span className="sc-ms-x">
                <b>{pt.ms[m.id]}</b>
                <small>
                  {pt.msState[state]} · {day(locale, m.due)}
                  {m.share ? (
                    <>
                      {' '}
                      · {pt.billable} <N>{usd(gross(18_500 * m.share))}</N>
                    </>
                  ) : null}
                </small>
              </span>
              {can ? (
                <button type="button" className="sc-b" onClick={() => finish(m.id)}>
                  {pt.markDone}
                </button>
              ) : null}
            </li>
          );
        })}
      </ol>
      {nextDue ? (
        <p className="sc-sub">
          {pt.nextDue}: {pt.ms[nextDue.id]} · {day(locale, nextDue.due)}
        </p>
      ) : null}
    </>
  );
}

function Other({ id }: { id: (typeof OTHERS)[number]['id'] }) {
  const { t } = useDemo();
  const p = OTHERS.find((o) => o.id === id)!;
  const pt = t.projects;
  return (
    <>
      <p className="sc-ref">
        <N>{p.ref}</N> · {p.client}
      </p>
      <h4>{pt.others[id][0]}</h4>
      <p className="sc-sub">{pt.others[id][1]}</p>
      <p className="sc-prog">
        <span>{fmt(pt.progress, { done: p.done, total: p.total })}</span>
        <i className="sc-pbar" style={{ ['--p' as string]: String(p.done / p.total) }} />
      </p>
    </>
  );
}
