import { getTranslations } from 'next-intl/server';
import { initPage, metadataFor, type LocaleParams } from '@/lib/page';
import { Breadcrumbs } from '@/lib/breadcrumbs';
import { faqLd, JsonLd, softwareLd } from '@/lib/jsonld';
import { absoluteUrl, localePath } from '@/lib/seo';
import { links } from '@/lib/site';
import { CURRENCIES, MATRIX, PLAN_NAMES, PRICES } from '@/content/pricing';
import { PageShell } from '@/components/layout/PageShell';
import { PricingState } from '@/components/sections/pricing/PricingState';
import { Split } from '@/components/sections/SectionHeader';
import {
  PricingPlans,
  type Plan,
  type PricingStrings,
} from '@/components/sections/pricing/PricingPlans';
import {
  PricingTable,
  type Cell,
  type CompareGroup,
} from '@/components/sections/pricing/PricingTable';
import { Accordion } from '@/components/ui/Accordion';
import { Heading } from '@/components/ui/Heading';
import { Lead } from '@/components/ui/Lead';
import { Reveal, RevealItem, RevealStagger } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { SmartLink } from '@/components/ui/SmartLink';

export const generateMetadata = metadataFor('pricing', 'Pricing');

export default async function PricingPage({ params }: LocaleParams) {
  const { locale, cl } = await initPage(params, 'pricing');
  const t = await getTranslations({ locale: cl, namespace: 'Pricing' });
  const plans = t.raw('plans') as {
    name: string;
    who: string;
    cta: string;
    lead: string;
    features: string[];
  }[];
  const vals = t.raw('vals') as Record<string, string>;
  const rawGroups = t.raw('groups') as { title: string; rows: string[] }[];
  const groups: CompareGroup[] = rawGroups.map((g, gi) => ({
    title: g.title,
    rows: g.rows.map((rt, ri) => ({
      t: rt,
      cells: (MATRIX[gi]?.[ri] ?? []).map((x): Cell =>
        x === 1
          ? { kind: 'yes', text: t('included') }
          : x === 0
            ? { kind: 'no', text: t('notIncluded') }
            : { kind: 'text', text: vals[x] ?? x },
      ),
    })),
  }));
  const faq = t.raw('faq') as { q: string; a: string }[];
  const extras = t.raw('extras') as { t: string; d: string }[];
  const s: PricingStrings = {
    eyebrow: t('eyebrow'),
    h1: t('h1'),
    lead: t('lead'),
    billing: t('billing'),
    monthly: t('monthly'),
    yearly: t('yearly'),
    save: t('save'),
    currency: t('currency'),
    popular: t('popular'),
    free: t('free'),
    per: t('per'),
    noCard: t('noCard'),
    billedM: t('billedM'),
    billedY: t.raw('billedY') as string,
    foot: t('foot'),
  };
  const url = absoluteUrl(localePath(cl === locale ? locale : 'en', '/pricing'));

  return (
    <PageShell
      locale={locale}
      contentLang={cl}
      closing={{ title: t('close'), lead: t('closingLead') }}
    >
      <Breadcrumbs locale={locale} trail={[{ name: t('meta.title'), path: '/pricing' }]} />
      <JsonLd
        data={[
          softwareLd({
            description: t('lead'),
            url,
            // Every currency the page offers, so "how much is it in PKR" has an answer in the data too.
            offers: CURRENCIES.flatMap((cur) =>
              PLAN_NAMES.map((name, i) => ({
                name: `${name} (${cur})`,
                price: String(PRICES[cur][i]),
                currency: cur,
                description: plans[i]?.who ?? '',
              })),
            ),
            unitText: t('per'),
          }),
          faqLd(faq, cl),
        ]}
      />
      <PricingState>
        <PricingPlans s={s} plans={plans as Plan[]} signUp={links.signUp} />

        <Section id="compare" labelledBy="p-cmp" inner="flex flex-col gap-7">
          <Reveal>
            <Heading id="p-cmp">{t('compare')}</Heading>
          </Reveal>
          <PricingTable
            groups={groups}
            caption={t('tableCap')}
            featureLabel={t('feature')}
            chooseLabel={t('choosePlan')}
            free={t('free')}
            per={t('per')}
          />
        </Section>
      </PricingState>

      <Section tone="sand" labelledBy="p-wa">
        <Split>
          <Reveal className="flex flex-col gap-3.5">
            <Heading id="p-wa">{t('xTitle')}</Heading>
            <Lead>{t('xLead')}</Lead>
          </Reveal>
          <RevealStagger
            as="dl"
            className="m-0 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2"
          >
            {extras.map((e) => (
              <div key={e.t} className="flex flex-col gap-1.5 bg-paper p-[22px]">
                <RevealItem as="dt" y={16} className="text-base font-semibold">
                  {e.t}
                </RevealItem>
                <RevealItem as="dd" y={16} className="t-body m-0 text-[15px] text-ink-2">
                  {e.d}
                </RevealItem>
              </div>
            ))}
          </RevealStagger>
        </Split>
      </Section>

      <Section labelledBy="p-faq">
        <Split>
          <Reveal className="flex flex-col gap-3.5">
            <Heading id="p-faq">{t('faqTitle')}</Heading>
            <Lead>
              {t('faqPre')}
              <SmartLink
                href={links.whatsapp}
                className="font-semibold text-olive underline underline-offset-4"
              >
                {t('faqLink')}
              </SmartLink>
              {t('faqPost')}
            </Lead>
          </Reveal>
          <Reveal delay={0.08}>
            <Accordion items={faq} defaultOpen={0} />
          </Reveal>
        </Split>
      </Section>
    </PageShell>
  );
}
