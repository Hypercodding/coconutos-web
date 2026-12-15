'use client';

import { cn } from '@/lib/cn';
import { DEALS, STAGES, deal, history, kpis, usdShort, type DealId, type Stage } from './demo';
import { fmt, tour, useDemo } from './ctx';
import { Avatar, Ico, N } from './ui';

/** Sales: the pipeline board, and the deal's record when one is open. */
export default function Sales() {
  const { s, t, focus, setFocus } = useDemo();
  const st = t.sales;
  const k = kpis(s);
  const open = DEALS.find((d) => d.id === focus);

  return (
    <div className={cn('sc-sales', open && 'has-panel')}>
      <header className="sc-mh">
        <h3>{st.h}</h3>
        <p>{fmt(st.sub, { n: k.openDeals, amount: usdShort(k.pipeline) })}</p>
      </header>
      <div className="sc-sales-g">
        <div className="sc-board" role="list">
          {STAGES.map((stage, i) => {
            const cards = DEALS.filter((d) => s.stage[d.id] === stage);
            return (
              <section key={stage} className="sc-col" role="listitem" aria-label={st.cols[i]}>
                <h4>
                  {st.cols[i]} <N>{cards.length}</N>
                </h4>
                {cards.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    className="sc-card"
                    aria-pressed={focus === d.id}
                    onClick={() => setFocus(focus === d.id ? undefined : d.id)}
                  >
                    <b>{d.client}</b>
                    <span className="sc-card-m">
                      <N>{d.value ? usdShort(d.value) : '–'}</N>
                      <span className="sc-src">{st.src[d.src]}</span>
                    </span>
                    <span className="sc-card-o">
                      {s.owner[d.id] ? (
                        <>
                          <Avatar name={s.owner[d.id]!} tone={1} />
                          {s.owner[d.id]}
                        </>
                      ) : (
                        <em className="sc-tag warn">{t.common.unassigned}</em>
                      )}
                    </span>
                  </button>
                ))}
              </section>
            );
          })}
        </div>
        {open ? <DealPanel id={open.id} /> : null}
      </div>
    </div>
  );
}

function DealPanel({ id }: { id: DealId }) {
  const { s, t, act, setFocus, open, target } = useDemo();
  const st = t.sales;
  const d = deal(id);
  const stage = s.stage[id];
  const si = STAGES.indexOf(stage);
  const next: Stage | undefined = STAGES[si + 1];
  const need = st.needs[id];
  const m = id === 'margalla';

  let action = null;
  if (!s.owner[id]) {
    action = (
      <button
        type="button"
        className="sc-b pri"
        {...tour('take', target)}
        onClick={() => act({ type: 'takeLead', id }, st.takeOk)}
      >
        {st.take}
      </button>
    );
  } else if (m && stage === 'qualified') {
    action = (
      <button
        type="button"
        className="sc-b ai"
        {...tour('send-quote', target)}
        onClick={() => open({ kind: 'quote' })}
      >
        <Ico n="spark" />
        {st.sendQuote}
      </button>
    );
  } else if (m && stage === 'contract') {
    action = (
      <button
        type="button"
        className="sc-b pri"
        onClick={() => act({ type: 'countersign' }, t.today.tasks.countersignOk)}
      >
        {st.countersign}
      </button>
    );
  } else if (next) {
    const label = st.cols[si + 1] ?? '';
    action = (
      <button
        type="button"
        className="sc-b"
        onClick={() => act({ type: 'advance', id }, fmt(st.moveOk, { stage: label }))}
      >
        {fmt(st.move, { stage: label })}
      </button>
    );
  } else {
    action = (
      <p className="sc-done">
        <Ico n="check" />
        {st.won}
      </p>
    );
  }

  return (
    <aside className="sc-panel" aria-label={d.client}>
      <header>
        <div>
          <p className="sc-ref">
            <N>{d.ref}</N> · {st.cols[si]}
          </p>
          <h4>{d.client}</h4>
          <p className="sc-sub">{d.contact}</p>
        </div>
        <button
          type="button"
          className="sc-x"
          aria-label={t.common.close}
          onClick={() => setFocus(undefined)}
        >
          <Ico n="close" />
        </button>
      </header>

      <dl className="sc-fields">
        <div>
          <dt>{st.fields[0]}</dt>
          <dd>{need[0]}</dd>
        </div>
        <div>
          <dt>{st.fields[1]}</dt>
          <dd>{need[1]}</dd>
        </div>
        <div>
          <dt>{st.fields[2]}</dt>
          <dd>{m && si >= 2 ? <N>{usdShort(d.value)}</N> : need[2]}</dd>
        </div>
        <div>
          <dt>{st.fields[3]}</dt>
          <dd>{st.src[d.src]}</dd>
        </div>
      </dl>
      {m && stage === 'new' ? <p className="sc-note">{st.leadNote}</p> : null}

      {m && si <= 1 ? (
        <div className="sc-aibox">
          <p className="sc-ai-t">
            <Ico n="spark" />
            {stage === 'new' ? st.aiFit : st.coverT}
          </p>
          <p>{stage === 'new' ? st.fitText : st.cover}</p>
        </div>
      ) : null}

      <div className="sc-panel-a">{action}</div>

      {m ? (
        <div className="sc-hist">
          <h5>{st.timeline}</h5>
          <ol>
            {history(s).map((e) => (
              <li key={e}>{st.events[e]}</li>
            ))}
          </ol>
        </div>
      ) : null}
    </aside>
  );
}
