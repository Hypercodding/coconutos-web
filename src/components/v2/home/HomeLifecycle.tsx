'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { HomeStage, STAGES, type StageKey } from './HomeStage';
import { Glass, type HomeT } from './text';
import { tabKeys } from './useTabs';

type Props = Pick<HomeT, 'lifeH' | 'lifeLead' | 'stagesAria' | 'stages' | 'stage'>;

/** Where the pinned grid sticks (just under the floating header), and scroll per stage while pinned. */
/** Space the floating header takes; the pinned grid centres in the viewport below it. */
const PIN_TOP = 96;
const PER_STAGE_VH = 30;

/**
 * Desktop scroll story: true on wide, tall screens with motion allowed. Phones, tablets, short
 * screens and reduced motion keep plain tabs (a pinned section on a phone traps the thumb).
 */
function usePin() {
  const [pin, setPin] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(
      '(min-width: 1024px) and (min-height: 760px) and (prefers-reduced-motion: no-preference)',
    );
    const on = () => setPin(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return pin;
}

/**
 * Lifecycle: six stages of one client record. Desktop has a vertical list of tabs beside the
 * product screen; phones get a row of chips above it. Both control the same panel.
 *
 * On large screens the grid pins under the header while the page scrolls through a tall track, and
 * scroll progress picks the stage (native scroll, no wheel hijacking); a lime rail fills beside the
 * list. Clicking or arrowing to a stage scrolls the page to that stage's slot.
 */
export function HomeLifecycle({ t }: { t: Props }) {
  const [stage, setStageRaw] = useState<StageKey>('quote');
  const [back, setBack] = useState(false);
  const pin = usePin();
  const track = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const n = STAGES.length;

  const curKey = useRef<StageKey>('quote');
  const go = useCallback((k: StageKey) => {
    if (curKey.current === k) return;
    setBack(STAGES.indexOf(k) < STAGES.indexOf(curKey.current));
    curKey.current = k;
    setStageRaw(k);
  }, []);

  // Track geometry: where pinning starts and how far it runs.
  const geo = useCallback(() => {
    const el = track.current;
    const g = grid.current;
    if (!el || !g) return { top: 0, span: 1 };
    const stick = parseFloat(getComputedStyle(g).top) || PIN_TOP;
    const top = el.getBoundingClientRect().top + window.scrollY - stick;
    // The scroll run is the spacer after the grid, so it never depends on the grid's height.
    return { top, span: Math.max(1, (window.innerHeight * n * PER_STAGE_VH) / 100) };
  }, [n]);

  // Pass the grid's height to CSS so the sticky offset can centre it below the header.
  useEffect(() => {
    const el = track.current;
    const g = grid.current;
    if (!pin || !el || !g) return;
    // Only ever grows: the grid keeps the tallest stage's height (CSS min-height), so switching
    // stages never moves the pinned grid, which would shift the scroll mapping and flip it back.
    let max = 0;
    const ro = new ResizeObserver(() => {
      if (g.offsetHeight <= max) return;
      max = g.offsetHeight;
      el.style.setProperty('--gh', `${max}px`);
    });
    ro.observe(g);
    return () => ro.disconnect();
  }, [pin]);

  useEffect(() => {
    if (!pin) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const { top, span } = geo();
        const p = Math.min(1, Math.max(0, (window.scrollY - top) / span));
        track.current?.style.setProperty('--lp', p.toFixed(4));
        go(STAGES[Math.min(n - 1, Math.floor(p * n))]!);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pin, geo, go, n]);

  // Picking a stage while pinned scrolls to the middle of its slot (the scroll then selects it).
  const setStage = useCallback(
    (k: StageKey) => {
      if (!pin) return go(k);
      const { top, span } = geo();
      window.scrollTo({ top: top + ((STAGES.indexOf(k) + 0.5) / n) * span, behavior: 'smooth' });
      go(k);
    },
    [pin, geo, go, n],
  );

  const si = STAGES.indexOf(stage);
  const cur = t.stages[si]!;
  const onKey = tabKeys(STAGES, stage, setStage, 'vertical');
  const onChipKey = tabKeys(STAGES, stage, setStage);

  return (
    <section className="life" aria-labelledby="life">
      <div className="wrap lw">
        <div className="sechead">
          <div>
            <h2 className="h2" id="life">
              {t.lifeH}
            </h2>
          </div>
          <p className="lead-p">{t.lifeLead}</p>
        </div>
        <div className="lchips" role="tablist" aria-label={t.stagesAria}>
          {STAGES.map((k, i) => {
            const sel = k === stage;
            return (
              <button
                key={k}
                id={`life-chip-${k}`}
                type="button"
                role="tab"
                className="lchip"
                aria-selected={sel}
                aria-controls="life-panel"
                tabIndex={sel ? 0 : -1}
                onClick={() => setStage(k)}
                onKeyDown={onChipKey}
              >
                {sel ? <Glass /> : null}
                <span className="ln">0{i + 1}</span>
                {t.stages[i]![0]}
              </button>
            );
          })}
        </div>
        <div ref={track} className={pin ? 'life-track' : undefined} data-pin={pin ? '' : undefined}>
          <div className="lifegrid" ref={grid}>
            <div className="ltabs">
              {pin ? (
                <span className="life-rail" aria-hidden="true">
                  <i />
                </span>
              ) : null}
              <ol role="tablist" aria-label={t.stagesAria} aria-orientation="vertical">
                {STAGES.map((k, i) => {
                  const sel = k === stage;
                  const [title, desc] = t.stages[i]!;
                  return (
                    <li key={k} role="presentation">
                      <button
                        id={`life-tab-${k}`}
                        type="button"
                        role="tab"
                        className="ltab"
                        aria-selected={sel}
                        aria-controls="life-panel"
                        tabIndex={sel ? 0 : -1}
                        onClick={() => setStage(k)}
                        onKeyDown={onKey}
                      >
                        {sel ? <Glass /> : null}
                        <span className="ln" style={{ color: sel ? '#0B0B0A' : '#6B6A64' }}>
                          0{i + 1}
                        </span>
                        <span className="lt">
                          <strong style={{ color: sel ? '#0B0B0A' : '#3A3935' }}>{title}</strong>
                          {sel ? <span className="ld">{desc}</span> : null}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
            <div
              className="lstage"
              data-nosnippet=""
              id="life-panel"
              role="tabpanel"
              aria-labelledby={`life-tab-${stage}`}
            >
              <p className="lptext">{cur[1]}</p>
              <div key={stage} className={back ? 'lscreen-in back' : 'lscreen-in'}>
                <HomeStage stage={stage} s={t.stage} />
              </div>
              <span className="lnote">{cur[2]}</span>
            </div>
          </div>
          {pin ? <div aria-hidden="true" style={{ height: `${n * PER_STAGE_VH}vh` }} /> : null}
        </div>
      </div>
    </section>
  );
}
