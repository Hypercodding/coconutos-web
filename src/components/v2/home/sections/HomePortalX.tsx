'use client';

import { useId, useState } from 'react';
import { track } from '@/lib/analytics/track';
import { cn } from '@/lib/cn';
import { IPhone } from '../../device/IPhone';
import { Ico } from '../../showcase/ui';
import { Seg, type HomeT } from '../text';
import { tabKeys } from '../useTabs';

type Props = Pick<
  HomeT,
  | 'pH'
  | 'pLead'
  | 'f1b'
  | 'f1s'
  | 'f2b'
  | 'f2s'
  | 'f3b'
  | 'f3s'
  | 'pSub'
  | 'pc1l'
  | 'pc1v'
  | 'pc1k'
  | 'pc2l'
  | 'pc2v'
  | 'pc2k'
  | 'approveV3'
  | 'askChanges'
  | 'poX'
>;

const KEYS = ['approve', 'sign', 'pay', 'ask'] as const;
type Key = (typeof KEYS)[number];
const BRANDS = ['#0b3d2e', '#1f3a8a', '#7c2d12', '#3f3f46'] as const;
const act = (action: string) => track('demo_action', { section: 'portal', action });

/**
 * The client portal, as the client meets it: a WhatsApp message, then one tap into the portal to approve, sign, pay or ask. A
 * brand swatch recolours the portal so the owner sees it is theirs.
 */
