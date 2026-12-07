import { headers } from "next/headers";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { getDict } from "@/i18n/dictionaries";
import { isLocale } from "@/i18n/config";

export default async function NotFound() {
  const seg = ((await headers()).get("x-pathname") ?? "").split("/")[1] ?? "";
  const lang = isLocale(seg) ? seg : "en";
  const t = getDict(lang).common;
  return (
    <section className="wrap py-40"><p className="label text-lime">404</p><h1 className="display h-xl mt-4">{t.notFound}</h1><div className="mt-10"><ArrowLink href="/" lang={lang}>{t.backHome}</ArrowLink></div></section>
  );
}
