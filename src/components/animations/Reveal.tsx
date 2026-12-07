"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/** Scroll-triggered fade-up (GSAP ScrollTrigger). Content stays visible if JS/animation is unavailable. */
export function Reveal({ children, delay = 0, className = "", as: Tag = "div" }: { children: React.ReactNode; delay?: number; className?: string; as?: React.ElementType }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { gsap.set(el, { opacity: 1, y: 0 }); return; }
    const tween = gsap.to(el, { opacity: 1, y: 0, duration: 1, delay, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
    return () => { tween.scrollTrigger?.kill(); tween.kill(); };
  }, [delay]);
  return <Tag ref={ref} data-reveal className={className}>{children}</Tag>;
}
