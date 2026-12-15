import type { CSSProperties, ReactNode } from 'react';
import { Link } from '@/i18n/navigation';
import { SmartLink } from '@/components/ui/SmartLink';
import { links } from '@/lib/site';
import type { HomeT } from '../text';
import { HeroIntro } from './HeroIntro';
import {
  CLOSE_AT,
  DOTS,
  HERO_COLORS as C,
  INTRO_KEY,
  LINES,
  LOGO_BOX,
  LOGO_CENTER,
  STAGE,
  T,
  lineEnd,
  pct,
} from './timeline';
import './hero.css';

type Vars = CSSProperties & Record<`--${string}`, string>;
const ms = (n: number) => `${Math.round(n)}ms`;

/**
 * Runs before the hero paints (inline, first full load only): plays the intro once per session,
 * never with reduced motion. On any error the hero just shows its final state.
 */
const boot = `(function(){try{var d=document.documentElement;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;if(sessionStorage.getItem('${INTRO_KEY}'))return;sessionStorage.setItem('${INTRO_KEY}','1');d.setAttribute('data-intro','play');d.setAttribute('data-intro-t',String(Date.now()))}catch(e){}})()`;

/**
 * Typing: one span per character (word wrapping kept by grouping each word), each fading in on its
 * own delay. The text stays ordinary inline text in the DOM, so it reads and indexes normally.
 * Arabic and Urdu reveal word by word instead, so letters keep joining.
 */
function Typed({
  text,
  start,
  per,
  rtl,
}: {
  text: string;
  start: number;
  per: number;
  rtl: boolean;
}) {
  const out: ReactNode[] = [];
  let i = 0;
  text.split(/(\s+)/).forEach((tok, w) => {
    if (!tok) return;
    if (/^\s+$/.test(tok)) {
      out.push(tok);
      i += 1;
      return;
    }
    if (rtl) {
      out.push(
        <span key={w} className="hx-c" style={{ '--d': ms(start + i * per) } as Vars}>
          {tok}
        </span>,
      );
      i += Array.from(tok).length;
      return;
    }
    const chars = Array.from(
      new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(tok),
    );
    out.push(
      <span key={w} className="hx-w">
        {chars.map((c, k) => (
          <span key={k} className="hx-c" style={{ '--d': ms(start + (i + k) * per) } as Vars}>
            {c.segment}
          </span>
        ))}
      </span>,
    );
    i += chars.length;
  });
  return <>{out}</>;
}

/**
 * Home hero (dark): the logo tells why Coconut OS exists. Three dots appear, each drawing a line to
 * a business problem; the shell closes around them; then the promise and the CTAs.
 */
