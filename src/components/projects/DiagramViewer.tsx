"use client";
import { useState } from "react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import type { Dict } from "@/i18n/dictionaries";
import type { ImgSize } from "@/types";

export interface DiagramItem { src: string; label: string; size?: ImgSize }

/** Tabs for the design diagrams. Wide diagrams can be panned/scrolled inside the frame or opened at full size. */
export function DiagramViewer({ items, title, t }: { items: DiagramItem[]; title: string; t: Dict["project"] }) {
  const [i, setI] = useState(0);
  const cur = items[Math.min(i, items.length - 1)];
  return (
    <div>
      <div role="group" aria-label={t.diagrams} className="mb-5 flex flex-wrap gap-2">
        {items.map((d, n) => (
          <button key={d.src} onClick={() => setI(n)} aria-pressed={n === i}
            className={`label border px-4 py-2.5 transition-colors ${n === i ? "border-lime bg-lime text-ink" : "border-cream/30 hover:border-cream"}`}>{d.label}</button>
        ))}
      </div>
      <div data-lenis-prevent tabIndex={0} role="region" aria-label={`${title} — ${cur.label}`} className="device-scroll max-h-[80vh] overflow-auto bg-white">
        {cur.size ? (
          <Image key={cur.src} src={cur.src} alt={`${title} — ${cur.label}`} width={cur.size.w} height={cur.size.h} sizes="(min-width:1024px) 80vw, 100vw" className="block h-auto w-full min-w-[640px]" />
        ) : null}
      </div>
      <a href={cur.src} target="_blank" rel="noopener noreferrer" className="label mt-4 inline-flex items-center gap-2 underline underline-offset-4 hover:text-lime">
        {t.openFull} <ExternalLink size={14} aria-hidden />
      </a>
    </div>
  );
}
