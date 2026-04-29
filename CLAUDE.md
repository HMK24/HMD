# CLAUDE.md — HMD Website Build Context

> **READ THIS FIRST, EVERY SESSION.** This file is the persistent context for Claude Code working on the HMD (hmd.is) website. If anything in this file conflicts with a user request, surface the conflict before acting.

---

## ⚠️ LANGUAGE HIERARCHY — READ BEFORE ANYTHING ELSE

```
╔════════════════════════════════════════════════════════════════╗
║                                                                ║
║   PRIMARY LANGUAGE:    ICELANDIC (íslenska)  ← write this first║
║   SECONDARY LANGUAGE:  ENGLISH                ← localize after ║
║                                                                ║
║   IS lives at:  /  /thjonusta/  /verkefni/  /stofa/  ...       ║
║   EN lives at:  /en/  /en/services/  /en/work/  /en/studio/    ║
║                                                                ║
║   Default locale in astro.config.mjs:  "is"                    ║
║   Default <html lang="...">:           "is"                    ║
║   Site default in browsers:            Icelandic               ║
║                                                                ║
║   When writing copy:  WRITE IN ICELANDIC FIRST.                ║
║   When in doubt:      CHOOSE ICELANDIC.                        ║
║   When asked unclearly: ASK if it's IS or EN — never assume EN.║
║                                                                ║
╚════════════════════════════════════════════════════════════════╝
```

**Full policy:** `docs/language-policy.md` — read this if you touch anything language-related.

---

**Last updated:** 2026-04-28
**Project:** hmd.is — Haukur Már Design boutique studio website
**Stack:** Astro 4 + custom CMS (Karl-built) + Cloudflare hosting
**Languages:** **Icelandic primary** · English secondary (always in this order)

---

## 0. Hard rules (never violate)

These are non-negotiable. If a user request would break one of these, ask before proceeding.

1. **🇮🇸 ICELANDIC IS THE PRIMARY LANGUAGE.** Always write copy in Icelandic first, then localize to English. The default locale is `is`. The root URL serves Icelandic. English is the secondary localization, always at `/en/`. **Never default to English when language is unclear** — ask. See `docs/language-policy.md` for the full policy.
2. **No pricing on any page.** Engagement-types only. The studio competes on positioning, not on price tiers. Specific copy is in `docs/copy-voice.md`.
3. **Bilingual structure must remain consistent.** IS at root paths (`/thjonusta/seo/`), EN at `/en/services/seo/`. Hreflang tags on every page, no exceptions.
4. **Performance budget: Lighthouse 95+ on every page, target 100.** No JavaScript bundle larger than 50KB gzipped without explicit approval. No render-blocking external scripts.
5. **No third-party trackers without explicit approval.** Plausible (privacy-first) is the default analytics. Never add Google Analytics, Facebook Pixel, Hotjar, or anything similar without checking first.
6. **The design system in `docs/design-system.md` is the source of truth.** Don't introduce new colors, fonts, or spacing values. If something seems missing, ask before adding.
7. **Never edit anything in `docs/locked/`.** That folder contains finalized content that must not change without explicit instruction.
8. **Never rewrite copy.** Copy lives in `docs/copy-voice.md` and `docs/copy/`. If copy needs adjustment, edit those files — never paraphrase from memory.
9. **Always use the established component patterns.** Don't reinvent the spec strip, the engagement card, the FAQ accordion, the related-case thumbnail. They're documented in `docs/component-patterns.md`.

---

## 1. About HMD

HMD is a two-brother boutique studio in Reykjavík:

- **Haukur Már Karlsson (HMK)** — web design, graphic design, brand, SEO, social marketing. ~10 years experience.
- **Karl Jóhann Karlsson (KJK)** — programming, UI engineering, game dev, custom systems. 16 years experience.

The positioning: small, technical, premium, no middlemen ("engir milliliðir"), no project managers, direct access to the people doing the work.

Six services: S/01 Vefhönnun (Web design), S/02 SEO, S/03 Brand, S/04 Custom CMS, S/05 Graphic, S/06 Care.

---

## 2. Design system summary (full detail in `docs/design-system.md`)

### Colors (do not introduce new colors)

```css
--hmd-navy: #030016;     /* Primary background, dark mode */
--hmd-mint: #12DA86;     /* Primary accent, all CTAs */
--hmd-gold: #FFCD27;     /* Secondary accent, sparingly */
--hmd-cream: #FAFAF7;    /* Primary background, light mode + foreground dark mode */
```

Light mode and dark mode both auto-detect via `prefers-color-scheme`. Manual toggle persists.

### Typography (do not introduce new fonts)

- **Display:** Archivo Narrow 700, large h1/h2 with `letter-spacing: -0.025em`, uppercase
- **Subheads:** Archivo 700/800 with `letter-spacing: -0.02em`
- **Body:** Manrope 400/500
- **Metadata/code:** JetBrains Mono 400/500/600 for `// LABEL` patterns and `[ ID/01 ]` brackets

### Aesthetic name: "Engineering Precision"

