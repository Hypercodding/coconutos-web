import { getTranslations } from 'next-intl/server';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Icon } from '@/components/ui/Icon';
import { ChatThread, PhoneFrame, type ChatItem } from '@/components/mock/PhoneChat';
import { links } from '@/lib/site';

/** Stagger index for the CSS hero entrance (globals.css, [data-hero]): 35 ms per step. */
const step = (i: number) => ({ '--i': i }) as React.CSSProperties;

/**
 * Home hero: headline, lead, then the CTAs directly under it (left-aligned, like every other page).
 * Below 1024 px the WhatsApp phone follows the buttons, so its top already shows on the first screen.
 */
export async function HomeHero({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'Home.hero' });
  const mt = await getTranslations({ locale, namespace: 'Home.moments' });
  return (
    <section aria-labelledby="h1" className="pt-[clamp(1.25rem,0.5rem+3.333vw,4rem)]">
      <Container className="flex flex-col gap-4 sm:gap-5 lg:gap-6">
        <p data-hero="" style={step(0)} className="measure m-0 text-body font-medium text-ink-2">
          {t('audience')}
        </p>
        {/* The h1 only moves (opacity stays 1) so it paints immediately as the LCP element. */}
        <h1
          id="h1"
          data-hero="rise"
          style={step(1)}
          className="t-display m-0 max-w-[13em] text-display tracking-[-0.035em] lg:max-w-none lg:tracking-[-0.04em]"
        >
          {t('h1a')} <br className="hidden lg:inline" />
          {t('h1b')}
        </h1>
        <p data-hero="" style={step(2)} className="t-body m-0 max-w-[600px] text-lead text-ink-2">
          {/* Two lines on phones; the full sentence from tablets up. */}
          <span data-nosnippet="" className="sm:hidden">{t('leadShort')}</span>
          <span className="hidden sm:inline">{t('lead')}</span>
        </p>
        <div className="mt-1 flex flex-col gap-3">
          <div data-hero="" style={step(3)} className="flex flex-wrap gap-2.5 sm:gap-3">
            <Button href={links.signUp} block>
              {t('start')}
            </Button>
            <Button href={links.whatsapp} variant="line" block>
              <Icon name="whatsapp" className="text-olive" />
              {t('chat')}
            </Button>
          </div>
          <p data-hero="" style={step(4)} className="m-0 text-sm text-ink-2">
            {t('note')}
          </p>
        </div>
        <figure data-nosnippet="" data-hero="" style={step(5)} className="m-0 mt-3 lg:hidden">
          <div role="img" aria-label={mt('m1.phoneLabel')}>
            <div aria-hidden="true">
              <PhoneFrame
                contact={mt('m1.contact')}
                company={mt('m1.company')}
                initials="FQ"
                time={mt('m1.time')}
                message={mt('m1.message')}
              >
                <ChatThread items={mt.raw('m1.chat') as ChatItem[]} />
              </PhoneFrame>
            </div>
          </div>
        </figure>
      </Container>
    </section>
  );
}
