import { defineType, defineField } from 'sanity';
import { localized } from './fields';

const pair = (kind: 'string' | 'text') => [
  { name: 'en', type: kind, title: 'English', rows: 5 },
  { name: 'th', type: kind, title: 'ไทย (Thai)', rows: 5 },
];

export const about = defineType({
  name: 'about',
  title: 'About',
  type: 'document',
  fields: [
    localized('lead', 'Homepage lead-in'),
    localized('statement', 'Homepage statement', { text: true }),
    defineField({
      name: 'paragraphs',
      title: 'Bio paragraphs',
      type: 'array',
      of: [{ type: 'object', name: 'paragraph', fields: pair('text'), preview: { select: { title: 'en' } } }],
    }),
    defineField({
      name: 'offClock',
      title: 'Off the clock',
      type: 'array',
      of: [{ type: 'object', name: 'item', fields: pair('string'), preview: { select: { title: 'en' } } }],
    }),
    defineField({
      name: 'facts',
      title: 'Quick facts',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'fact',
          fields: [localized('k', 'Label'), localized('v', 'Value')],
          preview: { select: { title: 'k.en', subtitle: 'v.en' } },
        },
      ],
    }),
    defineField({
      name: 'toolkit',
      title: 'Toolbox',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'group',
          fields: [localized('group', 'Group'), { name: 'items', title: 'Items', type: 'array', of: [{ type: 'string' }] }],
          preview: { select: { title: 'group.en' } },
        },
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'About' }) },
});
