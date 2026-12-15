import { Fragment, type ReactNode } from 'react';
import { getLocale, getTranslations } from 'next-intl/server';
import { Container } from '@/components/ui/Container';
import { Heading } from '@/components/ui/Heading';
import { Lead } from '@/components/ui/Lead';

type LegalSection = { h: string; p?: string[]; list?: string[]; p2?: string[]; todo?: string };

const EMAIL = /([a-z]+@coconutos\.app)/g;

/** Plain text with any coconutos.app address turned into a mailto link. */
function withMail(text: string): ReactNode {
  return text.split(EMAIL).map((part, i) =>
    i % 2 ? (
      <a
        key={i}
        href={`mailto:${part}`}
        className="font-medium text-olive underline underline-offset-4"
      >
        {part}
      </a>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

/** Privacy, Terms, Refunds and Data deletion: a draft banner, then numbered-free sections of short paragraphs and lists. */
export type LegalDoc = 'privacy' | 'terms' | 'refunds' | 'dataDeletion';

export async function LegalPage({ doc }: { doc: LegalDoc }) {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: 'Legal' });
  const sections = t.raw(`${doc}.sections`) as LegalSection[];
  return (
    <>
      <section aria-labelledby="h1" className="pt-[clamp(2rem,1.25rem+3.333vw,4.5rem)]">
        <Container className="flex flex-col gap-5">
          <p
            role="note"
            data-legal-draft=""
            className="m-0 flex flex-col gap-1 self-start rounded-xl border border-[#f5d9a8] bg-warn-soft px-4 py-3 text-[15px] text-warn-ink"
          >
            <strong className="font-semibold">{t('draft')}</strong>
            <span className="text-sm">{t('draftNote')}</span>
            {locale !== 'en' ? <span className="text-sm">{t('englishPrevails')}</span> : null}
          </p>
          <Heading as="h1" id="h1">
            {t(`${doc}.h1`)}
          </Heading>
          <Lead size="lg" className="max-w-[660px]">
            {t(`${doc}.lead`)}
          </Lead>
          <p className="m-0 text-sm text-ink-2">
            {t.has(`${doc}.updated`) ? t(`${doc}.updated`) : t('updated')}
          </p>
        </Container>
      </section>
      <section aria-label={t(`${doc}.h1`)} className="pt-12 pb-section lg:pt-16">
        <Container>
          <div className="flex max-w-[720px] flex-col gap-10">
            {sections.map((s) => (
              <section key={s.h} className="flex flex-col gap-3">
                <h2 className="t-h3 m-0 text-h3">{s.h}</h2>
                {s.p?.map((x) => (
                  <p key={x} className="t-body m-0 text-body text-ink-2">
                    {withMail(x)}
                  </p>
                ))}
                {s.list ? (
                  <ul className="t-body m-0 flex list-disc flex-col gap-2 ps-5 text-body text-ink-2 marker:text-muted">
                    {s.list.map((x) => (
                      <li key={x}>{withMail(x)}</li>
                    ))}
                  </ul>
                ) : null}
                {s.p2?.map((x) => (
                  <p key={x} className="t-body m-0 text-body text-ink-2">
                    {withMail(x)}
                  </p>
                ))}
                {s.todo ? (
                  <p className="m-0 rounded-lg border-2 border-dashed border-warn bg-warn-soft px-3.5 py-2.5 text-[15px] font-medium text-warn-ink">
                    {t('todo')}: {s.todo}
                  </p>
                ) : null}
              </section>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
