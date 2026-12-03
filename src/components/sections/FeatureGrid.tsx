import { Card, CardGrid } from '@/components/ui/Card';

export type Feature = { n?: string; t: string; d: string };

/** Numbered or plain feature cards in a hairline grid; cards fade up in turn on scroll. */
export function FeatureGrid({
  items,
  cols = 3,
  numbered = true,
}: {
  items: Feature[];
  cols?: 2 | 3 | 4;
  numbered?: boolean;
}) {
  return (
    <CardGrid cols={cols}>
      {items.map((c) => (
        <Card key={c.t} n={numbered ? c.n : undefined} title={c.t}>
          {c.d}
        </Card>
      ))}
    </CardGrid>
  );
}
