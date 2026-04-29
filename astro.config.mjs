// @ts-check
import { defineConfig } from "astro/config";
import sitemap, { ChangeFreqEnum } from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";

/**
 * ⚠️ LANGUAGE HIERARCHY — DO NOT CHANGE WITHOUT READING docs/language-policy.md
 *
 *   PRIMARY:    Icelandic (is) — served at root /
 *   SECONDARY:  English (en)   — served at /en/
 *
 *   defaultLocale must remain "is".
 *   prefixDefaultLocale must remain false (so IS is at /, not /is/).
 *
 *   Reversing this collapses the studio's positioning. Don't.
 */

export default defineConfig({
  site: "https://hmd.is",

  // ⚠️ Bilingual setup: Icelandic primary at root, English secondary at /en/
  // Full policy: docs/language-policy.md
  i18n: {
    defaultLocale: "is", // ← Icelandic is the default. Never change to "en".
    locales: ["is", "en"],
    routing: {
      prefixDefaultLocale: false, // IS at /, EN at /en/. Never set to true.
    },
  },

  integrations: [
    mdx(),
    sitemap({
      i18n: {
        defaultLocale: "is",
        locales: {
          is: "is-IS",
          en: "en-US",
        },
      },
      // Defaults — overridden per-route in `serialize` below.
      changefreq: ChangeFreqEnum.MONTHLY,
      priority: 0.5,
      lastmod: new Date(),
      // Per-route priority and changefreq.
      // Higher priority = higher SEO weight for this URL within the site's hierarchy.
      // Tiers (matches docs/language-policy.md §9 sitemap priority guidance):
      //   1.0 — IS homepage (canonical entry point)
      //   0.9 — IS service pages (highest commercial intent)
      //   0.8 — IS service hub, work hub, journal hub
      //   0.7 — EN homepage, EN service pages, project detail pages
      //   0.6 — EN hubs, post detail pages
      //   0.5 — Other (process, contact, studio, etc.)
      serialize(item) {
        const url = new URL(item.url);
        const path = url.pathname;
        const isEn = path.startsWith("/en/");

        // IS homepage — top priority, canonical entry point.
        if (path === "/") {
          item.priority = 1.0;
          item.changefreq = ChangeFreqEnum.WEEKLY;
          return item;
        }

        // EN homepage.
        if (path === "/en/") {
          item.priority = 0.7;
          item.changefreq = ChangeFreqEnum.WEEKLY;
          return item;
        }

        // Service pages — highest commercial intent. IS gets a tier above EN.
        // Matches both /thjonusta/{slug}/ and /en/services/{slug}/ but excludes the hubs.
        const isServiceDetailIs = /^\/thjonusta\/[^/]+\/$/.test(path);
        const isServiceDetailEn = /^\/en\/services\/[^/]+\/$/.test(path);
        if (isServiceDetailIs) {
          item.priority = 0.9;
          item.changefreq = ChangeFreqEnum.MONTHLY;
          return item;
        }
        if (isServiceDetailEn) {
          item.priority = 0.7;
          item.changefreq = ChangeFreqEnum.MONTHLY;
          return item;
        }

        // Hubs (services, work, journal) — high but below detail pages.
        const isHubIs = path === "/thjonusta/" || path === "/verkefni/" || path === "/skrif/";
        const isHubEn = path === "/en/services/" || path === "/en/work/" || path === "/en/journal/";
        if (isHubIs) {
          item.priority = 0.8;
          item.changefreq = ChangeFreqEnum.WEEKLY;
          return item;
        }
        if (isHubEn) {
          item.priority = 0.6;
          item.changefreq = ChangeFreqEnum.WEEKLY;
          return item;
        }

        // Project detail pages — IS slightly higher than EN.
        if (/^\/verkefni\/[^/]+\/$/.test(path)) {
          item.priority = 0.7;
          item.changefreq = ChangeFreqEnum.MONTHLY;
          return item;
        }
        if (/^\/en\/work\/[^/]+\/$/.test(path)) {
          item.priority = 0.6;
          item.changefreq = ChangeFreqEnum.MONTHLY;
          return item;
        }

        // Post detail pages — content gets crawled often.
        if (/^\/skrif\/[^/]+\/$/.test(path)) {
          item.priority = 0.7;
          item.changefreq = ChangeFreqEnum.MONTHLY;
          return item;
        }
        if (/^\/en\/journal\/[^/]+\/$/.test(path)) {
          item.priority = 0.6;
          item.changefreq = ChangeFreqEnum.MONTHLY;
          return item;
        }

        // Fall through — uses defaults set above (priority 0.5, monthly).
        // (Catches /stofa/, /samband/, /ferli/, /en/studio/, /en/contact/, /en/process/.)
        // EN gets a slight downward bump on these too.
        if (isEn) {
          item.priority = 0.4;
        }
        return item;
      },
    }),
  ],

  build: {
    inlineStylesheets: "auto",
    assets: "_assets",
  },

  vite: {
    css: {
      transformer: "lightningcss",
    },
    build: {
      cssMinify: "lightningcss",
    },
  },

  // Enable strict mode for better type safety
  experimental: {
    contentIntellisense: true,
  },

  // SEO and performance defaults
  prefetch: {
    prefetchAll: false,
    defaultStrategy: "viewport",
  },

  // Image optimization
  image: {
    domains: ["hmd.is"],
  },
});
