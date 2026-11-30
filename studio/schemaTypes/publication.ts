import { defineType, defineField } from 'sanity';
import { linkList } from './fields';

export const publication = defineType({
  name: 'publication',
  title: 'Publication / talk',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'type', type: 'string', initialValue: 'talk', options: { list: ['conference', 'journal', 'preprint', 'talk'] }, validation: (r) => r.required() }),
    defineField({ name: 'kind', type: 'string', title: 'Talk kind', options: { list: ['workshop', 'meetup', 'conference', 'webinar'] }, hidden: ({ document }) => document?.type !== 'talk' }),
    defineField({ name: 'year', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'date', type: 'date', title: 'Date (talks)' }),
    defineField({ name: 'authors', type: 'string', description: 'Put your own name in *asterisks* to bold it.' }),
    defineField({ name: 'venue', type: 'string' }),
    defineField({ name: 'featured', type: 'boolean', initialValue: false }),
    linkList(),
  ],
  orderings: [{ title: 'Newest', name: 'newest', by: [{ field: 'date', direction: 'desc' }, { field: 'year', direction: 'desc' }] }],
  preview: { select: { title: 'title', subtitle: 'venue' } },
});
