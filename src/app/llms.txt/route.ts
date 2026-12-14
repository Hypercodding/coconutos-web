import en from '../../../messages/en.json';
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
    `- [How it works](${u('/how-it-works')}): ${en.How.meta.description}`,
    `- [WhatsApp](${u('/whatsapp')}): ${en.WhatsApp.meta.description}`,
    `- [Client portal](${u('/client-portal')}): ${en.Portal.meta.description}`,
    `- [Pricing](${u('/pricing')}): ${price} per person per month. ${en.Pricing.meta.description}`,
    `- [Security](${u('/security')}): ${en.Security.meta.description}`,
    '',
    '## Company',
    `- [About](${u('/about')}): ${en.About.meta.description}`,
    `- [Design partners](${u('/design-partners')}): ${en.Partners.meta.description}`,
    `- [Contact](${u('/contact')}): ${CONTACT_EMAIL}. ${en.Contact.meta.description}`,
    `- [Blog](${u('/blog')}): ${en.Blog.meta.description}`,
    '',
    '## Questions',
    faq(en.Home.faq.items),
    '',
    '### Pricing',
    faq(en.Pricing.faq as QA[]),
    '',
    '### WhatsApp',
    faq(en.WhatsApp.faq.items),
    '',
    '### Client portal',
    faq(en.Portal.faq.items),
    '',
    '### Security',
    faq(en.Security.faq.items),
    '',
    '## Languages',
    `The site is also in Arabic (${u('/ar')}), Urdu (${u('/ur')}), Spanish (${u('/es')}) and French (${u('/fr')}).`,
    '',
    '## Optional',
    `- [Accessibility statement](${u('/accessibility')})`,
    `- [Privacy policy](${u('/privacy')})`,
    `- [Terms](${u('/terms')})`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: {
      'content-type': 'text/markdown; charset=utf-8',
      'cache-control': 'public, max-age=3600',
    },
  });
}
