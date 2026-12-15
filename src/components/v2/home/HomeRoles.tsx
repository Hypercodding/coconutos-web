'use client';

import { useState } from 'react';
import { cn } from '@/lib/cn';
import { Ico, type IconName } from '../showcase/ui';
import { Spark, type HomeT } from './text';
import { tabKeys } from './useTabs';

type Props = Pick<
  HomeT,
  'rolesH' | 'rolesLead' | 'viewAs' | 'sees' | 'never' | 'asks' | 'yourInvoices' | 'roX'
> & {
  roles: Record<Role, { t: string; can: string[]; cant: string[]; q: string; a: string }>;
  hidden: Record<Role, string>;
  tiles: { l: string; all: string[]; by?: Partial<Record<Role, string[]>> }[];
};

const ORDER = ['owner', 'sales', 'pm', 'finance', 'team', 'client'] as const;
type Role = (typeof ORDER)[number];

/** Sample people for each role (names stay as written in every language). */
const PEOPLE: Record<Role, { name: string; ini: string; url: string }> = {
  owner: { name: 'Hannah Weber', ini: 'HW', url: 'studio.coconutos.app/today' },
  sales: { name: 'Leo Martins', ini: 'LM', url: 'studio.coconutos.app/today' },
  pm: { name: 'Maya Collins', ini: 'MC', url: 'studio.coconutos.app/today' },
  finance: { name: 'Nina Park', ini: 'NP', url: 'studio.coconutos.app/today' },
  team: { name: 'Omar Haddad', ini: 'OH', url: 'studio.coconutos.app/today' },
  client: { name: 'Daniel Reyes', ini: 'DR', url: 'studio.coconutos.app/portal/harborview' },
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

/** Which sidebar sections each role can open (Today, Sales, Projects, Finance, Support, Settings). */
const NAV: Record<Role, readonly number[]> = {
  owner: [0, 1, 2, 3, 4, 5],
  sales: [0, 1, 4],
  pm: [0, 2, 4],
  finance: [0, 3, 4],
  team: [0, 2],
  client: [2, 3, 4],
};
const NAV_ICO: readonly IconName[] = ['today', 'sales', 'projects', 'finance', 'support', 'lock'];

/** Roles: pick a role and the same dashboard shows only what that role may see. */
export function HomeRoles({ t }: { t: Props }) {
  const [role, setRole] = useState<Role>('owner');
  const r = t.roles[role];
  const p = PEOPLE[role];
  const onKey = tabKeys(ORDER, role, setRole);

  return (
    <section className="hs hs-dark hs-roles roles2" aria-labelledby="roles">
      <div className="wrap">
        <div className="sechead hs-head">
          <div>
            <p className="eyebrow">{t.roX.eyebrow}</p>
            <h2 className="h2" id="roles">
              {t.rolesH}
            </h2>
          </div>
          <p className="lead-p">{t.rolesLead}</p>
        </div>
        <div className="hs-rpick" role="tablist" aria-label={t.viewAs}>
          <span className="hs-rl" aria-hidden="true">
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
                aria-selected={sel}
                aria-controls="role-panel"
                tabIndex={sel ? 0 : -1}
                onClick={() => setRole(k)}
                onKeyDown={onKey}
              >
                <span className="hs-ini" aria-hidden="true">
                  {PEOPLE[k].ini}
                </span>
                <span>{t.roles[k].t}</span>
              </button>
            );
          })}
        </div>
        <div
          className="sc-frame hs-rframe"
          data-nosnippet=""
          id="role-panel"
          role="tabpanel"
          aria-labelledby={`role-tab-${role}`}
        >
          <div className="sc-bar" aria-hidden="true">
            <i />
            <i />
            <i />
            <span className="sc-url" dir="ltr">
              {p.url}
            </span>
          </div>
          <div className="hs-rapp" key={role}>
            <nav className="hs-rnav" aria-hidden="true">
              <span className="hs-rws">
                <span className="sc-av">CS</span>
                <b>Coconut Studio</b>
              </span>
              {t.roX.nav.map((n, i) => {
                const on = NAV[role].includes(i);
                return (
                  <span key={n} className={cn('hs-rni', !on && 'off', i === 0 && on && 'cur')}>
                    <Ico n={on ? NAV_ICO[i]! : 'lock'} />
                    {n}
                  </span>
                );
              })}
            </nav>
            <div className="hs-rmain">
              <div className="hs-rwho">
                <span className="hs-ini big" aria-hidden="true">
                  {p.ini}
                </span>
                <div>
                  <b>{p.name}</b>
                  <small>{r.t}</small>
                </div>
              </div>
              <div className="hs-tiles">
                {t.tiles.map((x, i) => {
                  const open = WHO[i]!.includes(role);
                  const d = x.by?.[role] ?? x.all;
                  const label = role === 'client' && i === 5 ? t.yourInvoices : x.l;
                  return (
                    <div
                      key={x.l}
                      className="hs-tile"
                      data-shut={open ? 'no' : 'yes'}
                      style={{ ['--i' as string]: i }}
                    >
                      <div className="hs-tl">{label}</div>
                      {open ? (
                        <>
                          <div className="hs-tv">{d[0]}</div>
                          <div className="hs-ts">{d[1]}</div>
                        </>
                      ) : (
                        <>
                          <div className="hs-tv hid" aria-hidden="true">
                            USD ••••••
                          </div>
                          <div className="hs-ts lock">
                            <Ico n="lock" />
                            <span>{t.hidden[role]}</span>
                          </div>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
            <aside className="hs-rside">
              <p className="hs-k">{t.sees}</p>
              <ul className="hs-list">
                {r.can.map((x) => (
                  <li key={x}>
                    <Ico n="check" className="ok" />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
              <p className="hs-k">{t.never}</p>
              <ul className="hs-list no">
                {r.cant.map((x) => (
                  <li key={x}>
                    <Ico n="close" />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
              <div className="hs-aicard">
                <p className="sc-ai-t">
                  <Spark second={false} />
                  <span>{t.asks}</span>
                </p>
                <p className="hs-q">{r.q}</p>
                <p className="hs-aitext">{r.a}</p>
              </div>
            </aside>
          </div>
        </div>
        <p className="hs-label">{t.roX.label}</p>
      </div>
    </section>
  );
}
