# hmd.is

Boutique design and development studio in Reykjavík. Two brothers, six services, premium positioning.

**Live:** https://hmd.is
**Stack:** Astro 4 · custom CMS (Karl-built) · Cloudflare hosting

---

## 🇮🇸 Language: Icelandic primary, English secondary

This is **an Icelandic website** with English as a secondary localization for foreign audiences.

- **Icelandic (`is`)** — primary language. Default `<html lang="is">`. Lives at root URLs (`/`, `/thjonusta/`, `/verkefni/`, etc.)
- **English (`en`)** — secondary language. `<html lang="en">`. Lives under `/en/` (`/en/`, `/en/services/`, `/en/work/`, etc.)

**Always write Icelandic copy first, then localize to English.** When in doubt about a language choice, choose Icelandic. Never default to English just because it's faster or feels more international.

📘 **Full policy:** [`docs/language-policy.md`](./docs/language-policy.md) — required reading before touching anything language-related.

---

## For new developers (and Claude Code)

**Before you do anything else, read [`CLAUDE.md`](./CLAUDE.md).** That's the master context file. Every decision, every constraint, every "why" is documented there or in `docs/`.

### Setup

```bash
# Use the pinned Node version
nvm use

# Install dependencies
npm install

# Run the context check (verify all required docs exist)
npm run context

# Start dev server
npm run dev
```

### First-time orientation (in this order)

1. **`CLAUDE.md`** — Master context, hard rules, file conventions, session-start ritual
2. **`docs/language-policy.md`** — 🇮🇸 Language hierarchy (Icelandic primary). Read this carefully.
3. **`docs/design-system.md`** — Colors, fonts, spacing, the entire token system
4. **`docs/component-patterns.md`** — Established UI patterns. Reuse, don't reinvent.
5. **`docs/copy-voice.md`** — Tone, voice, what to avoid, what to keep
6. **`docs/decision-log.md`** — Why X over Y on every major choice
7. **`docs/seo-keyword-map.md`** — Content strategy and keyword targets

The prototypes that defined the visual system are in `docs/locked/prototypes/`. **Never edit them.** They're reference HTML mockups that the Astro implementation matches.

---

## Project structure

```
hmd.is/
├── CLAUDE.md                   # ★ Read first
├── docs/                       # Source-of-truth context
│   ├── design-system.md
│   ├── component-patterns.md
│   ├── copy-voice.md
│   ├── decision-log.md
│   ├── seo-keyword-map.md
│   ├── copy/                   # Page copy (IS + EN)
│   ├── case-studies/           # Case study briefs
│   └── locked/                 # ★ Never edit
├── src/
│   ├── pages/                  # Astro routes
│   ├── layouts/
│   ├── components/
│   ├── styles/
│   │   └── tokens.css          # ★ Single source of truth for tokens
│   ├── content/                # Astro content collections
│   └── data/
├── public/                     # Static assets
├── scripts/                    # Build / context check scripts
├── .claude/                    # Claude Code config
└── .vscode/                    # VS Code workspace settings
```

---

## Common commands

```bash
npm run dev               # Start dev server at localhost:4321
npm run build             # Production build
npm run preview           # Preview production build
npm run check             # Astro type/syntax check
npm run lint              # ESLint
npm run format            # Prettier write
npm run format:check      # Prettier check (CI)
npm run lighthouse        # Local Lighthouse audit on built site
npm run context           # Verify CLAUDE.md and docs are present
```

---

## Hard rules (also in CLAUDE.md)

1. **🇮🇸 Icelandic is the primary language.** English is secondary. Always write IS first, then localize. See `docs/language-policy.md`.
2. **No pricing on any page.** Engagement-types only.
3. **Bilingual structure must remain.** IS at root, EN at `/en/`, hreflang on every page.
4. **Lighthouse 95+ minimum on every page.** Target 100/100/100/100.
5. **No third-party trackers.** Plausible only.
6. **`docs/design-system.md` is the source of truth.** No new tokens without logging.
7. **Never edit `docs/locked/`.**
8. **Never paraphrase copy.** Copy lives in `docs/copy/`.
9. **Reuse component patterns** from `docs/component-patterns.md`.

---

## Branching

- `main` — production. Auto-deploys to https://hmd.is
- `staging` — staging environment for client preview
- `feat/<short-name>` — feature branches, PR into `main`

Never push to `main` directly. Always feature branch.

---

## Brothers

- **Haukur Már Karlsson (HMK)** — design, brand, SEO, marketing
- **Karl Jóhann Karlsson (KJK)** — engineering, custom CMS, infrastructure

Email: hello@hmd.is

---

## License

All code in this repository is proprietary to HMD. Client work delivered through HMD remains client-owned. See `LICENSE` (when added) for details.
