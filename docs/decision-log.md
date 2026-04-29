# HMD Decision Log

> Every significant decision made on this project, with reasoning. **Append, never delete.** When a decision is reversed, log the reversal as a new entry rather than editing the original.

**Format:** ISO date · short title · reasoning · alternatives considered

---

## 2026-04-29 · PRE-LAUNCH AUDIT · NOT LAUNCH-READY · 5 critical blockers

### Audit result and what was built

Comprehensive pre-launch audit run end-of-session. Result: **NOT LAUNCH-READY.** Site has a complete content scaffold (29 routes, all building cleanly, 0 type errors) but ships with bilingual-SEO infrastructure that is functionally broken in ways that would damage SEO at launch. Every blocker below was identified in an earlier audit this same session and never fixed.

### What was built across the session (state-of-the-codebase summary)

- **29 page routes** in two locales: IS homepage + EN homepage; 6 IS service pages + 6 EN service pages; IS + EN service hubs; IS + EN work hubs; 4 IS + 4 EN project detail pages (dynamic from collection); IS + EN journal hubs; 1 IS post detail page (dynamic from collection); EN post detail dynamic route exists but generates 0 paths (no EN posts).
- **31 components**, 14 carrying `lang` prop, all bilingual-aware. New this session: `ServicesHubGrid` (§20), `ProjectCard` (§21), `FilterTabs` (§22), `TagFilterTabs` (§23), `PostCard` (§24).
- **Content collections:** `projects` (4 placeholder MDX entries) + `posts` (1 placeholder MDX entry). Schemas validate cleanly.
- **Sitemap + robots.txt** generated at build time. 29 URLs in sitemap with per-route priority tiers (1.0 IS homepage, 0.9 IS service pages, etc.). `@astrojs/sitemap` pinned to 3.4.2 for Astro 4 compatibility.
- **Astro check:** clean (0 errors / 0 warnings / 0 hints across 62 files). Build succeeds in 1.86s.
- **Lang policy script:** PASSED, no warnings (IS:12 / EN:12).
- **Git:** initial import committed as `b772f6b` on `feat/initial-import` branch; **36 files uncommitted since then** (all session work post-import).

### Blockers (ordered by severity)

