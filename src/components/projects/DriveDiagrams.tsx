"use client";
import { useState } from "react";
import { ExternalLink, FolderOpen } from "lucide-react";
import type { Dict } from "@/i18n/dictionaries";

/** Button to the Google Drive diagram folder, with an optional in-page preview of the folder. */
export function DriveDiagrams({ url, folderId, title, t }: { url: string; folderId?: string; title: string; t: Dict["project"] }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <a href={url} target="_blank" rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 bg-lime px-6 py-3.5 font-display text-sm font-medium tracking-tight text-ink transition-colors hover:bg-cream">
          <FolderOpen size={16} aria-hidden />{t.driveButton}<ExternalLink size={15} aria-hidden className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
        {folderId && (
          <button onClick={() => setOpen((o) => !o)} aria-expanded={open}
            className="label border border-cream/30 px-5 py-3.5 transition-colors hover:border-cream">{open ? t.driveHide : t.driveShow}</button>
        )}
      </div>
      <p className="label mt-3 text-cream/45">{t.driveNote}</p>
      {open && folderId && (
        <iframe src={`https://drive.google.com/embeddedfolderview?id=${folderId}#grid`} title={`${title} — ${t.diagrams}`}
          className="mt-6 block h-[520px] w-full border border-cream/20 bg-white" loading="lazy" sandbox="allow-scripts allow-same-origin allow-popups" />
      )}
    </div>
  );
}
