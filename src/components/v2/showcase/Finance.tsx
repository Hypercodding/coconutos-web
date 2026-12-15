'use client';

import { cn } from '@/lib/cn';
import { gross, kpis, usd, usdShort, type InvStatus } from './demo';
import { tour, useDemo } from './ctx';
import { Ico, N } from './ui';

const STATIC: {
  id: string;
  client: string;
  amount: number;
  status: 'overdue' | 'sent' | 'paid';
}[] = [
  { id: 'INV-0160', client: 'Atlas Foods', amount: 3_800, status: 'sent' },
  { id: 'INV-0159', client: 'Halcyon Retail', amount: 1_500, status: 'paid' },
  { id: 'INV-0158', client: 'Crescent Clinics', amount: 4_120, status: 'overdue' },
  { id: 'INV-0157', client: 'Cedar Schools', amount: 8_700, status: 'paid' },
];

const TONE: Record<InvStatus | 'overdue', string> = {
  draft: 'ai',
  sent: '',
  received: 'warn',
  paid: 'ok',
  overdue: 'dang',
};

/** Finance: Harborview's invoices sit in the same list as everyone else's, and the totals move with them. */
export default function Finance() {
  const { s, t, open, target, focus } = useDemo();
  const ft = t.finance;
  const k = kpis(s);
  const mine = [...s.invoices].reverse();

  return (
    <div className="sc-finance">
      <header className="sc-mh">
        <h3>{ft.h}</h3>
      </header>
      <div className="sc-fk">
        <div className="sc-kpi">
          <span>{ft.kpis[0]}</span>
          <b>
            <N>{usdShort(k.collected)}</N>
          </b>
        </div>
        <div className="sc-kpi">
          <span>{ft.kpis[1]}</span>
          <b>
            <N>{usdShort(k.outstanding)}</N>
          </b>
        </div>
        <div className="sc-kpi">
          <span>{ft.kpis[2]}</span>
          <b className="dang">
            <N>{usdShort(k.overdue)}</N>
          </b>
        </div>
      </div>

      <table className="sc-table">
        <thead>
          <tr>
            {ft.cols.map((c) => (
              <th key={c} scope="col">
                {c}
              </th>
            ))}
            <th scope="col">
              <span className="sr-only">{t.common.next}</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {mine.map((i) => (
            <tr key={i.id} className={focus === i.id ? 'on' : undefined}>
              <td>
                <N>{i.id}</N>
              </td>
              <td>
                Harborview Properties
                <small>
                  {i.kind === 'deposit' ? ft.deposit : ft.milestone}
                  {i.status === 'sent' || i.status === 'received'
                    ? ` · ${ft.remOn}`
                    : i.status === 'paid'
                      ? ` · ${ft.remStopped}`
                      : ''}
                </small>
              </td>
              <td>
                <N>{usd(gross(i.net))}</N>
              </td>
              <td>
                <em className={`sc-tag ${TONE[i.status]}`}>{ft.st[i.status]}</em>
              </td>
              <td className="sc-ta">
                {i.status === 'draft' ? (
                  <button
                    type="button"
                    className="sc-b pri"
                    {...tour(`send-${i.id}`, target)}
                    onClick={() => open({ kind: 'invoice', id: i.id })}
                  >
                    {ft.reviewSend}
                  </button>
                ) : i.status === 'sent' || i.status === 'received' ? (
                  <button
                    type="button"
                    className={cn('sc-b', i.status === 'received' && 'pri')}
                    {...tour(`pay-${i.id}`, target)}
                    onClick={() => open({ kind: 'payment', id: i.id })}
                  >
                    {ft.record}
                  </button>
                ) : (
                  <Ico n="check" className="ok" />
                )}
              </td>
            </tr>
          ))}
          {STATIC.map((i) => (
            <tr key={i.id}>
              <td>
                <N>{i.id}</N>
              </td>
              <td>{i.client}</td>
              <td>
                <N>{usd(i.amount)}</N>
              </td>
              <td>
                <em className={`sc-tag ${TONE[i.status]}`}>{ft.st[i.status]}</em>
              </td>
              <td className="sc-ta">
                {i.status === 'overdue' ? (
                  s.crescent === 'draft' ? (
                    <button
                      type="button"
                      className="sc-b ai"
                      onClick={() => open({ kind: 'reminder' })}
                    >
                      <Ico n="spark" />
                      {ft.reviewRem}
                    </button>
                  ) : (
                    <small className="sc-okt">{t.today.tasks.reminderOk}</small>
                  )
                ) : i.status === 'paid' ? (
                  <Ico n="check" className="ok" />
                ) : null}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
