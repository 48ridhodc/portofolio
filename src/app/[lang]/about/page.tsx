import type { Metadata } from "next";
import Image from "next/image";
import { getProfile } from "@/data/profile";
import { getDict } from "@/i18n/dictionaries";
import { resolveLang } from "@/lib/lang";
import { alternatesFor } from "@/lib/seo";
import { Reveal } from "@/components/animations/Reveal";
import { Skills } from "@/components/sections/Skills";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { ArrowLink } from "@/components/ui/ArrowLink";

type P = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const lang = await resolveLang(params);
  return { title: getDict(lang).about.label, description: getProfile(lang).bioShort, alternates: alternatesFor(lang, "/about") };
}

const Photo = ({ src, alt, className }: { src: string; alt: string; className: string }) => (
  <div className={`relative overflow-hidden bg-[#1b1b1b] ${className}`}><Image src={src} alt={alt} fill sizes="(min-width:1024px) 30vw, 90vw" className="object-cover object-top" /></div>
);

export default async function AboutPage({ params }: P) {
  const lang = await resolveLang(params);
  const t = getDict(lang).about;
  const profile = getProfile(lang);
  return (
    <>
      <section className="wrap grid gap-12 pb-24 pt-16 md:pt-24 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="label text-lime">{t.eyebrow}</p>
          <h1 className="display h-xl mt-6">{profile.name}<span className="text-lime">.</span></h1>
          <p className="serif mt-10 text-[clamp(1.4rem,2.3vw,2rem)] leading-snug text-cream/90">{profile.bio}</p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            {profile.resumeUrl && <ArrowLink href={profile.resumeUrl} download={profile.resumeUrl.split("/").pop()}>{t.resume}</ArrowLink>}
            <ArrowLink href="/contact" lang={lang} variant="outline">{t.touch}</ArrowLink>
          </div>
        </div>
        <Photo src={profile.photos.formal} alt={t.altFormal.replace("{name}", profile.name)} className="aspect-[3/4] lg:col-span-4 lg:col-start-9" />
      </section>

      <section className="wrap pb-24">
        <div className="grid items-start gap-5 md:grid-cols-12">
          <Reveal className="md:col-span-5"><Photo src={profile.photos.graduation} alt={t.altGrad} className="aspect-[4/5]" /></Reveal>
          <Reveal delay={0.1} className="md:col-span-4 md:mt-24"><Photo src={profile.photos.showcase} alt={t.altShow} className="aspect-[4/5]" /></Reveal>
          <Reveal delay={0.2} className="md:col-span-3 md:mt-48"><Photo src={profile.photos.stairs} alt={t.altStairs} className="aspect-[3/5]" /></Reveal>
        </div>
      </section>

      <section className="wrap grid gap-10 border-t border-cream/15 py-24 md:grid-cols-12">
        <h2 className="label text-cream/50 md:col-span-3">{t.philosophy}</h2>
        <ul className="grid gap-px md:col-span-9 md:grid-cols-3">
          {profile.principles.map((p) => (
            <li key={p.title} className="border-t border-cream/15 py-6 md:pr-8"><h3 className="display text-3xl">{p.title}</h3><p className="mt-3 text-cream/65">{p.text}</p></li>
          ))}
        </ul>
      </section>

      <section className="wrap grid gap-10 border-t border-cream/15 py-24 md:grid-cols-12">
        <h2 className="label text-cream/50 md:col-span-3">{t.technical}</h2>
        <ul className="md:col-span-9">{profile.interests.map((x) => <li key={x} className="display border-b border-cream/15 py-4 text-[clamp(1.8rem,4vw,3.4rem)]">{x}</li>)}</ul>
      </section>

      <section className="wrap border-t border-cream/15 py-24">
        <h2 className="label mb-10 text-cream/50">{t.background}</h2>
        <ol>
          {profile.timeline.map((x) => (
            <Reveal as="li" key={x.title} className="grid gap-2 border-b border-cream/15 py-7 md:grid-cols-12 md:gap-8">
              <span className="label text-lime md:col-span-2">{x.kind}</span>
              <span className="display text-2xl md:col-span-5 md:text-3xl">{x.title}</span>
              <span className="text-cream/65 md:col-span-3">{x.place}</span>
              <span className="label text-cream/50 md:col-span-2 md:text-right">{x.note}</span>
            </Reveal>
          ))}
        </ol>
      </section>

      <Skills lang={lang} index="05" />
      <ContactCTA lang={lang} />
    </>
  );
}
