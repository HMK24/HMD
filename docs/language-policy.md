# HMD Language Policy

> The canonical, definitive policy on language hierarchy at HMD. **When in doubt about anything language-related, this document wins.**

**Last updated:** 2026-04-28

---

## ⚠️ THE ONE-LINE RULE

> **Icelandic is the primary language. English is the secondary localization. When writing or in doubt — choose Icelandic.**

---

## 1. Why this matters

HMD is an Icelandic boutique studio serving the Icelandic market first. The studio's voice, positioning, and search visibility are built around Icelandic identity. English is a deliberate secondary layer for foreign companies entering Iceland — not the default mode.

If this hierarchy is reversed (English-first, Icelandic-as-translation), the entire positioning collapses. The site becomes another generic English-language design agency that happens to be in Iceland, instead of an Icelandic studio with sophisticated bilingual reach.

**Every drift toward English-as-primary is a drift toward losing what makes HMD distinctive.**

---

## 2. The hierarchy in concrete terms

| Layer | Primary (Icelandic) | Secondary (English) |
|---|---|---|
| **URL paths** | `/`, `/thjonusta/`, `/verkefni/`, `/stofa/`, `/samband/`, `/skrif/` | `/en/`, `/en/services/`, `/en/work/`, `/en/studio/`, `/en/contact/`, `/en/journal/` |
| **`<html lang="...">`** | `is` | `en` |
| **`<meta property="og:locale">`** | `is_IS` | `en_US` |
| **Astro `defaultLocale`** | `"is"` | — |
| **Astro `prefixDefaultLocale`** | `false` (IS at root, no prefix) | — |
| **Search Console property** | hmd.is — primary | hmd.is/en/ — secondary |
| **OG image default** | Icelandic copy on the image | English version where targeted |
| **First version drafted** | Always IS first | Localized after IS is approved |
| **Decision tiebreaker** | Defaults to IS | Only when explicitly EN-targeted |

---

## 3. URL structure rules

### Icelandic URLs (primary, root-level)

```
https://hmd.is/                       Homepage
https://hmd.is/thjonusta/             Service hub
https://hmd.is/thjonusta/vefhonnun/   Service: Web design
https://hmd.is/thjonusta/seo/         Service: SEO
https://hmd.is/thjonusta/brand/       Service: Brand
https://hmd.is/thjonusta/cms/         Service: Custom CMS
https://hmd.is/thjonusta/grafisk/     Service: Graphic
https://hmd.is/thjonusta/vefumsjon/   Service: Care
https://hmd.is/verkefni/              Portfolio hub
https://hmd.is/verkefni/[slug]/       Individual project
https://hmd.is/stofa/                 Studio / about
https://hmd.is/samband/               Contact
https://hmd.is/skrif/                 Journal / blog
https://hmd.is/skrif/[slug]/          Individual article
```

### English URLs (secondary, `/en/` prefix)

```
https://hmd.is/en/                    Homepage (EN)
https://hmd.is/en/services/           Service hub (EN)
https://hmd.is/en/services/web-design/   Service: Web design
https://hmd.is/en/services/seo/       Service: SEO
https://hmd.is/en/services/brand/     Service: Brand
https://hmd.is/en/services/cms/       Service: Custom CMS
https://hmd.is/en/services/graphic/   Service: Graphic
https://hmd.is/en/services/care/      Service: Care
https://hmd.is/en/work/               Portfolio (EN)
https://hmd.is/en/work/[slug]/        Individual project (EN)
https://hmd.is/en/studio/             Studio / about (EN)
https://hmd.is/en/contact/            Contact (EN)
https://hmd.is/en/journal/            Blog (EN)
https://hmd.is/en/journal/[slug]/     Individual article (EN)
```

**Path translations are deliberate, not literal.** `/thjonusta/` → `/en/services/`, not `/en/thjonusta/`. Service slugs are localized (`/vefhonnun/` → `/en/services/web-design/`).

The mapping is centralized in `src/data/site.ts` — see `SERVICES.slug` (IS) and `SERVICES.slugEn` (EN), and `NAV_ITEMS.path` vs `NAV_ITEMS.pathEn`.

---

## 4. Hreflang rules (required on every page)

Every bilingual page MUST emit three `<link rel="alternate">` tags:

