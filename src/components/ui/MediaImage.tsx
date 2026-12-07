import Image from "next/image";
import type { Tone } from "@/types";

interface Props {
  src: string | null;
  alt: string;
  tone?: Tone;
  number?: string;
  hint?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  position?: string;
  fit?: "cover" | "contain";
}

/** Renders a Next/Image, or an intentional editable placeholder when the file is missing. */
export function MediaImage({ src, alt, tone = { bg: "#1b1b1b", fg: "#F5F0E8" }, number, hint = "screenshot", sizes = "100vw", priority, className = "", position, fit = "cover" }: Props) {
  if (src) {
    return (
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={`${fit === "contain" ? "object-contain" : "object-cover"} ${className}`} style={position ? { objectPosition: position } : undefined} />
    );
  }
  return (
    <div role="img" aria-label={alt} className={`absolute inset-0 flex flex-col justify-between p-5 ${className}`} style={{ background: tone.bg, color: tone.fg }}>
      <div className="flex items-start justify-between label opacity-70">
        <span>Screenshot</span>
        <span>{hint}</span>
      </div>
      <div className="display select-none" style={{ fontSize: "clamp(5rem, 18vw, 14rem)", opacity: 0.9 }}>{number ?? "—"}</div>
      <div aria-hidden className="absolute inset-0 opacity-[0.13]" style={{ backgroundImage: `linear-gradient(${tone.fg} 1px, transparent 1px), linear-gradient(90deg, ${tone.fg} 1px, transparent 1px)`, backgroundSize: "48px 48px" }} />
    </div>
  );
}
