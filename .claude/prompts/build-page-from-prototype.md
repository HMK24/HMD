# Prompt: Build new page from prototype

Use this prompt when converting a prototype HTML in `docs/locked/prototypes/` into Astro components and routes.

**🇮🇸 LANGUAGE REMINDER:** Icelandic is the primary language. Every page must be built in BOTH Icelandic (at root path) AND English (at `/en/...`). Build the Icelandic version first. See `docs/language-policy.md`.

---

## Context (paste at start of session)

I want you to convert the prototype at `docs/locked/prototypes/[FILENAME].html` into a production Astro page.

**Before starting, read:**
1. `CLAUDE.md`
2. `docs/language-policy.md` ← important, ensures correct IS/EN handling
3. `docs/design-system.md`
4. `docs/component-patterns.md`
5. The prototype HTML itself

**Rules:**
- **Build the Icelandic version first**, then the English version. Never English-first.
- Match the prototype's visual output exactly. Pixel-perfect.
- Extract reusable components into `src/components/` (use existing components if they match)
- Use design tokens from `src/styles/tokens.css` — never hardcode colors, fonts, or spacing
- Bilingual content goes through Astro content collections (or `src/data/`) so IS/EN versions stay in sync
- Schema markup (Service + FAQPage + BreadcrumbList) must be on the page
- Hreflang tags required (`x-default` always points to Icelandic)
- Test Lighthouse before committing — must hit 95+ on all four categories

**Workflow:**
1. Read prototype. Identify which patterns are already components and which are new.
2. List the components you'd need (existing + new). Show me the list before writing code.
3. For each new component: scaffold the .astro file with HTML structure + scoped CSS pulling from tokens. Components that render text must accept a `lang` prop.
4. Build the Icelandic page route first: `src/pages/[is-path]/index.astro`
5. Then build the English route: `src/pages/en/[en-path]/index.astro`
6. Run `npm run check`, `npm run lang`, and `npm run dev` — verify both pages render correctly.
7. Run Lighthouse on both, attach the scores to the PR description.

**Deliverable format:**
- One PR per page (don't bundle multiple pages)
- BOTH IS and EN versions in the same PR
- PR description includes: list of new components added, list of design-system tokens used, Lighthouse score for each language version, screenshots IS + EN
- Update `docs/decision-log.md` if any deviation from prototype was needed
