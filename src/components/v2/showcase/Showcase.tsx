import type { ShowcaseT } from './ctx';
import { DemoApp } from './DemoApp';
import './showcase.css';

/**
 * Right under the dark hero: the heading continues on dark, and the light product frame rises
 * across the edge into the page. The demo is server-rendered on its Today view, so without
 * JavaScript it is still a complete, readable screen.
 */
export function Showcase({ t, locale }: { t: ShowcaseT; locale: string }) {
  return (
    <section className="sc" aria-labelledby="sc-h">
      <div className="wrap">
        <div className="sechead sc-head">
          <div>
            <p className="eyebrow">{t.eyebrow}</p>
            <h2 className="h2" id="sc-h">
              {t.h2}
            </h2>
          </div>
          <p className="lead-p">{t.lead}</p>
        </div>
        <DemoApp t={t} locale={locale} />
      </div>
      <noscript>
        <style>{'.sc .sc-tour,.sc .sc-reset{display:none}'}</style>
      </noscript>
    </section>
  );
}
