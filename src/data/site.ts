/**
 * Site-wide configuration.
 * Single source of truth for site metadata, navigation, and service catalogue.
 * Edit here, and it propagates to nav, footer, schema, sitemap.
 *
 * ⚠️ LANGUAGE HIERARCHY:
 *   Primary:   Icelandic (is)  — root URLs
 *   Secondary: English (en)    — /en/ URLs
 *   Full policy: docs/language-policy.md
 *
 *   In every data structure below: IS comes first, EN second.
 *   When adding new content: write IS values first.
 */

export const SITE = {
  name: "HMD",
  fullName: "HMD — Haukur Már Design",
  tagline: "Stafræn smíði fyrir alvöru verkefni", // ← Icelandic primary
  taglineEn: "Digital craft for real projects",   // ← English secondary
  url: "https://hmd.is",
  email: "hello@hmd.is",
  phone: "+354", // TODO: real number
  location: {
    city: "Reykjavík",
    country: "Iceland",
    countryCode: "IS",
    coords: { lat: 64.1466, lng: -21.9426 },
  },
  social: {
    linkedin: "#", // TODO: real URLs
    instagram: "#",
  },
} as const;

/**
 * Languages. Order matters here — `is` always comes first.
 * If you find yourself inverting this order, read docs/language-policy.md.
 */
export const LANGUAGES = {
  is: { code: "is", label: "ÍS", localeOg: "is_IS", htmlLang: "is", isPrimary: true },
  en: { code: "en", label: "EN", localeOg: "en_US", htmlLang: "en", isPrimary: false },
} as const;

export type Language = keyof typeof LANGUAGES;

/**
 * The default language for the site. Always Icelandic.
 * If a function or component receives an ambiguous language signal, it should
 * fall back to this value — never to English.
 */
export const DEFAULT_LANGUAGE: Language = "is";

/**
 * Services catalogue. Used for nav, footer, service hub page,
 * other-services grid on each service page.
 */
export const SERVICES = [
  {
    id: "S/01",
    slug: "vefhonnun",
    slugEn: "web-design",
    name: "Vefhönnun",
    nameEn: "Web design",
    short: "Web design",
  },
  {
    id: "S/02",
    slug: "seo",
    slugEn: "seo",
    name: "Leitarvélabestun",
    nameEn: "SEO",
    short: "SEO",
  },
  {
    id: "S/03",
    slug: "brand",
    slugEn: "brand",
    name: "Merkjasköpun",
    nameEn: "Brand identity",
    short: "Brand",
  },
  {
    id: "S/04",
    slug: "cms",
    slugEn: "cms",
    name: "Sérsniðin kerfi",
    nameEn: "Custom CMS",
    short: "CMS",
  },
  {
    id: "S/05",
    slug: "grafisk",
    slugEn: "graphic",
    name: "Grafísk hönnun",
    nameEn: "Graphic design",
    short: "Graphic",
  },
  {
    id: "S/06",
    slug: "vefumsjon",
    slugEn: "care",
    name: "Vefumsjón",
    nameEn: "Website care",
    short: "Care",
  },
] as const;

export type Service = (typeof SERVICES)[number];

/**
 * Top navigation structure. IS labels first, EN translations.
 * Use the helper getNavItems() in components for the right language.
 */
export const NAV_ITEMS = [
  { is: "Verkefni", en: "Work", path: "verkefni", pathEn: "work" },
  { is: "Þjónusta", en: "Services", path: "thjonusta", pathEn: "services" },
  { is: "Ferli", en: "Process", path: "ferli", pathEn: "process" },
  { is: "Stofa", en: "Studio", path: "stofa", pathEn: "studio" },
  { is: "Samband", en: "Contact", path: "samband", pathEn: "contact" },
] as const;

/**
 * Helper: build a localized URL for a path.
 * IS root: /thjonusta/seo/
 * EN prefixed: /en/services/seo/
 */
export function localizedPath(lang: Language, path: string): string {
  if (lang === "is") return `/${path}/`.replace(/\/+/g, "/");
  return `/en/${path}/`.replace(/\/+/g, "/");
}

/**
 * Helper: get nav items for a given language.
 */
export function getNavItems(lang: Language) {
  return NAV_ITEMS.map((item) => ({
    label: lang === "is" ? item.is : item.en,
    href: localizedPath(lang, lang === "is" ? item.path : item.pathEn),
  }));
}

/**
 * Helper: get service link for a given language and service slug.
 */
export function getServicePath(lang: Language, service: Service): string {
  const subpath = lang === "is" ? "thjonusta" : "services";
  const slug = lang === "is" ? service.slug : service.slugEn;
  return `/${lang === "is" ? "" : "en/"}${subpath}/${slug}/`;
}
