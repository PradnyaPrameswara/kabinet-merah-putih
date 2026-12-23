# AGENTS.md

Rules for every AI agent working in this repository. This is the only `AGENTS.md`; do not add nested ones.

## 1. Project

`kabinet-merah-putih` is a prototype of an Indonesian presidential portal (Istana Kepresidenan, Pemerintahan Prabowo–Amran). Layout, hierarchy and restraint follow `https://www.whitehouse.gov/`; content and symbols are Indonesian. It is static, has no backend, and is not an authorised government channel.

| Layer | Choice |
| --- | --- |
| Framework | Astro, static output, Content Collections, View Transitions |
| Language | Strict TypeScript, **pinned to v6** because `@astrojs/check` does not support v7 |
| Islands | React, only where the UI is interactive (`client:load`, `client:visible`) |
| Styling | Tailwind CSS v4, CSS-first `@theme` in `src/styles/global.css` |
| Components | shadcn/ui in `src/components/ui`; `cn` comes from the `cn` package |
| Behaviour | UI SDK (`@ui-sdk/react`, beta) for controls shadcn/ui lacks |
| Motion | GSAP with ScrollTrigger |
| Linting | Oxlint with the vendored anti-slop plugin |
| Package manager | pnpm |

| Path | Purpose |
| --- | --- |
| `src/pages` | Thin routes: `/`, six menu pages, `/berita/[slug]`, `/administrasi/[slug]`, `/kredit-foto`, `/kebijakan-privasi`, `/aksesibilitas`, `/arsip`, `/jdih`, `/laman-resmi`, `/lapor`, each mirrored under `/en/` |
| `src/data/routes.ts` | Paths of the menu and footer pages in both languages, and the language switch |
| `src/layouts/BaseLayout.astro` | Document shell, font preload, `noindex`, script lifecycle |
| `src/components/*Page.astro` | Page bodies, shared by both languages |
| `src/components/sections` | Static Astro sections |
| `src/components/islands` | Interactive React components |
| `src/scripts/animations.ts` | All GSAP code |
| `src/scripts/header.ts` | Transparent-to-solid header state |
| `src/content.config.ts` | Schemas for `photos`, `documents`, `leaders`, `translations`, `priorities`, `offices`, `palace` |
| `src/content/en` | English Markdown bodies for documents and leaders |
| `src/data/references.ts` | Official links shown on `/jdih/`, `/laman-resmi/` and `/lapor/` |
| `src/data/ui.ts` | All interface text, Indonesian and English |
| `src/types/index.ts` | Shared types |

## 2. Mandatory MCP servers

Use of these two servers is directed by this file.

- **CodeGraph:** before you change, move or delete a shared component, type or utility, call `codegraph_explore` with this repository as `projectPath` to find callers and affected files. The index is in `.codegraph/`, which is local and ignored by Git. On a fresh clone, run `codegraph init` once.
- **Context7:** before you write code against Astro, Tailwind CSS, shadcn/ui, GSAP, React or `@ui-sdk/react` APIs, resolve the library and query its docs. Do not rely on remembered syntax. For UI SDK, the docs in `node_modules/@ui-sdk/react/docs` match the installed version and take priority.

Never send secrets, personal data or repository content to either server. If one is unavailable, continue without it and report that.

## 3. Mandatory skills

The project owner requires these skills here. Load them at the start of a task that they cover.

| Skill | Apply it to |
| --- | --- |
| `caveman` | Progress and final reports: answer first, no filler, exact facts. Never to code, docs or site copy |
| `emil-design-eng` | Any UI or motion work |
| `using-agent-skills` | Workflow: inspect, edit in small reversible steps, verify |
| `karpathy-guidelines` | All code: state assumptions, simplest solution, minimal diff, prove the result |

Motion rules that follow from them:

- Motion must have a purpose. Do not animate frequent or keyboard-driven actions beyond a short fade.
- Animate `transform` and `opacity` only. Enter with ease-out; never use ease-in.
- UI feedback stays under 300 ms. Reveals move 16 px or less, with 60–80 ms stagger.
- Respect `prefers-reduced-motion`. Content must stay readable if scripts fail.

## 4. Typography: the Geist family only

| Family | Token | Use |
| --- | --- | --- |
| Geist Serif | `font-serif` | Editorial headings: `h1`, `h2`, hero, statement lead, story titles, leader names |
| Geist | `font-sans` (default) | Navigation, buttons, tabs, forms, body text, dialogs, footer |
| Geist Mono | `font-mono` | Years, dates in tables and mastheads, regulation numbers, counts, chapter numbers |

