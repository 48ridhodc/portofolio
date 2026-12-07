import type { Metadata } from "next";
import { SelectedProjects } from "@/components/sections/SelectedProjects";
import { Marquee } from "@/components/animations/Marquee";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { getDict } from "@/i18n/dictionaries";
import { resolveLang } from "@/lib/lang";
import { alternatesFor } from "@/lib/seo";

type P = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const lang = await resolveLang(params);
  const t = getDict(lang).projects;
  return { title: t.pageTitle, description: t.metaDesc, alternates: alternatesFor(lang, "/projects") };
}

export default async function ProjectsPage({ params }: P) {
  const lang = await resolveLang(params);
  const t = getDict(lang);
  return (
    <>
      <section className="wrap pb-16 pt-16 md:pt-24">
        <p className="label text-lime">{t.projects.pageEyebrow}</p>
        <h1 className="display h-hero mt-6">{t.projects.pageTitle}<span className="text-lime">.</span></h1>
        <p className="mt-8 max-w-xl text-lg text-cream/70">{t.projects.pageIntro}</p>
      </section>
      <Marquee text={t.marquee.text} sr={t.marquee.sr} label={t.marquee.aria} />
      <SelectedProjects lang={lang} standalone />
      <ContactCTA lang={lang} />
    </>
  );
}
