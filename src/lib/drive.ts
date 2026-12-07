/** Accepts only Google Drive links; extracts the folder id (needed for the in-page preview). */
export function parseDrive(url?: string): { url: string; folderId?: string } | null {
  if (!url) return null;
  try {
    const u = new URL(url);
    if (u.protocol !== "https:" || u.hostname !== "drive.google.com") return null;
    const id = /\/folders\/([\w-]+)/.exec(u.pathname)?.[1] ?? u.searchParams.get("id") ?? undefined;
    return { url: u.toString(), folderId: id };
  } catch { return null; }
}
