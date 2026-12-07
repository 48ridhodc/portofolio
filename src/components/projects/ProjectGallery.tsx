"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { MediaImage } from "@/components/ui/MediaImage";
import type { Dict } from "@/i18n/dictionaries";
import type { ImgSize, Tone } from "@/types";

export function ProjectGallery({ t, images, sizes: _sizes, title, tone }: { t: Dict["gallery"]; images: string[]; sizes?: Record<string, ImgSize>; title: string; tone: Tone }) {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  if (!images.length) {
    return (
      <div className="grid gap-4 sm:grid-cols-3">
        {[1, 2, 3].map((n) => (
          <div key={n} className="relative aspect-[4/3] overflow-hidden"><MediaImage src={null} alt={`${title} — ${t.slot} ${n}`} tone={tone} number={`0${n}`} hint="gallery/" /></div>
        ))}
      </div>
    );
  }
  const go = (n: number) => { setDir(n > i ? 1 : -1); setI((n + images.length) % images.length); };
  return (
    <div onKeyDown={(e) => { if (e.key === "ArrowRight") go(i + 1); if (e.key === "ArrowLeft") go(i - 1); }}>
      <div className="relative aspect-[16/10] overflow-hidden bg-[#161616]">
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div key={i} custom={dir} className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing" drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.2}
            onDragEnd={(_, info) => { if (info.offset.x < -60) go(i + 1); else if (info.offset.x > 60) go(i - 1); }}
            initial={{ opacity: 0, x: dir * 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: dir * -60 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
            <MediaImage src={images[i]} alt={`${title} — ${i + 1}/${images.length}`} sizes="(min-width:1024px) 80vw, 100vw" position="center" fit="contain" />
          </motion.div>
        </AnimatePresence>
        {images.length > 1 && (
          <div className="absolute bottom-4 right-4 flex gap-2">
            <button aria-label={t.prev} onClick={() => go(i - 1)} className="flex h-12 w-12 items-center justify-center bg-ink text-lime hover:bg-lime hover:text-ink"><ChevronLeft /></button>
            <button aria-label={t.next} onClick={() => go(i + 1)} className="flex h-12 w-12 items-center justify-center bg-ink text-lime hover:bg-lime hover:text-ink"><ChevronRight /></button>
          </div>
        )}
      </div>
      <ul className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-6">
        {images.map((src, n) => (
          <li key={src}>
            <button onClick={() => go(n)} aria-label={t.show.replace("{n}", String(n + 1))} aria-current={n === i} className={`relative block aspect-[4/3] w-full overflow-hidden transition-opacity ${n === i ? "opacity-100 outline outline-2 outline-lime" : "opacity-50 hover:opacity-90"}`}>
              <MediaImage src={src} alt="" sizes="160px" position="top" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
