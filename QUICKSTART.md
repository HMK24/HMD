# QUICKSTART

> If you only read one file, read this. Then read [`CLAUDE.md`](./CLAUDE.md).

## 1. Drop into your project folder

This zip already IS the project folder. Unzip it somewhere sensible:

```bash
cd ~/code   # or wherever you keep projects
unzip ~/Downloads/hmd-repo-scaffold.zip
cd hmd-repo
git init && git add . && git commit -m "Initial scaffold from build session"
```

## 2. Set up the dev environment

```bash
nvm use              # uses Node version pinned in .nvmrc (Node 22)
npm install          # installs Astro + tooling
npm run context      # verifies all required docs are present
npm run lang         # verifies language policy compliance
```

If `npm run context` and `npm run lang` both pass (or warn but don't error), you're ready.

## 3. Start the dev server

```bash
npm run dev          # starts at http://localhost:4321
```

You'll see:
- `/` — IS homepage skeleton (placeholder, not built yet)
- `/thjonusta/seo/` — full SEO service page (S/02)
- `/thjonusta/vefhonnun/` — full web design page (S/01)
- `/thjonusta/brand/` — full brand page (S/03)
- `/thjonusta/cms/` — full custom CMS page (S/04)
- `/thjonusta/grafisk/` — full graphic design page (S/05)
- `/thjonusta/vefumsjon/` — full care page (S/06)

All 6 service pages are production-ready Icelandic with full Schema.org Service + FAQPage markup.

## 4. Initiate Claude Code

```bash
claude
```

When Claude Code starts, the **first thing** it does is read `CLAUDE.md`. That file will tell it:
- 🇮🇸 Icelandic is the primary language (this is the loudest rule in the project)
- The locked prototypes are in `docs/locked/prototypes/` — never edit them
- The design tokens are in `src/styles/tokens.css` — single source of truth
- The copy is in `docs/copy/` — never edit copy directly in `.astro` files
- Decisions are logged in `docs/decision-log.md` — append, never delete

The `.claude/settings.json` already protects critical files (CLAUDE.md, language-policy.md, tokens.css, design-system.md) from accidental edits via deny-list.

## What to ask Claude Code first

Pick one. In rough priority order:

1. **"Build the 6 EN mirror pages"** — straightforward, copy IS Astro structure and fill from EN sections of `docs/copy/services/*.md`. This unblocks the bilingual launch.
2. **"Build the homepage from `docs/locked/prototypes/hmd-engineering-v3.html`"** — the current `src/pages/index.astro` is a skeleton.
3. **"Build the service hub pages at `/thjonusta/` and `/en/services/`"** — these list all 6 services.
4. **"Set up Astro content collections for services, projects, posts with bilingual schema"** — needed before blog posts and case studies.

The `.claude/prompts/` folder has reusable prompt templates for common tasks (build-page-from-prototype, add-component, add-blog-post).

## Hard limits to remember

- Lighthouse 95+ on every page (CI enforces, see `.lighthouserc.json`)
- No pricing anywhere (engagement-types only, no numbers)
- No third-party trackers without approval (Plausible only)
- Em-dashes in IS prose are forbidden, but allowed in structural patterns (spec strips, layered lists, process steps) — see `docs/decision-log.md` 2026-04-28 entry
- Never edit `docs/locked/`

---

**Read next:** [`CLAUDE.md`](./CLAUDE.md) → [`docs/language-policy.md`](./docs/language-policy.md) → [`docs/design-system.md`](./docs/design-system.md) → [`docs/component-patterns.md`](./docs/component-patterns.md) → [`docs/copy-voice.md`](./docs/copy-voice.md) → [`docs/decision-log.md`](./docs/decision-log.md)
