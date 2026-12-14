import { Fragment } from 'react';
import type home from '../../../../messages/pages/home.json';

/** The HomeV2 namespace (messages/pages/home.json), shaped like its English entry. */
export type HomeT = (typeof home)['en'];
export type StageT = HomeT['stage'];

/** Plain text: drops the [[ ]] markers that flag number runs. */
export const strip = (s: string) => s.replace(/\[\[|\]\]/g, '');

/** Text in [[double brackets]] renders as a .num run (Geist Mono, isolated left-to-right). */
export function Seg({ s }: { s: string }) {
  return (
    <>
      {s
        .split(/(\[\[[^\]]*\]\])/)
        .filter((p) => p !== '')
        .map((p, i) =>
          p.startsWith('[[') ? (
            <span key={i} className="num">
              {p.slice(2, -2)}
            </span>
          ) : (
            <Fragment key={i}>{p}</Fragment>
          ),
        )}
    </>
  );
}

/** Spark icon used by every AI label on the page. */
export function Spark({ second = true, big = false }: { second?: boolean; big?: boolean }) {
  return (
    <svg className={big ? 'ico' : 'ico s'} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
      {second ? <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" /> : null}
    </svg>
  );
}

/** The selected-pill treatment shared by every switcher: a soft glow under a glass bubble. */
export function Glass() {
  return (
    <>
      <span className="lglow" aria-hidden="true" />
      <span className="glass" aria-hidden="true" />
    </>
  );
}
