import { defineField, defineType } from 'sanity';

/** Image with required alt text. Mark purely decorative images explicitly instead of leaving alt empty. */
export const accessibleImage = defineType({
  name: 'accessibleImage',
  title: 'Image',
  type: 'image',
  options: { hotspot: true },
  fields: [
    defineField({
      name: 'decorative',
      title: 'Decorative only (no alt text needed)',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'alt',
      title: 'Alternative text',
      type: 'string',
      description: 'Describe what the image shows for people who cannot see it.',
      validation: (r) =>
        r.custom((alt, ctx) => {
          const parent = ctx.parent as { decorative?: boolean } | undefined;
          if (parent?.decorative) return true;
          return alt && alt.trim().length > 0
            ? true
            : 'Alternative text is required unless the image is decorative';
        }),
    }),
    defineField({ name: 'caption', title: 'Caption', type: 'string' }),
  ],
});
