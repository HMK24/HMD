# HMD Design System

> The single source of truth for all visual design decisions on hmd.is. **Do not introduce new tokens here without logging the decision in `docs/decision-log.md` first.**

**Last updated:** 2026-04-28
**Implementation file:** `src/styles/tokens.css`

---

## 1. Colors

### Brand colors (extracted from logo SVG)

```css
--hmd-navy:   #030016;   /* Logo navy. Primary background in dark mode. */
--hmd-mint:   #12DA86;   /* Logo mint dot. Primary accent. CTAs, links, active states. */
--hmd-gold:   #FFCD27;   /* Logo gold accent. Secondary accent. Sparingly. */
--hmd-cream:  #FAFAF7;   /* Light mode background. Foreground in dark mode. */
```

These four colors are the ENTIRE brand palette. **Do not introduce new brand colors.**

### Semantic tokens (theme-aware)

These switch automatically based on `prefers-color-scheme` or manual `data-theme` attribute.

```css
/* Dark mode (default) */
--bg:           #050010;                       /* Page background */
--bg-warm:      #080018;                       /* Slightly elevated panels */
--bg-elevated:  #0C0420;                       /* Cards, modals */
--fg:           var(--hmd-cream);              /* Primary text */
--fg-soft:      rgba(250, 250, 247, 0.65);     /* Secondary text */
--fg-mute:      rgba(250, 250, 247, 0.4);      /* Tertiary text, captions */
--rule:         rgba(250, 250, 247, 0.12);     /* Hairlines, dividers */
--rule-strong:  rgba(250, 250, 247, 0.25);     /* Stronger borders */
--grid-line:    rgba(250, 250, 247, 0.04);     /* Background grid overlay */
--logo-fill:    var(--hmd-cream);              /* SVG logo letters */
--bad-color:    #FF6B6B;                       /* Errors, destructive states */

/* Light mode */
--bg:           #F4F2EC;
--bg-warm:      #EDE9DD;
--bg-elevated:  #FAFAF7;
--fg:           var(--hmd-navy);
--fg-soft:      rgba(3, 0, 22, 0.7);
--fg-mute:      rgba(3, 0, 22, 0.45);
--rule:         rgba(3, 0, 22, 0.15);
--rule-strong:  rgba(3, 0, 22, 0.3);
--grid-line:    rgba(3, 0, 22, 0.04);
--logo-fill:    var(--hmd-navy);
--bad-color:    #C53030;
```

### Color usage rules

- **Mint** is the only color used for primary CTAs and active states. Never use blue, green, or any other color for these.
- **Gold** appears at most once per page in headlines as a contrasting accent. Never as a CTA. Never as background.
- **Mint and gold together** in the same headline is a deliberate pattern for dual-emphasis (e.g. "skoða stöðuna?" with mint+gold).
- **Bad-color** appears only for errors, form validation, and the "✕" in myth/reality lists.
- **All other UI** uses semantic tokens (`--fg`, `--fg-soft`, `--fg-mute`, `--rule`, `--rule-strong`).

---

## 2. Typography

### Font families (Google Fonts, can self-host)

```css
--font-display:    'Archivo Narrow', sans-serif;       /* H1, H2, large headlines */
--font-sans:       'Archivo', sans-serif;              /* H3-H6, body emphasis */
--font-body:       'Manrope', system-ui, sans-serif;   /* Body paragraphs, UI */
--font-mono:       'JetBrains Mono', monospace;        /* Metadata, code, IDs */
```

Google Fonts URL (preconnect required):
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800;900&family=Archivo+Narrow:wght@400;500;600;700&family=Manrope:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
```

### Type scale (use `clamp()` for fluid sizing)

```css
/* Display — Archivo Narrow 700, uppercase, letter-spacing -0.025em */
--type-h1:    clamp(56px, 9vw, 156px);     /* line-height 0.92 */
--type-h2:    clamp(40px, 5.5vw, 80px);    /* line-height 0.95 */

/* Subheads — Archivo 700, letter-spacing -0.02em */
--type-h3:    clamp(24px, 3vw, 36px);
--type-h4:    22px;
--type-h5:    18px;

/* Lede — Archivo Narrow 400 */
--type-lede:  clamp(24px, 3vw, 36px);      /* line-height 1.3 */

/* Section intro — Archivo Narrow 400 */
--type-intro: clamp(20px, 2.4vw, 28px);    /* line-height 1.4 */

/* Body */
--type-body:        17px;                   /* line-height 1.7 */
--type-body-small:  14px;                   /* line-height 1.55 */

