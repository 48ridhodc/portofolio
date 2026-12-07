import type { Locale } from "@/types";
export const locales: Locale[] = ["en", "id"];
export const defaultLocale: Locale = "en";
export const isLocale = (v: string): v is Locale => (locales as string[]).includes(v);
/** Prefix an internal path with the locale: ("id", "/about") → "/id/about" */
export const localeHref = (lang: Locale, href: string) => `/${lang}${href === "/" ? "" : href}`;
