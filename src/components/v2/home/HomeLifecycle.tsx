'use client';

import { useState } from 'react';
import { HomeStage, STAGES, type StageKey } from './HomeStage';
import { Glass, type HomeT } from './text';
import { tabKeys } from './useTabs';

type Props = Pick<HomeT, 'lifeH' | 'lifeLead' | 'stagesAria' | 'stages' | 'stage'>;

/**
 * Lifecycle: six stages of one client record. Desktop has a vertical list of tabs beside the
 * product screen; phones get a row of chips above it. Both control the same panel.
 */
export function HomeLifecycle({ t }: { t: Props }) {
  const [stage, setStage] = useState<StageKey>('quote');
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
        <div className="lifegrid">
          <div className="ltabs">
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
            <HomeStage stage={stage} s={t.stage} />
            <span className="lnote">{cur[2]}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
