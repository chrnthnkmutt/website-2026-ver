import { defineType, defineField } from 'sanity';
import { localized } from './fields';

export const experience = defineType({
  name: 'experience',
  title: 'Experience / education',
  type: 'document',
  fields: [
    defineField({ name: 'kind', type: 'string', title: 'Kind', initialValue: 'work', options: { list: [{ title: 'Work', value: 'work' }, { title: 'Education', value: 'education' }], layout: 'radio' }, validation: (r) => r.required() }),
    localized('title', 'Title', { required: true }),
    localized('org', 'Organisation', { required: true }),
    localized('place', 'Place'),
    defineField({ name: 'from', type: 'string', title: 'From (year)', description: 'May be left empty.' }),
    defineField({ name: 'to', type: 'string', title: 'To (year or "now")' }),
    localized('note', 'Note', { text: true, rows: 4 }),
    defineField({ name: 'url', type: 'url', title: 'Website' }),
    defineField({ name: 'logo', type: 'string', title: 'Logo file (in public/logos/)', description: 'e.g. kmutt.png' }),
    defineField({ name: 'order', type: 'number', title: 'Order (lower = first)', description: 'Entries are listed by this number, then by year.' }),
  ],
  orderings: [{ title: 'Order', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'title.en', subtitle: 'org.en', kind: 'kind' }, prepare: ({ title, subtitle, kind }) => ({ title, subtitle: `${kind === 'education' ? 'Education' : 'Work'} · ${subtitle ?? ''}` }) },
});
