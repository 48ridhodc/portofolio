import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchemaFor } from "@/lib/contact-schema";
import { getDict } from "@/i18n/dictionaries";
import { isLocale } from "@/i18n/config";

export const runtime = "nodejs";
const hits = new Map<string, number[]>(); // simple in-memory rate limit (per instance)
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ ok: false, error: getDict("en").contact.api.invalid }, { status: 400 }); }
  const raw = (body as { lang?: string } | null)?.lang;
  const t = getDict(raw && isLocale(raw) ? raw : "en").contact;

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((x) => now - x < 10 * 60_000);
  if (recent.length >= 5) return NextResponse.json({ ok: false, error: t.api.rate }, { status: 429 });

  const parsed = contactSchemaFor(t.form.errors).safeParse(body);
  if (!parsed.success) return NextResponse.json({ ok: false, error: parsed.error.issues[0]?.message ?? t.api.invalid }, { status: 400 });
  const d = parsed.data;

  // Spam checks: honeypot filled or submitted implausibly fast → pretend success.
  if (d.website || (d.startedAt && now - d.startedAt < 2500)) return NextResponse.json({ ok: true });

  const key = process.env.RESEND_API_KEY, to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) return NextResponse.json({ ok: false, error: t.api.notConfigured }, { status: 503 });

  hits.set(ip, [...recent, now]);
  try {
    const { error } = await new Resend(key).emails.send({
      from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
      to, replyTo: d.email, subject: `[Portfolio] ${d.subject}`,
      html: `<p><b>From:</b> ${esc(d.name)} &lt;${esc(d.email)}&gt;</p><p><b>Subject:</b> ${esc(d.subject)}</p><hr/><p style="white-space:pre-wrap">${esc(d.message)}</p>`,
    });
    if (error) throw new Error(error.message);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: t.api.failed }, { status: 502 });
  }
}
