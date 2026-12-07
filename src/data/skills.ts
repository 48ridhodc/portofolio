import type { L, Locale, SkillGroup } from "@/types";

/** Based on the CV. Add or remove items freely. */
const data: { title: L; items: L<string[]> }[] = [
  { title: { en: "Frontend Development", id: "Pengembangan Frontend" }, items: { en: ["HTML", "CSS", "JavaScript"], id: ["HTML", "CSS", "JavaScript"] } },
  { title: { en: "Backend & Database", id: "Backend & Database" }, items: { en: ["PHP", "Laravel", "MySQL", "Web application development"], id: ["PHP", "Laravel", "MySQL", "Pengembangan aplikasi web"] } },
  { title: { en: "System Analysis & Design", id: "Analisis & Perancangan Sistem" }, items: {
    en: ["Agile Scrum", "Requirements analysis & PRD", "UML: Use Case, Activity, Sequence, Class", "ERD, ERD-to-LRS transformation, LRS", "Project scheduling"],
    id: ["Agile Scrum", "Analisis kebutuhan & PRD", "UML: Use Case, Activity, Sequence, Class", "ERD, transformasi ERD ke LRS, LRS", "Penjadwalan proyek"] } },
  { title: { en: "IT Support & Tools", id: "IT Support & Tools" }, items: {
    en: ["LAN/WAN troubleshooting", "Router & switch basics", "OS & application installation", "Hardware troubleshooting", "Microsoft Excel & Word", "miniPOS & barcode scanner"],
    id: ["Troubleshooting jaringan LAN/WAN", "Konfigurasi dasar router & switch", "Instalasi OS & aplikasi", "Troubleshooting hardware", "Microsoft Excel & Word", "miniPOS & barcode scanner"] } },
];
export const getSkills = (lang: Locale): SkillGroup[] => data.map((g) => ({ title: g.title[lang], items: g.items[lang] }));
