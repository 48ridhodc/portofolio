"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { gsap } from "@/lib/gsap";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { useIsDesktop, useMotionOk } from "@/hooks/useMotionOk";
import type { Dict } from "@/i18n/dictionaries";
import type { Locale } from "@/types";

interface Props { lang: Locale; t: Dict["hero"]; profile: { name: string; title: string; location: string; availability: string; portrait: string } }

export function Hero({ lang, t, profile }: Props) {
  const root = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const desktop = useIsDesktop();
  const motionOk = useMotionOk();
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", desktop && motionOk ? "14%" : "0%"]);

  useEffect(() => {
    if (!root.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set("[data-hero]", { opacity: 1 }); gsap.set("[data-hero-img]", { clipPath: "none" });
      return;
    }
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.fromTo("[data-hero-img]", { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut" })
        .fromTo("[data-hero-photo]", { scale: 1.25 }, { scale: 1, duration: 1.8, ease: "power3.out" }, 0)
        .fromTo("[data-hero='line']", { opacity: 0, yPercent: 105 }, { opacity: 1, yPercent: 0, duration: 1.1, stagger: 0.12 }, 0.35)
        .fromTo("[data-hero='fade']", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.08 }, 0.9);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative overflow-hidden">
      <div className="wrap grid gap-10 pb-10 pt-10 lg:grid-cols-12 lg:gap-0 lg:pb-16 lg:pt-14">
        <div className="relative z-10 flex flex-col justify-between lg:col-span-8 lg:col-start-1 lg:row-start-1 lg:min-h-[78vh]">
          <p data-hero="fade" className="label flex items-center gap-3 text-lime">
            <span className="sweep inline-block h-px w-12 bg-lime" />{t.eyebrow}
          </p>
          <h1 className="display h-hero mt-8 lg:mt-0" aria-label={t.aria}>
            {t.lines.map((l) => (
              <span key={l} className="block overflow-hidden pb-[0.08em]" aria-hidden><span data-hero="line" className="block">{l}</span></span>
            ))}
            <span className="block overflow-hidden pb-[0.12em]" aria-hidden>
              <span data-hero="line" className="block">{t.last ? `${t.last} ` : ""}<span className="serif text-lime">{t.accent}</span></span>
            </span>
          </h1>
          <div className="mt-8 max-w-md lg:mt-0">
            <p data-hero="fade" className="text-lg leading-relaxed text-cream/75">
              {t.desc}
            </p>
            <div data-hero="fade" className="mt-8 flex flex-wrap gap-3">
              <ArrowLink href="/projects" lang={lang}>{t.ctaWork}</ArrowLink>
              <ArrowLink href="/contact" lang={lang} variant="outline">{t.ctaTalk}</ArrowLink>
            </div>
          </div>
        </div>

        <div className="relative lg:col-span-5 lg:col-start-8 lg:row-start-1">
          <div ref={frame} className="relative mx-auto aspect-[3/4] w-full max-w-[460px] lg:max-w-none">
            <div aria-hidden className="absolute -bottom-4 -right-4 h-full w-full border border-lime" />
            <div data-hero-img className="relative h-full w-full overflow-hidden bg-[#1b1b1b]">
              <motion.div style={{ y }} className="absolute inset-x-0 -inset-y-[8%]">
                <div data-hero-photo className="absolute inset-0">
                  <Image src={profile.portrait} alt={t.portraitAlt.replace("{name}", profile.name)} fill priority sizes="(min-width:1024px) 40vw, 90vw" className="object-cover object-top" />
                </div>
              </motion.div>
            </div>
            <Float className="-left-3 top-10 bg-lime text-ink sm:-left-8" delay={0}>{profile.title}</Float>
            <Float className="-right-2 bottom-24 bg-cream text-ink sm:-right-8" delay={1.2}>Laravel · PHP · JS</Float>
            <div data-hero="fade" className="absolute -left-6 bottom-8 hidden h-24 w-24 items-center justify-center rounded-full border border-cream/30 bg-ink label sm:flex">
              <span className="serif text-3xl normal-case tracking-normal text-lime">’26</span>
            </div>
          </div>
        </div>
      </div>

      <dl data-hero="fade" className="wrap grid grid-cols-2 gap-6 border-t border-cream/10 py-6 md:grid-cols-4">
        {[[t.name, profile.name], [t.title, profile.title], [t.location, profile.location], [t.status, profile.availability]].map(([k, v]) => (
          <div key={k}><dt className="label text-cream/45">{k}</dt><dd className="mt-1 font-display text-sm">{v}</dd></div>
        ))}
      </dl>
    </section>
  );
}

function Float({ children, className, delay }: { children: React.ReactNode; className: string; delay: number }) {
  const ok = useMotionOk();
  return (
    <motion.span data-hero="fade" animate={ok ? { y: [0, -8, 0] } : undefined} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay }}
      className={`label absolute z-10 px-3 py-2 ${className}`}>{children}</motion.span>
  );
}
