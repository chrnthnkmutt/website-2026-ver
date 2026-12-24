# Personal website

Minimal, slightly vintage, slightly tech. Built with [Astro](https://astro.build).
English at `/`, Thai at `/th`. Light and dark themes.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

Requires Node.js 20 or newer.

### Images and CV

Your photo, project images and CV still come from the old site's image host (Sanity).
Run this once to keep your own copies in `public/`, and the site will use them automatically:

```bash
npm run fetch-assets
```

The list of files lives in `src/remote-assets.json`. To use a new photo, just replace `public/images/portrait.jpg`.

## Where things live

| What | File |
|---|---|
| Your name, headline, intro, email, socials, "currently" list | `src/data/site.ts` → `profile` |
| About page text and facts | `src/data/site.ts` → `about` |
| Work experience and education | `src/data/site.ts` → `work`, `education` |
| Papers and talks | `src/data/site.ts` → `publications` (talks have `type: 'talk'`) |
| Blog posts (add `external:` to link to Medium) | `src/md/blog/en/*.md` and `src/md/blog/th/*.md` |
| Projects | `src/md/projects/en/*.md` and `src/md/projects/th/*.md` |
| Interface words (nav, labels) in both languages | `src/i18n.ts` |
| Colors, fonts, shared styles | `src/styles/global.css` |
| Your CV | put it at `public/cv.pdf` |

### Adding a blog post

Create `src/md/blog/en/my-post.md`:

```md
---
title: My post
date: 2026-10-20
summary: One sentence shown in the list.
tags: [research]
---

Your text in Markdown.
```

Add the Thai version as `src/md/blog/th/my-post.md` (same file name). Add `draft: true` to hide a post.

### Adding a project

Same idea in `src/md/projects/<lang>/`. Frontmatter: `title`, `year`, `order` (position in the list), `role`, `stack`, `tags`, `summary`, and optional `cover` (an image path such as `/projects/field-notes.jpg`, placed in `public/projects/`). Without a cover, a grid "plate" is shown.

Use a `mermaid` fence in a project's Markdown body to render a diagram. Add `accTitle` and `accDescr` to give the diagram an accessible name and description.

````markdown
```mermaid
flowchart LR
    accTitle: Benchmark workflow
    accDescr: Run inference and export the measurements.
    A[Run inference] --> B[Export measurements]
```
````

### Portrait

In `src/pages/[...lang]/about.astro`, replace the placeholder plate with `<img src="/portrait.jpg" alt="…" />` and put the photo in `public/`.

## Design

- **Colors:** Cream `#EEE8DF` · Beige `#C4BCB0` · Deep Ocean `#2C365A`. Dark mode uses Deep Ocean as the background.
- **Fonts:** Google Sans (everything, English + Thai) and Google Sans Code (labels, code). Self-hosted via `@fontsource`. The LINE Seed files in `public/fonts` are no longer used.
- **Details:** `./path` nav, archive tables, copy-email button, dev footer with last-updated date, commit hash and Bangkok local time.

## Deploy

**Vercel:** push to GitHub → "Add New Project" → import the repo. It detects Astro automatically.
**Netlify:** push to GitHub → "Add new site" → build command `npm run build`, publish directory `dist`.

The footer shows the commit hash automatically on both. Set your domain in `astro.config.mjs` (`site`) and your repo URL in `src/data/site.ts` (`profile.source`).
