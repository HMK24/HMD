# Prompt: Add new blog post

Use this prompt when publishing a new article in the content cluster.

**🇮🇸 LANGUAGE REMINDER:** Icelandic is the primary language. Most blog posts should be written in Icelandic first. Only EN-first if the article is explicitly targeting foreign audiences (rare). See `docs/language-policy.md`.

---

## Context (paste at start of session)

I want to publish a new blog post.

**Before starting, read:**
1. `CLAUDE.md`
2. `docs/language-policy.md`
3. `docs/copy-voice.md`
4. `docs/seo-keyword-map.md` — confirm this article is on the calendar in section 06

**Article details (fill in):**
- Cluster: [01 Web / 02 SEO / 03 Brand / 04 CMS / 05 Graphic / 06 Care]
- Article ID: [e.g. C02-03]
- Primary language: [IS (default) / EN (only if explicitly targeting foreign audience)]
- Title (IS): [Headline]
- Title (EN): [Headline if EN version published simultaneously]
- Target keyword: [primary keyword]
- Word count target: [e.g. 2,500]
- Author: [HMK / KJK]

**Rules:**
- **Default to writing in Icelandic first.** Only write EN-first if the article is explicitly targeting foreign audiences (e.g., "Entering the Icelandic market" piece for international companies). Most articles are IS-first.
- Follow the voice rules in `docs/copy-voice.md` strictly. No marketing-speak.
- Title structure: clear, specific, includes target keyword naturally
- Article must include: H1 (target keyword in first 60 chars), 4-6 H2 subheadings, internal links to pillar page + 2 sibling articles in the same cluster, 1-2 internal links to relevant service page, OG image (generate one), `Article` schema in head
- Length: hit the word count ±15%. Cornerstone articles are 3000+ words minimum.
- Bilingual: write in the natural primary language for the topic, then localize to the other (don't translate literally)

**Workflow:**
1. Outline first. Headings only. Show me before writing prose.
2. Write the article in `docs/copy/blog/[slug].md` (this is where copy lives) — primary language only at this step
3. Localize to the other language in `docs/copy/blog/[slug].en.md` or `[slug].is.md`
4. Reference image needs as `[IMAGE: brief description]` placeholders — I'll source them
5. Verify all internal links resolve to real pages
6. Add to `src/content/posts/` if using Astro content collections — both IS and EN versions
7. Run Lighthouse on the rendered page — must hit 95+
8. Update the calendar in `docs/seo-keyword-map.md` to mark as published (both languages)

**Deliverable:**
- One PR with the article in BOTH languages + any new internal links it requires
- Description includes: word count (each language), internal links added, OG image status (generated or pending), Search Console submission status (after publish)
