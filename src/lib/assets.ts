import fs from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";
import type { DiagramShot, ImgSize, MobileShot, Project, ProjectAssets } from "@/types";

const PUBLIC = path.join(process.cwd(), "public");
const has = (p: string) => fs.existsSync(path.join(PUBLIC, p));

function measure(p: string): ImgSize | null {
  try {
    const { width, height } = imageSize(fs.readFileSync(path.join(PUBLIC, p)));
    return width && height ? { w: width, h: height } : null;
  } catch { return null; }
}

/** Resolve screenshots on disk so missing files become placeholders, never broken images. */
export function getProjectAssets(project: Project): ProjectAssets {
  const base = `/images/projects/${project.assetDir}`;
  const pick = (f: string) => (has(`${base}/${f}`) ? `${base}/${f}` : null);
  let gallery: string[] = [];
  try {
    gallery = fs
      .readdirSync(path.join(PUBLIC, base, "gallery"))
      .filter((f) => /\.(webp|png|jpe?g|avif)$/i.test(f))
      .sort()
      .map((f) => `${base}/gallery/${f}`);
  } catch {}
  const desktop = pick("desktop.webp");
  const cover = pick("cover.webp") ?? desktop;
  const tablet = pick("tablet.webp");
  // mobile.webp, mobile-login.webp, mobile-dashboard.webp … (plain name first, then alphabetical)
  let mobiles: MobileShot[] = [];
  try {
    mobiles = fs.readdirSync(path.join(PUBLIC, base))
      .map((f) => /^mobile(?:-([a-z0-9-]+))?\.webp$/.exec(f))
      .filter((m): m is RegExpExecArray => !!m)
      .map((m) => ({ src: `${base}/${m[0]}`, key: m[1] ?? "" }))
      .sort((a, b) => (a.key === "" ? -1 : b.key === "" ? 1 : a.key.localeCompare(b.key)));
  } catch {}
  const mobile = mobiles[0]?.src ?? null;
  // diagrams/use-case.webp, activity.webp, sequence.webp, class.webp, erd.webp, erd-to-lrs.webp, lrs.webp (+ optional -suffix)
  const ORDER = ["use-case", "activity", "sequence", "class", "erd", "erd-to-lrs", "lrs"];
  let diagrams: DiagramShot[] = [];
  try {
    diagrams = fs.readdirSync(path.join(PUBLIC, base, "diagrams"))
      .map((f) => /^(use-case|activity|sequence|class|erd-to-lrs|erd|lrs)(?:-([a-z0-9-]+))?\.(?:webp|png|jpe?g)$/i.exec(f))
      .filter((m): m is RegExpExecArray => !!m)
      .map((m) => ({ src: `${base}/diagrams/${m[0]}`, key: m[1].toLowerCase(), suffix: m[2]?.replace(/-/g, " ") }))
      .sort((a, b) => ORDER.indexOf(a.key) - ORDER.indexOf(b.key) || (a.suffix ?? "").localeCompare(b.suffix ?? ""));
  } catch {}
  const sizes: Record<string, ImgSize> = {};
  for (const p of [cover, desktop, tablet, ...mobiles.map((m) => m.src), ...diagrams.map((d) => d.src), ...gallery]) {
    if (p && !sizes[p]) { const s = measure(p); if (s) sizes[p] = s; }
  }
  return { cover, desktop, tablet, mobile, mobiles, diagrams, gallery, sizes };
}
