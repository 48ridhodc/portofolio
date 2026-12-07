import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getProject, getProjects, projectSlugs } from "@/data/projects";
import { getProjectAssets } from "@/lib/assets";
import { canEmbed } from "@/lib/embed";
import { getDict } from "@/i18n/dictionaries";
import { localeHref, locales } from "@/i18n/config";
import { resolveLang } from "@/lib/lang";
import { alternatesFor } from "@/lib/seo";
import { MediaImage } from "@/components/ui/MediaImage";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Reveal } from "@/components/animations/Reveal";
import { BrowserMockup } from "@/components/projects/BrowserMockup";
import { DriveDiagrams } from "@/components/projects/DriveDiagrams";
import { parseDrive } from "@/lib/drive";
import { DiagramViewer } from "@/components/projects/DiagramViewer";
import { DeviceFrame } from "@/components/projects/DeviceFrame";
import { ProjectGallery } from "@/components/projects/ProjectGallery";

type Params = { params: Promise<{ lang: string; slug: string }> };
export const generateStaticParams = () => locales.flatMap((lang) => projectSlugs.map((slug) => ({ lang, slug })));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const lang = await resolveLang(params);
  const p = getProject(lang, (await params).slug);
  if (!p) return {};
  const cover = getProjectAssets(p).cover;
  return { title: p.title, description: p.description, alternates: alternatesFor(lang, `/projects/${p.slug}`), openGraph: { title: p.title, description: p.description, images: [cover ?? "/og.jpg"] } };
}

