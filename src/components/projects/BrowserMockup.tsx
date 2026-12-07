"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ExternalLink, Monitor, Smartphone, Tablet } from "lucide-react";
import { DeviceFrame, type Kind } from "./DeviceFrame";
import { useIsSmall } from "@/hooks/useMotionOk";
import type { Dict } from "@/i18n/dictionaries";
import type { ProjectAssets, Tone } from "@/types";

const modes: { id: Kind; Icon: typeof Monitor }[] = [{ id: "desktop", Icon: Monitor }, { id: "tablet", Icon: Tablet }, { id: "mobile", Icon: Smartphone }];
const widths = {
  wide: { desktop: "100%", tablet: "56%", mobile: "25%" },
  small: { desktop: "100%", tablet: "84%", mobile: "58%" },
};
// A tablet built from the desktop capture is shown landscape, so it needs more width.
const landscapeWidths = { wide: "72%", small: "94%" };

interface Props {
  t: Dict["mockup"]; title: string; assets: ProjectAssets; tone: Tone; number: string;
  liveUrl?: string; /** Set only when the site is public AND allows embedding (checked on the server). */ iframeUrl?: string;
}

export function BrowserMockup({ t, title, assets, tone, number, liveUrl, iframeUrl }: Props) {
  const [mode, setMode] = useState<Kind>("desktop");
  const [live, setLive] = useState(false);
  const [screen, setScreen] = useState(0);
  const small = useIsSmall();
  const host = liveUrl ? new URL(liveUrl).host : null;
  const address = host ?? t.shotPreview;

  // Which image goes in which device. Tablet falls back to the desktop capture (scaled); mobile never fakes it.
  const src = mode === "desktop" ? assets.desktop ?? assets.gallery[0] ?? null : mode === "tablet" ? assets.tablet ?? assets.desktop ?? assets.gallery[0] ?? null : assets.mobiles[Math.min(screen, assets.mobiles.length - 1)]?.src ?? null;
  const scaled = mode === "tablet" && !assets.tablet && !!src;
  const w = mode === "tablet" && scaled ? landscapeWidths[small ? "small" : "wide"] : (small ? widths.small : widths.wide)[mode];
  const hint = mode === "mobile" ? "mobile.webp" : mode === "tablet" ? "tablet.webp" : "desktop.webp";

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-2" role="group" aria-label={t.size}>
        {modes.map(({ id, Icon }) => (
          <button key={id} onClick={() => setMode(id)} aria-pressed={mode === id}
            className={`label flex items-center gap-2 border px-4 py-2.5 transition-colors ${mode === id ? "border-lime bg-lime text-ink" : "border-current/30 hover:border-current"}`}>
            <Icon size={15} aria-hidden />{t[id]}
          </button>
        ))}
        {iframeUrl && <button onClick={() => setLive((l) => !l)} aria-pressed={live} className="label border border-current/30 px-4 py-2.5 hover:border-current">{live ? t.showShot : t.livePreview}</button>}
        {liveUrl && <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="label ml-auto flex items-center gap-2 underline underline-offset-4">{t.openLive} <ExternalLink size={14} aria-hidden /></a>}
      </div>

      <div className="flex justify-center rounded-sm bg-current/[0.06] p-4 sm:p-10">
        <motion.div layout transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }} style={{ width: w, minWidth: mode === "mobile" ? 200 : undefined }} className="self-start">
          {live && iframeUrl ? (
            <div className="overflow-hidden border border-cream/20 bg-ink">
              <div className="border-b border-cream/15 bg-[#1c1c1c] px-3 py-2 text-center text-[0.65rem] text-cream/60">{address}</div>
              <iframe src={iframeUrl} title={`${title} — ${t.livePreview}`} className="block w-full bg-white" style={{ height: mode === "mobile" ? 640 : mode === "tablet" ? 560 : 520 }} loading="lazy" sandbox="allow-scripts allow-same-origin allow-forms allow-popups" />
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div key={mode} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                <DeviceFrame key={src ?? mode} kind={mode} landscape={scaled} src={src} size={src ? assets.sizes[src] : undefined} alt={`${title} — ${t[mode]}`} address={address} scrollLabel={t.scroll} tone={tone} number={number} hint={hint} />
              </motion.div>
            </AnimatePresence>
          )}
        </motion.div>
      </div>
      {mode === "mobile" && !live && assets.mobiles.length > 1 && (
        <div role="group" aria-label={t.screensLabel} className="mt-5 flex flex-wrap justify-center gap-2">
          {assets.mobiles.map((m, i) => (
            <button key={m.src} onClick={() => setScreen(i)} aria-pressed={screen === i}
              className={`label border px-4 py-2 transition-colors ${screen === i ? "border-ink bg-ink text-cream" : "border-current/30 hover:border-current"}`}>
              {(t.screens as Record<string, string>)[m.key || "main"] ?? m.key.replace(/-/g, " ")}
            </button>
          ))}
        </div>
      )}
      <p className="label mt-4 opacity-55">
        {iframeUrl && live ? t.liveCaption : scaled ? t.scaledNote : t.shotPreview}
        {!live && src && <span className="ml-3 normal-case tracking-normal">· {t.scrollHint}</span>}
      </p>
    </div>
  );
}
