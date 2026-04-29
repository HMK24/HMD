// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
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
      changefreq: "weekly",
      priority: 0.7,
      lastmod: new Date(),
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
