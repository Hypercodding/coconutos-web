import { getMessages, getTranslations } from 'next-intl/server';
import { isRtl } from '@/i18n/routing';
import { initPage, metadataFor, type LocaleParams } from '@/lib/page';
import { nastaliq, plexArabic } from '@/lib/fonts';
import { links } from '@/lib/site';
import { PageShell } from '@/components/layout/PageShell';
import { HeroShell } from '@/components/v2/home/hero/HeroShell';
import { Showcase } from '@/components/v2/showcase/Showcase';
import type { ShowcaseT } from '@/components/v2/showcase/ctx';
import { HomeLifecycle } from '@/components/v2/home/HomeLifecycle';
import { HomeAi, HomePortal } from '@/components/v2/home/HomeAiPortal';
import { HomeRoles } from '@/components/v2/home/HomeRoles';
import { HomeLocal } from '@/components/v2/home/HomeLocal';
import { HomePricing } from '@/components/v2/home/HomePricing';
import { HomeFaq } from '@/components/v2/home/HomeFaq';
import type { HomeT } from '@/components/v2/home/text';
import '@/components/v2/home/home.css';

export const generateMetadata = metadataFor('home', 'HomeV2', { absoluteTitle: true });

/** Home (v2): dark brand hero, interactive product demo, lifecycle, AI, client portal, roles, local invoicing, pricing, questions, close. */
export default async function HomePage({ params }: LocaleParams) {
  const { locale, cl } = await initPage(params, 'home');
  // The whole page namespace, already merged over English by i18n/request.ts.
  const msgs = (await getMessages({ locale: cl })) as unknown as {
    HomeV2: HomeT;
    ShowcaseV2: ShowcaseT;
  };
  const t = msgs.HomeV2;
  const tf = await getTranslations({ locale: cl, namespace: 'Footer' });

  return (
    <PageShell
      locale={locale}
      contentLang={cl}
      closing={{ title: t.closing, lead: tf('lead'), founders: true }}
    >
      <div className="v2">
        <HeroShell t={{ ...t.hx, cta: t.cta, demo: t.demo, note: t.note }} rtl={isRtl(cl)} />
        <Showcase t={msgs.ShowcaseV2} locale={cl} />
        <HomeLifecycle
          t={{
            lifeH: t.lifeH,
            lifeLead: t.lifeLead,
            stagesAria: t.stagesAria,
            stages: t.stages,
            stage: t.stage,
          }}
        />
        <HomeAi t={t} />
        <HomePortal t={t} />
        <HomeRoles
          t={{
            rolesH: t.rolesH,
            rolesLead: t.rolesLead,
            viewAs: t.viewAs,
            sees: t.sees,
            never: t.never,
            asks: t.asks,
            yourInvoices: t.yourInvoices,
            roles: t.roles,
            hidden: t.hidden,
            tiles: t.tiles,
          }}
        />
        <HomeLocal
          fontClass={`${plexArabic.variable} ${nastaliq.variable}`}
          t={{
            locH: t.locH,
            locLead: t.locLead,
            ctryAria: t.ctryAria,
            dCur: t.dCur,
            dTax: t.dTax,
            dPrinted: t.dPrinted,
            dPay: t.dPay,
            dRem: t.dRem,
            invAria: t.invAria,
            invNo: t.invNo,
            billTo: t.billTo,
            total: t.total,
            payBy: t.payBy,
            draftT: t.draftT,
            ctry: t.ctry,
          }}
        />
        <HomePricing
          rtl={isRtl(cl)}
          signUp={links.signUp}
          t={{
            priceH: t.priceH,
            priceLead: t.priceLead,
            billAria: t.billAria,
            monthly: t.monthly,
            yearly: t.yearly,
            topTag: t.topTag,
            per: t.per,
            forever: t.forever,
            noCard: t.noCard,
            billedYear: t.billedYear,
            billedMonth: t.billedMonth,
            planD: t.planD,
            planF: t.planF,
            calcY: t.calcY,
            calcM: t.calcM,
            fullLink: t.fullLink,
            cta: t.cta,
          }}
        />
        <HomeFaq faq={t.faq} locale={cl} />
      </div>
    </PageShell>
  );
}
