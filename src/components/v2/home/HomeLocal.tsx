'use client';

import { Fragment, useState } from 'react';
import { Ico } from '../showcase/ui';
import { Seg, Spark, type HomeT } from './text';
import { tabKeys } from './useTabs';

const CODES = ['PK', 'AE', 'SA', 'US'] as const;
type Code = (typeof CODES)[number];

type Country = {
  name: string;
  cur: string;
  taxShort: string;
  idLabel: string;
  doc: string;
  from: string;
  city: string;
  lines: string[];
  taxName: string;
  pay: string[];
  payShort: string;
  langName: string;
};

type Props = Pick<
  HomeT,
  | 'locH'
  | 'locLead'
  | 'ctryAria'
  | 'dCur'
  | 'dTax'
  | 'dPrinted'
  | 'dPay'
  | 'dRem'
  | 'invAria'
  | 'invNo'
  | 'billTo'
  | 'total'
  | 'payBy'
  | 'draftT'
  | 'loX'
> & { ctry: Record<Code, Country> };

/**
 * Fixed per country: client, tax IDs, amounts and the client-facing reminder, which is written in
 * the client's language whatever language this page is in. Labels come from the page's messages.
 */
const FIXED: Record<
  Code,
  {
    client: string;
    id: string;
    amts: string[];
    tax: string;
    total: string;
    lang: string;
    dir: 'ltr' | 'rtl';
    msg: string;
  }
> = {
  PK: {
    client: 'Margalla Properties',
    id: 'NTN 4512376-8 · STRN 17-00-4512-376-11',
    amts: ['PKR 858,400', 'PKR 150,000'],
    tax: 'PKR 161,344',
    total: 'PKR 1,169,744',
    lang: 'ur',
    dir: 'rtl',
    msg: 'فیصل صاحب، انوائس INV-0161 کی ادائیگی 18 دسمبر تک ہے۔ آپ Raast، بینک ٹرانسفر یا کارڈ سے اسی لنک پر ادا کر سکتے ہیں۔ شکریہ!',
  },
  AE: {
    client: 'Al Noor Trading LLC',
    id: 'TRN 100384920600003',
    amts: ['AED 11,400.00', 'AED 2,000.00'],
    tax: 'AED 670.00',
    total: 'AED 14,070.00',
    lang: 'ar',
    dir: 'rtl',
    msg: 'مرحباً أحمد، نذكّركم بأن الفاتورة INV-0161 مستحقة في 18 ديسمبر. يمكنكم الدفع بالبطاقة أو بالتحويل البنكي من هذا الرابط. شكراً لكم!',
  },
  SA: {
    client: 'Rawabi Consulting',
    id: 'VAT 310459872300003',
    amts: ['SAR 11,650.00', 'SAR 2,050.00'],
    tax: 'SAR 2,055.00',
    total: 'SAR 15,755.00',
    lang: 'ar',
    dir: 'rtl',
    msg: 'مرحباً خالد، نذكّركم بأن الفاتورة INV-0161 مستحقة في 18 ديسمبر. يمكنكم الدفع بالبطاقة أو بالتحويل البنكي من هذا الرابط. شكراً لكم!',
  },
  US: {
    client: 'Northwind Labs Inc.',
    id: 'EIN 88-1946520',
    amts: ['USD 3,100.00', 'USD 540.00'],
    tax: 'USD 0.00',
    total: 'USD 3,640.00',
    lang: 'en',
    dir: 'ltr',
    msg: 'Hi Dana, a friendly reminder that invoice INV-0161 for USD 3,640.00 is due on 18 December. You can pay by card or bank transfer from this link. Thank you!',
  },
};

/** Small round flags (decorative: the country name is always shown). */
const FLAG_BG: Record<Code, string> = {
  PK: 'linear-gradient(90deg, #FFFFFF 0 25%, #01411C 25% 100%)',
  AE: 'linear-gradient(90deg, #FF0000 0 30%, transparent 30%), linear-gradient(180deg, #00732F 0 33.4%, #FFFFFF 33.4% 66.7%, #000000 66.7% 100%)',
  SA: '#006C35',
  US: 'linear-gradient(#3C3B6E, #3C3B6E) 0 0 / 50% 54% no-repeat, repeating-linear-gradient(180deg, #B22234 0 1.85px, #FFFFFF 1.85px 3.7px)',
};

function Flag({ code }: { code: Code }) {
  return (
    <span className="hm-flag" aria-hidden="true">
      <span className="hm-flag-f" style={{ background: FLAG_BG[code] }}>
        {code === 'PK' ? (
          <>
            <span className="pk1" />
            <span className="pk2" />
            <span className="pk3" />
          </>
        ) : null}
        {code === 'SA' ? (
          <>
            <span className="sa1" />
            <span className="sa2" />
          </>
        ) : null}
      </span>
    </span>
  );
}