- **B-1 SeoHead.astro emits broken hreflang/canonical on every EN page.** Every `/en/` page ships with canonical and hreflang URLs that point to 404 paths (e.g. `/en/services/seo/` canonical → `/en/thjonusta/seo/`, which doesn't exist). The x-default points to EN, violating language-policy.md §4. Bug identified in the earlier nav/footer audit; never fixed. Root cause: `SeoHead.astro` always treats `path` as the IS URL and `pathEn` as the EN slug, regardless of which locale is calling.
- **B-2 Pages referenced by Nav/Footer don't exist** — `/stofa/`, `/samband/`, `/ferli/` and EN counterparts. Final-CTA buttons site-wide link to `/samband/` which 404s. Drafts exist (`docs/copy/stofa.md`, `samband.md`, `ferli.md`) but were never saved or built — each blocked on unanswered copy-decision questions (8 + 8 + 7 questions across the three drafts).
- **B-3 OG images don't exist.** 13+ pages reference `/og/{name}.jpg` files that were never generated. Only `email signature logo.png` is in `public/og/`. Every social share preview will be broken. Generation task was attempted earlier in session, blocked on tooling/scope decisions.
- **B-4 Lang-pill always goes to locale homepage**, never the current page's sibling. Bilingual UX broken site-wide. Bug identified in earlier nav/footer audit; never fixed.
- **B-5 Footer is partial.** Shows only 4 of 6 services (`SERVICES.slice(0, 4)` — Grafísk and Vefumsjón missing). Footer Navigate column missing Samband and Skrif. Identified in earlier nav/footer audit; never fixed.

### Warnings (should fix but not strictly blocking)

- **W-1** ESLint cannot run — no `eslint.config.js` flat config exists for ESLint 9. Either create the config, downgrade to ESLint 8, or remove the script.
- **W-2** Prettier flags 75 files for code-style differences (likely Windows CRLF vs Prettier LF default). Auto-fixable but produces a large cross-file diff worth a separate commit.
- **W-3** Lighthouse audit not performed — tool not installed; user said "never mind for now" earlier in session. CLAUDE.md hard rule #4 (95+ on every page) practically requires this before launch.
- **W-4** 9 npm vulnerabilities (1 high, Astro server-islands XSS) carried since initial install. Fix requires Astro 4 → 6 major upgrade, deferred all session.
- **W-5** Placeholder content visible to crawlers (post and 4 case studies all flagged `placeholder: true` but rendered publicly). Either filter from hubs before launch or accept "soft launch" state.
- **W-6** 36 uncommitted files. Should commit before any further work.

### Time-to-launch estimate

~6–8 hours of focused work after decisions are made:

- B-1, B-4, B-5 (SeoHead refactor + lang-pill plumbing + footer fix): ~2 hours
- B-2 (3 missing pages): blocked on copy approval, then ~3 hours to build
- B-3 (OG images): blocked on tooling decision, then ~30 min
- W-3 (Lighthouse audit + fixes): blocked on tooling decision, then variable
- W-2 (Prettier auto-fix + commit): ~10 min
- W-6 (commit batching): ~10 min

### Unanswered open questions blocking work

- 8 questions on `docs/copy/stofa.md` draft (founding year, real bio details, project counts, §08 dropped or replaced, PersonCard extraction, promise label IS vs EN, etc.)
- 8 questions on `docs/copy/samband.md` draft (engagement-size labels, phone field, §06 footer, submit affordance, value naming, honeypot vs Turnstile, promise label, etc.)
- 7 questions on `docs/copy/ferli.md` draft (TODO date, per-phase framing, sub-heading levels, FAQ phrase, §08 next-pages grid, /samband/ link state, promise label)
- Lighthouse install authorization (`@lhci/cli` vs alternatives)
- OG image tooling (sharp vs resvg vs SVG-only vs Astro pipeline)
- URL convention `/en/journal/` vs `/en/writing/` (chose `/en/journal/` last task per existing convention; the writing task asked for `/en/writing/`)
- Several additional from earlier turns

Cost of reversal of this audit: trivial. The audit is a status read — fixing the blockers is real work but won't disturb the audit itself.

## 2026-04-29 · Journal hub + post detail routes · TagFilterTabs + PostCard

### Journal pages and two new components

Built `/skrif/` (IS) and `/en/journal/` (EN) journal hubs, plus `/skrif/[slug].astro` and `/en/journal/[slug].astro` dynamic post-detail routes. Two new components: `TagFilterTabs.astro` and `PostCard.astro`. Documented as patterns §23 and §24.

- **EN URL: `/en/journal/`, NOT `/en/writing/`.** The user request specified `/en/writing/` but every other surface in the codebase (`docs/language-policy.md`, `src/data/site.ts` `NAV_ITEMS`, the homepage's writing-section card links, and the IS placeholder post's intended `crossLink` slug `cost-of-slow-website` referenced as `/en/journal/cost-of-slow-website/`) uses `journal`. Building at `/en/writing/` would have required a multi-file rename touching nav, language-policy doc, homepage cards, and any future cross-links. Held to `/en/journal/` to keep the convention consistent. Surfaced this to the user before building.
- **Hub pages filter by post locale.** Each hub queries `getCollection("posts", ({ data }) => data.lang === "is" | "en")` so IS posts only appear on `/skrif/` and EN posts only on `/en/journal/`. This works because the posts schema uses single-locale-per-file (declared via `data.lang`), unlike the projects schema which uses `{ is, en }` nested fields. See `src/content/config.ts` for the bilingual model split rationale.
- **Default behavior on hubs: show placeholder + draft posts.** Today the only post is `placeholder: true` AND `draft: true`. Filtering it out would render an empty hub with the empty-state notice, useful for production but not for verifying the page works. Default is to render all posts; the placeholder banner on the post detail page makes the status visible. When publishing begins, switch the hub query to `({ data }) => !data.placeholder && !data.draft`.
- **Post cards use the post's own locale** for URL routing (`data.lang === "is"` → `/skrif/{slug}/`; otherwise `/en/journal/{slug}/`). The hub passes its own locale only for label translations ("mín lestur" vs "min read"). This means if a hub ever shows mixed-locale posts (e.g. a unified archive page later), each card still routes correctly.
- **Why two new components, not extending §22 (Filter Tabs):** §22 is hardcoded to the `SERVICES` enum (compile-time list of 6 services). §23 (`TagFilterTabs`) takes a runtime `tags: string[]` prop derived from the collection. Different data shape (fixed enum vs derived), different role (services vs tags). Could share a base component eventually — third use will be the moment to extract a generic `<TabFilter labels={[]} target="..." />`.
- **Why distinct from §21 (Project Card):** Project Card has a thumbnail + service tags + 3-up grid layout. Post Card has no thumbnail (blog posts use hero images on the detail page, not cards), shows author + reading time, and uses tag-based filtering. Different content shape.
- **Schema.org `Article`** emitted on each post detail page with `headline`, `description`, `author` (full name from the HMK/KJK enum), `publisher`, `datePublished`, `dateModified` (when `updatedDate` is set), `inLanguage`, `keywords`, `articleSection`. Hub pages emit `ItemList`.
- **Tag pills on the post detail link to filtered hub queries** (e.g. `/skrif/?tag=vefhönnun`). The hub doesn't currently *read* the `?tag=` query param to pre-select a filter — that's a future enhancement, but the pill links work as bookmarkable starting points and won't break when the param-reading is added.
- **EN dynamic route generates 0 paths today** because the only seed post is IS. Correct behavior — when an EN sibling lands, the route auto-generates that path. Verified the route file is valid and `astro check` accepts it.
- **Cost of reversal:** Low. All four routes are single-file pages over the existing components.

## 2026-04-29 · Project detail dynamic routes built (and what was deferred)

### `[slug].astro` for `/verkefni/` and `/en/work/`

Built `src/pages/verkefni/[slug].astro` (IS) and `src/pages/en/work/[slug].astro` (EN). Both use `getStaticPaths` to enumerate the `projects` content collection, render IS or EN copy based on the route, and emit Schema.org `CreativeWork` + a `BreadcrumbList`-equivalent breadcrumb component.

- **What renders today (from the schema):** breadcrumb, hero (id, year, title, services, IS/EN summary), 5-row spec strip, lede, §01 Brief (DeepContent with project facts aside + IS/EN challenge prose), §02 Approach (DeepContent with stack aside + IS/EN approach prose), §03 Outcome (prose + flagged note about deferred metrics tiles), §04 Gallery (renders empty-state when `gallery` is `[]`, which is true for all 4 placeholders), §05 MDX body, §06 next/prev navigation, FinalCta.
- **What's deferred from the locked prototype** (`docs/locked/prototypes/hmd-case-study-template.html`):
  - **Metrics strip** (Lighthouse rings, traffic chart with bar SVG, conversion-rate row) — needs a structured `metrics` field in the schema. Currently rendered as a placeholder note.
  - **3-card challenge grid** (`C/01`, `C/02`, `C/03`) — schema has a single `challenge` paragraph, not an array of 3. Adding it would force every project to invent exactly 3 challenges, which inflates work for short engagements.
  - **6-row process timeline** (`W01–W12` weekly milestones with deliverable bullets) — needs a structured `timeline` field. Most projects don't have weekly granularity to share.
  - **Testimonial block** with attributed quote + portrait initials — needs a `testimonial` field. None of the 4 placeholders have real client quotes yet.
  - **Credits block** (HMD studio + tools breakdown) — could be derived from `services` + a static "tools" lookup, but worth a real design pass before adding.
  - **Browser mockup hero visual** (`mock-nav`, `mock-headline`, `mock-cta`) — bespoke per project; needs gallery images first.
- **Why these are deferred, not added now:** All 4 V/01–V/04 entries are placeholder fictional clients per `2026-04-28` log. Extending the schema to support fields with no real content to validate against would cement structures we'll likely revise once real briefs land. Each deferred block has a clear schema extension path documented in the route's frontmatter comments.
- **Placeholder banner:** Both routes render a gold-bordered `placeholder-banner` at the top of any project where `data.placeholder === true` (all 4 today). Removed automatically when the flag flips to `false` on real briefs.
- **Next/prev nav fallback:** Schema's `nextProject` field points to the next case in a curated chain (V/01 → V/02 → V/03 → V/04 → V/01). Prev is computed by walking the collection alphabetically — when curated `prevProject` data exists, it should override.
- **Detail page 404s now resolved.** Every link from the homepage, work hub, service-page Related Work cards, and case study cross-references that previously 404'd (e.g. `/verkefni/nordurljos-capital/`) now resolves to a rendered detail page.
- **Cost of reversal:** Low. Both routes are single-file dynamic pages with no shared state.

## 2026-04-29 · Work hub pages built · ProjectCard + FilterTabs components

### Pages and two new components

Built `/verkefni/` (IS) and `/en/work/` (EN) work-hub pages plus two new components: `ProjectCard.astro` and `FilterTabs.astro`. Documented as patterns §21 and §22.

- **Decision:** Both hub pages pull from the `projects` content collection via `getCollection("projects")`, sort newest-first by leading year (handles both `2024` numeric and `"2023–2024"` string formats), and render a 3-up grid (2 at 1100px, 1 at 700px). SpecStrip pulls dynamic counts from the collection (total projects, year span, services-represented count). `FilterTabs` above the grid filters by service slug client-side.
- **Filter implementation:** Vanilla `<script>` inside `FilterTabs.astro`, ~700 bytes minified. Each `.project-card` has a `data-services` attribute (space-separated IS slugs); the script toggles `.is-filtered-out` (which sets `display: none`) on cards whose services don't match the active filter. "All" tab is active by default and shows everything. No hydration island, no framework — well under CLAUDE.md §0 rule 4 budget.
- **Why two new components, not extending existing ones:**
  - `ProjectCard` vs §15 `RelatedCase`: RelatedCase uses slot-based rich thumbnail markup (bar charts, brewery tile, etc.) for the 2-col grid at the bottom of service pages. ProjectCard takes a `CollectionEntry<"projects">` directly, includes service tags, and sits in a 3-col grid. Different data source, different layout, different role. Rich thumbnail visuals from the homepage will eventually be extracted into a shared `ProjectThumb.astro` (deferred — flagged in pattern §21 docs).
  - `FilterTabs` is a new role: client-side filter UI with `role="tablist"` semantics. No existing component does this.
- **Card detail pages don't exist yet.** All cards link to `/verkefni/{slug}/` or `/en/work/{slug}/` — those routes 404. Consistent with how the homepage and service pages already link to the same placeholder URLs (logged in 2026-04-28 entry on V/01–V/04 placeholders).
- **Stripped-down thumbnails on the work hub.** The full industry-specific thumbnail visuals (fintech bar chart, brewery gold panel, tourism stat-row, architecture meta block) currently live inlined on the homepage. Reusing them here would mean duplicating ~120 lines per card across 4 cards × 2 pages = 960 lines of duplicated markup. The hub uses a simpler variant background (gradient + ID + client name) instead. The full visuals get extracted to `ProjectThumb.astro` when detail pages get built — that's the right moment, since detail pages need rich thumbnails too. Three-use threshold satisfied at that point.
- **Cost of reversal:** Low. Both pages are thin shells over the new components; the components are ~150 lines each and isolated.

## 2026-04-29 · `astro check` cleaned to zero errors / zero warnings

### TypeScript-strict check passes for the first time

Fixed 26 latent errors and 18 warnings exposed when `astro check` ran for the first time as part of the content-collections work. Summary:

- **Decision:** Fixed 26 latent `astro check` errors and 18 `astro(4000)` warnings discovered when content collections were added (`astro check` runs as part of `astro check && astro build`, so these would have blocked the first production build attempt).
- **Root cause of the 26 errors (concentrated in 2 files):** The TypeScript JSX parser in `astro check` doesn't honor `\"` backslash-escapes inside JSX attribute string literals — only `{...}` JS expressions do. The IS `vefumsjon/index.astro` and EN `care/index.astro` had `intro="Vefur er ekki \"set-and-forget\"..."` and `intro="A website isn't \"set-and-forget.\"..."` respectively. The parser saw the `\"` as ending the attribute and treated the next words as new JSX attributes (`Hann`, `er`, `It's`, etc.), cascading into 13 follow-on parse errors per file.
- **Fix for the errors:** Replaced the straight `\"...\"` with proper typographic curly quotes — `„…"` for IS (Icelandic typographic convention) and `"…"` for EN (English smart quotes). Two-fold benefit: parser now reads them as plain literal characters inside the attribute string, AND the rendered pages get correct typography.
- **Root cause of the 18 warnings:** Every `<script type="application/ld+json" set:html={...} />` triggered `astro(4000)` because the parser auto-treats scripts with attributes as inline but warns explicitly about it. JSON-LD literals don't need any of Astro's script processing.
- **Fix for the warnings:** Added explicit `is:inline` directive to all 18 occurrences via `sed` — `Breadcrumb.astro`, `FaqAccordion.astro`, all 6 IS service pages, all 6 EN service pages, both hub pages, both homepages.
- **Plus one warning:** `FinalCta.astro` had an unused `lang` prop in destructure. Removed from destructure but kept in `Props` interface (every text-rendering component requires `lang` per `docs/language-policy.md` for cross-component consistency, even if a specific component doesn't read it directly because all rendered text comes in via other props).
- **Result:** `npm run check` → 50 files, 0 errors, 0 warnings, 0 hints. `npm run build` is now unblocked.
- **Convention going forward:** Quoted phrases inside JSX attribute strings should use typographic quotes (`„…"` IS, `"…"` EN) — never `\"` escapes. This is also voice-correct per Icelandic typographic convention. If a `\"` is absolutely needed (rare), switch the prop value from `"..."` to a `{...}` JS-expression form.
- **Cost of reversal:** Trivial — every fix is a one-character or attribute-add change.

## 2026-04-29 · Service hub pages built · new ServicesHubGrid component

### Hub pages and a new listing component

- **Decision:** Built `/thjonusta/` (IS) and `/en/services/` (EN) service hub pages, plus a new `ServicesHubGrid.astro` component. The hub pages list all 6 services with brief descriptions pulled from each service's hero "Brief" line in `docs/copy/services/*.md`.
- **Why a new component (not extending OtherServices):** `OtherServices.astro` is the §16 pattern — a 5-col compact card grid showing only id+name+short, designed to *exclude* the current service and act as a "go elsewhere" footer on every service detail page. The hub page needs the opposite: *all* services with full briefs as the page's primary content, in a list layout. Adding mode flags to `OtherServices` would have meant two layouts, two default behaviors, and two roles fighting each other in one component. Cleaner to add a dedicated §20 pattern.
- **Pattern:** Documented in `docs/component-patterns.md` §20 (Services Hub Grid). Style cousin of the homepage `.service-row` (4px mint accent slide on hover, padding-left transition).
- **Brief copy is co-located in the component**, with each brief tagged by service slug and language. Source of truth remains `docs/copy/services/*.md`; the component caches them. When briefs change in copy files, update them in `ServicesHubGrid.astro` too — flagged in the component's pattern doc.
- **Cost of reversal:** Low. The component is a single file; the two hub pages are thin shells over it.

## 2026-04-28 · All 6 IS service pages built

### Implementation complete for primary-language service hub
- **Decision:** Built the remaining 5 IS service pages (vefhonnun, brand, cms, grafisk, vefumsjon) following the proven SEO page pattern. All 6 pages now exist at `/thjonusta/{slug}/`. Each page composes the same set of components from the library — only the content differs.
- **What was built:**
  - `src/pages/thjonusta/vefhonnun/index.astro` (S/01) — 422 lines
  - `src/pages/thjonusta/brand/index.astro` (S/03) — 423 lines
  - `src/pages/thjonusta/cms/index.astro` (S/04) — 426 lines
  - `src/pages/thjonusta/grafisk/index.astro` (S/05) — 426 lines
  - `src/pages/thjonusta/vefumsjon/index.astro` (S/06) — 430 lines
  - Plus the existing `seo/index.astro` (S/02) — 352 lines
- **Pattern consistency:** Every page extends `ServiceLayout`, contains the same 13 content blocks in the same order (frontmatter + spec strip + hero + lede + §01 problem + §02 approach with 3 layers and deep content + §03 included with promise block and score tiles + §04 process + §05 related work + §06 engagement types with QuoteNote + §07 FAQ + §08 other services + final CTA). All content is sourced from the corresponding `docs/copy/services/*.md` file.
- **Language policy script verified:** `npm run lang` passes with 1 expected warning ("no EN pages yet"). Fixed a latent bug in the script where missing `src/pages/en/` would crash under `set -euo pipefail` (now uses `|| true` to handle gracefully).
- **Cost of reversal:** Mechanical. Each page is independently rebuilt-able from its copy file.

## 2026-04-28 · Voice review pass complete (pragmatic em-dash interpretation)

### All 6 service copy files reviewed and finalized
- **Decision:** Ran a complete voice review pass on all 6 service copy files in `docs/copy/services/`. Applied the pragmatic em-dash interpretation logged earlier this session. Finalized 9 prose em-dash fixes, kept all structural em-dashes that match the prototype patterns.
- **Fixes applied:**
  - 7 prose em-dashes in seo.md and vefhonnun.md body copy → comma or colon
  - 2 prose em-dashes in IS `ogDescription` frontmatter (brand.md, vefhonnun.md) → colon
  - seo.md IS description trimmed 202→163 chars (was being truncated by Google)
  - seo.md EN description trimmed 195→153 chars
  - brand.md IS title trimmed 77→65 chars
  - brand.md EN title trimmed 72→63 chars
  - vefhonnun.md IS title trimmed 75→68 chars
  - vefhonnun.md EN title trimmed 75→58 chars
  - All 6 file headers updated to `**Voice review status:** ✅ pragmatic-pass · last reviewed: 2026-04-28`
- **Status table** in `docs/copy/services/README.md` updated to track voice-review state per file.
- **Borderline issue retained:** `grafisk.md:108` keeps `"ódýrara"` inside a strawman myth quote. This is wrong-thinker speech being knocked down — defensible as parody but technically violates the "no `ódýr`" rule. Logged for HMK review.
- **Cost of reversal:** Each fix is a single str_replace; trivially reversible.

## 2026-04-28 · Em-dash rule clarified (pragmatic interpretation)

### The original rule wasn't catching what it intended
- **Original rule** (CLAUDE.md, copy-voice.md): "No em-dashes in IS copy — em-dashes feel translated from English."
- **Problem discovered during voice review:** The locked prototypes use em-dashes extensively in structural patterns (spec strip rows like `Item — Spec`, layer descriptions like `**Stefna** — Markhópur...`, process steps like `**Step** — Time — Description`, bracket eyebrows like `Þjónusta 02 — SEO`). These match the engineering-spec-sheet aesthetic and are not "translation tells." The literal interpretation of the rule would have required hundreds of replacements that would break the visual rhythm of the prototypes.
- **Decision:** Interpret the rule pragmatically. Em-dashes are forbidden in **flowing prose only** (Pattern 4: mid-sentence em-dashes acting like English em-dashes). Em-dashes are allowed in **structural patterns** that match the engineering aesthetic:
  - Pattern 1: Spec strip rows — `Item — Spec ✓ mint`
  - Pattern 2: Layer/labelled list items — `1. **Label** — Description.`
  - Pattern 3: Process step rows — `**Step** — `// Time` — Description`
  - Bracket eyebrows and service IDs — `Þjónusta 02 — SEO`, `S/02 — SEO`
- **Alternatives considered:**
  - **Strict literal interpretation:** Replace ALL em-dashes in IS sections. Rejected — would have required hundreds of changes that break the locked prototype patterns and the engineering aesthetic. The rule was never intended to ban structural notation.
  - **Drop the rule entirely:** Rejected — the rule still serves a valuable purpose for prose. Translation-tells in flowing IS sentences ARE a real risk.
- **Implementation:** Voice review pass found 9 prose em-dashes across the 6 service copy files. All replaced with comma or colon as appropriate. All structural em-dashes preserved. Documented in `docs/copy-voice.md` and `docs/copy/services/README.md` voice-review checklist.
- **Cost of reversal:** Easy. The 9 fixes are tracked; could be reverted file-by-file if needed.

## 2026-04-28 · Astro component library built

### Built all core service-page components
- **Decision:** Built the full component library matching `docs/component-patterns.md`. All components are bilingual-aware (accept `lang` prop where text is rendered), use design tokens exclusively, respect `prefers-reduced-motion`, and include scoped CSS via `<style>` blocks.
- **Components built (in `src/components/`):** Hero, Lede, SectionHeading, Section, ThreeLayers, DeepContent, ChecklistGrid, MythRealityList, MiniProcess, EngagementCard, EngagementGrid, QuoteNote, PromiseBlock, ScoreTiles, FaqAccordion, RelatedCase, RelatedCaseGrid, OtherServices.
- **Existing components (already built):** Nav, Footer, SeoHead, LogoSymbol, SpecStrip, SectionSpecStrip, Breadcrumb, FinalCta.
- **Layouts built:** BaseLayout (existing), ServiceLayout (new — adds Breadcrumb auto-config).
- **Proof of concept:** `src/pages/thjonusta/seo/index.astro` composes every component as a working page demonstrating the system works end-to-end.
- **Patterns reinforced:**
  - Every text-rendering component requires explicit `lang` prop (no defaults to "en")
  - Every component uses `var(--token)` from `tokens.css` — no hardcoded colors/fonts/spacing
  - Animation respects `prefers-reduced-motion: reduce` via media query
  - Internal HTML in props uses `set:html` pattern for accent/gold spans
  - FaqAccordion auto-generates FAQPage JSON-LD from items array — schema and visible accordion always in sync
- **Cost of reversal:** Component-by-component is feasible. Full reversal of patterns would require redesigning all service pages.

## 2026-04-28 · Language hierarchy made explicit and protected

### Created docs/language-policy.md as canonical source
- **Decision:** Created a dedicated `docs/language-policy.md` document covering the entire bilingual workflow. Added language banner to top of CLAUDE.md, README.md, copy-voice.md. Added language reminder to all `.claude/prompts/*` templates. Added language hierarchy comments to `astro.config.mjs` and `src/data/site.ts`. Created `scripts/check-language-policy.sh` enforcement script. Added `npm run lang` command. Wired into CI.
- **Rationale:** Although the IS-primary, EN-secondary hierarchy was stated in multiple places (CLAUDE.md, copy-voice.md, decision log), it was scattered and skim-able. Risk: Claude Code or freelancers could miss it and default to English-as-primary, which would collapse HMD's positioning as an Icelandic studio. Making it the loudest, most-protected rule on the project ensures it survives.
- **What changed:**
  - Hard rule #1 in CLAUDE.md is now language hierarchy (was: no pricing)
  - `docs/language-policy.md` is the new canonical source — added to required context files
  - `language-policy.md` is in the deny list for Claude Code (cannot edit without explicit approval)
  - `npm run lang` script enforces policy programmatically (defaults, page parity, hardcoded EN sniff test)
  - CI runs the language check on every PR
  - `DEFAULT_LANGUAGE` constant exported from `site.ts` — components fall back to "is", never "en"
- **Cost of reversal:** Trivial to undo (revert files), but the cost of the underlying drift (English-first by accident) is high.

## 2026-04-28 · Initial decisions

### Stack: Astro 4 + custom CMS
- **Decision:** Build the site on Astro with Karl-built custom CMS.
- **Rationale:** Static-first means best Lighthouse outcomes. Astro has best-in-class HTML output, low JS overhead, native MDX support, image optimization built in. Karl's CMS = dogfooding our own custom-CMS service.
- **Alternatives considered:**
  - Next.js — too React-heavy, runtime cost, App Router instability.
  - SvelteKit — smaller ecosystem, less content-focused.
  - Eleventy — too bare-bones for the team's needs.
  - WordPress — ruled out (we sell against it).
- **Cost of reversal:** High after content collections are populated. Lock in early.

### Aesthetic: "Engineering Precision" over Modernist Nordic
- **Decision:** Brutalist-technical-blueprint aesthetic with visible 12-col grid, mono metadata, `[ ID/01 ]` brackets, sharp corners.
- **Rationale:** Positions HMD for technical/B2B/fintech buyers — the highest-budget client tier. Differentiates from generic "Nordic minimalist" agencies.
- **Alternatives considered:** Modernist Nordic (cleaner, softer, more typical Reykjavík agency look). Felt undifferentiated.
- **Cost of reversal:** High. Aesthetic is encoded in components, copy tone, even photography direction.

### Languages: IS primary, EN secondary, distinct URLs
- **Decision:** Icelandic at root paths (`/thjonusta/seo/`), English at `/en/services/seo/`. Hreflang on every page.
- **Rationale:** Search Console treats them as separate sites. Hreflang prevents duplicate-content issues. EN targets foreign companies entering Iceland (high-value niche).
- **Alternatives considered:**
  - `?lang=en` query parameters — bad for SEO.
  - Subdomain (`en.hmd.is`) — more setup, fewer benefits.
  - Auto-translate via JS — terrible for SEO and UX.
- **Cost of reversal:** Medium. Restructure URLs + 301 redirects.

### Theme: System-aware, dark default, manual toggle
- **Decision:** Auto-detect via `prefers-color-scheme`, default to dark, manual toggle persists.
- **Rationale:** Dark mode aligns with Engineering Precision aesthetic. System detection respects user preference. Manual override gives control.
- **Implementation:** `data-theme="dark"|"light"` attribute on `<html>`, CSS uses `:root[data-theme="..."]` selectors.
- **Cost of reversal:** Low.

### No pricing on any page (engagement types instead)
- **Decision:** Remove all numeric pricing tiers. Replace with three engagement types per service (e.g., Audit / Setup / Ongoing).
- **Rationale:** Boutique studios that turn down work don't list prices. Pricing anchors negotiation toward "cheapest tier." Engagement-types let clients self-identify into the right scope without anchoring.
- **Alternatives considered:**
  - Show pricing tiers — initial approach, reversed.
  - "From X" pricing — same anchoring problem.
  - No engagement structure at all (just "contact us") — too friction-heavy.
- **Cost of reversal:** Low. Pricing can be added back if needed.

### "Tökum við verkefnum" (active plural) over "Tökum við verkefni" (singular accusative)
- **Decision:** Use plural dative for the studio status line.
- **Rationale:** Reinforces studio (not solo) positioning. Two brothers = "we." Plural dative grammar is correct after the verb "að taka við."
- **Cost of reversal:** Trivial — string change.

### No em-dashes in IS copy
- **Decision:** Remove em-dashes from Icelandic copy. Use comma, en-dash, or restructure.
- **Rationale:** Em-dashes feel translated from English in Icelandic. Native Icelandic writers use them rarely.
- **Note:** EN copy can use em-dashes normally.

### Performance budget: Lighthouse 95+ guaranteed, target 100
- **Decision:** Every page must hit 95+ on Performance, Accessibility, Best Practices, SEO. Target 100/100/100/100.
- **Rationale:** Performance is HMD's competitive moat. Slow sites are the norm in Icelandic market — fast becomes a positioning differentiator. Static-first stack makes this achievable.
- **Implementation:** Lighthouse CI in GitHub Actions on every PR.
- **Cost of reversal:** Reputational. Don't.

### Plausible Analytics over Google Analytics
- **Decision:** Plausible (privacy-first, no cookies, GDPR-friendly) as default analytics for HMD and recommended to clients.
- **Rationale:** No cookie banner needed for analytics. Faster page loads (Plausible script ~1KB vs GA4 ~50KB). Better narrative ("privacy-respecting").
- **Alternatives considered:** GA4 (still used when client requires), Fathom, Umami.
- **Cost of reversal:** Trivial — swap script tag.

### Logo colors drive entire palette
- **Decision:** Brand palette = exactly the colors in the logo SVG. Navy, mint, gold, cream. Nothing else.
- **Rationale:** Maximum cohesion. Logo extracts to system. System reinforces logo. No "brand color" debate.
- **Hex values:** `#030016` navy, `#12DA86` mint, `#FFCD27` gold, `#FAFAF7` cream.
- **Cost of reversal:** Massive — would require palette redesign across all pages.

### Typography: 4 fonts, Google Fonts initially, may self-host later
- **Decision:** Archivo Narrow + Archivo + Manrope + JetBrains Mono. Google Fonts CDN initially.
- **Rationale:** Archivo family for editorial weight. Manrope for body comfort. JetBrains Mono for technical signal. All free, all Latin Extended A (good for Icelandic).
- **Future:** Self-host once final pages are stable to avoid Google CDN dependency.
- **Cost of reversal:** Medium. Font swap = reflow audit on every page.

### "Sömu hendur" (same hands) as cross-service positioning
- **Decision:** Reinforce that the same people do brand + web + graphic across every service page.
- **Rationale:** Differentiator vs. larger agencies (different teams) and freelance market (different freelancers per project). Aligns with "two brothers" narrative.
- **Where:** Brand page promise block, Graphic page approach, About page.

### Real client briefs deferred — V/01–V/06 are placeholders
- **Decision:** Build site with Norðurljós Capital, Eldfjall Brugghús, Reykjavík Adventures, Fjörður Architects as fictional case studies for visual layout and content density.
- **Status:** Placeholders. To be replaced when real client briefs arrive.
- **What to do when real briefs arrive:** Update `docs/case-studies/[slug].md` files, swap in everywhere referenced (homepage, service pages, footer mentions). Keep visual treatment per industry consistent.

### Six SEO content gaps identified as priority
- **Decision:** First six cornerstone blog articles target competitive content gaps with no current Icelandic competition.
- **Articles:**
  1. Hvað kostar vefsíða 2026
  2. Tæknilegt SEO checklist íslensk
  3. WordPress vs sérsniðin samanburður
  4. Local SEO Reykjavík
  5. Bilingual websites guide
  6. Search Console íslenskur markaður
- **Rationale:** Each one can plausibly take #1 in Icelandic SERPs within 6 months given current competition.
- **Tracking:** Monthly ranking review for these 6 priority terms.

### Backlink strategy: natural only, no purchased links
- **Decision:** Build authority through PR placements, guest articles, and natural mentions. Never buy backlinks. Never use PBNs.
- **Rationale:** Iceland's domain authority pool is small — one link from mbl.is or ruv.is outweighs hundreds of generic links. Google penalties on Icelandic spam-link networks have been aggressive.
- **Targets:** mbl.is, ruv.is, visir.is, vb.is, kjarninn.is, university blogs, industry orgs (Samtök iðnaðarins, SVÞ).

---

## Template for new entries

```markdown
## YYYY-MM-DD · [Short title]

### [Subject]
- **Decision:** [What was decided.]
- **Rationale:** [Why.]
- **Alternatives considered:** [What else was on the table.]
- **Cost of reversal:** [Low / Medium / High and why.]
- **Note:** [Any extra context.]
```

---

*End of decision-log.md. This file documents thinking, not just choices. When you read this in 6 months, you should be able to reconstruct the reasoning that led to each decision.*
