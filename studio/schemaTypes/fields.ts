import { defineField } from 'sanity';

/** A string with English and Thai versions, stored as { en, th }. */
export const localized = (name: string, title: string, opts: { text?: boolean; rows?: number; required?: boolean } = {}) =>
  defineField({
    name,
    title,
    type: 'object',
    options: { columns: opts.text ? 1 : 2 },
    fields: [
      { name: 'en', title: 'English', type: opts.text ? 'text' : 'string', rows: opts.rows ?? 4 },
      { name: 'th', title: 'ไทย (Thai)', type: opts.text ? 'text' : 'string', rows: opts.rows ?? 4 },
    ],
    validation: opts.required ? (r) => r.required() : undefined,
  } as any);

export const linkList = (name = 'links', title = 'Links') =>
  defineField({
    name,
    title,
    type: 'array',
    of: [
      {
        type: 'object',
        name: 'link',
        fields: [
          { name: 'label', type: 'string', title: 'Label' },
          { name: 'url', type: 'url', title: 'URL' },
        ],
        preview: { select: { title: 'label', subtitle: 'url' } },
      },
    ],
  });
