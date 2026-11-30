import { defineType, defineField } from 'sanity';
import { localized } from './fields';

export const project = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    localized('title', 'Title', { required: true }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'title.en', maxLength: 80 }, validation: (r) => r.required() }),
    defineField({ name: 'year', type: 'string' }),
    defineField({ name: 'order', type: 'number', title: 'Order (lower = first)' }),
    localized('role', 'Role'),
    defineField({ name: 'stack', type: 'array', of: [{ type: 'string' }], options: { layout: 'tags' } }),
    defineField({ name: 'tags', type: 'array', of: [{ type: 'string' }], options: { layout: 'tags' } }),
    localized('summary', 'Summary', { text: true, rows: 3 }),
    defineField({ name: 'cover', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'repo', type: 'url', title: 'Repository' }),
    localized('body', 'Body (Markdown)', { text: true, rows: 20 }),
    defineField({ name: 'draft', type: 'boolean', title: 'Hide from site', initialValue: false }),
  ],
  preview: { select: { title: 'title.en', subtitle: 'year', media: 'cover' } },
});
