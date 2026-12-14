import { faqLd, JsonLd } from '@/lib/jsonld';
import type { HomeT } from './text';

/**
 * Questions about Coconut OS. The answers are the home page's FAQPage structured data, so they are
 * also shown on the page (structured data must match what visitors can read).
 */
export function HomeFaq({ faq, locale }: { faq: HomeT['faq']; locale: string }) {
  return (
    <section className="hm-faq" aria-labelledby="hm-faq">
      <div className="wrap">
        <h2 className="h2" id="hm-faq">
          {faq.title}
        </h2>
        <div className="hm-faq-list">
          {faq.items.map((it) => (
            <details key={it.q}>
              <summary>
                <span>{it.q}</span>
                <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <p>{it.a}</p>
            </details>
          ))}
        </div>
      </div>
      <JsonLd data={faqLd(faq.items, locale)} />
    </section>
  );
}
