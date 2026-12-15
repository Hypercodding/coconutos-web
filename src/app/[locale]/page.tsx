import { getMessages, getTranslations } from 'next-intl/server';
import { isRtl } from '@/i18n/routing';
import { initPage, metadataFor, type LocaleParams } from '@/lib/page';
import { nastaliq, plexArabic } from '@/lib/fonts';
import { links } from '@/lib/site';
import { PageShell } from '@/components/layout/PageShell';
import { HeroShell } from '@/components/v2/home/hero/HeroShell';
import { Showcase } from '@/components/v2/showcase/Showcase';
import type { ShowcaseT } from '@/components/v2/showcase/ctx';
import { HomeAiX } from '@/components/v2/home/sections/HomeAiX';
import { HomePortalX } from '@/components/v2/home/sections/HomePortalX';
import { HomeRoles } from '@/components/v2/home/HomeRoles';
import { HomeLocal } from '@/components/v2/home/HomeLocal';
import { HomePricing } from '@/components/v2/home/HomePricing';
import { HomeFaq } from '@/components/v2/home/HomeFaq';
import type { HomeT } from '@/components/v2/home/text';
import '@/components/v2/home/home.css';
import '@/components/v2/home/sections/sections.css';

export const generateMetadata = metadataFor('home', 'HomeV2', { absoluteTitle: true });

/** Home (v2): dark brand hero, interactive product demo, AI, client portal, roles, local invoicing, pricing, questions, close. */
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
        <HomeAiX
          t={{
            aiH: t.aiH,
            aiLead: t.aiLead,
            ai1h: t.ai1h,
            ai1p: t.ai1p,
            ai2h: t.ai2h,
            ai2p: t.ai2p,
            ai2t: t.ai2t,
            ai2w: t.ai2w,
            ai3h: t.ai3h,
            ai3p: t.ai3p,
            ai4h: t.ai4h,
            ai4p: t.ai4p,
            ai4s1: t.ai4s1,
            ai4f2: t.ai4f2,
            ai4s2: t.ai4s2,
            send: t.send,
            edit: t.edit,
            shorter: t.shorter,
            aiX: t.aiX,
          }}
        />
        <HomePortalX
          t={{
            pH: t.pH,
            pLead: t.pLead,
            f1b: t.f1b,
            f1s: t.f1s,
            f2b: t.f2b,
            f2s: t.f2s,
            f3b: t.f3b,
            f3s: t.f3s,
            pSub: t.pSub,
            pc1l: t.pc1l,
            pc1v: t.pc1v,
            pc1k: t.pc1k,
            pc2l: t.pc2l,
            pc2v: t.pc2v,
            pc2k: t.pc2k,
            approveV3: t.approveV3,
            askChanges: t.askChanges,
            poX: t.poX,
          }}
        />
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
            roX: t.roX,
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
            loX: t.loX,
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
