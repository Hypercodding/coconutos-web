'use client';

import * as Dialog from '@radix-ui/react-dialog';
import { useState, type ReactNode } from 'react';
import { gross, pkr, TAX } from './demo';
import { fmt, useDemo, type DialogSpec } from './ctx';
import { Ico, N } from './ui';

/**
 * The review step before anything "goes out": an accessible dialog (a bottom sheet on phones) with
 * the AI draft in an editable field. Approving only changes the demo state; nothing is sent.
 */
export function DemoDialog({
  spec,
  onClose,
  container,
}: {
  spec: DialogSpec | null;
  onClose: () => void;
  container: HTMLElement | null;
}) {
  return (
    <Dialog.Root open={!!spec} onOpenChange={(o) => (o ? null : onClose())}>
      <Dialog.Portal container={container}>
        <Dialog.Overlay className="sc-ov" />
        <Dialog.Content className="sc-dlg" aria-describedby={undefined}>
          {spec ? (
            <Body spec={spec} key={spec.kind + ('id' in spec ? spec.id : '')} onClose={onClose} />
          ) : null}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function Shell({
  title,
  children,
  onClose,
}: {
  title: ReactNode;
  children: ReactNode;
  onClose: () => void;
}) {
  const { t } = useDemo();
  return (
    <>
      <header className="sc-dh">
        <Dialog.Title className="sc-dt">{title}</Dialog.Title>
        <button type="button" className="sc-x" aria-label={t.common.close} onClick={onClose}>
          <Ico n="close" />
        </button>
      </header>
      {children}
      <p className="sc-fine">{t.common.notSent}</p>
    </>
  );
}

function Body({ spec, onClose }: { spec: DialogSpec; onClose: () => void }) {
  const { s, t, act } = useDemo();
  const c = t.common;
  const [text, setText] = useState(
    spec.kind === 'quote' ? t.sales.cover : spec.kind === 'reminder' ? t.finance.rem : '',
  );
  const done = (fn: () => void) => () => {
    fn();
    onClose();
  };

  if (spec.kind === 'quote' || spec.kind === 'reminder') {
    const quote = spec.kind === 'quote';
    return (
      <Shell title={quote ? t.sales.coverT : t.finance.remT} onClose={onClose}>
        {quote ? (
          <p className="sc-sub">
            Margalla Properties · <N>Q-0087</N> · <N>{pkr(gross(1_850_000))}</N>
          </p>
        ) : (
          <p className="sc-sub">
            Crescent Clinics · <N>INV-0158</N> · <N>{pkr(412_000)}</N>
          </p>
        )}
        <label className="sc-ai-t" htmlFor="sc-draft">
          <Ico n="spark" />
          {c.aiDraft}
        </label>
        <textarea id="sc-draft" rows={6} value={text} onChange={(e) => setText(e.target.value)} />
        <p className="sc-fine">{c.edit}</p>
        <div className="sc-da">
          <button type="button" className="sc-b" onClick={onClose}>
            {c.cancel}
          </button>
          <button
            type="button"
            className="sc-b pri"
            disabled={!text.trim()}
            onClick={done(() =>
              quote
                ? act({ type: 'sendQuote' }, t.sales.quoteSentOk)
                : act({ type: 'approveReminder' }, t.today.tasks.reminderOk),
            )}
          >
            {quote ? c.approveSend : t.finance.remSchedule}
          </button>
        </div>
      </Shell>
    );
  }

  const inv = s.invoices.find((i) => i.id === spec.id);
  if (!inv) return null;
  const label = inv.kind === 'deposit' ? t.finance.deposit : t.finance.milestone;
  const total = gross(inv.net);

  if (spec.kind === 'invoice') {
    return (
      <Shell title={fmt(t.finance.invT, { id: inv.id, label })} onClose={onClose}>
        <p className="sc-sub">Margalla Properties · Faisal Qureshi</p>
        <table className="sc-inv">
          <tbody>
            <tr>
              <td>
                {t.sales.needs.margalla[0]} · {label}
              </td>
              <td>
                <N>{pkr(inv.net)}</N>
              </td>
            </tr>
            <tr>
              <td>{t.finance.tax}</td>
              <td>
                <N>{pkr(inv.net * TAX)}</N>
              </td>
            </tr>
            <tr className="tot">
              <th scope="row">{t.finance.total}</th>
              <td>
                <N>{pkr(total)}</N>
              </td>
            </tr>
          </tbody>
        </table>
        <p className="sc-note">{t.finance.fromContract}</p>
        <p className="sc-note">{t.finance.terms}</p>
        <div className="sc-da">
          <button type="button" className="sc-b" onClick={onClose}>
            {c.cancel}
          </button>
          <button
            type="button"
            className="sc-b pri"
            onClick={done(() => act({ type: 'sendInvoice', id: inv.id }, t.finance.sendOk))}
          >
            {c.approveSend}
          </button>
        </div>
      </Shell>
    );
  }

  return (
    <Shell title={fmt(t.finance.payT, { id: inv.id })} onClose={onClose}>
      <p className="sc-sub">{t.finance.payFrom}</p>
      <p className="sc-amt">
        <N>{pkr(total)}</N>
      </p>
      <p className="sc-match">
        <Ico n="check" />
        {fmt(t.finance.matched, { id: inv.id })}
      </p>
      <div className="sc-da">
        <button type="button" className="sc-b" onClick={onClose}>
          {c.cancel}
        </button>
        <button
          type="button"
          className="sc-b pri"
          onClick={done(() => act({ type: 'confirmPayment', id: inv.id }, t.finance.paidOk))}
        >
          {t.finance.confirm}
        </button>
      </div>
    </Shell>
  );
}
