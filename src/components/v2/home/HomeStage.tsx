import { Seg, type StageT } from './text';

export const STAGES = ['lead', 'quote', 'contract', 'project', 'invoice', 'support'] as const;
export type StageKey = (typeof STAGES)[number];

const QUOTE_AMOUNTS = ['250,000', '420,000', '900,000', '130,000', '150,000'];
const MILESTONE_W = ['100%', '58%', '0%', '0%'];
const TICK = 'M5 12.5l4.5 4.5L19 7.5';
const DOTS = 'M6 12h.01M12 12h.01M18 12h.01';

/**
 * The lifecycle product screen: one sample record (Margalla Properties) at each stage. Labels are
 * translated; names, IDs and amounts stay as they would in the product.
 */
export function HomeStage({ stage, s }: { stage: StageKey; s: StageT }) {
  return (
    <div className="hm-st">
      <div className="hm-st-bar">
        <span className="hm-st-logo" aria-hidden="true">
          C
        </span>
        <span className="hm-st-crumb">
          <span dir="ltr">coconutstudio.coconutos.app</span>
          {s.crumbs[stage].map((c) => (
            <span key={c}>
              <span aria-hidden="true"> / </span>
              <bdi>{c}</bdi>
            </span>
          ))}
        </span>
      </div>

      {stage === 'lead' ? (
        <div className="hm-st-body hm-st-cols">
          <div className="hm-st-col">
            <div className="hm-st-who">
              <span className="hm-st-av" aria-hidden="true">
                FQ
              </span>
              <span className="hm-st-tt">
                <strong>Faisal Qureshi</strong>
                <span className="hm-st-mut">{s.lead.role}</span>
              </span>
            </div>
            <div className="hm-st-bubble">
              {s.lead.msg}
              <span className="hm-st-bmeta">{s.lead.meta}</span>
            </div>
            <span className="hm-st-mut">{s.lead.became}</span>
          </div>
          <div className="hm-st-col hm-st-card">
            <span className="hm-st-ai">{s.lead.filled}</span>
            {s.lead.fields.map(([k, v]) => (
              <div key={k} className="hm-st-kv">
                <span className="hm-st-mutc">{k}</span>
                <strong>{v}</strong>
              </div>
            ))}
            <span className="hm-st-btn dk">{s.lead.convert}</span>
          </div>
        </div>
      ) : null}

      {stage === 'quote' ? (
        <div className="hm-st-body">
          <div className="hm-st-head">
            <span className="hm-st-tt">
              <strong className="hm-st-title">{s.quote.title}</strong>
              <span className="hm-st-mut">{s.quote.sub}</span>
            </span>
            <span className="hm-st-pill blue">{s.quote.viewed}</span>
          </div>
          <div className="hm-st-table">
            {s.quote.lines.map((name, i) => (
              <div key={name} className="hm-st-row">
                <span>{name}</span>
                <span className="num">{QUOTE_AMOUNTS[i]}</span>
              </div>
            ))}
            <div className="hm-st-row mut">
              <span>{s.quote.tax}</span>
              <span className="num">296,000</span>
            </div>
            <div className="hm-st-row tot">
              <span>{s.quote.total}</span>
              <span className="num">PKR 2,146,000</span>
            </div>
          </div>
          <div className="hm-st-foot">
            <span className="hm-st-mut">{s.quote.terms}</span>
            <span className="hm-st-btn lime">{s.quote.send}</span>
          </div>
        </div>
      ) : null}

      {stage === 'contract' ? (
        <div className="hm-st-body">
          <span className="hm-st-tt">
            <strong className="hm-st-title">{s.contract.title}</strong>
            <span className="hm-st-mut">{s.contract.sub}</span>
          </span>
          {s.contract.signers.map((g, i) => (
            <div key={g.who} className={i === 0 ? 'hm-st-signer' : 'hm-st-signer wait'}>
              <span className="hm-st-dot" aria-hidden="true">
                <svg width="13" height="13" viewBox="0 0 24 24">
                  <path d={i === 0 ? TICK : DOTS} />
                </svg>
              </span>
              <span className="hm-st-tt grow">
                <strong>{g.who}</strong>
                <span className="hm-st-mut">{g.how}</span>
              </span>
              <span className="hm-st-state">{g.state}</span>
            </div>
          ))}
          <span className="hm-st-mut">{s.contract.after}</span>
        </div>
      ) : null}

      {stage === 'project' ? (
        <div className="hm-st-body">
          <div className="hm-st-head">
            <span className="hm-st-tt">
              <strong className="hm-st-title">{s.project.title}</strong>
              <span className="hm-st-mut">{s.project.sub}</span>
            </span>
            <span className="hm-st-pill ok">{s.project.status}</span>
          </div>
          {s.project.milestones.map(([name, note], i) => (
            <div key={name} className="hm-st-ms">
              <div className="hm-st-msh">
                <strong>{name}</strong>
                <span className="hm-st-mutc">{note}</span>
              </div>
              <div className="hm-st-track" aria-hidden="true">
                <div className={i < 2 ? 'on' : ''} style={{ width: MILESTONE_W[i] }} />
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {stage === 'invoice' ? (
        <div className="hm-st-body hm-st-cols">
          <div className="hm-st-col">
            <div className="hm-st-head">
              <span className="hm-st-tt">
                <strong className="hm-st-title">{s.invoice.title}</strong>
                <span className="hm-st-mut">{s.invoice.sub}</span>
              </span>
              <span className="hm-st-pill ok">{s.invoice.paid}</span>
            </div>
            <div className="hm-st-lines">
              <div className="hm-st-line">
                <span className="hm-st-mutc">
                  <Seg s={s.invoice.of} />
                </span>
                <span className="num">740,000</span>
              </div>
              <div className="hm-st-line">
                <span className="hm-st-mutc">{s.invoice.tax}</span>
                <span className="num">118,400</span>
              </div>
              <div className="hm-st-line tot">
                <span>{s.invoice.total}</span>
                <span className="num">PKR 858,400</span>
              </div>
            </div>
            <div className="hm-st-paid">
              <strong>{s.invoice.paidBy}</strong>
              <span>{s.invoice.matched}</span>
            </div>
          </div>
          <div className="hm-st-col narrow">
            <span className="hm-st-label">{s.invoice.reminders}</span>
            {s.invoice.steps.map((d) => (
              <div key={d} className="hm-st-rem">
                <span className="hm-st-when">{d}</span>
                <s>{s.invoice.cancelled}</s>
              </div>
            ))}
            <span className="hm-st-mut">{s.invoice.stopped}</span>
          </div>
        </div>
      ) : null}

      {stage === 'support' ? (
        <div className="hm-st-body">
          <div className="hm-st-head">
            <span className="hm-st-tt">
              <strong className="hm-st-title">{s.support.title}</strong>
              <span className="hm-st-mut">{s.support.sub}</span>
            </span>
            <span className="hm-st-pill ok">{s.support.replied}</span>
          </div>
          <div className="hm-st-sla">
            <div className="hm-st-slah">
              <span>{s.support.target}</span>
              <span>{s.support.hours}</span>
            </div>
            <div className="hm-st-track" aria-hidden="true">
              <div className="on" style={{ width: '30%' }} />
            </div>
          </div>
          <div className="hm-st-msg">
            <strong>{s.support.who}</strong> <Seg s={s.support.reply} />
          </div>
        </div>
      ) : null}
    </div>
  );
}
