# HMD Component Patterns

> Catalogue of all established UI components with their HTML structure and key CSS. **Reuse these patterns. Do not reinvent.** Every pattern here was hand-tuned in the prototype phase.

**Last updated:** 2026-04-28
**Reference prototypes:** `docs/locked/prototypes/`

When implementing in Astro, each component below should become a `.astro` file in `src/components/`. The HTML structure should match exactly. Style classes can be co-located in the component or extracted to `src/styles/components/*.css`.

---

## Table of Contents

1. [Top Nav](#1-top-nav)
2. [Spec Strip](#2-spec-strip)
3. [Section Spec Strip](#3-section-spec-strip)
4. [Hero Pattern](#4-hero-pattern)
5. [Lede](#5-lede)
6. [Section H2](#6-section-h2)
7. [Three-Layer Cards](#7-three-layer-cards)
8. [Deep Content (Aside + Body)](#8-deep-content-aside--body)
9. [Promise Block](#9-promise-block)
10. [Promise Scores Tile](#10-promise-scores-tile)
11. [Mini Process](#11-mini-process)
12. [Engagement Cards](#12-engagement-cards)
13. [Quote Note](#13-quote-note)
14. [FAQ Accordion](#14-faq-accordion)
15. [Related Case Card](#15-related-case-card)
16. [Other Services Grid](#16-other-services-grid)
17. [Final CTA](#17-final-cta)
18. [Footer](#18-footer)
19. [Reveal Animation](#19-reveal-animation)
20. [Services Hub Grid](#20-services-hub-grid)
21. [Project Card](#21-project-card)
22. [Filter Tabs](#22-filter-tabs)
23. [Tag Filter Tabs](#23-tag-filter-tabs)
24. [Post Card](#24-post-card)

---

## 1. Top Nav

**Used on:** Every page
**Astro file:** `src/components/Nav.astro`
**Behavior:** Fixed top, backdrop-blur, theme toggle, lang pill.

```html
<nav class="main-nav">
  <a href="/" class="logo-mark">
    <svg class="logo-svg"><use href="#hmd-logo"/></svg>
    <span class="logo-meta"><strong>HMD</strong>Haukur Már Design</span>
  </a>
  <ul class="nav-center">
    <li><a href="/verkefni/">Verkefni</a></li>
    <li><a href="/thjonusta/" class="current">Þjónusta</a></li>
    <li><a href="/ferli/">Ferli</a></li>
    <li><a href="/stofa/">Stofa</a></li>
    <li><a href="/samband/">Samband</a></li>
  </ul>
  <div class="nav-right">
    <span class="live-indicator">
      <span class="live-dot"></span>
      <span>Tökum við verkefnum</span>
    </span>
    <button class="theme-toggle" onclick="toggleTheme()" title="Skipta um þema">
      <span id="theme-icon">◐</span>
    </button>
    <button class="lang-pill"><span class="active">IS</span> / EN</button>
  </div>
</nav>
```

**Key styles:**
- `position: fixed; top: 0; left: 0; right: 0;`
- `padding: 16px 48px;`
- `background: color-mix(in srgb, var(--bg) 88%, transparent);`
- `backdrop-filter: blur(12px);`
- `border-bottom: 1px solid var(--rule);`

**Mobile:** logo-meta and nav-center hidden, nav-right gap reduced.

---

## 2. Spec Strip (Hero)

**Used on:** Top of every service page hero
**Purpose:** Engineering-spec-sheet aesthetic, communicates technical positioning.

```html
<div class="service-spec">
  <div class="spec-item">
    <span class="spec-label">// SERVICE ID</span>
    <span class="spec-value">S/02 — SEO</span>
  </div>
  <div class="spec-item">
    <span class="spec-label">// CATEGORY</span>
    <span class="spec-value">Tækni + Innihald</span>
  </div>
  <!-- 3 more spec items, 5 total -->
</div>
```

**Key styles:**
- `display: grid; grid-template-columns: repeat(5, 1fr); gap: 24px;`
- `border-top: 1px solid var(--rule-strong); border-bottom: 1px solid var(--rule-strong);`
- `padding: 18px 0;`
- `.spec-label`: mono 10px, mint, `// ` prefix
- `.spec-value`: Archivo 14px, sans, can override color (mint for emphasis)

**Mobile:** `grid-template-columns: 1fr 1fr;`

---

## 3. Section Spec Strip

**Used on:** Top of every section within a page
**Purpose:** Numbered section markers, blueprint feel.

```html
<div class="section-spec-strip">
  <span><span class="num">// 02</span> Approach</span>
  <span class="center">Þrjú lög af SEO</span>
  <span class="right">Allt unnið saman</span>
</div>
```

**Key styles:**
- `display: grid; grid-template-columns: 1fr 2fr 1fr; gap: 24px;`
- `border-top: 1px solid var(--rule-strong); border-bottom: 1px solid var(--rule-strong);`
- `padding: 18px 0;`
- `.num`: mint
- `.center`: text-align: center
- `.right`: text-align: right
- All text: mono 11px, uppercase, letter-spacing 0.15em

---

## 4. Hero Pattern

**Used on:** Every page hero
**Structure:** 12-col grid, headline 1-9, side panel 10-13.

```html
<div class="hero-grid">
  <div class="hero-headline">
    <div class="hero-bracket">Þjónusta 02 — SEO</div>
    <h1 class="service-h1">
      Leitarvéla<wbr>bestun.
      <span class="en">Search engine optimization</span>
    </h1>
  </div>
  <div class="hero-side">
    <div class="side-label">// Brief</div>
    <div class="side-content">
      Tæknilegt SEO, lykilorðagreining, innihaldsstefna.
    </div>
    <a href="#engagements" class="btn">Skoða þjónustu →</a>
  </div>
</div>
```

**Key styles:**
- `.hero-grid`: 12-col grid, gap 24px, align-items: end
- `.hero-headline`: grid-column 1 / 9
- `.hero-bracket`: mono 11px, mint, `width 16px height 1px` mint line as `::before`
- `.service-h1`: Archivo Narrow 700, clamp(56px, 9vw, 156px), uppercase, line-height 0.92, letter-spacing -0.025em
- `.service-h1 .en`: mono 0.13em (relative), `// ` mint prefix
- `.hero-side`: grid-column 10 / 13, border-left 1px rule-strong, padding-left 24px

**Mobile:** Single column, side panel below with border-top instead of border-left.

---

## 5. Lede

**Used on:** Below hero, sets the page's emotional tone
**Purpose:** One-sentence statement with mint+gold accents.

```html
<p class="lede">
  Mælanlegar niðurstöður á 3–12 mánuðum. <span class="accent">Engin loforð</span> sem við getum ekki staðið við.
</p>
```

**Key styles:**
- `font-family: 'Archivo Narrow'`
- `font-weight: 400`
- `font-size: clamp(24px, 3vw, 36px)`
- `line-height: 1.3`
- `letter-spacing: -0.015em`
- `.accent`: var(--hmd-mint)
- `.gold`: var(--hmd-gold)
- `margin-top: 48px`

---

## 6. Section H2

```html
<h2 class="section-h2 reveal">
  Þrjú lög af <span class="accent">SEO.</span>
</h2>
```

**Key styles:**
- `font-family: 'Archivo Narrow'`
- `font-weight: 700`
- `font-size: clamp(40px, 5.5vw, 80px)`
- `line-height: 0.95`
- `letter-spacing: -0.025em`
- `text-transform: uppercase`
- `margin-bottom: 48px`

Followed by `.section-intro` paragraph: Archivo Narrow 400, clamp(20px, 2.4vw, 28px), max-width 900px, margin-bottom 64px.

---

## 7. Three-Layer Cards

**Used on:** Approach sections of every service page
**Purpose:** Establishes the studio's structured, layered thinking.

```html
<div class="three-layers">
  <div class="layer-card reveal">
    <div class="layer-num">// Layer 01</div>
    <div class="layer-name">Tæknilegt SEO</div>
    <div class="layer-desc">Hraði, aðgengi, schema markup...</div>
  </div>
  <!-- 2 more layer-card -->
</div>
```

**Key styles:**
- `.three-layers`: grid 3 cols, gap 24px
- `.layer-card`: bg var(--bg-warm), border 1px var(--rule), radius 4px, padding 24px
- `.layer-num`: mono 10px, mint, letter-spacing 0.2em
- `.layer-name`: Archivo Narrow 700, 22px, uppercase, letter-spacing -0.02em
- `.layer-desc`: 13px, var(--fg-soft), line-height 1.5

**Mobile:** single column.

---

## 8. Deep Content (Aside + Body)

**Used on:** After three-layer cards, for substantive content
**Structure:** Sticky aside (1fr) + scrolling body (2fr).

```html
<div class="deep-content">
  <aside class="deep-aside reveal">
    <div class="label">// Tools we use</div>
    <div class="meta">
      <div class="meta-item"><span>Search Console</span><span class="v">Google</span></div>
      <!-- more meta-items -->
    </div>
  </aside>
  <div class="deep-body reveal">
    <h3>Fyrst <span class="accent">tæknin</span> — annars virkar ekkert annað.</h3>
    <p>Body paragraph. <strong>Strong text.</strong> <a href="#">Mint link.</a></p>
    <h3>Síðan <span class="accent">innihaldið</span> — byggt á gögnum.</h3>
    <p>...</p>
  </div>
</div>
```

**Key styles:**
- `.deep-content`: grid `1fr 2fr`, gap 64px, align-items start
- `.deep-aside`: border-top 2px var(--hmd-mint), padding-top 24px, **sticky** at top: 100px
- `.deep-aside .meta-item`: flex space-between, padding 8px 0, border-bottom 1px var(--rule)
- `.deep-body p`: 17px, line-height 1.7, max-width 720px
- `.deep-body h3`: Archivo Narrow 700, 28px, uppercase, letter-spacing -0.02em, margin 48px 0 16px
- `.deep-body h3 .accent`: mint
- `.deep-body a`: mint inline link

**Mobile:** single column, aside not sticky.

---

## 9. Promise Block

**Used on:** Service pages — performance promise, reporting promise, brand promise, etc.
**Structure:** 2fr+1fr grid: content left, visual element right.

```html
<div class="promise-block reveal">
  <div class="promise-content">
    <div class="label">// REPORTING PROMISE</div>
    <h3><span class="accent">Raungögn,</span> ekki vanity metrics.</h3>
    <p>Mánaðarleg skýrsla með raunverulegum tölum...</p>
  </div>
  <div class="report-preview">
    <!-- mock report tile content (see SEO page) -->
  </div>
  <!-- OR -->
  <div class="promise-scores">
    <!-- score tiles (see #10 below) -->
  </div>
</div>
```

**Key styles:**
- `padding: 48px`
- `background: var(--bg-warm)`
- `border: 1px solid var(--rule-strong)`
- `border-radius: 6px`
- `display: grid; grid-template-columns: 2fr 1fr; gap: 48px`
- `align-items: center`

**Mobile:** single column, gap 32px, padding 32px.

---

## 10. Promise Scores Tile

**Used inside:** Promise blocks where the visual element is a tile group (e.g. Lighthouse 100, brand promises, SLA stats).

```html
<div class="promise-scores">
  <div class="score-tile">
    <span class="num">100</span>
    <span class="lbl">Performance</span>
  </div>
  <!-- 3 more tiles, 4 total -->
</div>
```

**Key styles:**
- `.promise-scores`: grid 2 cols, gap 12px
- `.score-tile`: bg var(--bg), border 1px var(--rule-strong), radius 4px, padding 18px 14px, text-align center
- `.score-tile .num`: Archivo Narrow 700, 36px, line-height 1, letter-spacing -0.02em, mint
- `.score-tile .lbl`: mono 9px, letter-spacing 0.15em, uppercase, var(--fg-soft)
- `.score-tile:hover`: border-color var(--hmd-mint)

---

## 11. Mini Process

**Used on:** Every service page, "Process" section
**Structure:** 4 cards with mint top-border.

```html
<div class="mini-process">
  <div class="step reveal">
    <div class="step-num">// Step 01</div>
    <div class="step-name">Úttekt</div>
    <div class="step-time">// Vika 1–3</div>
    <div class="step-desc">Tæknileg úttekt, lykilorðagreining...</div>
  </div>
  <!-- 3 more steps -->
</div>
```

**Key styles:**
- `.mini-process`: grid 4 cols, gap 24px
- `.step`: border-top 2px var(--hmd-mint), padding-top 24px
- `.step-num`: mono 10px, mint, letter-spacing 0.15em
- `.step-name`: Archivo 700, 22px, line-height 1, letter-spacing -0.02em
- `.step-time`: mono 10px, var(--fg-soft)
- `.step-desc`: 14px, var(--fg-soft), line-height 1.55

**Mobile:** 2 cols.

---

## 12. Engagement Cards

**Used on:** Every service page, "Engagement Types" section (replaces pricing tiers)
**Structure:** 3-col grid, middle one featured with badge.

```html
<div class="engagements-grid">
  <div class="engagement reveal">
    <div class="engagement-id">[ E/01 ]</div>
    <div class="engagement-name">SEO Úttekt<span class="en">// Audit</span></div>
    <div class="engagement-purpose">Fyrir þá sem vilja <strong>vita stöðuna</strong>.</div>
    <div class="engagement-meta">
      <div>
        <span class="label">// TÍMI</span>
        <span class="v">2–3 vikur</span>
      </div>
      <div>
        <span class="label">// AFURÐ</span>
        <span class="v mint">Skýrsla</span>
      </div>
    </div>
    <ul class="engagement-features">
      <li>Tæknileg úttekt</li>
      <!-- more -->
    </ul>
    <a href="/samband/?service=seo-audit" class="btn btn-ghost engagement-cta">Fá tilboð →</a>
  </div>

  <div class="engagement featured reveal">
    <!-- middle card -->
    <!-- featured class adds mint border + gradient bg + ALGENGAST/VINSÆLAST badge -->
  </div>

  <div class="engagement reveal">
    <!-- third card -->
  </div>
</div>
```

**Key styles:**
- `.engagements-grid`: grid 3 cols, gap 24px
- `.engagement`: border 1px var(--rule-strong), radius 4px, padding 36px 32px, bg var(--bg-warm)
- `.engagement.featured`: border-color mint, bg gradient mint→bg-warm
- `.engagement.featured::before`: mint badge "// ALGENGAST" or "// VINSÆLAST" positioned at top-left
- `.engagement-id`: mono 10px, mint, letter-spacing 0.2em
- `.engagement-name`: Archivo Narrow 700, 36px, uppercase, letter-spacing -0.02em
- `.engagement-name .en`: mono 0.3em (relative), block, mt 8px
- `.engagement-purpose`: Archivo Narrow 400, 18px, letter-spacing -0.01em
- `.engagement-meta`: grid 2 cols, border-top + border-bottom 1px var(--rule)
- `.engagement-features li::before`: `→` mint
- `.engagement-cta`: width 100%, justify-content center, margin-top auto

**Mobile:** single column.

**Badge text:**
- "// VINSÆLAST" for service pages where one option is most popular
- "// ALGENGAST" for SEO/CMS where one is most commonly chosen

---

## 13. Quote Note

**Used on:** Below engagement cards, reinforces the no-pricing positioning.

```html
<div class="quote-note">
  Allir samningar eru <span class="accent">verkefnamiðaðir</span>. Engar langtímaskuldbindingar — <span class="accent">ekkert tilboð án 30 mín samtals</span>.
</div>
```

**Key styles:**
- `margin-top: 32px`
- `padding: 20px`
- `background: var(--bg-warm)`
- `border: 1px solid var(--rule)`
- `border-radius: 4px`
- `font-size: 13px`
- `color: var(--fg-soft)`
- `text-align: center`

---

## 14. FAQ Accordion

**Used on:** Every service page, "FAQ" section
**Schema:** Must include FAQPage JSON-LD in document head.

```html
<details class="faq-item reveal">
  <summary>
    <span class="faq-q">Hvað tekur SEO langan tíma að virka?</span>
    <span class="faq-toggle">+</span>
  </summary>
  <div class="faq-a">
    <strong>Tæknilegt SEO virkar strax</strong> — aukinn hraði og bætt aðgengi sjást innan örfárra daga...
  </div>
</details>
```

**Key styles:**
- `.faq-item`: border-bottom 1px var(--rule), padding 24px 0
- `.faq-item summary`: list-style none, flex space-between, cursor pointer
- `.faq-item summary::-webkit-details-marker`: display none
- `.faq-q`: Archivo 600, 22px, line-height 1.3, letter-spacing -0.015em
- `.faq-toggle`: 32×32 circle, border 1px var(--rule-strong), mint text, mono 14px
- `.faq-item[open] .faq-toggle`: bg mint, color navy, rotate(45deg)
- `.faq-a`: 16px, line-height 1.6, var(--fg-soft), max-width 800px

**Mobile:** `.faq-q` font-size 18px, `.faq-a` padding-right 0.

---

## 15. Related Case Card

**Used on:** Service page "Related Work" sections
**Structure:** Custom thumbnail per industry + meta + title + description.

```html
<a href="/verkefni/nordurljos-capital/" class="related-case reveal">
  <div class="related-thumb related-thumb-fintech">
    <!-- industry-specific design content -->
  </div>
  <div class="related-meta">
    <span class="id">[ V/01 ]</span>
    <span>2024 · 12 mán</span>
  </div>
  <div class="related-title">Norðurljós Capital</div>
  <div class="related-desc">Description of the project.</div>
</a>
```

**Key styles:**
- `.related-case`: text-decoration none, display block, transition transform 0.4s
- `.related-case:hover`: translateY(-6px)
- `.related-thumb`: aspect-ratio 16/9, radius 4px, border 1px var(--rule), margin-bottom 16px
- `.related-case:hover .related-thumb`: border-color mint, box-shadow 6px 6px 0 mint
- `.related-meta`: flex space-between, mono 10px, var(--fg-soft)
- `.related-meta .id`: mint
- `.related-title`: Archivo 700, 22px, line-height 1.1, letter-spacing -0.02em
- `.related-desc`: 14px, var(--fg-soft)

**Industry variants:** `related-thumb-fintech`, `related-thumb-tourism`, `related-thumb-brewery`, etc. Each variant has hand-tuned visual content. See `docs/locked/prototypes/` for examples.

---

## 16. Other Services Grid

**Used on:** Bottom of every service page (excludes self).

```html
<div class="other-services-grid">
  <a href="/thjonusta/vefhonnun/" class="other-service">
    <span class="id">[ S/01 ]</span>
    <span class="name">Vefhönnun</span>
    <span class="en">// Web design</span>
  </a>
  <!-- 4 more, 5 total (excluding the page's own service) -->
</div>
```

**Key styles:**
- `.other-services-grid`: grid 5 cols, gap 16px
- `.other-service`: padding 24px 16px, border 1px var(--rule), radius 4px, text-align center, flex column
- `.other-service:hover`: border-color mint, translateY(-4px)
- `.id`: mono 10px, mint
- `.name`: Archivo 600, 14px, letter-spacing -0.01em
- `.en`: mono 9px, uppercase, var(--fg-soft)

**Mobile:** 2 cols.

---

## 17. Final CTA

**Used on:** Bottom of every page (above footer).

```html
<section class="final-cta">
  <div class="final-cta-inner">
    <div class="eyebrow">Tilbúin í betri raðanir?</div>
    <h2>Eigum við að <span class="accent">skoða</span> <span class="gold">stöðuna?</span></h2>
    <p class="sub">// 30 mínútna samtal · ekkert tilboð án samtals</p>
    <div class="cta-buttons">
      <a href="/samband/" class="btn">Bóka 30 mín samtal →</a>
      <a href="mailto:hello@hmd.is" class="btn btn-ghost">hello@hmd.is</a>
    </div>
  </div>
</section>
```

**Key styles:**
- `padding: 140px 48px`
- `background: var(--hmd-navy)` (always navy, regardless of theme)
- `color: var(--hmd-cream)`
- `text-align: center`
- `::before`: grid overlay (linear-gradients with mint at 0.04 opacity, 32×32px)
- `.eyebrow`: mono 11px, mint, with `width 24px height 1px` mint lines as `::before` and `::after`
- `.h2`: Archivo Narrow 700, clamp(48px, 7vw, 112px), uppercase
- `.sub`: mono 13px, letter-spacing 0.15em
- `.cta-buttons`: flex justify-center, gap 16px, flex-wrap

---

## 18. Footer

**Used on:** Every page
**Structure:** 5-col grid (brand 2fr, 4× nav 1fr) + meta strip.

```html
<footer>
  <div class="footer-grid">
    <div class="footer-brand">
      <svg class="logo-svg"><use href="#hmd-logo"/></svg>
      <div class="name">HMD<span>.</span></div>
      <div class="tagline">Haukur Már Design — Stafræn smíði fyrir alvöru verkefni.</div>
    </div>
    <div class="footer-col">
      <h4>// Navigate</h4>
      <ul><li><a href="/verkefni/">Verkefni</a></li>...</ul>
    </div>
    <!-- 3 more cols: Services, Connect, Studio -->
  </div>
  <div class="footer-meta">
    <span>© 2026 HMD <span class="accent">/</span> Allur réttur áskilinn.</span>
    <span class="center">// Hannað &amp; smíðað í Reykjavík</span>
    <span class="right">Lighthouse <span class="accent">100/100</span> · Carbon-aware</span>
  </div>
</footer>
```

**Key styles:**
- `padding: 60px 48px 32px`
- `border-top: 1px solid var(--rule)`
- `.footer-grid`: 5 cols (2fr 1fr 1fr 1fr 1fr), gap 32px
- `.footer-brand .name`: Archivo 800, 18px, uppercase
- `.footer-brand .name span`: mint (the period)
- `.footer-col h4`: mono 10px, mint, uppercase, letter-spacing 0.2em
- `.footer-col a`: mono 11px, uppercase, var(--fg-soft)
- `.footer-meta`: grid 3 cols, border-top 1px var(--rule), padding-top 24px

**Mobile:** 2 cols, brand spans 1/3, meta single column.

---

## 19. Reveal Animation

Apply `.reveal` class to any element that should fade-in on scroll. The IntersectionObserver script adds `.in-view` when triggered.

```html
<div class="reveal">Content that fades in</div>
```

```js
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -10% 0px' });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
```

In Astro: this script lives in `BaseLayout.astro` so it runs on every page.

---

## 20. Services Hub Grid

**Used on:** Service hub pages — `/thjonusta/` (IS) and `/en/services/` (EN).
**Astro file:** `src/components/ServicesHubGrid.astro`
**Purpose:** Primary content of the hub page — lists all 6 services with brief descriptions. Distinct from §16 (Other Services Grid), which is the compact footer-style grid that excludes the current service.

```html
<div class="services-hub-grid">
  <a href="/thjonusta/vefhonnun/" class="hub-row">
    <div class="hub-id">[ S/01 ]</div>
    <div class="hub-name">
      Vefhönnun
      <span class="en">// Web design</span>
    </div>
    <p class="hub-brief">Hönnuð frá grunni fyrir hraða, aðgengi og leitarvélar...</p>
    <div class="hub-arrow">→</div>
  </a>
  <!-- 5 more rows, 6 total -->
</div>
```

**Key styles:**

- `.services-hub-grid`: border-top 1px var(--rule-strong)
- `.hub-row`: grid `80px 1fr 2fr 60px`, gap 24px, padding 32px 0, border-bottom 1px var(--rule), align-items: start
- `.hub-row::before`: 4px mint accent line that grows from 0 → 4px on hover (transitions `padding-left` for slide effect, matches the home `.service-row` pattern)
- `.hub-id`: mono 11px, mint, uppercase
- `.hub-name`: Archivo Narrow 700, clamp(28px, 3.5vw, 44px), uppercase, letter-spacing -0.02em
- `.hub-name .en`: mono 11px, var(--fg-soft), prefixed with `//`, block, mt 8px
- `.hub-brief`: 14px, var(--fg-soft), line-height 1.55, max-width 60ch
- `.hub-arrow`: 24px, var(--fg-mute) → mint on hover, translateX(8px) on hover
- Respects `prefers-reduced-motion: reduce` (disables slide and translate)

**Mobile (≤900px):** Single column, arrow hidden, gap 12px.

**Data source:** Iterates `SERVICES` from `src/data/site.ts`. Briefs are co-located in the component (single source of truth: each service's hero "Brief" line in `docs/copy/services/*.md`). When briefs are edited in copy files, update them here too.

**Why not extend §16 instead:** Other Services Grid is a 5-col compact card grid with id+name+short, designed to exclude one service and act as a "go elsewhere" footer. The hub uses a list pattern with full briefs as the page's primary content. Different layout (4-col grid vs 5-col cards), different default behavior (show all vs exclude one), different role (primary vs footer). Forcing both patterns into one component would have required mode flags that fight each other.

---

## 21. Project Card

**Used on:** Work hub pages — `/verkefni/` (IS) and `/en/work/` (EN).
**Astro file:** `src/components/ProjectCard.astro`
**Purpose:** Case study card driven by a `CollectionEntry<"projects">` from the projects content collection. Renders id, thumbnail, title, summary, and service tags. The `data-services` attribute drives §22 (Filter Tabs) for client-side filtering.

```html
<a href="/verkefni/nordurljos-capital/" class="project-card" data-services="vefhonnun cms seo vefumsjon" data-year="2024">
  <div class="project-thumb thumb-fintech">
    <span class="project-id">V/01</span>
    <span class="project-client-mono">Norðurljós Capital</span>
  </div>
  <div class="project-meta">
    <span class="id">[ V/01 ]</span>
    <span>2024</span>
  </div>
  <div class="project-title">Norðurljós Capital — Vefur og kerfi frá grunni</div>
  <p class="project-summary">Endurbygging frá grunni fyrir íslenskt fjárfestingafyrirtæki...</p>
  <div class="project-tags">
    <span class="project-tag">Web design</span>
    <span class="project-tag">CMS</span>
    <span class="project-tag">SEO</span>
  </div>
</a>
```

**Key styles:**

- `.project-card`: flex column, gap var(--space-3), translateY(-4px) on hover (respects reduced-motion)
- `.project-thumb`: aspect-ratio 4/3, border 1px var(--rule), 4px 4px 0 mint shadow on parent hover
- Variant backgrounds: `.thumb-fintech` (navy gradient + cream), `.thumb-brewery` (gold + navy), `.thumb-tourism` (navy gradient + cream), `.thumb-arch` (cream + navy)
- `.project-id`: mono, mint, letter-spacing 0.2em
- `.project-meta`: flex space-between, mono var(--type-mono-sm), uppercase
- `.project-title`: Archivo 700, 22px, line-height 1.15
- `.project-summary`: var(--type-body-sm), var(--fg-soft)
- `.project-tag`: mono 9px, 1px var(--rule-strong) border, radius var(--radius-tight)

**Mobile:** Same shape; sits in a 1-col grid at narrow widths.

**Filtered-out state:** `.project-card.is-filtered-out { display: none }` — toggled by FilterTabs (§22).

**Why not extend §15 (RelatedCase) instead:** RelatedCase uses slot-based thumbnail content for rich industry-specific visuals (bar charts, brewery panels, etc.) and a 2-col grid. ProjectCard takes a CollectionEntry, includes service tags, and lives in a 3-col grid. Different role (primary content vs related-work footer), different data source (props vs collection), different layout. Rich thumbnails will eventually move into a `ProjectThumb.astro` extraction shared by both components, but that's a future task.

**Future extraction:** Rich industry-specific thumbnail visuals (the inline bar charts on the homepage, brewery gold panel, tourism stat-row) currently live duplicated across the homepage and case study pages. When the case study detail pages get built, extract them as `<ProjectThumb variant="fintech" />` etc. and use that here too.

---

## 22. Filter Tabs

**Used on:** Work hub pages above the project grid.
**Astro file:** `src/components/FilterTabs.astro`
**Purpose:** Service-filter UI for the work hub. Renders an "All" tab plus one tab per service. Click toggles `aria-selected` and runs an inline script that hides project cards whose `data-services` attribute doesn't include the active filter slug. Vanilla JS, no framework, ~30 lines of script.

```html
<div class="filter-tabs" role="tablist" data-target="#projects-grid">
  <button type="button" role="tab" class="filter-tab" data-filter="all" aria-selected="true">
    <span class="filter-tab-label">Allt</span>
  </button>
  <button type="button" role="tab" class="filter-tab" data-filter="vefhonnun" aria-selected="false">
    <span class="filter-tab-label">Web design</span>
  </button>
  <!-- 5 more tabs, one per service -->
</div>
```

**Behavior:**

- `data-target` attribute on the group points to the grid container whose `.project-card` children get filtered.
- Each card's `data-services` is split on whitespace; if the active filter slug isn't in the set, the card gets `is-filtered-out` and `display: none`.
- "All" filter shows everything (no slug match needed).
- Filter slugs are the IS service slugs (canonical, matches `SERVICES` in `src/data/site.ts` and the projects schema).

**Key styles:**

- `.filter-tabs`: flex wrap, padding var(--space-4) 0, top + bottom 1px var(--rule)
- `.filter-tab`: 1px var(--rule-strong) border, mono var(--type-mono-sm), uppercase
- `.filter-tab[aria-selected="true"]`: bg mint, color navy, border mint
- `.filter-tab:hover`: border + color mint
- `.filter-tab:focus-visible`: 2px mint outline

**Accessibility:** `role="tablist"` + per-button `role="tab"` + `aria-selected` — screen readers announce the active filter on change. `aria-label` on the group is locale-aware via the `lang` prop.

**Performance:** Inline `<script>` (Astro processes and tree-shakes) is ~700 bytes minified. Well under the CLAUDE.md §0 rule 4 budget. Respects `prefers-reduced-motion` indirectly via the parent ProjectCard's transition rules.

**Mobile:** Tabs wrap; padding tightens at ≤600px.

---

## 23. Tag Filter Tabs

**Used on:** Journal hub pages — `/skrif/` (IS) and `/en/journal/` (EN).
**Astro file:** `src/components/TagFilterTabs.astro`
**Purpose:** Tag-filter UI for the journal hubs. Sibling to §22 (Filter Tabs) but data-driven from a runtime list of tags rather than the fixed `SERVICES` enum. Renders an "All" tab plus one tab per unique tag passed in via the `tags` prop.

```html
<div class="tag-filter-tabs" role="tablist" data-target="#posts-grid">
  <button type="button" role="tab" class="tag-filter-tab" data-filter="all" aria-selected="true">
    <span class="tag-filter-tab-label">Allt</span>
  </button>
  <button type="button" role="tab" class="tag-filter-tab" data-filter="vefhönnun" aria-selected="false">
    <span class="tag-filter-tab-label">vefhönnun</span>
  </button>
  <!-- one tab per unique tag passed in via the prop -->
</div>
```

**Behavior:**

- `data-target` attribute on the group points to the grid container whose `.post-card` children get filtered.
- Each card's `data-tags` is split on whitespace; if the active filter token isn't in the set, the card gets `is-filtered-out` (`display: none`).
- "All" filter shows everything.
- Tag matching is case-sensitive and exact — pre-normalize tags in the parent (lowercase, trim) if you want case-insensitive matching.

**Key styles** (identical to §22, just renamed):

- `.tag-filter-tabs`: flex wrap, padding var(--space-4) 0, top + bottom 1px var(--rule)
- `.tag-filter-tab`: 1px var(--rule-strong) border, mono var(--type-mono-sm), uppercase
- `.tag-filter-tab[aria-selected="true"]`: bg mint, color navy, border mint
- `.tag-filter-tab:focus-visible`: 2px mint outline

**Why distinct from §22 (Filter Tabs):** §22 is hardcoded to the SERVICES catalogue (one tab per of 6 services, locale-independent). §23 takes a runtime `tags` array prop derived from the posts collection. Both could share a base component eventually (a generic `<TabFilter labels={[]} target="..." />`), but second use is too early to extract — third use will be the moment.

**Mobile:** Same as §22.

---

## 24. Post Card

**Used on:** Journal hub pages — `/skrif/` (IS) and `/en/journal/` (EN).
**Astro file:** `src/components/PostCard.astro`
**Purpose:** Article-card driven by a `CollectionEntry<"posts">`. Mirrors the `.article` card pattern from the homepage's writing section but takes a collection entry directly and exposes `data-tags` for §23 (Tag Filter Tabs) client-side filtering.

```html
<a href="/skrif/hvad-kostar-vefsida-2026/" class="post-card" data-tags="vefhönnun verðlagning" data-author="HMK" data-locale="is">
  <div class="post-meta">
    <span class="cat">// vefhönnun</span>
    <span>2026-05-06</span>
  </div>
  <h3 class="post-title">Hvað kostar vefsíða árið 2026?</h3>
  <p class="post-excerpt">Raunverulegir kostnaðarliðir á vefverkefni á Íslandi árið 2026...</p>
  <div class="post-tags">
    <span class="post-tag">vefhönnun</span>
    <span class="post-tag">verðlagning</span>
  </div>
  <div class="post-foot">
    <span>HMK · 2026-05-06</span>
    <span class="read">10 mín lestur →</span>
  </div>
</a>
```

**Key styles:**

- `.post-card`: 1px var(--rule) border, padding var(--space-7), translate(-3px, -3px) + 6px 6px 0 mint shadow on hover
- `.post-meta`: flex space-between, mono var(--type-mono-sm), uppercase, var(--fg-mute)
- `.post-meta .cat`: mint
- `.post-title`: Archivo 700, 22px, line-height 1.2, flex-grow: 1
- `.post-excerpt`: var(--type-body-sm), var(--fg-soft)
- `.post-tag`: mono 9px, 1px var(--rule-strong) border, var(--radius-tight)
- `.post-foot`: top border + flex space-between, `.read` is mint

**Filtered-out state:** `.post-card.is-filtered-out { display: none }` — toggled by §23.

**URL routing:** Cards use the post's own `data.lang` to construct the href (IS posts → `/skrif/{slug}/`, EN posts → `/en/journal/{slug}/`). The hub page is responsible for filtering posts to its own locale before passing them to the card; the card itself is locale-aware so it could be reused on a mixed-locale page if that ever becomes a thing.

**Mobile:** Same shape; sits in a 1-col grid at narrow widths (≤700px on the hub).

**Why distinct from §15 (Related Case Card) and §21 (Project Card):** Related Case is project-specific with slot-based rich thumbnails. Project Card is a 3-up grid card with service tags. Post Card has no thumbnail (most blog posts use a single hero image rendered on the detail page, not on cards), shows author + reading time in the foot, and uses tag-based filtering rather than service-based. Different role, different content shape.

---

## When adding a new component

1. Check this file first — does the pattern already exist?
2. If yes, reuse it.
3. If no, design it in HTML/CSS first in a prototype.
4. Add it to this file with full HTML, key styles, mobile behavior.
5. Build the Astro component matching the documented pattern.
6. Log the addition in `docs/decision-log.md`.

---

*End of component-patterns.md. This is a living document — update it whenever a component is added or modified.*
