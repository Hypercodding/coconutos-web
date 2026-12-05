import { faqLd, JsonLd } from '@/lib/jsonld';
import { Accordion, type AccordionItem } from '@/components/ui/Accordion';
import { Heading } from '@/components/ui/Heading';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { Split } from './SectionHeader';

/**
 * Questions and answers for a page, plus matching FAQPage JSON-LD. Every answer stays in the HTML
 * (the accordion keeps closed answers mounted), so search engines and AI assistants can quote them.
 * Write each answer so its first sentence stands on its own.
 */
export function FaqSection({
  id,
  title,
  items,
  locale,
  tone,
}: {
  id: string;
  title: string;
  items: AccordionItem[];
  locale: string;
  tone?: 'sand';
}) {
  return (
    <Section labelledBy={id} tone={tone}>
      <JsonLd data={faqLd(items, locale)} />
      <Split>
        <Reveal>
          <Heading id={id}>{title}</Heading>
        </Reveal>
        <Reveal delay={0.08}>
          <Accordion items={items} defaultOpen={0} />
        </Reveal>
      </Split>
    </Section>
  );
}
