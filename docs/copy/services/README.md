# docs/copy/services/

> Bilingual copy for all six service pages. **Icelandic primary, English secondary.**

Each file maps to one service page:

| File | IS URL | EN URL | Service ID |
|---|---|---|---|
| `vefhonnun.md` | `/thjonusta/vefhonnun/` | `/en/services/web-design/` | S/01 |
| `seo.md` | `/thjonusta/seo/` | `/en/services/seo/` | S/02 |
| `brand.md` | `/thjonusta/brand/` | `/en/services/brand/` | S/03 |
| `cms.md` | `/thjonusta/cms/` | `/en/services/cms/` | S/04 |
| `grafisk.md` | `/thjonusta/grafisk/` | `/en/services/graphic/` | S/05 |
| `vefumsjon.md` | `/thjonusta/vefumsjon/` | `/en/services/care/` | S/06 |

---

## Service page structure (every file follows this)

Every service page has 13 content blocks, in this order:

1. **Frontmatter** — title, description, keywords, serviceName (both languages)
2. **Spec strip** — 5 items shown at top of hero
3. **Hero** — bracket, H1, EN/IS subtitle, brief, CTA label
4. **Lede** — one-sentence statement with mint+gold accents
5. **§01 Problem** — section heading + intro + 4 myth/reality rows
6. **§02 Approach** — section heading + intro + 3 layer cards + deep content (3–4 H3 subsections + tools metadata)
7. **§03 Included** — section heading + intro + 4 checklist blocks + promise block (label + heading + body + 4 score tiles)
8. **§04 Process** — section heading + 4 process steps (name, time, description)
9. **§05 Related work** — section heading + 2 related case cards (id, title, desc, meta)
10. **§06 Engagement types** — section heading + intro + 3 engagement cards (id, name, EN subtitle, purpose, 2 meta items, 5–8 features, CTA href) + quote note
11. **§07 FAQ** — section heading + 7–8 question/answer pairs
12. **§08 Other services** — section heading (auto-generated grid from SERVICES catalogue)
13. **Final CTA** — eyebrow, headline (with mint+gold accents), sub, primary CTA label, primary CTA href

---

## Content rules per block

### Spec strip
- Exactly 5 items
- One item should be `emphasis: true` (mint colored)
- Format: `// LABEL` + value
- Mobile-friendly value lengths (under ~20 chars each)

### Hero
- H1 should fit 1–2 lines on desktop. Use `<wbr/>` for word-break hints.
- EN/IS subtitle inside H1 is the OPPOSITE language (e.g., on the IS page, the English subtitle appears below "Leitarvélabestun")
- Brief: 1–2 sentences, plain prose
- CTA: 2–4 word verb phrase

### Lede
- ONE sentence. Maybe two. Never three.
- Should include at least one mint accent (`<span class="accent">`). Optional gold accent.
- This is the page's "thesis statement."

### §01 Problem (Myths vs Reality)
- 4 myth rows. Not 3, not 5. Four.
- Myth = 1 sentence, struck-through visually
- Reality short = 1 sentence, the truth
- Reality detail = 2–3 sentences with concrete reasoning

### §02 Approach (Three Layers)
- Exactly 3 layers
- Layer name: 1–3 words
- Layer description: 1 sentence
- Deep content: 3–4 H3 subsections, each with 1–2 paragraphs
- Tools/tech stack metadata: 6–8 rows

### §03 Included
- 4 checklist blocks (typically: technical / content / measurement / something-else)
- Each block has 6 items
- Item: 1–4 words
- Spec: 1–3 words, optionally mint-emphasized
- Promise block: 4 score tiles, mint numbers, mono labels

### §04 Process
- Exactly 4 steps
- Name: 1–2 words
- Time: format `// Vika 1–3` or `// Mánaðarlega`
- Description: 1–2 sentences

### §05 Related work
- 2 case studies (the most relevant for this service)
- Reference real V/IDs from the case studies catalogue

### §06 Engagement types
- Exactly 3 cards
- Middle card is featured (mint border, badge `// ALGENGAST` or `// VINSÆLAST`)
- Card name: 1–3 words
- EN subtitle: 1–3 words (e.g., `// Audit`, `// Setup`)
- Purpose: 1 sentence with **bold key phrase**
- Meta: time + deliverable
- Features: 5–8 items, each one short phrase
- CTA href: includes `?service=X-Y` query string

### §07 FAQ
- 7–8 questions
- Q: clear, specific, real (not invented to fill space)
- A: 1–3 sentences. Use `<strong>` for emphasis. Inline links allowed.

### Final CTA
- Eyebrow: short question or statement, leads with `Tilbúin í...`
- Headline: includes mint AND gold accents (dual-color emphasis pattern)
- Sub: format `// 30 mínútna samtal · ekkert tilboð án samtals`

---

## Voice cross-check

Before finalizing copy, run these greps from the repo root:

```bash
# Forbidden words (Icelandic)
grep -in "ódýr\|skapandi lausnir\|nútímalegt" docs/copy/services/*.md

# Forbidden words (English)
grep -in "leverage\|cutting-edge\|innovative\|passionate about\|cutting edge" docs/copy/services/*.md

# Em-dashes in IS sections (should be zero — em-dashes feel translated)
grep -in "—" docs/copy/services/*.md | grep -i "🇮🇸\|icelandic"

# Forbidden marketing phrases
grep -in "best-in-class\|robust\|robust solution\|world-class" docs/copy/services/*.md
```

If any of these return results, rewrite the offending copy.

---

## Status

| File | IS draft | Voice review | IS finalized (HMK) | EN draft | Voice review | EN finalized (native) |
|---|---|---|---|---|---|---|
| seo.md | ✅ | ✅ pragmatic | ☐ | ✅ | ✅ pragmatic | ☐ |
| vefhonnun.md | ✅ | ✅ pragmatic | ☐ | ✅ | ✅ pragmatic | ☐ |
| brand.md | ✅ | ✅ pragmatic | ☐ | ✅ | ✅ pragmatic | ☐ |
| cms.md | ✅ | ✅ pragmatic | ☐ | ✅ | ✅ pragmatic | ☐ |
| grafisk.md | ✅ | ✅ pragmatic | ☐ | ✅ | ✅ pragmatic | ☐ |
| vefumsjon.md | ✅ | ✅ pragmatic | ☐ | ✅ | ✅ pragmatic | ☐ |

**All 6 service copy files: IS + EN drafts complete + voice review pass complete (2026-04-28).**

Voice review pass found and fixed:
- 9 prose em-dashes in IS copy (Pattern 4 only — structural em-dashes in spec strips, layer descriptions, and process steps preserved per pragmatic interpretation of the rule). See `docs/decision-log.md` 2026-04-28 entry.
- 1 borderline `ódýrara` in grafisk.md myth quote (kept — strawman parody of wrong-thinker speaking)
- Trimmed seo.md descriptions (202→163 IS, 195→153 EN), brand.md titles (77→65 IS, 72→63 EN), and vefhonnun.md titles (75→68 IS, 75→58 EN) to fit Google snippet windows

Remaining steps:
1. Real numbers/clients in case study references (currently placeholders V/01–V/06)
2. Mark `IS finalized (HMK)` once HMK has reviewed the IS copy
3. Mark `EN finalized (native)` once EN copy has been read by a native English speaker

Update this table as copy progresses.