```html
<link rel="alternate" hreflang="is" href="https://hmd.is/thjonusta/seo/" />
<link rel="alternate" hreflang="en" href="https://hmd.is/en/services/seo/" />
<link rel="alternate" hreflang="x-default" href="https://hmd.is/thjonusta/seo/" />
```

**The `x-default` always points to the Icelandic version.** Not the English version. This signals to Google that Icelandic is the canonical default. The `SeoHead.astro` component handles this automatically — never override it manually.

If a page exists ONLY in Icelandic (some niche IS-only blog posts may), emit only the `is` and `x-default` tags pointing to the same URL.

**A page must never exist only in English.** If you find yourself wanting to create an EN-only page, stop and ask. The answer is almost always "write the IS version first."

---

## 5. Workflow rules

### When writing new copy

The writing order is always:

1. **Write in Icelandic first.** Even if you eventually need both versions, IS leads.
2. **Get the IS copy approved** by the studio (Haukur or Karl).
3. **Localize to English.** Do not translate literally — localize the rhythm, the references, the cultural touchpoints.
4. **Get the EN copy approved.**
5. **Implement both versions** in the same PR.

If you have only one version to deliver, and the choice is unclear: **default to Icelandic.** When asked to "write copy" with no language specified, the answer is Icelandic.

### When localizing IS → EN

Read `docs/copy-voice.md` §6 ("Bilingual rules"). Key points:

- Don't translate idioms literally. "Engir milliliðir" → "No middlemen" works because the concept maps. Not every phrase has a clean equivalent.
- Localize cultural references. IS-specific references (Reykjavík, Þingvellir, Sagas) should be retained or replaced.
- Avoid translation-tells. Em-dashes, formal register, awkward word order — these signal "translated from another language."
- Match the rhythm. Short IS sentences → short EN sentences. Don't pad to match character count.

### When EN-first is acceptable (rare exceptions)

There are a small number of cases where EN may be drafted first:

- **Articles targeting "Iceland" + English keywords** for foreign audiences (e.g., "Entering the Icelandic market — a digital playbook"). These are explicitly EN-primary content but still get an IS version.
- **Technical documentation** for international developer audiences if it's general (not Iceland-specific).
- **Comments inside source code.** Code comments in `.astro`, `.ts`, `.css` files are written in English by convention.

**These exceptions are explicit and named.** If a piece of content isn't on this list, it's IS-first.

---

## 6. Code conventions

### Source code: English

Variable names, function names, file names, class names, code comments — all English. This is industry standard and stays English.

```ts
// ✓ Correct
const navigationItems = getNavItems(lang);
function localizedPath(lang: Language, path: string): string { ... }

// ✗ Wrong
const navigatasvalmyndaratrid = getNavItems(lang);
fall stadbundinSlod(...) { ... }
```

### Content data: language-keyed

When data has user-facing text in both languages, the structure makes language explicit:

```ts
// ✓ Correct
const NAV_ITEMS = [
  { is: "Verkefni", en: "Work", path: "verkefni", pathEn: "work" },
  { is: "Þjónusta", en: "Services", path: "thjonusta", pathEn: "services" },
];

// ✗ Wrong
const NAV_ITEMS = [
  { label: "Work", path: "/work/" },  // English-first, no IS
];
```

The pattern is: `{ is, en }` keys. Never store text without language tagging. Never default to English.

### File naming: English

Astro files, components, layouts use English names: `Nav.astro`, `Footer.astro`, `BaseLayout.astro`. URL slugs are bilingual via the data layer, but file names are English.

### Page route naming: language-mirrored

```
src/pages/
├── index.astro                          ← IS homepage
├── thjonusta/
│   ├── index.astro                      ← IS service hub
│   └── [slug].astro                     ← IS service detail
├── en/
│   ├── index.astro                      ← EN homepage
│   └── services/
│       ├── index.astro                  ← EN service hub
│       └── [slug].astro                 ← EN service detail
```

Note that the `src/pages/` structure mirrors the URL structure exactly. IS routes at the root, EN routes nested under `en/`.

---

## 7. The `lang` prop pattern

Every component that renders user-facing text must accept a `lang` prop. **There is no "default to English" fallback.**

```astro
---
import type { Language } from "@data/site";

interface Props {
  lang: Language;  // required, no default
  // ... other props
}

const { lang } = Astro.props;
const label = lang === "is" ? "Lesa meira" : "Read more";
---
```

If you find yourself writing `lang: Language = "en"` or any default value, **stop and rethink**. The component is being designed wrong. `lang` should always be explicit and passed from the page.