Brutalist-technical-blueprint. Visible 12-col grid lines as background. Monospaced metadata everywhere. Square corners on most elements (radius 2–4px max). Mint pulse dots for live indicators. Hover states: `translate(-2px, -2px)` with `4px 4px 0` shadow in mint.

This aesthetic was deliberately chosen over a "Modernist Nordic" alternative. It positions HMD for technical/B2B/fintech buyers, away from lifestyle/fashion clients.

---

## 3. Component patterns (full detail in `docs/component-patterns.md`)

These component patterns are established and consistent across all built pages. Use them as-is. Do not reinvent.

- **Top nav** — fixed, backdrop-blur, mix-blend logo, status indicator, theme toggle, lang pill
- **Spec strip** — `// 01 Section · Center text · Right metadata` at section tops
- **Hero pattern** — 12-col grid with bracket eyebrow, large H1, side panel with brief + CTA
- **Three-layer cards** — three columns with `// Layer 01/02/03` header pattern
- **Deep content** — sticky tech-stack aside (1fr) + body (2fr) with H3 subheads
- **Promise block** — 2fr+1fr grid, content + tile group
- **Mini process** — 4 cards, mint top-border, `// Step XX` + time + description
- **Engagement cards** — 3-col, middle featured with `// VINSÆLAST` or `// ALGENGAST` badge
- **FAQ** — `<details>/<summary>` with rotating + → × toggle, FAQPage schema in head
- **Related case** — 16:9 thumb, custom design per industry, hover lift
- **Other services** — 5-col grid (excluding self)
- **Final CTA** — navy bg, grid overlay, eyebrow + h2, two buttons

---

## 4. Voice & copy rules (full detail in `docs/copy-voice.md`)

Tone characteristics:
- Concise (Icelandic understatement)
- Specific over abstract (numbers, mechanisms, not adjectives)
- Dry confident, no marketese
- "Engir milliliðir" (no middlemen) is a touchstone phrase

**Words and phrases to avoid:**
- "ódýr" (cheap) — wrong client
- "skapandi lausnir" (creative solutions) — meaningless
- "nútímalegt" (modern) — vague
- Marketing superlatives in general
- Em-dashes in IS copy (use en-dash or comma instead) — em-dashes feel translated from English
- "Solutions" / "lausnir" used loosely — be specific about what's solved

**Words and phrases to keep:**
- "Stafræn smíði" (digital craft) — core tagline
- "Engir milliliðir" (no middlemen) — positioning phrase
- "Tökum við verkefnum" (taking on projects) — active plural status
- "Hannað fyrir manneskjur. Smíðað fyrir leitarvélar." — hero H1
- "// LABEL" pattern for metadata in copy
- "[ ID/01 ]" brackets for IDs

Every line should work in both IS and EN without feeling translated.

---

## 5. SEO rules

- **Schema markup is required on every page.** Service + FAQPage + BreadcrumbList minimum on service pages. LocalBusiness/ProfessionalService on homepage. CreativeWork + BreadcrumbList on case studies.
- **Hreflang tags** on every bilingual page: `is`, `en`, `x-default`.
- **Canonical URLs** always set, no exceptions.
- **OG image** required for every page — generate or assign.
- **Internal linking** follows the cluster architecture in `docs/seo-keyword-map.md`. Service pillar pages link to their cluster articles. Cluster articles link back to pillar + 2 siblings.
- **Keyword map is the source of truth** for what content gets built. Don't write a blog post that isn't on the calendar in `docs/seo-keyword-map.md` without updating that document first.

---

## 6. File and folder conventions

```
hmd.is/
├── CLAUDE.md                    # this file — read every session
├── README.md                    # human-facing project intro
├── package.json
├── astro.config.mjs
├── tsconfig.json
├── .editorconfig
├── .gitignore
├── .nvmrc
├── .prettierrc
├── .claude/                     # Claude Code-specific config
│   ├── settings.json            # tool permissions
│   ├── snippets/                # reusable code patterns
│   └── prompts/                 # task-specific prompts
├── docs/                        # source-of-truth context
│   ├── design-system.md         # tokens, fonts, spacing
│   ├── component-patterns.md    # established components
│   ├── copy-voice.md            # tone, voice, avoid/keep
│   ├── copy/                    # actual page copy IS+EN
│   ├── seo-keyword-map.md       # keyword strategy
│   ├── case-studies/            # case study briefs
│   ├── decision-log.md          # why X over Y
│   └── locked/                  # never edit without instruction
├── public/                      # static assets
│   ├── fonts/                   # self-hosted (optional)
│   ├── images/
│   └── og/                      # OG images per page
├── src/
│   ├── pages/                   # Astro routes
│   │   ├── index.astro          # IS homepage
│   │   ├── thjonusta/           # IS services
│   │   ├── verkefni/            # IS portfolio
│   │   ├── stofa/               # IS about
│   │   ├── samband/             # IS contact
│   │   ├── skrif/               # IS blog
│   │   └── en/                  # EN mirror
│   ├── layouts/
│   │   ├── BaseLayout.astro     # shared head, nav, footer
│   │   ├── ServiceLayout.astro
│   │   └── CaseStudyLayout.astro
│   ├── components/
│   │   ├── Nav.astro
│   │   ├── Footer.astro
│   │   ├── SpecStrip.astro
│   │   ├── EngagementCard.astro
│   │   ├── FAQAccordion.astro
│   │   ├── RelatedCase.astro
│   │   └── ...
│   ├── styles/
│   │   ├── tokens.css           # CSS variables, single source
│   │   ├── typography.css
│   │   ├── reset.css
│   │   └── global.css
│   ├── content/                 # Astro content collections
│   │   ├── services/
│   │   ├── projects/
│   │   └── posts/
│   └── data/
│       └── nav.ts               # navigation structure
└── scripts/
    ├── check-context.sh         # verify CLAUDE.md is current
    └── lighthouse-check.sh      # local Lighthouse run
```

