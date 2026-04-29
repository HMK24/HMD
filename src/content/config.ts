import { defineCollection, z } from "astro:content";

/**
 * Content collections schema.
 *
 * 🇮🇸 LANGUAGE HIERARCHY (see docs/language-policy.md):
 *   Every field with localizable text uses a `{ is, en }` shape.
 *   IS is the primary locale and the field's first key. EN is the secondary localization.
 *
 *   Body content (MDX after frontmatter) is shared across both locales for now.
 *   If a project ever needs IS-only or EN-only body sections, split into per-locale
 *   files (`{slug}.is.mdx` + `{slug}.en.mdx`) — flagged in the decision log when this happens.
 */

// Shape: bilingual text field. `is` is required, `en` is required. Both must be filled.
// If you need a "fallback" pattern later, change `en` to `.optional()` here.
const Bilingual = z.object({
  is: z.string().min(1, "Icelandic copy is required (IS is the primary locale)"),
  en: z.string().min(1, "English copy is required for bilingual parity"),
});

// Service slugs (IS) from src/data/site.ts SERVICES catalogue.
// If a new service is added there, add it here too — keep them in sync.
const ServiceSlug = z.enum([
  "vefhonnun",
  "seo",
  "brand",
  "cms",
  "grafisk",
  "vefumsjon",
]);

// Thumbnail style variants — must match a CSS class in the homepage / service pages.
// Existing variants: see src/pages/index.astro (thumb-fintech, thumb-brewery, etc.).
// To add a new variant: add the class in CSS, add the value here, document in
// docs/component-patterns.md §15 (Related Case Card).
const ThumbVariant = z.enum([
  "thumb-fintech",
  "thumb-brewery",
  "thumb-tourism",
  "thumb-arch",
]);

// Spec strip row — used in case study hero, mirroring the SpecStrip component shape.
const Spec = z.object({
  label: z.string(), // e.g. "// CLIENT" or "// LIGHTHOUSE"
  value: z.string(), // e.g. "Norðurljós Capital" or "100 / 100 / 100 / 100"
});

const projects = defineCollection({
  type: "content", // MDX bodies allowed
  schema: ({ image }) =>
    z.object({
      // === Identity ===
      // Note: `slug` is reserved by Astro for filename-derived slug generation.
      // Don't add it to the schema — access via `entry.slug` (not `entry.data.slug`).
      id: z.string().regex(/^V\/\d{2}$/, "Project ID must match V/NN format (e.g. V/01)"),
      client: z.string(),
      year: z.union([
        z.number().int().min(2000).max(2100),
        z.string().regex(/^\d{4}(–\d{4})?$/, "Year must be 'YYYY' or 'YYYY–YYYY' for multi-year"),
      ]),
      placeholder: z.boolean().default(false),

      // === Bilingual content ===
      title: Bilingual,         // "Norðurljós Capital — Vefur frá grunni" / EN equivalent
      summary: Bilingual,       // 1–2 sentences, used on case-grid cards and OG description
      challenge: Bilingual,     // What problem the client came in with (1 paragraph)
      approach: Bilingual,      // How HMD addressed it (1 paragraph)
      outcome: Bilingual,       // Concrete results (1 paragraph; numbers preferred)

      // === Catalogue refs ===
      services: z
        .array(ServiceSlug)
        .min(1, "At least one service slug is required"),
      thumbnailVariant: ThumbVariant,

      // === Hero spec strip (5 items, mirroring SpecStrip on service pages) ===
      specs: z.array(Spec).length(5, "Spec strip must contain exactly 5 rows"),

      // === Gallery + navigation ===
      // image() from astro:assets — returns a typed ImageMetadata when filled.
      // Optional because placeholder projects have no real assets yet.
      heroImage: image().optional(),
      gallery: z.array(image()).default([]),
      nextProject: z.string().optional(), // slug of the project shown in the "Next" link

      // === Meta ===
      ogImage: z.string().optional(), // path under /public/og/ (e.g. /og/nordurljos.jpg)
    }),
});

/**
 * Posts collection — blog / journal entries.
 *
 * Bilingual model differs from `projects`:
 *   - Each post is single-locale (declared via `lang`).
 *   - Posts can exist in only one language (no required EN parity).
 *   - When a post DOES have a sibling in the other locale, link them via `crossLink`
 *     (the slug of the matching post). Hreflang on the rendered page reads this.
 *
 * IS posts live at /skrif/{slug}/, EN posts at /en/journal/{slug}/. Slug is
 * filename-derived (`hvad-kostar-vefsida-2026.mdx` → slug `hvad-kostar-vefsida-2026`).
 *
 * Body content is MDX so posts can embed inline components (callouts, tables,
 * service-page cross-references) where useful.
 */

const Author = z.enum(["HMK", "KJK"]);

const posts = defineCollection({
  type: "content",
  schema: ({ image }) =>
    z.object({
      // === Locale ===
      // The locale this specific post is authored in. Drives URL prefix and <html lang>.
      lang: z.enum(["is", "en"]),

      // === Identity ===
      title: z.string(),
      // Slug is filename-derived (Astro reserves `slug`); access via entry.slug.
      // If you need a URL slug different from the filename, rename the file.

      // === Authorship & dates ===
      author: Author,
      publishDate: z.coerce.date(),
      // Optional. Set when a post is materially revised post-publish.
      updatedDate: z.coerce.date().optional(),

      // === Content meta ===
      excerpt: z
        .string()
        .min(40, "Excerpt should be 40+ chars (used as OG description and card preview)")
        .max(220, "Excerpt should be ≤220 chars to fit OG description limits"),
      heroImage: image().optional(),
      tags: z
        .array(z.string().min(1))
        .min(1, "At least one tag is required for index/filter pages"),
      // Keywords for SEO — informs <meta name="keywords"> + internal search.
      // Distinct from `tags`: tags are public-facing, keywords are SEO-only.
      keywords: z.array(z.string().min(1)).default([]),

      // === Reading time ===
      // Manual today (in minutes). Future: auto-compute via a remark plugin.
      // Set to a sensible estimate matching the keyword-map word counts:
      //   ~250 wpm for IS, ~265 wpm for EN. 2,500 words ≈ 10 min.
      readingTime: z.number().int().positive(),

      // === Cross-locale link ===
      // If a sibling post exists in the other locale, point to its slug here.
      // Used to emit hreflang on the rendered post. Leave undefined for single-locale posts.
      crossLink: z.string().optional(),

      // === Status flags ===
      // `placeholder: true` marks scaffolds with skeletal content not ready to publish.
      // Filter these out of public indexes via `getCollection("posts", ({ data }) => !data.placeholder)`.
      placeholder: z.boolean().default(false),
      // `draft: true` is for posts in active editing — also filterable.
      draft: z.boolean().default(false),

      // === Optional taxonomy ===
      // Cluster ID from docs/seo-keyword-map.md (e.g. "C01-01"). Optional but useful
      // for tracking which articles ship vs. remain on the calendar.
      clusterId: z.string().regex(/^C\d{2}-\d{2}$/).optional(),
      // Service slug from src/data/site.ts SERVICES catalogue. Optional — links the
      // post to a parent service for sidebar / "related to this service" patterns.
      service: ServiceSlug.optional(),
    }),
});

export const collections = {
  projects,
  posts,
};
