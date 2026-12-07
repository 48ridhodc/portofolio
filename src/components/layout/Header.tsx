"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { localeHref, locales } from "@/i18n/config";
import type { Dict } from "@/i18n/dictionaries";
import type { Locale } from "@/types";

const items = [
  { key: "home", href: "/" }, { key: "about", href: "/about" }, { key: "projects", href: "/projects" }, { key: "contact", href: "/contact" },
] as const;

interface Props { lang: Locale; monogram: string; name: string; nav: Dict["nav"]; common: Dict["common"] }

export function Header({ lang, monogram, name, nav, common }: Props) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => { window.removeEventListener("keydown", esc); document.body.style.overflow = ""; };
  }, [open]);
  const active = (href: string) => (href === "/" ? path === `/${lang}` : path.startsWith(localeHref(lang, href)));
  const swap = (l: Locale) => path.replace(/^\/(en|id)(?=\/|$)/, `/${l}`);

  const switcher = (
    <div role="group" aria-label={common.language} className="flex items-center label">
      {locales.map((l, i) => (
        <span key={l} className="flex items-center">
          {i > 0 && <span aria-hidden className="mx-1.5 text-cream/30">/</span>}
          <Link href={swap(l)} hrefLang={l} lang={l} aria-current={l === lang ? "true" : undefined}
            onClick={() => { document.cookie = `lang=${l}; path=/; max-age=31536000; samesite=lax`; }}
            className={l === lang ? "text-lime" : "text-cream/60 hover:text-cream"}>{l.toUpperCase()}</Link>
        </span>
      ))}
    </div>
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-cream/10 bg-ink/90 backdrop-blur-sm">
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <Link href={localeHref(lang, "/")} aria-label={`${name} — ${nav.home}`} className="display text-xl tracking-tighter">
          {monogram}<span className="text-lime">.</span>
        </Link>
        <nav aria-label={common.primaryNav} className="hidden items-center gap-1 md:flex">
          {items.map((n) => (
            <Link key={n.href} href={localeHref(lang, n.href)} aria-current={active(n.href) ? "page" : undefined}
              className={`group relative px-3 py-2 font-display text-sm transition-colors ${active(n.href) ? "text-lime" : "text-cream/75 hover:text-cream"}`}>
              {nav[n.key]}
              <span className={`absolute inset-x-3 -bottom-px h-px origin-left bg-lime transition-transform duration-300 ${active(n.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-6">
          <p className="hidden items-center gap-2 label text-cream/70 xl:flex">
            <span className="pulse-dot h-2 w-2 rounded-full bg-lime" aria-hidden />{common.availability}
          </p>
          {switcher}
          <button className="p-2 md:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? common.closeMenu : common.openMenu} onClick={() => setOpen((o) => !o)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div id="mobile-nav" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-16 bottom-0 flex flex-col justify-between bg-ink px-6 pb-10 pt-8 md:hidden">
            <nav aria-label={common.mobileNav} className="flex flex-col">
              {items.map((n, i) => (
                <motion.div key={n.href} initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.05 * i, duration: 0.4 }}>
                  <Link href={localeHref(lang, n.href)} className={`display flex items-baseline justify-between border-b border-cream/10 py-4 text-5xl ${active(n.href) ? "text-lime" : ""}`}>
                    {nav[n.key]}<span className="label text-cream/40">0{i + 1}</span>
                  </Link>
                </motion.div>
              ))}
            </nav>
            <p className="flex items-center gap-2 label text-cream/70"><span className="pulse-dot h-2 w-2 rounded-full bg-lime" />{common.availability}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
