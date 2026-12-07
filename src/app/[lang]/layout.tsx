import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "@/styles/globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/animations/SmoothScroll";
import { getProfile } from "@/data/profile";
import { getDict } from "@/i18n/dictionaries";
import { isLocale, locales } from "@/i18n/config";
import { alternatesFor } from "@/lib/seo";
import { siteUrl } from "@/lib/site";

type Params = { params: Promise<{ lang: string }> };
export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const p = getProfile(lang);
  const desc = `${p.name} — ${p.title}. ${getDict(lang).common.siteDesc}`;
  return {
    metadataBase: new URL(siteUrl),
    title: { default: `${p.name} — ${p.title}`, template: `%s — ${p.name}` },
    description: desc,
    alternates: alternatesFor(lang),
    openGraph: { type: "website", siteName: p.name, locale: lang === "id" ? "id_ID" : "en_US", title: `${p.name} — ${p.title}`, description: desc, images: [{ url: "/og.jpg", width: 1200, height: 630, alt: p.name }] },
    twitter: { card: "summary_large_image" },
  };
}
export const viewport: Viewport = { themeColor: "#111111" };

const jsFlag = `document.documentElement.classList.add('js');setTimeout(function(){if(!window.__ready)document.documentElement.classList.remove('js')},5000)`;

export default async function RootLayout({ children, params }: { children: React.ReactNode } & Params) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDict(lang);
  const p = getProfile(lang);
  return (
    <html lang={lang} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: jsFlag }} /></head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-lime focus:px-4 focus:py-2 focus:text-ink">{t.common.skip}</a>
        <SmoothScroll />
        <Header lang={lang} monogram={p.monogram} name={p.name} nav={t.nav} common={t.common} />
        <main id="main" className="pt-16">{children}</main>
        <Footer lang={lang} />
      </body>
    </html>
  );
}
