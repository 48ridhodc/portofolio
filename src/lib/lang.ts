import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import type { Locale } from "@/types";

export async function resolveLang(params: Promise<{ lang: string }>): Promise<Locale> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return lang;
}
