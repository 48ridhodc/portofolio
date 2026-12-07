/** Server-side check: may this public URL be shown in an iframe? Never allows localhost / private hosts. */
export async function canEmbed(url?: string): Promise<boolean> {
  if (!url) return false;
  try {
    const u = new URL(url);
    if (u.protocol !== "https:") return false;
    if (/^(localhost|127\.|10\.|192\.168\.|0\.0\.0\.0)/.test(u.hostname) || u.hostname.endsWith(".local")) return false;
    const res = await fetch(url, { redirect: "follow", next: { revalidate: 3600 }, signal: AbortSignal.timeout(4000) });
    const xfo = res.headers.get("x-frame-options");
    const csp = res.headers.get("content-security-policy") ?? "";
    return !xfo && !/frame-ancestors/i.test(csp);
  } catch {
    return false;
  }
}
