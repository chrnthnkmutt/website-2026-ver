# Installing and clearing node modules

This project has **two** separate Node projects, each with its own `node_modules`:

| Folder | What it is | Approx. size |
|---|---|---|
| `./` (root) | The website (Astro) | ~450 MB |
| `./studio/` | The Sanity Studio | ~580 MB |

Both are safe to delete at any time. They are rebuilt from `package.json` / `package-lock.json`.

Requirements: Node `>=22.23.4` (`node -v`) and npm.

---

## 1. Fresh install (first time, or after cloning)

Run from the site folder:

```bash
npm install                    # website
npm --prefix studio install    # Sanity Studio
```

Then create the env files (they are gitignored):

```bash
cp .env.example .env                      # set SANITY_PROJECT_ID=7h007pff
cp studio/.env.example studio/.env        # set SANITY_STUDIO_PROJECT_ID=7h007pff
```

## 2. Free up space (clear everything that can be rebuilt)

```bash
rm -rf node_modules studio/node_modules   # installed packages (~1 GB)
rm -rf dist .astro studio/.sanity         # build output and caches
rm -rf src/md-cms src/data/cms.json       # generated Sanity content (recreated by `npm run sync`)
npm cache clean --force                   # npm's global download cache
```

Your source files, `.env` files and Sanity content are not touched.
After this, reinstall with section 1 when you next need to work on the site.

## 3. Clean reinstall (when something is broken)

Use this for errors like `sanity: not found`, `Cannot find module @rolldown/binding-...`,
or `esbuild` / `rollup` platform errors.

```bash
# website
rm -rf node_modules
npm install

# studio
rm -rf studio/node_modules studio/package-lock.json
npm --prefix studio install
```

Notes:
- Always install **on your own computer**. Native binaries differ by OS/chip (Mac vs Linux),
  so a `node_modules` folder copied from another machine will not work.
- Deleting `package-lock.json` is only needed for the studio if the lock file came from another OS.
  Do not delete the root one unless you have to; it keeps versions stable.
- If a command says the lock file is out of date: `npm install` (not `npm ci`) fixes it.

## 4. Run it

Two terminals, both from the site folder:

```bash
# Terminal 1: Sanity Studio  -> http://localhost:3333/studio
npm run studio

# Terminal 2: the website    -> http://localhost:4321
npm run sync    # pull the latest published content from Sanity
npm run dev
```

Re-run `npm run sync` whenever you publish something new in the Studio and want to see it locally.

## 5. Build like Vercel does

```bash
npm run build   # sync -> astro build -> studio build (output in dist/)
```

## Troubleshooting

| Problem | Fix |
|---|---|
| `[sync] SANITY_PROJECT_ID not set` | Create the root `.env` (section 1). The site then uses local content only. |
| Studio is blank at `/studio` | Make sure `studio/sanity.cli.ts` has `project: { basePath: '/studio' }`, then rebuild. |
| Studio asks for login / CORS error | Add the site URL under sanity.io/manage → API → CORS origins (allow credentials). |
| `EPERM` / permission errors deleting files | Close editors and dev servers using the folder, then retry. |
| Disk still full | Also clear `~/.npm` (`npm cache clean --force`) and old `node_modules` in other projects. |
