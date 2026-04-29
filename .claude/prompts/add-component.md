# Prompt: Add new component

Use this prompt only when an existing pattern in `docs/component-patterns.md` truly doesn't fit.

---

## Context (paste at start of session)

I need to add a new component. Before writing any code, verify it doesn't already exist in `docs/component-patterns.md`.

**Before starting, read:**
1. `CLAUDE.md`
2. `docs/design-system.md`
3. `docs/component-patterns.md` — verify the pattern doesn't exist

**Component details (fill in):**
- Component name (PascalCase): [e.g. NewsletterSignup]
- Purpose (one sentence): [...]
- Where it'll be used: [pages or contexts]
- Props it accepts: [list with types]

**Rules:**
- Use only design tokens from `src/styles/tokens.css`. No hardcoded values.
- Match the Engineering Precision aesthetic (sharp corners, mono labels, mint accents, no soft shadows).
- Mobile-first responsive — single breakpoint at 900px.
- Respect `prefers-reduced-motion`.
- A11y: keyboard navigable, semantic HTML, ARIA labels where needed, color contrast 4.5:1 minimum.
- Performance: no JS unless interactivity requires it. Prefer CSS-only.

**Workflow:**
1. Mock up the component in HTML/CSS first. Show me before building Astro.
2. Once approved, build `src/components/[Name].astro`
3. Add the pattern to `docs/component-patterns.md` with full HTML + key styles + mobile behavior
4. If it introduces new visual treatment, log in `docs/decision-log.md`
5. Show me an example usage in a page

**Deliverable:**
- Astro component file
- Updated `docs/component-patterns.md` entry
- Demo on a real page (not just isolated)
