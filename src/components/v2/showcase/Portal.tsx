'use client';

import { MILESTONES, gross, usd } from './demo';
import { fmt, useDemo } from './ctx';
import { Ico, N } from './ui';

/** The client portal: Daniel's own view of the same record. Internal notes and other clients never show. */
export default function Portal() {
  const { s, t, act } = useDemo();
  const pt = t.portal;
  const ms = s.milestones;
  const doneN = ms ? MILESTONES.filter((m) => ms[m.id] === 'done').length : 0;
  const quoteOut =
    s.stage.margalla === 'quote' || s.stage.margalla === 'contract' || s.stage.margalla === 'won';

  return (
    <div className="sc-portal">
      <p className="sc-via">
        <Ico n="lock" />
        {pt.via}
      </p>
      <header className="sc-mh">
        <h3>{pt.hello}</h3>
        <p>{pt.sub}</p>
      </header>

      <div className="sc-pgrid">
        <section className="sc-pcard">
          <h4>{pt.project}</h4>
          {ms ? (
            <>
              <p>
                <b>{t.sales.needs.margalla[0]}</b> · <N>P-0058</N>
              </p>
              <p className="sc-prog">
                <span>{fmt(t.projects.progress, { done: doneN, total: MILESTONES.length })}</span>
                <i
                  className="sc-pbar"
                  style={{ ['--p' as string]: String(doneN / MILESTONES.length) }}
                />
              </p>
            </>
          ) : (
            <p className="sc-ghost">{pt.noProject}</p>
          )}
        </section>

        <section className="sc-pcard">
          <h4>{pt.waiting}</h4>
          {ms?.design === 'waiting' ? (
            <div className="sc-prow">
              <span>{pt.approveDesign}</span>
              <button
                type="button"
                className="sc-b pri"
                onClick={() => act({ type: 'milestone', id: 'design' }, pt.approvedOk)}
              >
                {pt.approveBtn}
              </button>
            </div>
          ) : ms?.design === 'done' ? (
            <p className="sc-done">
              <Ico n="check" />
              {pt.approvedOk}
            </p>
          ) : null}
          {s.invoices
            .filter((i) => i.status === 'sent')
            .map((i) => (
              <div className="sc-prow" key={i.id}>
                <span>
                  <N>{i.id}</N> · {i.kind === 'deposit' ? t.finance.deposit : t.finance.milestone}
                </span>
                <button
                  type="button"
                  className="sc-b pri"
                  onClick={() => act({ type: 'clientPay', id: i.id }, pt.payOk)}
                >
                  {fmt(pt.pay, { amount: usd(gross(i.net)) })}
                </button>
              </div>
            ))}
          {ms?.design !== 'waiting' &&
          ms?.design !== 'done' &&
          !s.invoices.some((i) => i.status === 'sent') ? (
            <p className="sc-ghost">{pt.nothingDue}</p>
          ) : null}
        </section>

        <section className="sc-pcard">
          <h4>{pt.docs}</h4>
          <ul className="sc-docs">
            {quoteOut ? (
              <li>
                {pt.docQuote}
                <em className="sc-tag ok">{pt.docState.accepted}</em>
              </li>
            ) : null}
            {s.contract !== 'none' ? (
              <li>
                {pt.docContract}
                <em className={`sc-tag ${s.contract === 'signed' ? 'ok' : 'warn'}`}>
                  {s.contract === 'signed' ? pt.docState.signed : pt.docState.signedYou}
                </em>
              </li>
            ) : null}
            {s.invoices
              .filter((i) => i.status !== 'draft')
              .map((i) => (
                <li key={i.id}>
                  <N>{i.id}</N> · <N>{usd(gross(i.net))}</N>
                  <em
                    className={`sc-tag ${i.status === 'paid' ? 'ok' : i.status === 'received' ? 'warn' : ''}`}
                  >
                    {i.status === 'paid'
                      ? pt.paid
                      : i.status === 'received'
                        ? pt.paidCheck
                        : t.finance.st.sent}
                  </em>
                </li>
              ))}
            {!quoteOut && s.contract === 'none' ? <li className="sc-ghost">–</li> : null}
          </ul>
        </section>

        <section className="sc-pcard">
          <h4>{pt.help}</h4>
          {s.tickets.t318 ? (
            <p className="sc-done">
              <Ico n="check" />
              {pt.askOk}
            </p>
          ) : (
            <>
              <p className="sc-q">“{pt.askText}”</p>
              <button type="button" className="sc-b" onClick={() => act({ type: 'ask' }, pt.askOk)}>
                {pt.askSend}
              </button>
            </>
          )}
        </section>
      </div>
      <p className="sc-fine">{pt.hidden}</p>
    </div>
  );
}
