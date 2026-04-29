# HMD Decision Log

> Every significant decision made on this project, with reasoning. **Append, never delete.** When a decision is reversed, log the reversal as a new entry rather than editing the original.

**Format:** ISO date · short title · reasoning · alternatives considered

---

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