/**
 * Local: pick a client country and the same invoice changes currency, tax, IDs and payment.
 * `fontClass` defines the Arabic and Urdu font variables, which the page only loads in those locales.
 */
export function HomeLocal({ t, fontClass }: { t: Props; fontClass: string }) {
  const [code, setCode] = useState<Code>('PK');
  const c = t.ctry[code];
  const f = FIXED[code];
  const onKey = tabKeys(CODES, code, setCode);

  return (
    <section className="hs hs-light hs-loc local2" aria-labelledby="local">
      <div className="wrap lcols">
        <div className="lleft">
          <p className="eyebrow">{t.loX.eyebrow}</p>
          <h2 className="h2" id="local">
            {t.locH}
          </h2>
          <p className="lead-p">{t.locLead}</p>
          <div className="ctry hs-ctry" role="tablist" aria-label={t.ctryAria}>
            {CODES.map((k) => {
              const sel = k === code;
              return (
                <button
                  key={k}
                  id={`ctry-tab-${k}`}
                  type="button"
                  role="tab"
                  className="cb hm-cb"
                  aria-selected={sel}
                  aria-controls="ctry-panel"
                  tabIndex={sel ? 0 : -1}
                  onClick={() => setCode(k)}
                  onKeyDown={onKey}
                >
                  <Flag code={k} />
                  <span>{t.ctry[k].name}</span>
                </button>
              );
            })}
          </div>
          <p className="hs-k hs-chgk">{t.loX.changed}</p>
          <dl className="chg hs-chg" key={code}>
            <div>
              <dt>{t.dCur}</dt>
              <dd>{c.cur}</dd>
            </div>
            <div>
              <dt>{t.dTax}</dt>
              <dd>{c.taxShort}</dd>
            </div>
            <div>
              <dt>{t.dPrinted}</dt>
              <dd>{c.idLabel}</dd>
            </div>
            <div>
              <dt>{t.dPay}</dt>
              <dd>{c.payShort}</dd>
            </div>
            <div>
              <dt>{t.dRem}</dt>
              <dd>{c.langName}</dd>
            </div>
          </dl>
        </div>
        <div
          className="lright"
          data-nosnippet=""
          id="ctry-panel"
          role="tabpanel"
          aria-labelledby={`ctry-tab-${code}`}
        >
          <div className="sc-frame hs-lframe">
            <div className="sc-bar" aria-hidden="true">
              <i />
              <i />
              <i />
              <span className="sc-url" dir="ltr">
                studio.coconutos.app/finance/INV-0161
              </span>
            </div>
            <article className="inv" aria-label={t.invAria} key={code}>
              <div className="ih">
                <div className="ifrom">
                  <span className="tile" aria-hidden="true">
                    CS
                  </span>
                  <div>
                    <b>Coconut Studio</b>
                    <small>{c.from}</small>
                  </div>
                </div>
                <div className="ititle">
                  <b>{c.doc}</b>
                  <small>
                    <Seg s={t.invNo} />
                  </small>
                </div>
              </div>
              <div className="ibill">
                <div>
                  <div className="l">{t.billTo}</div>
                  <b>{f.client}</b>
                  <span>{c.city}</span>
                </div>
                <div>
                  <div className="l">{c.idLabel}</div>
                  <span className="num hm-id">
                    {f.id.split(' · ').map((x, i) => (
                      <Fragment key={x}>
                        {i ? ' · ' : null}
                        <span>{x}</span>
                      </Fragment>
                    ))}
                  </span>
                </div>
              </div>
              <div className="ilines">
                {c.lines.map((n, i) => (
                  <div key={n} className="ir">
                    <span>{n}</span>
                    <span className="num">{f.amts[i]}</span>
                  </div>
                ))}
                <div className="ir tx">
                  <span>{c.taxName}</span>
                  <span className="num">{f.tax}</span>
                </div>
                <div className="ir tot">
                  <span>{t.total}</span>
                  <span className="num">{f.total}</span>
                </div>
              </div>
              <div className="ipay">
                <span className="l hm-payl">{t.payBy}</span>
                {c.pay.map((p) => (
                  <span key={p} className="pb2">
                    {p}
                  </span>
                ))}
              </div>
            </article>
          </div>
          <div className={`adraft hs-wa2 ${fontClass}`}>
            <div className="t">
              <Spark second={false} />
              <span>{t.draftT.replace('{lang}', c.langName)}</span>
            </div>
            <div className="hs-bubble" key={code}>
              <p lang={f.lang} dir={f.dir} className={`hm-draft hm-draft-${f.lang}`}>
                {f.msg}
              </p>
              <small dir="ltr">
                <Ico n="wa" /> 09:30
              </small>
            </div>
          </div>
          <p className="hs-label">{t.loX.label}</p>
        </div>
      </div>
    </section>
  );
}