---

## 7. Decision log (full detail in `docs/decision-log.md`)

When in doubt, check `docs/decision-log.md`. It records every significant choice and its reasoning. Recent decisions:

- 2026-04-28: Removed all pricing tiers, replaced with engagement types. Rationale: boutique positioning, no anchoring on price.
- 2026-04-28: Engineering Precision aesthetic chosen over Modernist Nordic. Rationale: positioning for technical/B2B buyers.
- 2026-04-28: "Tökum við verkefnum" chosen over "Tökum við verkefni" or "Tek við". Rationale: active plural reinforces studio (not solo) positioning.
- 2026-04-28: No em-dashes in IS copy. Rationale: feels translated.
- 2026-04-28: Astro chosen over Next.js / SvelteKit / Eleventy. Rationale: static-first, best Lighthouse outcomes, low JS overhead.

---

## 8. What to do when starting a new task

Before writing any code, run through this checklist mentally:

1. **Did I read CLAUDE.md this session?** If not, read it now.
2. **Does this task touch design tokens?** Read `docs/design-system.md`.
3. **Does this task touch copy?** Read `docs/copy-voice.md` and the relevant file in `docs/copy/`.
4. **Does this task add a component?** Check `docs/component-patterns.md` first — does the pattern exist already?
5. **Does this task affect SEO?** Read `docs/seo-keyword-map.md`.
6. **Is this a major decision?** If yes, log it in `docs/decision-log.md` after.
7. **Does the prototype HTML in `docs/locked/prototypes/` already solve this?** Reuse the patterns from there.

When uncertain about a decision, **ask the user before guessing**. The cost of asking is low; the cost of drift across a 6-month project is high.

---

## 9. What NOT to do

- Do not introduce new fonts, colors, or spacing values.
- Do not invent new components if a documented pattern exists.
- Do not paraphrase copy — copy lives in `docs/copy/`.
- Do not add JavaScript libraries without checking the performance budget.
- Do not add tracking scripts of any kind without explicit approval.
- Do not change URL structure without updating sitemap.xml, hreflang, and decision log.
- Do not commit `.env` files or secrets.
- Do not auto-format files outside the project (respect `.prettierrc` and `.editorconfig`).
- Do not push to `main` directly — feature branches only.

---

## 10. Session start ritual

Every new Claude Code session, before doing anything else:

1. Read this file (`CLAUDE.md`).
2. Run `git status` and `git log --oneline -10` to see current state.
3. Check `docs/decision-log.md` for any decisions logged since last session.
4. If working on a specific area, read the relevant doc:
   - Design work → `docs/design-system.md` + `docs/component-patterns.md`
   - Copy work → `docs/copy-voice.md` + relevant `docs/copy/*.md`
   - SEO work → `docs/seo-keyword-map.md`
   - Case study work → relevant `docs/case-studies/*.md`
5. Confirm understanding of the task before writing code.

---

## 11. Reference prototypes (locked HTML mockups)

The following files in `docs/locked/prototypes/` are the canonical reference designs. The Astro implementation should match these visually and structurally:

- `hmd-engineering-v3.html` — homepage
- `hmd-case-study-template.html` — case study template (Norðurljós Capital example)
- `hmd-service-vefhonnun.html` — S/01
- `hmd-service-seo.html` — S/02
- `hmd-service-brand.html` — S/03
- `hmd-service-cms.html` — S/04
- `hmd-service-graphic.html` — S/05
- `hmd-service-care.html` — S/06

When implementing in Astro, **extract the components and styles** but do not change the visual output. If a deviation is necessary, log it in `docs/decision-log.md`.

---

## 12. Open questions / future decisions

These are decisions deferred from the prototype phase. Surface them when relevant:

- [ ] Cookie consent banner — required for GDPR; choose implementation (Klaro, custom, or static)
- [ ] Form backend — Cloudflare Workers, Resend, or self-hosted?
- [ ] CMS data model — full schema for Karl's custom CMS to be designed
- [ ] Analytics — Plausible self-hosted vs SaaS
- [ ] Image hosting — Cloudflare Images vs local + bunny CDN
- [ ] Lighthouse CI — GitHub Action setup
- [ ] OG image generation — automated via @vercel/og or manual
- [ ] Real client briefs — V/01 through V/06 are placeholders; need real briefs to populate

---

*End of CLAUDE.md. If this file feels out of date, update it. It is the most important file in this repo.*
