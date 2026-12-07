"use client";
import Image from "next/image";
import { MediaImage } from "@/components/ui/MediaImage";
import type { ImgSize, Tone } from "@/types";

export type Kind = "desktop" | "tablet" | "mobile";

interface Props {
  kind: Kind; /** tablet shown in landscape, following the (desktop) image ratio */ landscape?: boolean; src: string | null; size?: ImgSize; alt: string; address: string; scrollLabel: string;
  tone: Tone; number: string; hint: string;
}

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/** A browser/device window. The screenshot always fits the full width (no side cropping) and scrolls vertically inside. */
export function DeviceFrame({ kind, landscape, src, size, alt, address, scrollLabel, tone, number, hint }: Props) {
  const ratio = size ? size.w / size.h : 1.6;
  const aspect = kind === "desktop" ? clamp(ratio, 1.45, 2) : kind === "tablet" ? (landscape ? clamp(ratio, 1.3, 1.8) : 3 / 4) : 9 / 19;
  const round = kind === "mobile" ? "rounded-[1.6rem] border-[5px] border-[#2a2a2a]" : kind === "tablet" ? "rounded-xl border-[5px] border-[#2a2a2a]" : "border border-cream/20";
  return (
    <div className={`overflow-hidden bg-ink text-cream shadow-[0_30px_80px_-30px_rgba(0,0,0,.6)] ${round}`}>
      <div className="flex items-center gap-3 border-b border-cream/15 bg-[#1c1c1c] px-3 py-2">
        <div className="flex gap-1.5" aria-hidden><i className="h-2 w-2 rounded-full bg-coral" /><i className="h-2 w-2 rounded-full bg-lime" /><i className="h-2 w-2 rounded-full bg-cream/60" /></div>
        <div className="min-w-0 flex-1 truncate bg-ink px-3 py-1 text-center text-[0.65rem] text-cream/60">{address}</div>
      </div>
      <div className="relative w-full" style={{ aspectRatio: String(aspect) }}>
        {src && size ? (
          <div data-lenis-prevent tabIndex={0} role="region" aria-label={scrollLabel} className="device-scroll absolute inset-0 overflow-y-auto overscroll-contain bg-white">
            <Image src={src} alt={alt} width={size.w} height={size.h} sizes={kind === "desktop" ? "(min-width:1024px) 70vw, 100vw" : "(min-width:640px) 40vw, 80vw"} className="block h-auto w-full" />
          </div>
        ) : (
          <MediaImage src={null} alt={alt} tone={tone} number={number} hint={hint} />
        )}
      </div>
    </div>
  );
}