/* Mono / metadata */
--type-mono-large:  13px;
--type-mono:        11px;                   /* letter-spacing 0.15em */
--type-mono-small:  10px;
--type-mono-tiny:   9px;
```

### Letter-spacing rules

- **Display headlines:** `letter-spacing: -0.025em` (tight, brutalist)
- **H3-H4 subheads:** `letter-spacing: -0.02em`
- **Body:** `letter-spacing: 0` (default Manrope)
- **Mono labels:** `letter-spacing: 0.15em` to `0.2em` (wide tracking)
- **Uppercase labels:** always wider tracking, `0.15em` minimum

### Font weights

- **400:** body, lede, intro
- **500:** body emphasis, nav links
- **600:** strong body, mono headers
- **700:** all display headlines, all H2-H4
- **800:** brand wordmark only

---

## 3. Spacing scale

```css
--space-1:  4px;
--space-2:  8px;
--space-3:  12px;
--space-4:  16px;
--space-5:  20px;
--space-6:  24px;
--space-8:  32px;
--space-10: 40px;
--space-12: 48px;
--space-16: 64px;
--space-20: 80px;
--space-24: 96px;
--space-32: 128px;
```

Section padding rules:
- Mobile horizontal: `20px`
- Desktop horizontal: `48px`
- Section vertical (between major sections): `120px` bottom, `60px` top
- Final CTA: `140px` vertical

---

## 4. Layout

### Grid

12-column grid is the foundation. Background grid lines visible at low opacity (see `--grid-line`).

```css
.grid-12 {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 24px;
}
```

### Max-widths

- **Body text max-width:** 720px
- **Section intro max-width:** 900px
- **Page max-width:** none (use viewport, padded with `--space-12`)

### Breakpoints

```css
@media (max-width: 900px) { /* Tablet + mobile */ }
@media (max-width: 600px) { /* Mobile only */ }
```

There is intentionally only one major breakpoint at 900px. The desktop layout is the canonical experience.

---

## 5. Borders & radii

```css
--radius-tight:  2px;   /* Buttons, pills, badges */
--radius-base:   4px;   /* Cards, inputs, containers */
--radius-medium: 6px;   /* Promise blocks, large panels */
```

**Square corners by default.** Sharp, technical, blueprint feel. Never use radii larger than 6px.

Border widths:
- `1px` for hairlines and most card borders
- `2px` for emphasized top borders (e.g., process steps `border-top: 2px solid var(--hmd-mint)`)

---

## 6. Shadows & elevation

The Engineering Precision aesthetic uses **offset solid shadows**, not soft drop shadows.

```css
/* Hover state — primary CTA */
transform: translate(-2px, -2px);
box-shadow: 4px 4px 0 var(--hmd-mint);

/* Hover state — secondary card */
transform: translateY(-4px);
box-shadow: 6px 6px 0 var(--hmd-mint);
```

**Never use soft `rgba(0,0,0,0.1)` blur shadows.** They feel generic and break the aesthetic.

---

## 7. Animation

### Reveal-on-scroll

Standard reveal for scroll-triggered content. Used throughout.

```css
.reveal {
  opacity: 0;
  transform: translateY(28px);
  transition:
    opacity 0.9s cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 0.9s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.reveal.in-view {
  opacity: 1;
  transform: translateY(0);
}
```

IntersectionObserver threshold: `0.08`, rootMargin: `0px 0px -10% 0px`.

### Hover transitions

Standard hover transition timing: `0.25s cubic-bezier(0.2, 0.8, 0.2, 1)`.

### Live indicators

Mint pulse dot for "live" or "active" status:

```css
@keyframes pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50%      { opacity: 0.5; transform: scale(0.8); }
}

.live-dot {
  width: 6px;
  height: 6px;
  background: var(--hmd-mint);
  border-radius: 50%;
  animation: pulse 2s ease infinite;
  box-shadow: 0 0 10px var(--hmd-mint);
}
```

### Reduced motion

All animations must respect `prefers-reduced-motion: reduce`. Wrap reveal animations and pulses with:

```css
@media (prefers-reduced-motion: reduce) {
  .reveal { opacity: 1; transform: none; transition: none; }
  .live-dot { animation: none; }
}
```

---

## 8. Z-index scale

```css
--z-grid:   1;     /* Background grid overlay */
--z-base:   2;     /* All content */
--z-nav:    100;   /* Top nav */
--z-modal:  200;   /* Modals, dialogs */
--z-toast:  300;   /* Notifications */
```

---

## 9. Iconography

- **Theme toggle:** Unicode `◐` (dark) / `◑` (light)
- **FAQ toggle:** `+` rotating to `×` (45deg)
- **Bullet alternative:** `→` for lists, `// ` for labels, `[ ID/01 ]` for IDs
- **No icon library.** Custom SVG icons inline only when truly needed.
- **Logo:** SVG inline (defined as `<symbol id="hmd-logo">` in each page, references logo from `/public/logo.svg`)

---

## 10. Implementation file

The full token CSS is in `src/styles/tokens.css`. Reference this file from every component. **Never hardcode color hex values, font names, or spacing pixel values in component files.** Use CSS variables.

Example:
```css
/* ✓ Correct */
.button {
  background: var(--hmd-mint);
  color: var(--hmd-navy);
  padding: var(--space-3) var(--space-5);
}

/* ✗ Wrong */
.button {
  background: #12DA86;
  color: #030016;
  padding: 12px 20px;
}
```

---

## 11. When to update this file

- **Always before adding a new color, font, or spacing value.**
- **After any decision that affects visual design**, log it in `docs/decision-log.md` AND update this file.
- **Quarterly review** — read this file end-to-end and verify it matches what's actually in `src/styles/tokens.css`.

---

*End of design-system.md. This is the only place these tokens are defined. If you see hardcoded values elsewhere in the codebase, fix them.*
