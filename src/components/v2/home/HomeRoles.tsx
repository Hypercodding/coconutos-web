'use client';

import { useState } from 'react';
import { Glass, Spark, type HomeT } from './text';
import { tabKeys } from './useTabs';

type Props = Pick<
  HomeT,
  'rolesH' | 'rolesLead' | 'viewAs' | 'sees' | 'never' | 'asks' | 'yourInvoices'
> & {
  roles: Record<Role, { t: string; can: string[]; cant: string[]; q: string; a: string }>;
  hidden: Record<Role, string>;
  tiles: { l: string; all: string[]; by?: Partial<Record<Role, string[]>> }[];
};

const ORDER = ['owner', 'sales', 'pm', 'finance', 'team', 'client'] as const;
type Role = (typeof ORDER)[number];

/** Sample people for each role (names stay as written in every language). */
const PEOPLE: Record<Role, { name: string; ini: string; url: string }> = {
  owner: { name: 'Sana Ahmed', ini: 'SA', url: 'studio.coconutos.app/today' },
  sales: { name: 'Bilal Aslam', ini: 'BA', url: 'studio.coconutos.app/today' },
  pm: { name: 'Ayesha Yousuf', ini: 'AY', url: 'studio.coconutos.app/today' },
  finance: { name: 'Nadia Malik', ini: 'NM', url: 'studio.coconutos.app/today' },
  team: { name: 'Usman Raza', ini: 'UR', url: 'studio.coconutos.app/today' },
  client: { name: 'Faisal Qureshi', ini: 'FQ', url: 'studio.coconutos.app/portal/margalla' },
};

/** Which roles can open each tile, in tile order. */
const WHO: readonly (readonly Role[])[] = [
  ['owner', 'finance'],
  ['owner', 'sales'],
  ['owner'],
  ORDER,
  ORDER,
  ['owner', 'finance', 'client'],
];

const LOCK = (
  <svg className="ico s" viewBox="0 0 24 24" aria-hidden="true">
    <rect x="5" y="11" width="14" height="10" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </svg>
);

/** Roles: pick a role and the same dashboard shows only what that role may see. */
export function HomeRoles({ t }: { t: Props }) {
  const [role, setRole] = useState<Role>('owner');
  const r = t.roles[role];
  const p = PEOPLE[role];
  const onKey = tabKeys(ORDER, role, setRole);

  return (
    <section className="roles2" aria-labelledby="roles">
      <div className="wrap">
        <div className="sechead">
          <div>
            <h2 className="h2" id="roles">
              {t.rolesH}
            </h2>
          </div>
          <p className="lead-p">{t.rolesLead}</p>
        </div>
        <div className="seg" role="tablist" aria-label={t.viewAs}>
          <span className="seglabel hm-sl" aria-hidden="true">
            {t.viewAs}
          </span>
          {ORDER.map((k) => {
            const sel = k === role;
            return (
              <button
                key={k}
                id={`role-tab-${k}`}
                type="button"
                role="tab"
                className="segb"
                aria-selected={sel}
                aria-controls="role-panel"
                tabIndex={sel ? 0 : -1}
                onClick={() => setRole(k)}
                onKeyDown={onKey}
              >
                {sel ? <Glass /> : null}
                <span>{t.roles[k].t}</span>
              </button>
            );
          })}
        </div>
        <div
          className="vascreen"
          data-nosnippet=""
          id="role-panel"
          role="tabpanel"
          aria-labelledby={`role-tab-${role}`}
        >
          <div className="bar" aria-hidden="true">
            <i />
            <i />
            <i />
            <span className="url" dir="ltr">
              {p.url}
            </span>
          </div>
          <div className="vagrid">
            <div className="vtiles">
              {t.tiles.map((x, i) => {
                const open = WHO[i]!.includes(role);
                const d = x.by?.[role] ?? x.all;
                const label = role === 'client' && i === 5 ? t.yourInvoices : x.l;
                return (
                  <div key={x.l} className="vt" data-shut={open ? 'no' : 'yes'}>
                    <div className="vl">{label}</div>
                    {open ? (
                      <>
                        <div className="vv">{d[0]}</div>
                        <div className="vs">{d[1]}</div>
                      </>
                    ) : (
                      <>
                        <div className="vv hid" aria-hidden="true">
                          PKR ••••••
                        </div>
                        <div className="vs lock">
                          {LOCK}
                          <span>{t.hidden[role]}</span>
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
            <aside className="vside">
              <div className="who2">
                <span className="av" aria-hidden="true">
                  {p.ini}
                </span>
                <div>
                  <b>{p.name}</b>
                  <small>{r.t}</small>
                </div>
              </div>
              <div className="vh">{t.sees}</div>
              <ul className="vlist">
                {r.can.map((x) => (
                  <li key={x}>
                    <svg className="ico s" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="m5 12 5 5 9-10" />
                    </svg>
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
              <div className="vh">{t.never}</div>
              <ul className="vlist no">
                {r.cant.map((x) => (
                  <li key={x}>
                    <svg className="ico s" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M6 6l12 12M18 6 6 18" />
                    </svg>
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
              <div className="vask">
                <div className="t">
                  <Spark second={false} />
                  <span>{t.asks}</span>
                </div>
                <p className="q">{r.q}</p>
                <p className="a">{r.a}</p>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
