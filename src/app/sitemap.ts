import type { MetadataRoute } from "next";
import { projectSlugs } from "@/data/projects";
import { locales } from "@/i18n/config";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/projects", "/contact", ...projectSlugs.map((s) => `/projects/${s}`)];
  return paths.flatMap((p) => locales.map((l) => ({
    url: `${siteUrl}/${l}${p}`,
    alternates: { languages: Object.fromEntries(locales.map((x) => [x, `${siteUrl}/${x}${p}`])) },
  })));
}