- All are self-hosted through Fontsource: `@fontsource/geist-serif`, `@fontsource-variable/geist`, `@fontsource-variable/geist-mono`. Vercel released Geist Serif in October 2026; the package holds the official `vercel/geist-font` files under OFL-1.1.
- Geist Serif has one weight (400), no italic, and Latin only. Never set another weight on it: the browser would fake it. Use the Regular shape only, never Square, Triangle or Heart.
- `h1` and `h2` are serif by default. Add `font-serif` to other editorial headings. Add `font-sans` to interface headings, such as dialog titles. `caps` is always sans.
- Never add another font: no Playfair Display, Libre Baskerville, Merriweather, Inter or Plus Jakarta Sans. Do not use italics.

| Token | Use | Weight |
| --- | --- | --- |
| `text-display` | Homepage hero | 400 |
| `text-title` | Page and section titles | 400 |
| `text-headline` | Lead story, names, subsections | 400 |
| `text-item` | List headlines | 400 |
| `text-lg` | Reading text | 400 |
| `caps` | Navigation, buttons, tabs, small labels | 500 |

The tokens carry line height and tracking, from -0.02em at display size to -0.008em in lists. Do not tighten further. On shadcn/ui components, write `caps text-xs`: their built-in `text-sm` otherwise wins.

Headings get their authority from size and space. Do not make them bold. Use `tabular-nums` for figures.

## 5. Code rules

- **No `useEffect` or `useLayoutEffect`.** GSAP and DOM work belongs in Astro `<script>` code that runs on `astro:page-load` and cleans up on `astro:before-swap`. In islands, use event handlers, `useState`, `useMemo` or callback refs.
- **Strict TypeScript.** No `any`, no suppression comments, no `.js` or `.jsx` in `src/`. Type props, handlers and exported functions. Component return types may be inferred. Validate content with Zod.
- **No legacy patterns.** No class components, `var`, jQuery or inline styles.
- **Interface text** goes in `src/data/ui.ts` in both languages.
- **Every page exists in both languages.** Indonesian is the source. Titles and summaries are `{ id, en }` pairs in frontmatter; the English body goes in `src/content/en/<collection>/<id>.md`. The build fails if one is missing. Build links with the path helpers (`pagePath`, `documentPath`, `leaderPath`, `creditsPath`, `homePath`), never by hand.
- **The homepage shows a curated set.** `getDocuments()` returns only that set. A new document appears there unless its frontmatter has `homepage: false`; inner pages use `getAllDocuments()`.
- **No photo appears twice on one page**, including closed tabs and filtered lists. Avoid repeating hero and feature photos across pages.
- **Images** live in `src/assets/photos`, are registered in `src/content/photos.json`, and render through `Photo.astro` or `getImage`.
- **In `.astro` files, do not use `asChild`.** Astro slots break it. Use `class={cn(buttonVariants(...), "...")}` on a link.
- **Light theme only.** The `dark` variant is bound to a `.dark` class so that the OS setting has no effect. Keep it that way.
- **Lint must pass.** All anti-slop rules are errors in `.oxlintrc.json`. Fix the code: never disable a rule, lower its severity or add a cast to silence it. `pnpm lint --fix` handles spacing only. The plugin in `tools/oxlint/anti-slop` is vendored (see its `UPSTREAM.md`): do not edit it, and keep `oxlint` and `@oxlint/plugins` on the same exact version.
- Do not add tests, dependencies or abstractions that the task does not need. Do not commit unless asked.

### Content and prototype integrity

- Every document, metric and biography needs a real `source` URL. Never invent decrees, quotes or figures. Attribute government claims to the government.
- Do not generate or alter images of real people. Use licensed photographs and caption them accurately.
- Keep `/kredit-foto/` complete. Several photos are CC BY or CC BY-SA and require it.
- The project owner had the "Purwarupa" / "Prototype" badge and notices, the "Situs Resmi" utility-bar copy and the `presidenri.go.id` chrome links removed on 23 December 2026. Do not restore them, and never claim official status.
- Keep `noindex` and the footer line `footer.disclosure` ("Bukan situs resmi pemerintah.") until the project owner confirms official authorisation.
- `/kebijakan-privasi/` and `/aksesibilitas/` must stay true. Update them when the site starts to collect data, sets cookies or changes host.
- Every link in the four footer columns goes to a page on this site. External official sites are linked from those pages, with `target="_blank" rel="noopener noreferrer"`.
- `/lapor/` never gets a form: this site cannot receive complaints. `/laman-resmi/` must open by saying that this is not the official site.
- Open items for human sign-off are in `PRELAUNCH.md`. Add to it when you use a fact you could not verify; only the project owner ticks items off.
- The newsletter form must not collect addresses while it has no backend.

## 6. Visual parity

Measured on the reference at 1440 px. Compare against the live site before you change layout.

