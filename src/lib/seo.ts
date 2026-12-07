import type { Locale } from "@/types";
/** Canonical + hreflang alternates for a path like "/about". */
export const alternatesFor = (lang: Locale, path = "") => ({
  canonical: `/${lang}${path}`,
  languages: { en: `/en${path}`, id: `/id${path}`, "x-default": `/en${path}` },
});
