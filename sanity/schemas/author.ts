import { defineField, defineType } from 'sanity';

export const author = defineType({
  name: 'author',
  title: 'Author',
  type: 'document',
  fields: [
    defineField({ name: 'name', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: { source: 'name' },
      validation: (r) => r.required(),
    }),
    defineField({ name: 'role', type: 'string' }),
    defineField({ name: 'image', type: 'accessibleImage' }),
    defineField({ name: 'bio', type: 'text', rows: 3 }),
    defineField({
      name: 'links',
      title: 'Profile links',
      description:
        'LinkedIn, X, GitHub or a personal site. Shown on the author page and given to search engines and AI assistants as proof of who wrote the post.',
      type: 'array',
      of: [{ type: 'url' }],
    }),
  ],
  preview: { select: { title: 'name', subtitle: 'role', media: 'image' } },
});
