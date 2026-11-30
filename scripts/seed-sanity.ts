/**
 * One-time import: copies your current local content (site.local.ts + src/md/**) into Sanity.
 *   npm run seed   → writes seed.ndjson (import with the Sanity CLI, no token needed)
 *   SANITY_WRITE_TOKEN=… npm run seed   → writes straight into Sanity
 * Safe to re-run: documents use fixed ids, so they are replaced rather than duplicated.
 * Images (portrait, CV, project covers) are not uploaded; add them in the Studio.
 */
import { createClient } from '@sanity/client';
import matter from 'gray-matter';
import { readdirSync, readFileSync, existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { profile, about, work, education, publications } from '../src/data/site.local';

const projectId = process.env.SANITY_PROJECT_ID;
const token = process.env.SANITY_WRITE_TOKEN;
// No token? Write seed.ndjson instead, to import with: cd studio && npx sanity dataset import ../seed.ndjson production --replace

const docs: any[] = [];
const key = (i: number) => `k${i}`;
const withKeys = (arr: any[]) => arr.map((v, i) => ({ _key: key(i), ...v }));

const { photo, cv, ...p } = profile as any;
docs.push({ _id: 'profile', _type: 'profile', ...p, socials: withKeys(p.socials), currently: withKeys(p.currently) });

const a: any = about;
docs.push({
  _id: 'about', _type: 'about', lead: a.lead, statement: a.statement,
  paragraphs: withKeys(a.paragraphs), offClock: withKeys(a.offClock),
  facts: withKeys(a.facts), toolkit: withKeys(a.toolkit.map((g: any) => ({ group: g.group, items: g.items }))),
});

[...work.map((r) => ({ ...r, kind: 'work' })), ...education.map((r) => ({ ...r, kind: 'education' }))].forEach((r: any, i) => {
  docs.push({ _id: `experience-${i}`, _type: 'experience', order: i, ...r });
});

publications.forEach((pub: any, i) => {
  docs.push({ _id: `publication-${i}`, _type: 'publication', ...pub, links: pub.links ? withKeys(pub.links) : undefined });
});

// Markdown projects and posts: en + th files with the same slug become one document.
const base = join(process.cwd(), 'src/md');
for (const type of ['projects', 'blog'] as const) {
  const bySlug = new Map<string, any>();
  for (const lang of ['en', 'th'] as const) {
    const dir = join(base, type, lang);
    if (!existsSync(dir)) continue;
    for (const f of readdirSync(dir).filter((f) => f.endsWith('.md'))) {
      const slug = f.replace(/\.md$/, '');
      const { data, content } = matter(readFileSync(join(dir, f), 'utf8'));
      if (data.draft) continue; // skip the old placeholders
      const d = bySlug.get(slug) ?? { _id: `${type === 'blog' ? 'post' : 'project'}-${slug}`, _type: type === 'blog' ? 'post' : 'project', slug: { _type: 'slug', current: slug }, title: {}, summary: {}, body: {}, role: {} };
      d.title[lang] = data.title; d.summary[lang] = data.summary ?? ''; d.body[lang] = content.trim(); d.role[lang] = data.role ?? '';
      Object.assign(d, { year: data.year ?? d.year, order: data.order ?? d.order, stack: data.stack ?? d.stack, tags: data.tags ?? d.tags, repo: data.repo ?? d.repo, external: data.external ?? d.external });
      if (data.date) d.date = new Date(data.date).toISOString().slice(0, 10);
      bySlug.set(slug, d);
    }
  }
  for (const d of bySlug.values()) {
    if (d._type === 'post') delete d.role;
    docs.push(JSON.parse(JSON.stringify(d)));
  }
}

if (!projectId || !token) {
  writeFileSync('seed.ndjson', docs.map((d) => JSON.stringify(d)).join('\n') + '\n');
  const n = (t: string) => docs.filter((d) => d._type === t).length;
  console.log(`Wrote seed.ndjson: ${docs.length} documents (${n('experience')} experience, ${n('publication')} publications, ${n('project')} projects, ${n('post')} posts, profile, about).`);
  console.log('Import it:  cd studio && npx sanity dataset import ../seed.ndjson production --replace');
  process.exit(0);
}
const client = createClient({ projectId, dataset: process.env.SANITY_DATASET || 'production', apiVersion: '2025-01-01', useCdn: false, token });
const tx = client.transaction();
docs.forEach((d) => tx.createOrReplace(d));
await tx.commit();
console.log(`Seeded ${docs.length} documents into ${projectId}.`);
