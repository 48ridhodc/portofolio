import Image from "next/image";
import { getProfile } from "@/data/profile";
import { getDict } from "@/i18n/dictionaries";
import type { Locale } from "@/types";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { ArrowLink } from "@/components/ui/ArrowLink";

export function AboutPreview({ lang }: { lang: Locale }) {
  const profile = getProfile(lang);
  const t = getDict(lang).about;
  return (
    <section className="py-24 md:py-36">
      <div className="wrap">
        <SectionHead index="02" label={t.label} title={<>{t.previewTitle} <span className="serif text-lime">{t.previewAccent}</span></>} />
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <div className="relative aspect-[3/4] overflow-hidden bg-[#1b1b1b]">
              <Image src={profile.photos.formal} alt={t.altFull.replace("{name}", profile.name)} fill sizes="(min-width:1024px) 30vw, 90vw" className="object-cover object-top" />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
            <p className="serif text-[clamp(1.6rem,3vw,2.6rem)] leading-[1.2]">{profile.bioShort}</p>
            <ul className="mt-12 grid gap-px bg-cream/15 sm:grid-cols-3">
              {profile.principles.map((p) => (
                <li key={p.title} className="bg-ink py-6 sm:pr-6">
                  <h3 className="display text-2xl">{p.title}</h3>
                  <p className="mt-3 text-sm text-cream/65">{p.text}</p>
                </li>
              ))}
            </ul>
            <p className="label mt-10 text-cream/50">{t.interests}</p>
            <p className="mt-2 font-display text-lg">{profile.interests.join(" / ")}</p>
            <div className="mt-10"><ArrowLink href="/about" lang={lang}>{t.cta}</ArrowLink></div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
