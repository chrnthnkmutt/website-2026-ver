# Studio setup (Sanity)

The Studio lives in `studio/` and is served by the site at `/studio`.
Content flows: Studio → Sanity → `npm run sync` (at build) → Astro pages.
With no `SANITY_PROJECT_ID`, the site builds from local content (`src/data/site.local.ts`, `src/md/`).

## One-time setup
1. Create a project at https://www.sanity.io/manage (dataset `production`). Note the **project ID**.
2. In the project: **API → CORS origins** → add `http://localhost:4321` and your site URL (with "Allow credentials").
3. **API → Tokens** → create an *Editor* token (only for seeding; never commit it).
4. Copy `.env.example` to `.env` and fill `SANITY_PROJECT_ID`, `SANITY_WRITE_TOKEN`. Copy `studio/.env.example` to `studio/.env` and fill `SANITY_STUDIO_PROJECT_ID`.
5. `npm install && npm --prefix studio install` (if `studio/node_modules` looks broken: delete it and reinstall).
6. `npm run seed` imports your current content into Sanity (images are not uploaded; add them in the Studio).
7. `npm run studio` → open http://localhost:3333/studio and check the content.

## Deploy (Vercel)
- Environment variables: `SANITY_PROJECT_ID`, `SANITY_DATASET`, `SANITY_STUDIO_PROJECT_ID`, `SANITY_STUDIO_DATASET`.
- Build already runs `sync → astro build → studio build` (see `package.json`, `vercel.json`).
- Auto-publish: Vercel → Settings → Git → **Deploy Hooks** (create one), then Sanity → API → **Webhooks** → URL = the hook, trigger on create/update/delete.

## Leaving Sanity later
Replace `scripts/sync-content.mjs` with another source that writes the same `src/data/cms.json` and `src/md-cms/**.md`. Export first: `npx sanity dataset export` (run inside `studio/`).
