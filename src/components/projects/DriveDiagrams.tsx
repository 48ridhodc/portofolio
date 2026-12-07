import { ExternalLink, FolderOpen } from "lucide-react";
import type { Dict } from "@/i18n/dictionaries";

/** Button that opens the Google Drive folder with the design diagrams in a new tab. */
export function DriveDiagrams({ url, t }: { url: string; t: Dict["project"] }) {
  return (
    <div>
      <a href={url} target="_blank" rel="noopener noreferrer"
        className="group inline-flex items-center gap-2 bg-lime px-6 py-3.5 font-display text-sm font-medium tracking-tight text-ink transition-colors hover:bg-cream">
        <FolderOpen size={16} aria-hidden />{t.driveButton}<ExternalLink size={15} aria-hidden className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
      <p className="label mt-3 text-cream/45">{t.driveNote}</p>
    </div>
  );
}
