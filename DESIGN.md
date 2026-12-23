# Minimal Personal Website — Design Brief
 
_Decided 2026-10-13 · updated 2026-12-02 (Blueprint brand guide)_
 
## Direction
Minimal, slightly vintage, with tech details. **Visual language now follows the Blueprint brand-guide slides** (`blueprint-slides-template.pptx`, dark + light modes): graph-paper grid, square 1px frames, amber mono "FIG. 0N / …" labels, title-block footer, dimensioned-circle motif.
References (earlier): hellodani.co, ellaethomas.com, ysabella.me, isadeburgh.com, jsandrieu.com, ustinov.design.
**Homepage** keeps the Apple product-page *structure* (reference: apple.com/macbook-air) — 2026-10-20 — but in the Blueprint skin.
 
## Content (2026-10-21)
Real content moved over from the old site, boatchrnthn.vercel.app (Charunthon "Boat" Limseelo):
- Profile, bio, toolbox and CV from /about; 4 work roles from the homepage
- 4 projects (years from GitHub: Snowflake RAG 2025, SARIMA 2024, Electric Charge 2023, MNIST 2023), with repo links
- 1 IEEE paper (ECTI-CON 2025) and 12 talks/workshops (2024–2025) from /talks
- Blog = 4 latest Medium posts, linking out to medium.com/@boatchrnthn
- Homepage headline: "Thinks *big.* Models *small.*"
 
Open items: Thai spelling of the name, KMUTT start year, the site's GitHub repo URL for the footer.
 
## Colors — Blueprint (replaces Cream / Beige / Deep Ocean, 2026-12-02)
| Role | Light mode | Dark mode |
|---|---|---|
| Page background ("Paper" / "Blueprint") | #F7FAFF | #1A4D96 |
| Panels, code, tiles ("Pale blue" / "Deep blue") | #E3EEFC | #0F3B7A |
| Text / ink | #0A2A57 | #F2F7FF |
| Muted text, frames ("Line blue") | #3566AE | #B8D6FA |
| Quiet rules / grid ("Grid") | #9DBDE8 / #B4CEEF | #5784C3 / #3566AE |
| Label ink ("Amber") | #B36B00 | #FFC857 |
 
Amber is a label colour only, never body text. Selection highlight is #FFC857 with ink text.
Homepage extras: terminal + research band are Ink #0A2A57 in both modes; band cards #0F3B7A.
Light + dark toggle (follows system by default).
 
## Typography
- Body/UI/headings: **Google Sans** (400/500/600/700) via `@fontsource/google-sans`. Titles regular–medium weight; bold only for short headings.
- Labels, dates, nav, footer, code: **Google Sans Code** (kickers are uppercase, tracked)
- Homepage headlines: Google Sans 500 with accent words in muted line-blue (400). Stat numerals regular weight.
- Thai pages: bold headings in the sans stack, no italics.
- (Superseded: LINE Seed Sans, Cormorant Garamond italic, JetBrains Mono.)
 
## Shape & motifs
- Square corners everywhere (`--r: 2px`); no pills, no big radii. Circles only for icons, step dots and the ring motif.
- Page background = graph paper (24px minor / 120px major grid), scrolls with the page.
- Sheet frame: fixed 1px border inset from the viewport with tick marks every 120px.
- Page heads and homepage sections carry amber `FIG. 0N / NAME` labels (0 = hero, 1–4 = home sections, per-page number from the nav order).
- Footer = title block (©, commit, last updated, source, local time) in a bordered grid.
- Closing CTA has the dimensioned circle (Ø 8.00 / R1.50), as on the deck's title slide.
 
## Homepage (Apple-style structure)
The site header (`./about` … `./contact`) is the only menu.
1. Hero: centered headline, button CTA + "→" link, terminal window that scales up on scroll and types `whoami` / now / projects
2. "Get the highlights." — horizontal carousel of square cards, dots + paddles (live Bangkok clock card)
3. Statement paragraph; words light up on scroll
4. Stat row with count-up numbers
5. Project tiles (3 shown, one feature tile) + "All projects"
6. "Research & talks." band: papers + 5 latest talks, tabs All / Papers / Talks
7. "Latest writing." gallery carousel (Medium posts)
8. Closing CTA
All motion respects prefers-reduced-motion; content is visible without JS.
 
## Language
English + Thai, with a language toggle. English at `/`, Thai at `/th`.
 
## Pages (separate URLs)
Home · About · Experience · Projects (gallery + detail) · Publications & talks · Blog · Contact
 
## Tech details
- Path-style lowercase nav (./about, ./projects)
- Title-block footer: last updated, commit hash, source link, Bangkok local time
- Copy-email button ("copied!")
- Archive tables for experience, papers and talks
 
## Build
- Astro, content as Markdown + `src/data/site.ts`; Sanity Studio at /studio
- Host on Vercel
- Project code: /Users/boatchrnthn/Desktop/Minimal_Website/website-2026-ver
- Design tokens live in `src/styles/global.css` (`:root` + dark overrides); homepage styles in `src/styles/home.css`