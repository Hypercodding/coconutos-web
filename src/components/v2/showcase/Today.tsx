'use client';

import { briefKey, kpis, pending, usdShort } from './demo';
import { fmt, tour, useDemo } from './ctx';
import { Ico, N } from './ui';

/** Today: the AI brief, what needs Maya, and the numbers that matter, all from the shared state. */
export default function Today() {
  const { s, t, act, go, open, target } = useDemo();
  const tt = t.today;
  const k = kpis(s);
  const n = pending(s);
  const c = t.common;
  const K = tt.kpis as [string, string][];

  const done = (msg: string) => (
    <p className="sc-done">
      <Ico n="check" />
      {msg}
    </p>
  );

  return (
    <div className="sc-today">
      <div className="sc-today-main">
        <header className="sc-mh">
          <h3>{tt.greet}</h3>
          <p>{fmt(tt.sub, { n })}</p>
        </header>

        <div className="sc-brief" data-tour="brief">
          <p className="sc-ai-t">
            <Ico n="spark" />
            {tt.briefT}
          </p>
          <p>
            {tt.brief[briefKey(s)]} {tt.brief.rest}
          </p>
        </div>

        <ul className="sc-tasks">
          {s.contract !== 'none' && (
            <li {...tour('countersign', target)}>
              <div className="sc-task-x">
                <b>{tt.tasks.countersign[0]}</b>
                <span>{tt.tasks.countersign[1]}</span>
              </div>
              {s.contract === 'clientSigned' ? (
                <div className="sc-task-a">
                  <button
                    type="button"
                    className="sc-b pri"
                    onClick={() => act({ type: 'countersign' }, tt.tasks.countersignOk)}
                  >
                    {tt.tasks.countersignBtn}
                  </button>
                </div>
              ) : (
                done(tt.tasks.countersignOk)
              )}
            </li>
          )}
          <li data-tour="discount">
            <div className="sc-task-x">
              <b>{tt.tasks.discount[0]}</b>
              <span>{tt.tasks.discount[1]}</span>
            </div>
            {s.discount === 'pending' ? (
              <div className="sc-task-a">
                <button
                  type="button"
                  className="sc-b"
                  onClick={() => act({ type: 'discount', ok: false }, tt.tasks.discountNo)}
                >
                  {c.decline}
                </button>
                <button
                  type="button"
                  className="sc-b pri"
                  onClick={() => act({ type: 'discount', ok: true }, tt.tasks.discountOk)}
                >
                  {c.approve}
                </button>
              </div>
            ) : (
              done(s.discount === 'approved' ? tt.tasks.discountOk : tt.tasks.discountNo)
            )}
          </li>
          <li>
            <div className="sc-task-x">
              <b>{tt.tasks.reminder[0]}</b>
              <span>{tt.tasks.reminder[1]}</span>
            </div>
            {s.crescent === 'draft' ? (
              <div className="sc-task-a">
                <button
                  type="button"
                  className="sc-b ai"
                  data-tour="review"
                  onClick={() => open({ kind: 'reminder' })}
                >
                  <Ico n="spark" />
                  {c.review}
                </button>
              </div>
            ) : (
              done(tt.tasks.reminderOk)
            )}
          </li>
          <li>
            <div className="sc-task-x">
              <b>{tt.tasks.ticket[0]}</b>
              <span>
                {s.tickets.t231 === 'open' && <em className="sc-tag warn">{tt.tasks.sla}</em>}{' '}
                {tt.tasks.ticket[1]}
              </span>
            </div>
            {s.tickets.t231 === 'open' ? (
              <div className="sc-task-a">
                <button type="button" className="sc-b" onClick={() => go('support', 't231')}>
                  {c.open}
                </button>
              </div>
            ) : (
              done(t.support.sentOk)
            )}
          </li>
          <li>
            <div className="sc-task-x">
              <b>{tt.tasks.leads[0]}</b>
              <span>{tt.tasks.leads[1]}</span>
            </div>
            {!s.owner.saffron || !s.owner.zara ? (
              <div className="sc-task-a">
                <button type="button" className="sc-b" onClick={() => go('sales')}>
                  {c.open}
                </button>
                <button
                  type="button"
                  className="sc-b pri"
                  onClick={() => act({ type: 'takeWebLeads' }, tt.tasks.leadsOk)}
                >
                  {tt.tasks.leadsBtn}
                </button>
              </div>
            ) : (
              done(tt.tasks.leadsOk)
            )}
          </li>
        </ul>
      </div>

      <aside className="sc-kpis" aria-label={tt.kpis.map((x) => x[0]).join(', ')}>
        <div className="sc-kpi">
          <span>{K[0]![0]}</span>
          <b>
            <N>{usdShort(k.collected)}</N>
          </b>
          <small>{fmt(K[0]![1], { amount: usdShort(k.invoiced) })}</small>
          <i
            className="sc-pbar"
            style={{ ['--p' as string]: String(Math.min(1, k.collected / k.invoiced)) }}
          />
        </div>
        <div className="sc-kpi">
          <span>{K[1]![0]}</span>
          <b>
            <N>{usdShort(k.pipeline)}</N>
          </b>
          <small>{fmt(K[1]![1], { n: k.openDeals })}</small>
        </div>
        <div className="sc-kpi">
          <span>{K[2]![0]}</span>
          <b className="dang">
            <N>{usdShort(k.overdue)}</N>
          </b>
          <small>{K[2]![1]}</small>
        </div>
        <div className="sc-kpi">
          <span>{K[3]![0]}</span>
          <b>
            <N>{k.projects}</N>
          </b>
          <small>{K[3]![1]}</small>
        </div>
      </aside>
    </div>
  );
}
