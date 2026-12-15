import en from '../../../messages/en.json';
import home from '../../../messages/pages/home.json';
import how from '../../../messages/pages/how.json';
import whatsapp from '../../../messages/pages/whatsapp.json';
import portal from '../../../messages/pages/portal.json';
import pricing from '../../../messages/pages/pricing.json';
import security from '../../../messages/pages/security.json';
import partners from '../../../messages/pages/partners.json';
import contact from '../../../messages/pages/contact.json';
import { PLAN_NAMES, PRICES } from '@/content/pricing';
import { CONTACT_EMAIL, SITE_URL } from '@/lib/site';

/**
 * /llms.txt: a plain Markdown map of the site for AI assistants and agents (llmstxt.org).
 * Built from the English messages, so it changes when the site copy does.
 */
export const dynamic = 'force-static';

type QA = { q: string; a: string };

const u = (path: string) => `${SITE_URL}${path}`;
const faq = (items: QA[]) => items.map((it) => `- **${it.q}** ${it.a}`).join('\n');

export function GET() {
  const price = PLAN_NAMES.map((n, i) => `${n} $${PRICES.USD[i]}`).join(', ');
  const facts = en.About.facts.items.map((f) => `- ${f.t}: ${f.d}`).join('\n');

  const body = [
    '# Coconut OS',
    '',
    `> ${en.Site.definition}`,
    '',
    facts,
    '',
    '## Product',
    `- [How it works](${u('/how-it-works')}): ${how.en.meta.description}`,
    `- [WhatsApp](${u('/whatsapp')}): ${whatsapp.en.meta.description}`,
    `- [Client portal](${u('/client-portal')}): ${portal.en.meta.description}`,
    `- [Pricing](${u('/pricing')}): ${price} per person per month. ${pricing.en.meta.description}`,
    `- [Security](${u('/security')}): ${security.en.meta.description}`,
    '',
    '## Company',
    `- [About](${u('/about')}): ${en.About.meta.description}`,
    `- [Design partners](${u('/design-partners')}): ${partners.en.meta.description}`,
    `- [Contact](${u('/contact')}): ${CONTACT_EMAIL}. ${contact.en.meta.description}`,
    `- [Blog](${u('/blog')}): ${en.Blog.meta.description}`,
    '',
    '## Questions',
    faq(home.en.faq.items),
    '',
    '### Pricing',
    faq(pricing.en.faq as QA[]),
    '',
    '## Languages',
    `The site is also in Arabic (${u('/ar')}), Urdu (${u('/ur')}), Spanish (${u('/es')}) and French (${u('/fr')}).`,
    '',
    '## Optional',
    `- [Accessibility statement](${u('/accessibility')})`,
    `- [Privacy policy](${u('/privacy')})`,
    `- [Terms](${u('/terms')})`,
    `- [Refunds and cancellations](${u('/refunds')})`,
    `- [Delete your data](${u('/data-deletion')})`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: {
      'content-type': 'text/markdown; charset=utf-8',
      'cache-control': 'public, max-age=3600',
    },
  });
}