- [ ] **Utility bar:** slim, light, 32 px, one centred line of small caps text, no links or badges.
- [ ] **Header:** sticky. Menu on the left, emblem in the centre, search on the right (80 px row), then a hairline and a centred navigation row (44 px). Transparent with white text over the hero, solid after scrolling. The navigation row scrolls sideways on small screens.
- [ ] **Hero:** full-bleed photo, full viewport height, runs under the header (`overlayHeader`). Text sits at the bottom centre.
- [ ] **Statement:** one reading column, 782 px maximum (`measure`).
- [ ] **News and actions:** asymmetric 7/5 grid, lead story on the left, plain list on the right, three unboxed actions below.
- [ ] **Administration:** two equal portraits, name, caps office line, short biography.
- [ ] **Priorities:** centred caps tabs over a full-bleed image, 500 px high on desktop, details below.
- [ ] **Briefing room:** navy band with centred title, search and filter tabs, then a 782 px list with `type | date` metadata.
- [ ] **Gallery:** full-bleed asymmetric mosaic with 4 px gaps.
- [ ] **Footer:** navy, link columns on the left, underlined newsletter field on the right, then the wordmark beside the copyright line and utility links (privacy, accessibility, photo credits).

Shared character: centred section titles, square corners, no shadows, wide margins.

**Lines and labels.** Separate sections with space, scale and surface (ivory, white, navy), never with a rule. A line is allowed only in these places: the header row, the active navigation item or tab, one divider between rows of the `/kinerja/` table, underlined form fields, and the short bar inside `DocumentMeta`. No boxed cards, double rules, decorative rules, statistic strips, or badges. Do not stack a small label above a heading. Every document title is followed by one `DocumentMeta` line (`type | date`).

| Colour | Token | Use |
| --- | --- | --- |
| Ivory `#FAF9F6` | `background` | Page |
| Navy `#0F172A` | `primary`, `bg-state` | Text, bands, footer |
| Garuda crimson `#991B1B` | `crimson` | Labels, active tab, figures |
| State gold `#B45309` / `#D4AF37` | `ring` / `gold-bright` | Focus ring; sparse accents on navy |
| Hairline `#E5E7EB` | `border` | Dividers |

The menu pages follow the matching pages of the reference. `PageTopper` (navy band, centred title) opens `/administrasi/`, `/galeri/`, articles, credits, privacy, accessibility and the reference pages. `/berita/` and `/kinerja/` use the same band with search and filter tabs in it.

| Page | Surface | Structure |
| --- | --- | --- |
| `/administrasi/` | Navy band, ivory, white directory | Square portrait beside name, office and short text; cabinet as an unlined three-column list |
| `/berita/` | Navy band, ivory | Search and type tabs (`BriefingArchive`, shared with the homepage), one lead story, then a 782 px list. The lead story is hidden while a search or filter is active |
| `/kinerja/` | Navy band, stone year tabs, ivory | A real `<table>` that stacks on small screens, one divider per row |
| `/prioritas/` | Ivory | Centred statement, then per pillar a full-bleed photo (`cover`) with its heading and two text columns |
| `/istana-merdeka/` | Photo hero under the header, ivory, white visitor section | Dated history list, alternating 7/5 photo and text, visitor information as plain text |
| `/arsip/` | Navy band, ivory | Search and year tabs, then every document grouped by year with a link to its source |
| `/jdih/`, `/laman-resmi/`, `/lapor/` | Navy band, ivory | `ReferencePage`: one 782 px column of short text, then official links |
| `/galeri/` | Navy band, ivory | Category tabs, two-column 3:2 grid with the two portraits paired, full-screen `Dialog` |

Motion hooks in `animations.ts` for these pages: `data-enter` (first screen), `data-settle` (a photo settles in its frame), `data-cascade` (a dense group enters within 0.2 s). All run 0.35–0.5 s. Put them on Astro markup, not on elements that React renders.

Do not copy the reference's logo, photographs, wording or pop-ups. Site copy is formal, plain Indonesian.

## 7. Verify before you finish

```bash
pnpm check              # astro check: 0 errors, 0 warnings, 0 hints
pnpm lint               # oxlint and anti-slop: no findings
pnpm exec tsc --noEmit
pnpm build              # runs astro check, then the production build
```

This search must return nothing:

```bash
grep -rnE "useEffect|useLayoutEffect|: any\b|as any|@ts-|style=|italic" src
find src -name "*.js" -o -name "*.jsx"
```

Then run `pnpm preview` and check the built site in a browser:

- 390, 768 and 1440 px: no horizontal overflow, no clipped or low-contrast text.
- Menu, search, tabs, archive filter, newsletter and page transitions work, by keyboard too.
- No console errors, no broken internal links or anchors.
- Computed `font-family` is Geist, Geist Serif or Geist Mono on every text element, by the roles in section 4.

Report what you ran, the results, and anything you could not check.
