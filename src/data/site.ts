/**
 * Single entry point for personal content.
 *
 * Content comes from Sanity when `npm run sync` has produced src/data/cms.json
 * (the build does this automatically when SANITY_PROJECT_ID is set).
 * Anything not published in Sanity falls back to the local data in ./site.local.ts,
 * so the site always builds.
 *
 * To leave Sanity later: replace scripts/sync-content.mjs with another source that writes the
 * same cms.json shape — or delete cms.json and keep editing site.local.ts.
 */
import * as local from './site.local';
import type { Row, Publication } from './site.local';

export { t } from './site.local';
export type { Row, Publication } from './site.local';

type Cms = {
  profile?: Record<string, any>;
  about?: Record<string, any>;
  work?: Row[];
  education?: Row[];
  publications?: Publication[];
};

const files = import.meta.glob('./cms.json', { eager: true, import: 'default' });
const cms = (Object.values(files)[0] ?? {}) as Cms;

/** Sanity returns null for empty fields; ignore those so local values survive. */
const defined = (o: Record<string, any> = {}) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== null && v !== undefined));
const nonEmpty = <T,>(v: T[] | undefined, fallback: T[]) => (v && v.length ? v : fallback);

export const profile = { ...local.profile, ...defined(cms.profile) } as typeof local.profile;
export const about = { ...local.about, ...defined(cms.about) } as typeof local.about;
export const work = nonEmpty(cms.work, local.work);
export const education = nonEmpty(cms.education, local.education);
export const publications = nonEmpty(cms.publications, local.publications);
export const papers = publications.filter((p) => p.type !== 'talk');
export const talks = publications.filter((p) => p.type === 'talk');
export const partners = local.partners;
