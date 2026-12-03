import { getTranslations } from 'next-intl/server';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Icon } from '@/components/ui/Icon';
import { links } from '@/lib/site';

/** Stagger index for the CSS hero entrance (globals.css, [data-hero]): 60 ms per step. */
const step = (i: number) => ({ '--i': i }) as React.CSSProperties;

export async function HomeHero({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'Home.hero' });
  return (
    <section aria-labelledby="h1" className="pt-[clamp(1.75rem,1rem+3.333vw,4rem)]">
      <Container className="flex flex-col gap-4 sm:gap-5 lg:gap-7">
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
        <div className="mt-1 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <p data-hero="" style={step(2)} className="t-body m-0 max-w-[600px] text-lead text-ink-2">
            {t('lead')}
          </p>
          <div className="flex flex-col gap-3 lg:flex-none lg:items-end">
            <div data-hero="" style={step(3)} className="flex flex-wrap gap-2.5 sm:gap-3">
              <Button href={links.signUp} block>
                {t('start')}
              </Button>
              <Button href={links.whatsapp} variant="line" block>
                <Icon name="whatsapp" className="text-olive" />
                {t('chat')}
              </Button>
            </div>
            <p
              data-hero=""
              style={step(4)}
              className="m-0 font-mono text-[13px] leading-[1.6] text-muted sm:text-sm lg:text-end"
            >
              {t('note')}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
