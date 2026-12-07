import type { L, Locale, SkillGroup } from "@/types";

/** Only what is stated in your profile. Add more here. */
const data: { title: L; items: L<string[]> }[] = [
  { title: { en: "Frontend Development", id: "Pengembangan Frontend" }, items: { en: ["JavaScript", "Web application interfaces"], id: ["JavaScript", "Antarmuka aplikasi web"] } },
  { title: { en: "Backend Development", id: "Pengembangan Backend" }, items: { en: ["PHP", "Laravel", "MySQL", "Database management"], id: ["PHP", "Laravel", "MySQL", "Pengelolaan database"] } },
  { title: { en: "Tools & Workflow", id: "Perangkat & Alur Kerja" }, items: {
    en: ["Network troubleshooting", "IT device installation & maintenance", "Data administration", "Inventory management", "POS systems"],
    id: ["Troubleshooting jaringan", "Instalasi & pemeliharaan perangkat IT", "Administrasi data", "Pengelolaan inventaris", "Sistem POS"] } },
  { title: { en: "Design & Interaction", id: "Desain & Interaksi" }, items: { en: [], id: [] } },
];
export const getSkills = (lang: Locale): SkillGroup[] => data.map((g) => ({ title: g.title[lang], items: g.items[lang] }));
