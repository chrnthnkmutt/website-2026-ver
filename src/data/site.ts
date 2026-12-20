/**
 * Single entry point for personal content: re-exports ./site.local.ts.
 * Edit site.local.ts (and the Markdown in src/md/) to change what the site shows.
 */
import * as local from './site.local';

export { t, profile, about, work, education, publications, partners } from './site.local';
export type { Row, Publication } from './site.local';

export const papers = local.publications.filter((p) => p.type !== 'talk');
export const talks = local.publications.filter((p) => p.type === 'talk');