---

## 8. Strings in components

When a component contains user-facing text, it must follow one of two patterns:

### Pattern A — inline conditionals

For simple components with 1–3 strings:

```astro
---
const { lang } = Astro.props;
const label = lang === "is" ? "Skoða þjónustu" : "View service";
---
<a href={href} class="btn">{label}</a>
```

### Pattern B — labels object

For components with more strings:

```astro
---
const { lang } = Astro.props;

const labels = lang === "is"
  ? {
      navigate: "// Navigate",
      services: "// Services",
      copyright: "Allur réttur áskilinn",
    }
  : {
      navigate: "// Navigate",
      services: "// Services",
      copyright: "All rights reserved",
    };
---
```

**Note in Pattern B:** Even when the IS and EN labels happen to be identical (like `// Navigate`), keep both objects. This signals that translation was considered, not skipped.

**Never use a third pattern** like external translation files (`i18n.json`) without discussion. Astro doesn't need it for a 2-language site, and external translation systems make it easy to forget the IS-first rule.

---

## 9. SEO and meta rules

| Element | IS pages | EN pages |
|---|---|---|
| `<html lang>` | `is` | `en` |
| `<title>` | Icelandic copy | English copy |
| `<meta name="description">` | Icelandic | English |
| `<meta property="og:locale">` | `is_IS` | `en_US` |
| `<link rel="canonical">` | `https://hmd.is/path/` | `https://hmd.is/en/path/` |
| `<link rel="alternate" hreflang="is">` | self URL | sibling IS URL |
| `<link rel="alternate" hreflang="en">` | sibling EN URL | self URL |
| `<link rel="alternate" hreflang="x-default">` | self URL | **IS sibling URL** ← always points to IS |
| Schema markup `description` | Icelandic | English |
| Sitemap entry priority | 1.0 (IS root), 0.9 (IS sub) | 0.7 (EN root), 0.6 (EN sub) |

The sitemap priority differential (IS slightly higher than EN) is a soft signal to Google that IS is the primary version. Implemented in `astro.config.mjs` via the sitemap integration.

---

## 10. Decision rules ("when in doubt")

When you encounter ambiguity, follow these rules in order:

1. **Is the user explicitly requesting English?** Use English.
2. **Is the content explicitly targeted at foreign audiences?** Use English.
3. **Is the file/path under `/en/`?** Use English.
4. **Does the surrounding context indicate Icelandic?** Use Icelandic.
5. **None of the above clear?** Use Icelandic. Always.

**Never default to English just because:**
- The conversation with the user is in English (the user's language ≠ the website's language)
- English copy is faster to write
- "Most users prefer English" (false for hmd.is — most users are Icelandic)
- It seems "more international" (HMD is deliberately positioned as Icelandic)

---

## 11. Auditing for language drift

Run these commands periodically to check for language drift:

```bash
# Find any user-facing text in components that's not lang-conditional
grep -rn "innerText\|<h1>[A-Z]" src/components/ src/layouts/

# Find pages that exist in /en/ but not at root (orphan EN pages)
diff \
  <(find src/pages -path '*/en/*' -name '*.astro' | sed 's|src/pages/en/||') \
  <(find src/pages -not -path '*/en/*' -name '*.astro' | sed 's|src/pages/||')

# Verify all components accept a lang prop
grep -L "lang: Language" src/components/*.astro src/layouts/*.astro
```

Add these to `scripts/check-language-policy.sh` (a future improvement) and run in CI.

---

## 12. When to update this policy

This policy is intentionally rigid. It should change rarely.

**Allowed changes** without escalation:
- New URL paths added (when new pages launch)
- New microcopy strings added to the table

**Requires explicit decision and a `docs/decision-log.md` entry:**
- Adding a third language
- Changing the URL structure for either language
- Changing which language is primary
- Removing the `x-default → IS` rule
- Allowing English-first content on a new page type

If anyone (Claude Code or human) suggests deviating from this policy, the answer is "let's discuss this and log it as a decision before changing it."

---

## 13. The single most important sentence

If you remember nothing else from this document, remember this:

> **The default URL `https://hmd.is/` serves Icelandic. That is the canonical version of the site. Everything else flows from this.**

---

*End of language-policy.md. Re-read whenever you find yourself uncertain about a language decision. The cost of getting this wrong is high — the cost of re-reading is low.*
