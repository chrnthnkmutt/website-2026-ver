/**
 * Pulls published content from Sanity into files the Astro site already knows how to read:
 *   src/data/cms.json   → profile, about, work, education, publications (overlaid in src/data/site.ts)
 *   src/md-cms/**.md    → projects and blog posts as Markdown (merged in src/content.ts)
 *
 * Skips quietly when SANITY_PROJECT_ID is not set, so the site still builds from local content.
 * Replace this one file to change the content source later.
 */
import { createClient } from '@sanity/client';
import { mkdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const projectId = process.env.SANITY_PROJECT_ID;
const dataset = process.env.SANITY_DATASET || 'production';
const root = (p) => fileURLToPath(new URL(p, import.meta.url));

if (!projectId) {
  console.log('[sync] SANITY_PROJECT_ID not set, using local content only.');
  process.exit(0);
}

const client = createClient({ projectId, dataset, apiVersion: '2025-01-01', useCdn: false, token: process.env.SANITY_READ_TOKEN });

const clean = (v) => {
  if (Array.isArray(v)) return v.map(clean);
  if (v && typeof v === 'object') {
    const out = {};
    for (const [k, val] of Object.entries(v)) if (!k.startsWith('_') && val !== null && val !== undefined) out[k] = clean(val);
    return out;
  }
  return v;
};

// Fetch all content in one query to avoid multiple round trips.

const query = `{
  "profile": *[_id == "profile"][0]{ ..., "photo": photo.asset->url, "cv": cv.asset->url },
  "about": *[_id == "about"][0],
  "experience": *[_type == "experience"] | order(order asc, from desc),
  "publications": *[_type == "publication"] | order(date desc, year desc),
  "projects": *[_type == "project"] | order(order asc){ ..., "slug": slug.current, "cover": cover.asset->url },
  "posts": *[_type == "post"] | order(date desc){ ..., "slug": slug.current }
}`;

const data = await client.fetch(query);

const row = (e) => clean({ from: e.from ?? '', to: e.to ?? '', title: e.title, org: e.org, place: e.place, note: e.note, url: e.url, logo: e.logo });
const profile = clean(data.profile ?? {});
// The site expects `headline` etc. as plain {en,th}; drop the helper-only field.
delete profile.headlineHelp;

// Write the JSON file for the site to read.

const cms = {
  profile,
  about: clean(data.about ?? {}),
  work: data.experience.filter((e) => e.kind !== 'education').map(row),
  education: data.experience.filter((e) => e.kind === 'education').map(row),
  publications: data.publications.map((p) => clean({ year: p.year, date: p.date, title: p.title, authors: p.authors ?? '', venue: p.venue ?? '', type: p.type, kind: p.kind, featured: p.featured || undefined, links: p.links })),
};
await writeFile(root('../src/data/cms.json'), JSON.stringify(cms, null, 2));

const mdDir = root('../src/md-cms/');
await rm(mdDir, { recursive: true, force: true });

const fm = (obj) => '---\n' + Object.entries(obj).filter(([, v]) => v !== undefined && v !== null && v !== '').map(([k, v]) => `${k}: ${JSON.stringify(v)}`).join('\n') + '\n---\n';

let count = 0;
for (const lang of ['en', 'th']) {
  for (const p of data.projects) {
    if (!p.title?.[lang] || !p.slug) continue;
    await mkdir(`${mdDir}projects/${lang}`, { recursive: true });
    await writeFile(`${mdDir}projects/${lang}/${p.slug}.md`, fm({
      title: p.title[lang], year: p.year, order: p.order, role: p.role?.[lang] ?? '', stack: p.stack, tags: p.tags,
      summary: p.summary?.[lang] ?? '', cover: p.cover, repo: p.repo, draft: p.draft || undefined,
    }) + '\n' + (p.body?.[lang] ?? '') + '\n');
    count++;
  }
  for (const p of data.posts) {
    if (!p.title?.[lang] || !p.slug) continue;
    await mkdir(`${mdDir}blog/${lang}`, { recursive: true });
    await writeFile(`${mdDir}blog/${lang}/${p.slug}.md`, fm({
      title: p.title[lang], date: p.date, summary: p.summary?.[lang] ?? '', tags: p.tags, external: p.external, draft: p.draft || undefined,
    }) + '\n' + (p.body?.[lang] ?? '') + '\n');
    count++;
  }
}
console.log(`[sync] ${projectId}/${dataset}: ${cms.work.length} work, ${cms.education.length} education, ${cms.publications.length} publications, ${count} markdown files.`);
