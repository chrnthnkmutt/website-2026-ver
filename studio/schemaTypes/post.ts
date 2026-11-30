import { defineType, defineField } from 'sanity';
import { localized } from './fields';

export const post = defineType({
  name: 'post',
  title: 'Blog post',
  type: 'document',
  fields: [
    localized('title', 'Title', { required: true }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'title.en', maxLength: 80 }, validation: (r) => r.required() }),
    defineField({ name: 'date', type: 'date', validation: (r) => r.required() }),
    localized('summary', 'Summary', { text: true, rows: 3 }),
    defineField({ name: 'tags', type: 'array', of: [{ type: 'string' }], options: { layout: 'tags' } }),
    defineField({ name: 'external', type: 'url', title: 'External URL', description: 'For posts that live elsewhere (e.g. Medium). The site links out and the body is ignored.' }),
    localized('body', 'Body (Markdown)', { text: true, rows: 24 }),
    defineField({ name: 'draft', type: 'boolean', title: 'Hide from site', initialValue: false }),
  ],
  orderings: [{ title: 'Newest', name: 'newest', by: [{ field: 'date', direction: 'desc' }] }],
  preview: { select: { title: 'title.en', subtitle: 'date' } },
});
