import { LevelIcon, MX, type Level } from './levels';
import { SecRoles } from './SecRoles';

/**
 * Who-sees-what matrix. Wide screens get the table; phones get a role switcher with one list per
 * role (the same data). CSS shows one or the other, so only one is in the accessibility tree.
 */
export function SecMatrix({
  dataLabel,
  viewAs,
  roles,
  rows,
  labels,
  shorts,
}: {
  dataLabel: string;
  viewAs: string;
  roles: string[];
  rows: string[];
  labels: Record<Level, string>;
  shorts: Record<Level, string>;
}) {
  return (
    <>
      <div className="sec-mxwrap sec-desk">
        <table className="sec-mx">
          <thead>
            <tr>
              <th scope="col">{dataLabel}</th>
              {roles.map((r, i) => (
                <th key={r} scope="col" className={i === 6 ? 'stf' : undefined}>
                  {r}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, j) => (
              <tr key={r}>
                <th scope="row">{r}</th>
                {MX[j]!.split('').map((k, i) => (
                  <td key={i} className={i === 6 ? 'stf' : undefined}>
                    <LevelIcon k={k as Level} />
                    <span className="sec-sr">{labels[k as Level]}</span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="sec-legend">
          {(['y', 'o', 'n', 's'] as Level[]).map((k) => (
            <span key={k} className="k">
              <LevelIcon k={k} />
              {labels[k]}
            </span>
          ))}
        </div>
      </div>
      <div className="sec-phone">
        <SecRoles viewAs={viewAs} roles={roles} rows={rows} shorts={shorts} staffNote={labels.s} />
      </div>
    </>
  );
}
