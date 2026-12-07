import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/animations/Marquee";
import { SelectedProjects } from "@/components/sections/SelectedProjects";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { Skills } from "@/components/sections/Skills";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { getProfile } from "@/data/profile";
import { getDict } from "@/i18n/dictionaries";
import { resolveLang } from "@/lib/lang";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const lang = await resolveLang(params);
  const t = getDict(lang);
  const p = getProfile(lang);
  return (
    <>
      <Hero lang={lang} t={t.hero} profile={{ name: p.name, title: p.title, location: p.location, availability: t.common.availability, portrait: p.photos.portrait }} />
      <Marquee text={t.marquee.text} sr={t.marquee.sr} label={t.marquee.aria} />
      <SelectedProjects lang={lang} />
      <AboutPreview lang={lang} />
      <Skills lang={lang} />
      <ContactCTA lang={lang} />
    </>
  );
}
