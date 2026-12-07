import Link from "next/link";
import { getProfile } from "@/data/profile";
import { getDict } from "@/i18n/dictionaries";
import { localeHref } from "@/i18n/config";
import type { Locale } from "@/types";

const items = [["home", "/"], ["about", "/about"], ["projects", "/projects"], ["contact", "/contact"]] as const;

export function Footer({ lang }: { lang: Locale }) {
  const t = getDict(lang);
  const profile = getProfile(lang);
  return (
    <footer className="border-t border-cream/10">
      <div className="wrap grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-6">
          <p className="display text-3xl">{profile.name}<span className="text-lime">.</span></p>
          <p className="mt-3 max-w-sm text-sm text-cream/60">{profile.title} · {profile.location}</p>
        </div>
        <nav aria-label={t.common.footerNav} className="md:col-span-3">
          <ul className="space-y-2 font-display text-sm">
            {items.map(([k, h]) => <li key={h}><Link href={localeHref(lang, h)} className="text-cream/70 hover:text-lime">{t.nav[k]}</Link></li>)}
          </ul>
        </nav>
        <div className="space-y-2 font-display text-sm md:col-span-3">
          <a href={`mailto:${profile.email}`} className="block text-cream/70 hover:text-lime">{profile.email}</a>
          {profile.socials.map((s) => <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="block text-cream/70 hover:text-lime">{s.label}</a>)}
        </div>
      </div>
      <div className="wrap flex flex-wrap justify-between gap-2 border-t border-cream/10 py-6 label text-cream/40">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>{t.common.builtWith}</span>
      </div>
    </footer>
  );
}