export default async function ProjectPage({ params }: Params) {
  const lang = await resolveLang(params);
  const t = getDict(lang);
  const pt = t.project;
  const project = getProject(lang, (await params).slug);
  if (!project) notFound();
  const projects = getProjects(lang);
  const a = getProjectAssets(project);
  const i = projects.findIndex((p) => p.slug === project.slug);
  const prev = projects[(i + projects.length - 1) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const iframeUrl = (await canEmbed(project.liveUrl)) ? project.liveUrl : undefined;
  const dev = process.env.NODE_ENV !== "production";
  const drive = parseDrive(project.diagramsUrl);
  const NAMES = (pt.diagramNames as Record<string, string>);
  const meta: [string, string][] = [[pt.year, project.year], [pt.role, project.role], [pt.category, project.category], [pt.stack, project.technologies.join(", ")]];

  return (
    <article>
      <header className="wrap pb-14 pt-14 md:pt-20">
        <Link href={localeHref(lang, "/projects")} className="label inline-flex items-center gap-2 text-cream/60 hover:text-lime"><ArrowLeft size={14} aria-hidden />{pt.back}</Link>
        <p className="label mt-10 text-lime">{project.number} — {project.category}</p>
        <h1 className="display h-xl mt-4 max-w-5xl">{project.title}</h1>
        <p className="serif mt-8 max-w-2xl text-[clamp(1.5rem,2.6vw,2.2rem)] leading-snug text-cream/85">{project.description}</p>
        <p className="label mt-8 max-w-2xl text-cream/50">{pt.localNote}</p>
        {(project.liveUrl || project.githubUrl) && (
          <div className="mt-8 flex flex-wrap gap-3">
            {project.liveUrl && <ArrowLink href={project.liveUrl} external>{pt.live}</ArrowLink>}
            {project.githubUrl && <ArrowLink href={project.githubUrl} external variant="outline">{pt.github}</ArrowLink>}
          </div>
        )}
      </header>

      <div className="wrap">
        <div className="relative overflow-hidden" style={{ background: project.tone.bg, aspectRatio: a.cover && a.sizes[a.cover] ? Math.min(2, Math.max(1.45, a.sizes[a.cover].w / a.sizes[a.cover].h)) : 1.6 }}>
          <MediaImage src={a.cover} alt={`${project.title} — ${pt.altMain}`} tone={project.tone} number={project.number} hint="cover.webp" priority sizes="100vw" position="top" />
        </div>
        <dl className="grid grid-cols-2 gap-6 border-b border-cream/15 py-8 md:grid-cols-4">
          {meta.map(([k, v]) => <div key={k}><dt className="label text-cream/45">{k}</dt><dd className="mt-1 font-display">{v}</dd></div>)}
        </dl>
      </div>

      <section className="wrap grid gap-10 py-20 md:grid-cols-12 md:py-28">
        <h2 className="label text-cream/50 md:col-span-3">{pt.overview}</h2>
        <div className="md:col-span-8">
          <p className="prose-ed">{project.overview ?? project.description}</p>
          {dev && !project.overview && <p className="label mt-6 text-coral">Dev note: add `overview` in data/projects.ts</p>}
        </div>
      </section>

      {(project.features?.length || project.userRoles?.length) && (
        <section className="wrap grid gap-10 border-t border-cream/15 py-20 md:grid-cols-12">
          <h2 className="label text-cream/50 md:col-span-3">{pt.features}</h2>
          <div className="grid gap-12 md:col-span-8 md:grid-cols-2">
            <ul>{project.features?.map((f, n) => <li key={f} className="flex gap-4 border-b border-cream/10 py-4"><span className="label pt-1 text-lime">0{n + 1}</span><span>{f}</span></li>)}</ul>
            <div>
              <h3 className="label text-cream/50">{pt.roles}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">{project.userRoles?.map((r) => <li key={r} className="display border border-cream/30 px-4 py-2 text-xl">{r}</li>)}</ul>
            </div>
          </div>
        </section>
      )}

      <section className="wrap grid gap-10 border-t border-cream/15 py-20 md:grid-cols-12">
        <h2 className="label text-cream/50 md:col-span-3">{pt.process}</h2>
        <div className="md:col-span-8">
          {project.process?.length ? (
            <ol className="space-y-5">{project.process.map((s, n) => <li key={s} className="flex gap-5 border-b border-cream/10 pb-5"><span className="label text-lime">0{n + 1}</span><span>{s}</span></li>)}</ol>
          ) : dev ? <p className="label text-coral">Dev note: add `process` steps (en + id) in data/projects.ts — shows a short notice in production until filled.</p> : <p className="text-cream/60">{pt.processSoon}</p>}
          {project.problem && <><h3 className="label mt-12 text-cream/50">{pt.problem}</h3><p className="prose-ed mt-3">{project.problem}</p></>}
          {project.solution && <><h3 className="label mt-10 text-cream/50">{pt.solution}</h3><p className="prose-ed mt-3">{project.solution}</p></>}
          {project.results?.length ? <><h3 className="label mt-10 text-cream/50">{pt.results}</h3><ul className="prose-ed mt-3">{project.results.map((r) => <li key={r}>{r}</li>)}</ul></> : null}
        </div>
      </section>

      <section className="wrap grid gap-10 border-t border-cream/15 py-20 md:grid-cols-12">
        <h2 className="label text-cream/50 md:col-span-3">{pt.technologies}</h2>
        <ul className="flex flex-wrap gap-3 md:col-span-8">
          {project.technologies.map((x) => <li key={x} className="display border border-cream/30 px-5 py-3 text-2xl">{x}</li>)}
        </ul>
      </section>

      {(project.deliverables?.length || a.diagrams.length > 0 || drive) && (
        <section className="wrap grid gap-10 border-t border-cream/15 py-20 md:grid-cols-12">
          <div className="md:col-span-3">
            <h2 className="label text-cream/50">{pt.design}</h2>
            <p className="mt-3 text-sm text-cream/55">{pt.designIntro}</p>
          </div>
          <div className="md:col-span-9">
            {project.deliverables?.length ? (
              <ul aria-label={pt.deliverables} className="flex flex-wrap gap-2">
                {project.deliverables.map((d) => <li key={d} className="label border border-cream/20 px-3 py-2 text-cream/70">{d}</li>)}
              </ul>
            ) : null}
            {drive && <div className="mt-8"><DriveDiagrams url={drive.url} folderId={drive.folderId} title={project.title} t={pt} /></div>}
            {a.diagrams.length > 0 ? (
              <div className="mt-10">
                <DiagramViewer t={pt} title={project.title} items={a.diagrams.map((d) => ({ src: d.src, size: a.sizes[d.src], label: (NAMES[d.key] ?? d.key) + (d.suffix ? " — " + d.suffix : "") }))} />
              </div>
            ) : dev && !drive ? <p className="label mt-8 text-coral">Dev note: add `diagramsUrl` (Google Drive folder) in data/projects.ts, or diagram images to public/images/projects/{project.assetDir}/diagrams/ (use-case.webp, activity.webp, sequence.webp, class.webp, erd.webp, erd-to-lrs.webp, lrs.webp)</p> : null}
          </div>
        </section>
      )}

      <section className="on-cream bg-cream py-20 text-ink md:py-28">
        <div className="wrap">
          <h2 className="display h-lg mb-12">{pt.previewTitle} <span className="serif">{pt.previewAccent}</span></h2>
          <BrowserMockup t={t.mockup} title={project.title} assets={a} tone={project.tone} number={project.number} liveUrl={project.liveUrl} iframeUrl={iframeUrl} />
        </div>
      </section>

      <section className="wrap py-20 md:py-28">
        <h2 className="display h-lg mb-12">{pt.dmTitle} <span className="serif text-lime">{pt.dmAnd}</span> {pt.dmEnd}</h2>
        <Reveal className="grid items-start gap-8 md:grid-cols-12">
          <div className="md:col-span-8"><DeviceFrame kind="desktop" src={a.desktop} size={a.desktop ? a.sizes[a.desktop] : undefined} alt={`${project.title} — ${pt.altDesktop}`} address={t.mockup.shotPreview} scrollLabel={t.mockup.scroll} tone={project.tone} number={project.number} hint="desktop.webp" /></div>
          <div className="mx-auto w-3/5 min-w-[200px] md:col-span-4 md:w-full"><DeviceFrame kind="mobile" src={a.mobile} size={a.mobile ? a.sizes[a.mobile] : undefined} alt={`${project.title} — ${pt.altMobile}`} address={t.mockup.shotPreview} scrollLabel={t.mockup.scroll} tone={project.tone} number={project.number} hint="mobile.webp" /></div>
        </Reveal>
      </section>

      <section className="wrap pb-24 md:pb-32">
        <h2 className="display h-lg mb-12">{pt.moreTitle} <span className="serif text-lime">{pt.moreAccent}</span></h2>
        <ProjectGallery t={t.gallery} images={a.gallery} sizes={a.sizes} title={project.title} tone={project.tone} />
      </section>

      <nav aria-label={pt.nav} className="grid border-t border-cream/15 md:grid-cols-2">
        {[{ p: prev, dir: pt.prev, isNext: false }, { p: next, dir: pt.next, isNext: true }].map(({ p, dir, isNext }) => (
          <Link key={dir} href={localeHref(lang, `/projects/${p.slug}`)} className={`group flex items-center justify-between gap-6 p-8 transition-colors hover:bg-lime hover:text-ink md:p-14 ${isNext ? "md:flex-row-reverse md:text-right md:border-l md:border-cream/15" : ""}`}>
            {isNext ? <ArrowRight aria-hidden className="shrink-0 transition-transform group-hover:translate-x-2" /> : <ArrowLeft aria-hidden className="shrink-0 transition-transform group-hover:-translate-x-2" />}
            <span><span className="label opacity-60">{dir} — {p.number}</span><span className="display mt-2 block text-3xl md:text-4xl">{p.title}</span></span>
          </Link>
        ))}
      </nav>
    </article>
  );
}
