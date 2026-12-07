import type { L, Locale, Project, ProjectData } from "@/types";

const technologies = ["Laravel", "PHP", "JavaScript"];
const year = "2025–2026";
const role: L = { en: "Developer", id: "Developer" };

/**
 * Centralised project data, in English and Indonesian. Descriptions are initial placeholders — edit freely.
 * Optional fields (overview, process, problem, solution, results, liveUrl, githubUrl) only render when filled in.
 * Never put localhost URLs here.
 */
const data: ProjectData[] = [
  {
    slug: "konseling-smpn-2-teluknaga", number: "01", title: "Konseling SMPN 2 TelukNaga", year, technologies, role,
    category: { en: "Education / Web Application", id: "Pendidikan / Aplikasi Web" },
    description: { en: "A digital project associated with the counseling services of SMPN 2 TelukNaga.", id: "Project digital yang berkaitan dengan layanan konseling SMPN 2 TelukNaga." },
    assetDir: "konseling-smpn", tone: { bg: "#C5FF41", fg: "#111111" },
  },
  {
    slug: "mts-ittihaadul-umam", number: "02", title: "MTS Ittihaadul Umam", year, technologies, role,
    category: { en: "Education / Website", id: "Pendidikan / Website" },
    description: { en: "A website project developed for MTS Ittihaadul Umam.", id: "Project website yang dikembangkan untuk MTS Ittihaadul Umam." },
    assetDir: "mts-ittihaadul-umam", tone: { bg: "#111111", fg: "#F5F0E8" },
  },
  {
    slug: "safari-dharma-raya", number: "03", title: "Safari Dharma Raya", year, technologies, role,
    category: { en: "Transportation / Website", id: "Transportasi / Website" },
    description: { en: "A website project developed for Safari Dharma Raya.", id: "Project website yang dikembangkan untuk Safari Dharma Raya." },
    assetDir: "safari-dharma-raya", tone: { bg: "#8065FF", fg: "#F5F0E8" },
  },
  {
    slug: "whafi-light", number: "04", title: "Whafi Light", year, technologies, role,
    category: { en: "Business / Website", id: "Bisnis / Website" },
    description: { en: "A website project developed for Whafi Light.", id: "Project website yang dikembangkan untuk Whafi Light." },
    assetDir: "whafi-light", tone: { bg: "#FF6B4A", fg: "#111111" },
  },
];

const flat = (p: ProjectData, lang: Locale): Project => ({
  ...p,
  category: p.category[lang], description: p.description[lang], role: p.role[lang],
  overview: p.overview?.[lang], process: p.process?.[lang], problem: p.problem?.[lang], solution: p.solution?.[lang], results: p.results?.[lang],
});

export const getProjects = (lang: Locale): Project[] => data.map((p) => flat(p, lang));
export const getProject = (lang: Locale, slug: string) => getProjects(lang).find((p) => p.slug === slug);
export const projectSlugs = data.map((p) => p.slug);
