import type { Metadata } from "next";
import { getProfile } from "@/data/profile";
import { getDict } from "@/i18n/dictionaries";
import { resolveLang } from "@/lib/lang";
import { alternatesFor } from "@/lib/seo";
import { ContactForm } from "@/components/contact/ContactForm";

type P = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const lang = await resolveLang(params);
  return { title: getDict(lang).contact.label, description: getDict(lang).contact.metaDesc.replace("{name}", getProfile(lang).name), alternates: alternatesFor(lang, "/contact") };
}

export default async function ContactPage({ params }: P) {
  const lang = await resolveLang(params);
  const t = getDict(lang);
  const c = t.contact;
  const profile = getProfile(lang);
  return (
    <div className="wrap grid gap-16 pb-32 pt-16 md:pt-24 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <p className="label text-lime">{c.label}</p>
        <h1 className="display h-xl mt-6">{c.titleA} <span className="serif text-lime">{c.titleB}</span></h1>
        <p className="mt-8 max-w-sm text-cream/70">{c.intro}</p>
        <dl className="mt-12 space-y-6 font-display">
          <div><dt className="label text-cream/45">{c.email}</dt><dd className="mt-1"><a href={`mailto:${profile.email}`} className="underline underline-offset-4 hover:text-lime">{profile.email}</a></dd></div>
          <div><dt className="label text-cream/45">{c.location}</dt><dd className="mt-1">{profile.location}</dd></div>
          <div><dt className="label text-cream/45">{c.status}</dt><dd className="mt-1 flex items-center gap-2"><span className="pulse-dot h-2 w-2 rounded-full bg-lime" />{t.common.availability}</dd></div>
          {profile.socials.length > 0 && <div><dt className="label text-cream/45">{c.social}</dt><dd className="mt-1 flex flex-wrap gap-4">{profile.socials.map((s) => <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-lime">{s.label}</a>)}</dd></div>}
        </dl>
      </div>
      <div className="lg:col-span-6 lg:col-start-7"><ContactForm lang={lang} t={c.form} /></div>
    </div>
  );
}
