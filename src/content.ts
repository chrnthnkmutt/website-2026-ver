/**
 * Loads blog posts and projects from Markdown files in src/md/<type>/<lang>/<slug>.md.
 * A Thai file with the same slug as an English file is its translation.
 */
import type { Lang } from './i18n';
import { href } from './i18n';
import { a } from './assets';

type Md<F> = {
  frontmatter: F;
  file: string;
  Content: any;
  rawContent: () => string;
};

/** `external`: the post lives elsewhere (e.g. Medium); the site links out instead of rendering a page. */
export type PostFm = { title: string; date: string | Date; summary: string; tags?: string[]; draft?: boolean; external?: string };
export type ProjectFm = { title: string; year?: string; order?: number; role: string; stack?: string[]; tags?: string[]; summary: string; cover?: string; repo?: string; draft?: boolean };

const blogFiles = import.meta.glob<Md<PostFm>>('./md/blog/*/*.md', { eager: true });
const projectFiles = import.meta.glob<Md<ProjectFm>>('./md/projects/*/*.md', { eager: true });

const parse = (path: string) => {
  const m = path.match(/\/(en|th)\/([^/]+)\.md$/)!;
  return { lang: m[1] as Lang, slug: m[2] };
};

const merge = <T,>(files: Record<string, T>) =>
  Object.entries(files).map(([path, mod]) => [path, mod] as [string, T]);

export function getPosts(lang: Lang) {
  return merge(blogFiles)
    .map(([path, mod]) => ({ ...parse(path), ...mod, data: mod.frontmatter }))
    .filter((p) => p.lang === lang && !p.data.draft)
    .map((p) => {
      const words = p.rawContent().split(/\s+/).length;
      // Thai is written without spaces, so count characters instead.
      const chars = p.rawContent().length;
      const minutes = Math.max(1, Math.round(lang === 'th' ? chars / 700 : words / 220));
      return { ...p, date: new Date(p.data.date), minutes };
    })
    .sort((a, b) => b.date.getTime() - a.date.getTime());
}

export function getProjects(lang: Lang) {
  return merge(projectFiles)
    .map(([path, mod]) => ({ ...parse(path), ...mod, data: mod.frontmatter }))
    .filter((p) => p.lang === lang && !p.data.draft)
    .map((p) => ({ ...p, data: { ...p.data, cover: p.data.cover ? a(p.data.cover) ?? p.data.cover : undefined } }))
    .sort((x, y) => (x.data.order ?? 99) - (y.data.order ?? 99));
}

export function formatDate(d: Date, lang: Lang) {
  if (lang === 'th') return d.toLocaleDateString('th-TH', { year: 'numeric', month: 'short', day: 'numeric' });
  // ISO-style date for the archive feel: 2026.10.13
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;
}

/** Where a post lives: its own page, or an external URL. */
export function postHref(p: { slug: string; data: PostFm }, lang: Lang) {
  return p.data.external ?? href(lang, `/blog/${p.slug}`);
}
export const isExternal = (p: { data: PostFm }) => Boolean(p.data.external);
