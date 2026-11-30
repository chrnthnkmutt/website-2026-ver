import { defineType, defineField } from 'sanity';
import { localized, linkList } from './fields';

export const profile = defineType({
  name: 'profile',
  title: 'Profile',
  type: 'document',
  fields: [
    localized('name', 'Name'),
    localized('nickname', 'Nickname'),
    defineField({ name: 'handle', type: 'string', title: 'Handle' }),
    localized('role', 'Role'),
    localized('intro', 'Intro', { text: true, rows: 3 }),
    localized('blurb', 'Meta description (≈155 chars)', { text: true, rows: 3 }),
    localized('headline', 'Homepage headline', { text: true, rows: 2 }),
    defineField({ name: 'headlineHelp', type: 'string', title: 'Headline syntax', readOnly: true, initialValue: 'Wrap words in *asterisks* for the serif accent; use | for a line break.' }),
    localized('location', 'Location'),
    defineField({ name: 'timezone', type: 'string', title: 'Time zone', initialValue: 'Asia/Bangkok' }),
    defineField({ name: 'email', type: 'string', title: 'Email' }),
    defineField({ name: 'source', type: 'url', title: 'Source repo (footer link)' }),
    defineField({ name: 'photo', type: 'image', title: 'Portrait', options: { hotspot: true } }),
    defineField({ name: 'cv', type: 'file', title: 'CV (PDF)' }),
    linkList('socials', 'Social links'),
    defineField({
      name: 'currently',
      title: 'Currently…',
      type: 'array',
      of: [{ type: 'object', name: 'item', fields: [{ name: 'en', type: 'string' }, { name: 'th', type: 'string' }], preview: { select: { title: 'en', subtitle: 'th' } } }],
    }),
  ],
  preview: { prepare: () => ({ title: 'Profile' }) },
});
