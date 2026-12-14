import { Link } from '@/i18n/navigation';
import { SmartLink } from '@/components/ui/SmartLink';
import { links } from '@/lib/site';
import { Seg, Spark, strip, type HomeT } from './text';

/** Hero: audience line, promise, CTAs, and the Today screen of a sample workspace. */
export function HomeHero({ t }: { t: HomeT }) {
  const s = strip;
  return (
    <section className="hero" aria-labelledby="hm-h1">
      <div className="wrap">
        <div className="top">
          <p className="aud">{t.aud}</p>
          <h1 id="hm-h1">
            {t.h1a} <span className="hl">{t.h1b}</span>
            {t.h1c}
          </h1>
          <p className="lead-p">{t.lead}</p>
          <div className="ctas">
            <SmartLink className="btn lead" href={links.signUp}>
              {t.cta}
            </SmartLink>
            <Link className="btn ghost" href="/contact">
              {t.demo}
            </Link>
          </div>
          <p className="note">{t.note}</p>
        </div>

        <div className="stage" data-nosnippet="">
          {/* A picture of the product with sample data: hidden from screen readers as one image would be. */}
          <div className="app" aria-hidden="true">
            <div className="bar">
              <i />
              <i />
              <i />
              <span className="url" dir="ltr">
                studio.coconutos.app/today
              </span>
            </div>
            <div className="appg">
              <aside className="side">
                <div className="ws">
                  <span className="tile">CS</span>
                  <b style={{ fontWeight: 500 }}>Coconut Studio</b>
                </div>
                <div className="it on">
                  <svg className="ico s" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                  </svg>
                  {t.sToday}
                  <span className="n">7</span>
                </div>
                <div className="it">
                  <svg className="ico s" viewBox="0 0 24 24">
                    <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
                  </svg>
                  {t.sDash}
                </div>
                <div className="grp">{t.gSell}</div>
                <div className="it">
                  <svg className="ico s" viewBox="0 0 24 24">
                    <path d="M3 4h18l-7 8v6l-4 2v-8z" />
                  </svg>
                  {t.sLeads}
                  <span className="n">12</span>
                </div>
                <div className="it">
                  <svg className="ico s" viewBox="0 0 24 24">
                    <path d="M3 12l4-4 5 3 5-3 4 4" />
                    <path d="M7 8v8l5 3 5-3V8" />
                  </svg>
                  {t.sDeals}
                </div>
                <div className="it">
                  <svg className="ico s" viewBox="0 0 24 24">
                    <path d="M14 3H6v18h12V7z" />
                    <path d="M14 3v4h4M9 13h6M9 17h4" />
                  </svg>
                  {t.sQuotes}
                </div>
                <div className="it">
                  <svg className="ico s" viewBox="0 0 24 24">
                    <path d="M3 17c3-3 5-8 7-8s-1 8 1 8 3-4 4-4 1 3 3 3h3" />
                    <path d="M3 21h18" />
                  </svg>
                  {t.sContracts}
                </div>
                <div className="grp">{t.gDeliver}</div>
                <div className="it">
                  <svg className="ico s" viewBox="0 0 24 24">
                    <rect x="3" y="4" width="18" height="16" rx="2" />
                    <path d="M9 4v16M15 4v16" />
                  </svg>
                  {t.sProjects}
                </div>
                <div className="it">
                  <svg className="ico s" viewBox="0 0 24 24">
                    <path d="M4 6a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
                  </svg>
                  {t.sFiles}
                </div>
                <div className="grp">{t.gMoney}</div>
                <div className="it">
                  <svg className="ico s" viewBox="0 0 24 24">
                    <path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z" />
                    <path d="M9 8h6M9 12h6" />
                  </svg>
                  {t.sInvoices}
                </div>
                <div className="grp">{t.gSupport}</div>
                <div className="it">
                  <svg className="ico s" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="9" />
                    <circle cx="12" cy="12" r="4" />
                    <path d="m5.6 5.6 3.6 3.6M14.8 14.8l3.6 3.6M18.4 5.6l-3.6 3.6M9.2 14.8l-3.6 3.6" />
                  </svg>
                  {t.sTickets}
                  <span className="n">3</span>
                </div>
                <div className="it">
                  <svg className="ico s" viewBox="0 0 24 24">
                    <circle cx="9" cy="8" r="3.5" />
                    <path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5" />
                    <path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c1.8.7 3 2.5 3.5 5.2" />
                  </svg>
                  {t.sClients}
                </div>
              </aside>
              <div className="main">
                <h3>{t.greet}</h3>
                <div className="sub">{t.sub}</div>
                <div className="brief">
                  <div className="t">
                    <Spark />
                    {t.briefT}
                  </div>
                  <p>
                    <Seg s={t.briefP} />
                  </p>
                </div>
                <div className="acts">
                  <div className="act">
                    <span className="box" />
                    <div>
                      <div>{s(t.a1)}</div>
                      <div className="k">{s(t.a1k)}</div>
                    </div>
                    <div className="r">
                      <span className="mini">{t.decline}</span>
                      <span className="mini dk">{t.approve}</span>
                    </div>
                  </div>
                  <div className="act">
                    <span className="box" />
                    <div>
                      <div>
                        <Seg s={t.a2} />
                      </div>
                      <div className="k">{s(t.a2k)}</div>
                    </div>
                    <div className="r">
                      <span className="mini aib">
                        <Spark />
                        {t.reviewDraft}
                      </span>
                    </div>
                  </div>
                  <div className="act">
                    <span className="box" />
                    <div>
                      <div>{s(t.a3)}</div>
                      <div className="k">
                        <Seg s={t.a3k} />
                      </div>
                    </div>
                    <div className="r">
                      <span className="chip warn">{t.sla}</span>
                    </div>
                  </div>
                  <div className="act">
                    <span className="box" />
                    <div>
                      <div>{s(t.a4)}</div>
                      <div className="k">{s(t.a4k)}</div>
                    </div>
                    <div className="r">
                      <span className="mini">{t.open}</span>
                    </div>
                  </div>
                  <div className="act">
                    <span className="box" />
                    <div>
                      <div>{s(t.a5)}</div>
                      <div className="k">{s(t.a5k)}</div>
                    </div>
                    <div className="r">
                      <span className="mini">{t.open}</span>
                    </div>
                  </div>
                </div>
              </div>
              <aside className="rail">
                <div className="kpi">
                  <div className="l">{t.k1l}</div>
                  <div className="v num">PKR 3.84M</div>
                  <div className="d">
                    <Seg s={t.k1d} />
                  </div>
                  <div className="spark">
                    {[40, 55, 35, 70, 60].map((h) => (
                      <i key={h} style={{ height: `${h}%` }} />
                    ))}
                    <i className="on" style={{ height: '85%' }} />
                    <i className="live" style={{ height: '74%' }} />
                  </div>
                </div>
                <div className="kpi">
                  <div className="l">{t.k2l}</div>
                  <div className="v num">PKR 11.6M</div>
                  <div className="d">
                    <Seg s={t.k2d} />
                  </div>
                </div>
                <div className="kpi">
                  <div className="l">{t.k3l}</div>
                  <div className="v num">PKR 1.12M</div>
                  <div className="d">
                    <Seg s={t.k3d} />
                  </div>
                </div>
                <div className="kpi">
                  <div className="l">{t.k4l}</div>
                  <div className="v">
                    <Seg s={t.k4v} />
                  </div>
                  <div className="d">
                    <Seg s={t.k4d} />
                  </div>
                </div>
              </aside>
            </div>
          </div>
          <p className="sample">{t.sample}</p>
        </div>
      </div>
    </section>
  );
}
