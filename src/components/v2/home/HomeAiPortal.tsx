import { Seg, Spark, strip, type HomeT } from './text';

/** Dark AI section: four things the AI does, each with a small sample card. */
export function HomeAi({ t }: { t: HomeT }) {
  return (
    <section className="aisec" aria-labelledby="hm-ai">
      <div className="wrap">
        <div className="sechead">
          <div>
            <h2 className="h2" id="hm-ai">
              {t.aiH}
            </h2>
          </div>
          <p className="lead-p">{t.aiLead}</p>
        </div>
        <div className="aigrid">
          <div className="aic">
            <h3>{t.ai1h}</h3>
            <p>{t.ai1p}</p>
            <div className="aiw" data-nosnippet="">
              <div className="t">
                <Spark />
                {t.ai1t}
              </div>
              <p>
                <Seg s={t.ai1w} />
              </p>
            </div>
          </div>
          <div className="aic">
            <h3>{t.ai2h}</h3>
            <p>{t.ai2p}</p>
            <div className="aiw" data-nosnippet="">
              <div className="t">
                <Spark />
                {t.ai2t}
              </div>
              <p>
                <Seg s={t.ai2w} />
              </p>
              <div className="bt">
                <span className="mini dk">{t.send}</span>
                <span className="mini">{t.edit}</span>
                <span className="mini aib">{t.shorter}</span>
              </div>
            </div>
          </div>
          <div className="aic">
            <h3>{t.ai3h}</h3>
            <p>{t.ai3p}</p>
            <div className="aiw" data-nosnippet="">
              <div className="ask">
                <Spark />
                {t.ai3q}
                <kbd dir="ltr">⌘J</kbd>
              </div>
              <div className="ans">
                <div className="row">
                  <span>Crescent Clinics</span>
                  <span className="num">PKR 412,000</span>
                </div>
                <div className="row">
                  <span>Halcyon Retail</span>
                  <span className="num">AED 18,500</span>
                </div>
                <div className="row">
                  <span>Indus Foods</span>
                  <span className="num">PKR 96,000</span>
                </div>
              </div>
            </div>
          </div>
          <div className="aic">
            <h3>{t.ai4h}</h3>
            <p>{t.ai4p}</p>
            <div className="aiw" data-nosnippet="">
              <div className="imp">
                <div className="f">
                  <b dir="ltr">clients_2026.xlsx</b>
                  <span>{strip(t.ai4s1)}</span>
                </div>
                <svg className="ico flip" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
                <div className="f">
                  <b>{t.ai4f2}</b>
                  <span>
                    <Seg s={t.ai4s2} />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Client portal: three promises beside a sample portal. */
export function HomePortal({ t }: { t: HomeT }) {
  return (
    <section aria-labelledby="hm-portal">
      <div className="wrap split">
        <div>
          <h2 className="h2" id="hm-portal">
            {t.pH}
          </h2>
          <p className="lead-p" style={{ marginTop: 18 }}>
            {t.pLead}
          </p>
          <ul className="feat">
            <li>
              <span className="ic">
                <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m5 12 5 5 9-10" />
                </svg>
              </span>
              <div>
                <b>{t.f1b}</b>
                <span>{t.f1s}</span>
              </div>
            </li>
            <li>
              <span className="ic">
                <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="4" y="10" width="16" height="11" rx="2" />
                  <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                </svg>
              </span>
              <div>
                <b>{t.f2b}</b>
                <span>{t.f2s}</span>
              </div>
            </li>
            <li>
              <span className="ic">
                <Spark big />
              </span>
              <div>
                <b>{t.f3b}</b>
                <span>{t.f3s}</span>
              </div>
            </li>
          </ul>
        </div>
        <div className="portal" data-nosnippet="">
          <div className="pvia">
            <svg className="ico s" viewBox="0 0 24 24" aria-hidden="true">
              <rect x="5" y="11" width="14" height="10" rx="2" />
              <path d="M8 11V8a4 4 0 0 1 8 0v3" />
            </svg>
            <span>
              <Seg s={t.pvia} />
            </span>
          </div>
          <div className="ph">
            <span className="tile" aria-hidden="true">
              CS
            </span>
            <div>
              <b style={{ fontWeight: 500 }}>Coconut Studio</b>
              <small>{t.pSub}</small>
            </div>
          </div>
          <div className="pb">
            <div className="pc wide">
              <div className="l">{t.pc1l}</div>
              <div className="v">{t.pc1v}</div>
              <div className="k">{t.pc1k}</div>
              <div className="thumbs" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
              <div className="bt">
                <span className="mini dk">{t.approveV3}</span>
                <span className="mini">{t.askChanges}</span>
              </div>
            </div>
            <div className="pc">
              <div className="l">{t.pc2l}</div>
              <div className="v">{t.pc2v}</div>
              <div className="k">{t.pc2k}</div>
              <div className="prog" aria-hidden="true">
                <b style={{ width: '66%' }} />
              </div>
            </div>
            <div className="pc">
              <div className="l">{t.pc3l}</div>
              <div className="v">
                <Seg s={t.pc3v} />
              </div>
              <div className="k">
                <Seg s={t.pc3k} />
              </div>
            </div>
            <div className="pc">
              <div className="l">{t.pc4l}</div>
              <div className="v">{t.pc4v}</div>
              <div className="k">{t.pc4k}</div>
            </div>
            <div className="pc">
              <div className="l">{t.pc5l}</div>
              <div className="v">{t.pc5v}</div>
              <div className="k">{t.pc5k}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
