"use client";
import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { MediaImage } from "@/components/ui/MediaImage";
import { useMotionOk } from "@/hooks/useMotionOk";
import { localeHref } from "@/i18n/config";
import type { Locale, Project } from "@/types";

interface Props { lang: Locale; viewLabel: string; techLabel: string; project: Project; cover: string | null; className?: string; aspect?: string; priority?: boolean }

export function ProjectCard({ lang, viewLabel, techLabel, project, cover, className = "", aspect = "aspect-[4/3]", priority }: Props) {
  const router = useRouter();
  const motionOk = useMotionOk();
  const box = useRef<HTMLDivElement>(null);
  const reveal = useRef<HTMLDivElement>(null);
  const [rect, setRect] = useState<DOMRect | null>(null);
  const href = localeHref(lang, `/projects/${project.slug}`);

  const show = (on: boolean) => {
    if (!reveal.current || !motionOk) return;
    gsap.to(reveal.current, { clipPath: on ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)", duration: 0.55, ease: "power3.inOut", overwrite: true });
  };

  const onClick = (e: React.MouseEvent) => {
    if (!motionOk || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0 || !box.current) return;
    e.preventDefault();
    setRect(box.current.getBoundingClientRect());
  };

  return (
    <article className={className}>
      <Link href={href} onClick={onClick} className="group block" onPointerEnter={(e) => e.pointerType === "mouse" && show(true)} onPointerLeave={() => show(false)} onFocus={() => show(true)} onBlur={() => show(false)}>
        <div ref={box} className={`relative overflow-hidden ${aspect}`} style={{ background: project.tone.bg }}>
          <motion.div className="absolute inset-0" whileHover={motionOk ? { scale: 1.05 } : undefined} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
            <MediaImage src={cover} alt={project.title} tone={project.tone} number={project.number} hint="cover.webp" priority={priority} sizes="(min-width:1024px) 55vw, 100vw" />
          </motion.div>
          <div ref={reveal} aria-hidden className="absolute inset-0 hidden flex-col justify-end bg-ink/95 p-6 text-cream md:flex" style={{ clipPath: "inset(100% 0% 0% 0%)" }}>
            <p className="serif text-3xl leading-tight">{project.description}</p>
            <p className="label mt-4 text-lime">{project.technologies.join(" · ")}</p>
          </div>
          <span aria-hidden className="absolute bottom-4 right-4 flex h-14 w-14 items-center justify-center rounded-full bg-ink text-lime transition-transform duration-500 group-hover:rotate-45 group-hover:scale-110">
            <ArrowUpRight />
          </span>
        </div>
        <div className="mt-5 flex items-start justify-between gap-6">
          <div>
            <p className="label opacity-60">{project.number} — {project.category}</p>
            <h3 className="display mt-2 text-[clamp(1.7rem,3.2vw,2.8rem)] transition-transform duration-500 group-hover:translate-x-2">{project.title}</h3>
          </div>
          <span className="label pt-1 opacity-60">{project.year}</span>
        </div>
        <p className="mt-3 max-w-md text-[0.95rem] opacity-75">{project.description}</p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label={techLabel}>
          {project.technologies.map((t) => <li key={t} className="label border border-current/40 px-2.5 py-1">{t}</li>)}
        </ul>
        <span className="mt-5 inline-block font-display text-sm underline underline-offset-[6px]">{viewLabel}</span>
      </Link>

      {rect && createPortal(
        <motion.div aria-hidden className="fixed z-[70] overflow-hidden" style={{ background: project.tone.bg }}
          initial={{ top: rect.top, left: rect.left, width: rect.width, height: rect.height }}
          animate={{ top: 0, left: 0, width: "100vw", height: "100dvh" }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          onAnimationComplete={() => router.push(href)}>
          <div className="relative h-full w-full"><MediaImage src={cover} alt="" tone={project.tone} number={project.number} /></div>
          <motion.div className="absolute inset-0 bg-ink" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.25 }} />
        </motion.div>, document.body)}
    </article>
  );
}