export function HeroShell({
  t,
  rtl,
}: {
  /** The hero copy plus the page's shared CTA labels and launch note. */
  t: HomeT['hx'] & Pick<HomeT, 'cta' | 'demo' | 'note'>;
  rtl: boolean;
}) {
  const logoStyle: CSSProperties = {
    left: pct(LOGO_CENTER.x - LOGO_BOX / 2, STAGE.w),
    top: pct(LOGO_CENTER.y - LOGO_BOX / 2, STAGE.h),
    width: pct(LOGO_BOX, STAGE.w),
  };
  const sectionVars: Vars = {
    '--hx-bg': C.bg,
    '--hx-lime': C.lime,
    '--hx-text': C.text,
    '--hx-mut': C.textMuted,
    '--t-shell': ms(T.shell),
    '--t-shell-dur': ms(T.shellDur),
    '--t-close': ms(CLOSE_AT),
    '--t-close-dur': ms(T.closeDur),
    '--t-dim': ms(T.dimAt),
    '--t-dim-dur': ms(T.dimDur),
    '--t-dot-dur': ms(T.dotDur),
    '--t-line-dur': ms(T.lineDur),
    '--t-fade-dur': ms(T.fadeDur),
    '--t-desc-dur': ms(T.descDur),
  };

  return (
    <section className="hx" data-hero-tone="dark" aria-labelledby="hm-h1" style={sectionVars}>
      <script dangerouslySetInnerHTML={{ __html: boot }} />
      <HeroIntro />
      <div className="hx-in">
        {/* The diagram is laid out left to right in every language: it is a picture of the logo. */}
        <div className="hx-stage" dir="ltr">
          <svg
            className="hx-lines"
            viewBox={`0 0 ${STAGE.w} ${STAGE.h}`}
            aria-hidden="true"
            focusable="false"
          >
            {LINES.map((l, i) => (
              <g key={i}>
                <path
                  className="hx-line"
                  d={l.d}
                  pathLength={1}
                  style={{ '--d': ms(T.lines[i]!) } as Vars}
                />
                <circle
                  className="hx-end"
                  cx={l.end.x}
                  cy={l.end.y}
                  r={3}
                  style={{ '--d': ms(lineEnd(i) - 60) } as Vars}
                />
              </g>
            ))}
          </svg>

          <svg
            className="hx-logo"
            viewBox="16 16 88 88"
            style={logoStyle}
            aria-hidden="true"
            focusable="false"
          >
            <defs>
              <radialGradient id="hx-glow">
                <stop offset="0" stopColor={C.lime} stopOpacity=".55" />
                <stop offset=".45" stopColor={C.lime} stopOpacity=".16" />
                <stop offset="1" stopColor={C.lime} stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle className="hx-aura" cx="60" cy="60" r="44" fill="url(#hx-glow)" />
            <circle className="hx-disc" cx="60" cy="60" r="31" fill={C.lime} />
            {/* Starts at six o'clock and runs clockwise. */}
            <circle
              className="hx-ring"
              cx="60"
              cy="60"
              r="31"
              fill="none"
              stroke={C.ring}
              strokeWidth="9"
              pathLength={1}
              transform="rotate(90 60 60)"
            />
            <circle
              className="hx-pulse"
              cx="60"
              cy="60"
              r="36"
              fill="none"
              stroke={C.lime}
              strokeWidth="1"
            />
            {DOTS.map((_, i) => {
              const [cx, cy] = [
                [60, 49],
                [49.5, 66],
                [70.5, 66],
              ][i]!;
              const v = { '--d': ms(T.dots[i]!) } as Vars;
              return (
                <g key={i}>
                  <circle
                    className="hx-dglow"
                    cx={cx}
                    cy={cy}
                    r="15"
                    fill="url(#hx-glow)"
                    style={v}
                  />
                  <circle className="hx-dot" cx={cx} cy={cy} r="7.5" fill={C.dotInk} style={v} />
                </g>
              );
            })}
          </svg>

          <ul className="hx-probs" aria-label={t.problemsAria}>
            {t.problems.map(([h, p], i) => {
              const start = lineEnd(i);
              return (
                <li
                  key={i}
                  className={`hx-p hx-p${i + 1}`}
                  dir={rtl ? 'rtl' : 'ltr'}
                  style={{ '--dl': ms(T.lines[i]!) } as Vars}
                >
                  <strong className="hx-ph">
                    <Typed text={h!} start={start} per={T.typePerChar} rtl={rtl} />
                  </strong>
                  <span className="hx-pd" style={{ '--d': ms(start + T.descAfter) } as Vars}>
                    {p}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="hx-copy">
          <p className="hx-eyebrow" style={{ '--d': ms(T.eyebrow) } as Vars}>
            {t.eyebrow}
          </p>
          <h1 id="hm-h1">
            <span className="hx-l1" style={{ '--d': ms(T.h1a) } as Vars}>
              {t.h1a}
            </span>{' '}
            <span className="hx-l2">
              <Typed text={t.h1b} start={T.h1b} per={T.h1bPerChar} rtl={rtl} />
            </span>
          </h1>
          <p className="hx-lead" style={{ '--d': ms(T.lead) } as Vars}>
            {t.lead}
          </p>
          <div className="hx-ctas">
            <SmartLink
              className="btn lead hx-cta"
              href={links.signUp}
              style={{ '--d': ms(T.ctas) } as Vars}
            >
              {t.cta}
            </SmartLink>
            <Link
              className="btn hx-ghost hx-cta"
              href="/contact"
              style={{ '--d': ms(T.ctas + 70) } as Vars}
            >
              {t.demo}
            </Link>
          </div>
          <p className="hx-note" style={{ '--d': ms(T.ctas + 140) } as Vars}>
            {t.note}
          </p>
        </div>
      </div>
    </section>
  );
}