export function HomePortalX({ t }: { t: Props }) {
  const x = t.poX;
  const uid = useId();
  const [tab, setTab] = useState<Key>('approve');
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState<Partial<Record<Key, boolean>>>({});
  const [brand, setBrand] = useState(0);
  const i = KEYS.indexOf(tab);
  const select = (k: Key) => {
    setTab(k);
    setOpen(false);
  };
  const finish = (k: Key) => {
    setDone((d) => ({ ...d, [k]: true }));
    act(`portal_${k}`);
  };
  const onKey = tabKeys(KEYS, tab, select);
  const feats = [
    [t.f1b, t.f1s, 'check'],
    [t.f2b, t.f2s, 'lock'],
    [t.f3b, t.f3s, 'spark'],
  ] as const;

  return (
    <section className="hs hs-light hs-po" aria-labelledby="hm-portal">
      <div className="wrap hs-split">
        <div className="hs-copy">
          <p className="eyebrow">{x.eyebrow}</p>
          <h2 className="h2" id="hm-portal">
            {t.pH}
          </h2>
          <p className="lead-p">{t.pLead}</p>
          <div className="hs-seg" role="tablist" aria-label={x.tabsAria}>
            {KEYS.map((k, n) => (
              <button
                key={k}
                id={`${uid}-${k}`}
                type="button"
                role="tab"
                aria-selected={tab === k}
                aria-controls={`${uid}-panel`}
                tabIndex={tab === k ? 0 : -1}
                onClick={() => select(k)}
                onKeyDown={onKey}
              >
                {done[k] ? <Ico n="check" /> : null}
                {x.tabs[n]}
              </button>
            ))}
          </div>
          <ul className="hs-feat">
            {feats.map(([b, s, ic]) => (
              <li key={b}>
                <span className="hs-fi">
                  <Ico n={ic} />
                </span>
                <div>
                  <b>{b}</b>
                  <span>{s}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="hs-stage" data-nosnippet="">
          <IPhone
            className="hs-iphone"
            screen={{
              className: cn('hs-phone', open ? 'pt' : 'wa'),
              id: `${uid}-panel`,
              role: 'tabpanel',
              'aria-labelledby': `${uid}-${tab}`,
              style: { ['--brand' as string]: BRANDS[brand] },
            }}
          >
            <div className="hs-status" aria-hidden="true" dir="ltr">
              <b>9:41</b>
              <span>
                <i className="sig" />
                <i className="wifi" />
                <i className="bat" />
              </span>
            </div>
            {!open ? (
              <div className="hs-wa" key={`wa-${tab}`}>
                <div className="hs-wa-h">
                  <Ico n="prev" className="flip" />
                  <span className="hs-wa-av" aria-hidden="true">
                    CS
                  </span>
                  <p>
                    <b>Coconut Studio</b>
                    <small>{x.waFrom}</small>
                  </p>
                </div>
                <div className="hs-bubble">
                  <p>{x.wa[i]}</p>
                  <button
                    type="button"
                    className="hs-walink"
                    onClick={() => {
                      setOpen(true);
                      act('portal_open');
                    }}
                  >
                    <Ico n="lock" />
                    {x.waLink}
                  </button>
                  <small dir="ltr">10:02</small>
                </div>
                <div className="hs-wa-in" aria-hidden="true">
                  <i />
                  <b />
                </div>
              </div>
            ) : (
              <div className="hs-pt" key={`pt-${tab}`}>
                <div className="hs-pt-h">
                  <span className="hs-pt-logo" aria-hidden="true">
                    CS
                  </span>
                  <div>
                    <b>Coconut Studio</b>
                    <small>{t.pSub}</small>
                  </div>
                </div>
                <div className="hs-pt-b" aria-live="polite">
                  {tab === 'approve' ? (
                    <Approve t={t} done={!!done.approve} onDone={() => finish('approve')} />
                  ) : null}
                  {tab === 'sign' ? (
                    <Sign x={x} done={!!done.sign} onDone={() => finish('sign')} />
                  ) : null}
                  {tab === 'pay' ? (
                    <Pay x={x} done={!!done.pay} onDone={() => finish('pay')} />
                  ) : null}
                  {tab === 'ask' ? (
                    <Ask x={x} done={!!done.ask} onDone={() => finish('ask')} />
                  ) : null}
                  <div className="hs-card hs-proj">
                    <p className="hs-k">{t.pc2l}</p>
                    <b>{t.pc2v}</b>
                    <small>{t.pc2k}</small>
                    <span className="hs-prog" aria-hidden="true">
                      <i />
                    </span>
                  </div>
                </div>
                <div className="hs-pt-f">
                  <button
                    type="button"
                    className="sc-b"
                    onClick={() => {
                      setDone((d) => ({ ...d, [tab]: false }));
                      setOpen(false);
                    }}
                  >
                    {x.again}
                  </button>
                </div>
              </div>
            )}
          </IPhone>
          <div className="hs-brand" role="radiogroup" aria-label={x.brandAria}>
            <span>{x.brand}</span>
            {BRANDS.map((c, n) => (
              <button
                key={c}
                type="button"
                role="radio"
                aria-checked={brand === n}
                aria-label={`${x.brand} ${n + 1}`}
                style={{ background: c }}
                onClick={() => {
                  setBrand(n);
                  act('portal_brand');
                }}
              />
            ))}
          </div>
          <p className="hs-label">{x.label}</p>
        </div>
      </div>
    </section>
  );
}

type X = HomeT['poX'];
type Step = { done: boolean; onDone: () => void };

function Done({ s }: { s: string }) {
  return (
    <p className="sc-done hs-ok" role="status">
      <Ico n="check" />
      {s}
    </p>
  );
}

function Approve({ t, done, onDone }: Step & { t: Props }) {
  return (
    <div className="hs-card">
      <p className="hs-k">{t.pc1l}</p>
      <b>{t.pc1v}</b>
      <small>{t.pc1k}</small>
      <div className="hs-thumbs" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      {done ? (
        <Done s={t.poX.approved} />
      ) : (
        <div className="hs-row">
          <button type="button" className="hs-pbtn" onClick={onDone}>
            {t.approveV3}
          </button>
          <span className="sc-b hs-mute">{t.askChanges}</span>
        </div>
      )}
    </div>
  );
}

function Sign({ x, done, onDone }: Step & { x: X }) {
  const [code, setCode] = useState('');
  const ok = /^\d{4}$/.test(code);
  return (
    <div className="hs-card">
      <p className="hs-k">{x.signT}</p>
      <b>{x.signS}</b>
      <div className="hs-doc" aria-hidden="true">
        <i />
        <i />
        <i />
        <i className="s" />
      </div>
      {done ? (
        <Done s={x.signed} />
      ) : (
        <form
          className="hs-code"
          onSubmit={(e) => {
            e.preventDefault();
            // Demo: the first tap fills the sample code, the second signs.
            if (ok) onDone();
            else setCode('4819');
          }}
        >
          <label>
            <span>{x.code}</span>
            <input
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={4}
              placeholder="4 8 1 9"
              dir="ltr"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 4))}
            />
          </label>
          <button type="submit" className="hs-pbtn">
            {x.signBtn}
          </button>
        </form>
      )}
    </div>
  );
}

function Pay({ x, done, onDone }: Step & { x: X }) {
  const [m, setM] = useState(0);
  return (
    <div className="hs-card">
      <p className="hs-k">{x.payT}</p>
      <b>{x.payS}</b>
      {done ? (
        <Done s={x.paid} />
      ) : (
        <>
          <div className="hs-methods" role="radiogroup" aria-label={x.methodsAria}>
            {x.methods.map((s, n) => (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={m === n}
                onClick={() => setM(n)}
              >
                <span aria-hidden="true" className={cn('hs-dot', m === n && 'on')} />
                {s}
              </button>
            ))}
          </div>
          <button type="button" className="hs-pbtn wide" onClick={onDone}>
            <Seg s={x.payBtn} />
          </button>
        </>
      )}
    </div>
  );
}

function Ask({ x, done, onDone }: Step & { x: X }) {
  return (
    <div className="hs-card hs-chat">
      <div className="hs-msg me">{x.askQ}</div>
      {done ? (
        <>
          <div className="hs-msg ai">
            <Ico n="spark" />
            <span>{x.askA}</span>
          </div>
          <p className="sc-fine">
            <Ico n="lock" /> {x.askNote}
          </p>
        </>
      ) : (
        <button type="button" className="hs-pbtn" onClick={onDone}>
          {x.askBtn}
        </button>
      )}
    </div>
  );
}
