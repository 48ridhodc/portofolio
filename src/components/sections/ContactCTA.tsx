import { getProfile } from "@/data/profile";
import { getDict } from "@/i18n/dictionaries";
import type { Locale } from "@/types";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Reveal } from "@/components/animations/Reveal";

export function ContactCTA({ lang }: { lang: Locale }) {
  const profile = getProfile(lang);
  const t = getDict(lang).cta;
  return (
    <section className="on-cream bg-lime py-28 text-ink md:py-44">
      <Reveal className="wrap">
        <p className="label mb-6">{t.label}</p>
        <h2 className="display h-hero max-w-6xl">{t.title} <span className="serif">{t.accent}</span></h2>
        <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5">
          <ArrowLink href="/contact" lang={lang} className="!bg-ink !text-cream hover:!bg-cream hover:!text-ink">{t.button}</ArrowLink>
          <a href={`mailto:${profile.email}`} className="font-display underline underline-offset-[6px]">{profile.email}</a>
          {profile.socials.map((s) => <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="font-display underline underline-offset-[6px]">{s.label}</a>)}
        </div>
      </Reveal>
    </section>
  );
}
