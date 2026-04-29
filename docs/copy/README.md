# docs/copy/

> The single source of truth for all bilingual page content on hmd.is. **Never write user-facing copy directly in `.astro` files.** It lives here.

**🇮🇸 Icelandic primary · English secondary** — see `../language-policy.md`

---

## Why this exists

If copy lives in `.astro` files:
- It's hard to find (scattered across the codebase)
- It's hard to compare IS vs EN versions
- Translation drift becomes invisible
- Voice drift is impossible to audit
- Editing copy requires touching code

If copy lives here:
- One file per page, both languages side-by-side
- Easy to compare IS and EN section-by-section
- Easy to verify voice consistency (`grep` for forbidden phrases)
- Editors can work without touching code
- Pages import this content — single source of truth

---

## Structure

```
docs/copy/
├── README.md                    ← this file
├── homepage.md                  ← homepage IS + EN
├── about.md                     ← /stofa/ + /en/studio/
├── contact.md                   ← /samband/ + /en/contact/
├── process.md                   ← /ferli/ + /en/process/
├── services/
│   ├── README.md                ← service-page conventions
│   ├── vefhonnun.md             ← /thjonusta/vefhonnun/ + EN
│   ├── seo.md                   ← /thjonusta/seo/ + EN
│   ├── brand.md                 ← /thjonusta/brand/ + EN
│   ├── cms.md                   ← /thjonusta/cms/ + EN
│   ├── grafisk.md               ← /thjonusta/grafisk/ + EN
│   └── vefumsjon.md             ← /thjonusta/vefumsjon/ + EN
├── case-studies/
│   ├── README.md
│   ├── nordurljos-capital.md
│   ├── eldfjall-brugghus.md
│   └── ...
├── blog/
│   ├── README.md
│   └── [slug].md                ← one per article
├── legal/
│   ├── privacy.md
│   ├── terms.md
│   └── cookies.md
└── microcopy.md                 ← shared UI strings (button labels, form labels, errors)
```

---

## File format

Each copy file uses the following structure:

```markdown
---
# === META (both languages) ===
slug: seo                                    # IS slug
slugEn: seo                                  # EN slug (often same)
serviceId: S/02                              # Service ID for service pages
ogImage: /og/seo.jpg

# === ICELANDIC ===
is:
  title: "Leitarvélabestun (SEO) · Mælanlegar niðurstöður · HMD Reykjavík"
  description: "Leitarvélabestun fyrir íslenskan og alþjóðlegan markað..."
  keywords: "leitarvélabestun, SEO, SEO Ísland..."
  serviceName: "Leitarvélabestun"

# === ENGLISH ===
en:
  title: "Search Engine Optimization · Measurable Results · HMD Reykjavík"
  description: "SEO for the Icelandic and international market..."
  keywords: "SEO Iceland, Reykjavik SEO..."
  serviceName: "SEO"
---

# Section content (IS + EN side by side)

## Hero

### 🇮🇸 Icelandic
- **Bracket:** Þjónusta 02 — SEO
- **H1:** Leitarvélabestun.
- **H1 EN subtitle:** Search engine optimization
- **Brief:** Tæknilegt SEO, lykilorðagreining, innihaldsstefna...
- **CTA:** Skoða þjónustu

### 🇬🇧 English
- **Bracket:** Service 02 — SEO
- **H1:** Search engine optimization.
- **H1 IS subtitle:** Leitarvélabestun
- **Brief:** Technical SEO, keyword research, content strategy...
- **CTA:** View service

## Lede

### 🇮🇸 Icelandic
Mælanlegar niðurstöður á 3–12 mánuðum. **Engin loforð** sem við getum ekki staðið við.

### 🇬🇧 English
Measurable results in 3–12 months. **No promises** we can't keep.

[... continues for every section]
```

---

## Conventions

### Frontmatter rules
- **`is:` always comes before `en:`** in the frontmatter. Order matters — Icelandic primary.
- All keys present in `is:` must be present in `en:`. If they're missing in EN, the EN version is incomplete.
- OG image is shared by default (`ogImage`). If you need separate IS/EN OG images, use `is.ogImage` and `en.ogImage`.

### Section formatting
- Each section is an `## H2` header
- Inside each section, two subsections: `### 🇮🇸 Icelandic` and `### 🇬🇧 English` (always in that order)
- Use the flag emojis. They make the language obvious at a glance.
- Use **markdown bold** for emphasis you want to render as `<strong>`.
- Use `<span class="accent">word</span>` for mint accents (rendered as HTML in the page).
- Use `<span class="gold">word</span>` for gold accents.
- Use `<wbr/>` in headlines where word-break is allowed.

### Section ordering
For service pages, follow this exact order (matches the prototype):

1. Meta (frontmatter)
2. Spec strip (5 items)
3. Hero (bracket, H1, brief, CTA)
4. Lede
5. Section 01 — Problem / Myths
6. Section 02 — Approach (3 layers + deep content)
7. Section 03 — Included (4 checklists + promise block)
8. Section 04 — Process (4 steps)
9. Section 05 — Related work (2 cases)
10. Section 06 — Engagement types (3 cards)
11. Section 07 — FAQ (7–8 items)
12. Section 08 — Other services
13. Final CTA

For other page types, see the relevant subdirectory README.

---

## Hard rules

1. **Never write copy in `.astro` files.** Always here first.
2. **Always write IS first, then localize to EN.** Don't translate literally.
3. **Run the voice review checklist** in `../copy-voice.md` §10 before finalizing any copy.
4. **Both languages must be complete** before a page ships. No EN-only or IS-only pages without explicit decision (and a `decision-log.md` entry).
5. **OG images and meta titles** must hit length targets in `../copy-voice.md` §9.
6. **Forbidden phrases** in `../copy-voice.md` §3 must be audited before publishing.

---

## How Astro pages consume this

Pages will import copy files via Astro's content collections (TBD setup). The pattern:

```ts
// In src/pages/thjonusta/seo/index.astro
import { getEntry } from "astro:content";
const copy = await getEntry("services", "seo");
// copy.data.is.title, copy.data.en.title, etc.
```

Until content collections are wired up, pages can read these files directly via Astro's frontmatter parser. **The point is: copy never lives in the `.astro` file itself.**

---

## When in doubt

- Voice question? → `../copy-voice.md`
- Language hierarchy question? → `../language-policy.md`
- Specific phrase translation? → `microcopy.md`
- "Should this be its own page?" → `../decision-log.md`
- Wireframing-level question? → `../component-patterns.md`
