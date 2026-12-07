import { getProjects } from "@/data/projects";
import { getDict } from "@/i18n/dictionaries";
import type { Locale } from "@/types";
import { getProjectAssets } from "@/lib/assets";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { ArrowLink } from "@/components/ui/ArrowLink";

// Each project gets its own footprint in a 12-column grid → asymmetric, non-repetitive.
const layout = [
  { cls: "lg:col-span-8", aspect: "aspect-[16/10]" },
  { cls: "lg:col-span-4 lg:mt-40", aspect: "aspect-[4/5]" },
  { cls: "lg:col-span-5 lg:col-start-2", aspect: "aspect-[4/5]" },
  { cls: "lg:col-span-6 lg:col-start-7 lg:mt-28", aspect: "aspect-[16/10]" },
];

export function SelectedProjects({ lang, standalone = false }: { lang: Locale; standalone?: boolean }) {
  const t = getDict(lang);
  const projects = getProjects(lang);
  return (
    <section id="projects" className="on-cream bg-cream py-24 text-ink md:py-36">
      <div className="wrap">
        <SectionHead index="01" label={standalone ? t.projects.all : t.projects.selected} title={<>{t.projects.title} <span className="serif">{t.projects.accent}</span></>} />
        <div className="grid gap-x-8 gap-y-20 lg:grid-cols-12">
          {projects.map((p, i) => (
            <Reveal key={p.slug} className={layout[i].cls}>
              <ProjectCard lang={lang} viewLabel={t.common.viewProject} techLabel={t.common.technologies} project={p} cover={getProjectAssets(p).cover} aspect={layout[i].aspect} priority={i === 0} />
            </Reveal>
          ))}
        </div>
        {!standalone && <div className="mt-20 flex justify-end"><ArrowLink href="/projects" lang={lang} variant="text">{t.common.allProjects}</ArrowLink></div>}
      </div>
    </section>
  );
}
