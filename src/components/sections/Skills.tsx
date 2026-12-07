import { getSkills } from "@/data/skills";
import { getDict } from "@/i18n/dictionaries";
import type { Locale } from "@/types";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";

export function Skills({ lang, index = "03" }: { lang: Locale; index?: string }) {
  const skills = getSkills(lang);
  const t = getDict(lang).skills;
  return (
    <section className="on-cream bg-cream py-24 text-ink md:py-36">
      <div className="wrap">
        <SectionHead index={index} label={t.label} title={<>{t.title} <span className="serif">{t.accent}</span></>} />
        <div className="border-t border-ink">
          {skills.map((g, i) => (
            <Reveal key={g.title} className="grid gap-4 border-b border-ink py-8 md:grid-cols-12 md:gap-8 md:py-10">
              <p className="label md:col-span-1">0{i + 1}</p>
              <h3 className="display text-2xl md:col-span-4 md:text-3xl">{g.title}</h3>
              {g.items.length ? (
                <ul className="flex flex-wrap gap-x-3 gap-y-1 md:col-span-7">
                  {g.items.map((it, j) => (
                    <li key={it} className="serif text-[clamp(1.5rem,2.6vw,2.2rem)] leading-tight">{it}{j < g.items.length - 1 && <span aria-hidden className="ml-3 not-italic opacity-30">/</span>}</li>
                  ))}
                </ul>
              ) : <p className="label opacity-50 md:col-span-7">{t.todo}</p>}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
