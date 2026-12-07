// Ambil screenshot project lokal → WebP di public/images/projects/<folder>/
// Menghasilkan: desktop.webp, tablet.webp, mobile.webp (halaman penuh, bisa digulir di mockup), cover.webp, dan gallery/.
// Pakai:  1) jalankan project Laravel-mu (php artisan serve)   2) npm run shots
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import sharp from "sharp";

/** ⬇️ EDIT: URL tiap project saat berjalan di komputermu. Kosongkan ("") untuk dilewati. */
const targets = {
  "konseling-smpn":      { url: "http://127.0.0.1:8000", extraPaths: [] },   // contoh extraPaths: ["/login", "/dashboard"]
  "mts-ittihaadul-umam": { url: "", extraPaths: [] },
  "safari-dharma-raya":  { url: "", extraPaths: [] },
  "whafi-light":         { url: "", extraPaths: [] },
};

const OUT = process.env.SHOTS_OUT ?? path.join(process.cwd(), "public/images/projects");
const only = process.argv[2]; // opsional: npm run shots -- konseling-smpn

const devices = {
  desktop: { opts: { viewport: { width: 1440, height: 900 } }, maxCssHeight: 3200 },
  tablet:  { opts: { viewport: { width: 820, height: 1180 }, deviceScaleFactor: 1.5, isMobile: true, hasTouch: true }, maxCssHeight: 3600 },
  mobile:  { opts: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }, maxCssHeight: 3200 },
};

/** Screenshot halaman penuh (dibatasi tinggi maksimum) → buffer PNG */
async function shoot(browser, base, p, { opts, maxCssHeight }) {
  const ctx = await browser.newContext(opts);
  const page = await ctx.newPage();
  await page.goto(new URL(p, base).href, { waitUntil: "networkidle", timeout: 30000 });
  await page.waitForTimeout(800);
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  const buf = await page.screenshot({ fullPage: true, clip: { x: 0, y: 0, width: opts.viewport.width, height: Math.min(h, maxCssHeight) } });
  await ctx.close();
  return buf;
}
const save = (buf, file) => sharp(buf).webp({ quality: 85 }).toFile(file);

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
for (const [dir, { url, extraPaths }] of Object.entries(targets)) {
  if (!url || (only && only !== dir)) continue;
  const d = path.join(OUT, dir);
  fs.mkdirSync(path.join(d, "gallery"), { recursive: true });
  try {
    const desk = await shoot(browser, url, "/", devices.desktop);
    await save(desk, path.join(d, "desktop.webp"));
    const m = await sharp(desk).metadata();
    await save(await sharp(desk).extract({ left: 0, top: 0, width: m.width, height: Math.min(m.height, Math.round(m.width * 0.625)) }).png().toBuffer(), path.join(d, "cover.webp"));
    await save(await shoot(browser, url, "/", devices.tablet), path.join(d, "tablet.webp"));
    await save(await shoot(browser, url, "/", devices.mobile), path.join(d, "mobile.webp"));
    for (const [i, p] of extraPaths.entries())
      await save(await shoot(browser, url, p, devices.desktop), path.join(d, "gallery", `${String(i + 1).padStart(2, "0")}-${p.replace(/\W+/g, "-").replace(/^-|-$/g, "") || "home"}.webp`));
    console.log(`✓ ${dir}  (${url})`);
  } catch (e) {
    console.log(`✗ ${dir}: ${e.message.split("\n")[0]} — pastikan project sedang berjalan di ${url}`);
  }
}
await browser.close();
