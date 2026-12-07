import type { L, Locale, Social } from "@/types";

/** Edit everything about you here (text fields exist in English and Indonesian). */
const base = {
  name: "Ridho Dwi Cahyo",
  monogram: "RDC",
  location: "Indonesia",
  email: "ridho.dwi.cahyo@gmail.com",
  /** Put a file in /public (e.g. /cv-ridho.pdf) and set the path to enable the download button. */
  resumeUrl: "/cv-ridho.pdf" as string | undefined,
  /** Add real profiles only — an empty list hides the links. */
  socials: [
    // { label: "GitHub", href: "https://github.com/username" },
    // { label: "LinkedIn", href: "https://linkedin.com/in/username" },
  ] as Social[],
  photos: {
    portrait: "/images/profile/portrait.webp",
    formal: "/images/profile/gallery/studio-formal.webp",
    graduation: "/images/profile/gallery/graduation.webp",
    showcase: "/images/profile/gallery/showcase.webp",
    almamater: "/images/profile/gallery/almamater.webp",
    stairs: "/images/profile/gallery/street-stairs.webp",
    beach: "/images/profile/gallery/candid-beach.webp",
  },
};

const text = {
  title: { en: "Web Developer", id: "Web Developer" } as L,
  bio: {
    en: "S1 Information Systems graduate from Universitas Pamulang with a GPA of 3.69 and a vocational background in Computer Network Engineering. Holds a BNSP Network Administrator Competency Certificate, with skills in computer network troubleshooting, IT equipment installation and maintenance, database management, and web application development using PHP, JavaScript, Laravel, and MySQL. Experienced in operations, data administration, inventory management, and POS systems. Meticulous, adaptable, and highly motivated to grow in information technology.",
    id: "Lulusan S1 Sistem Informasi Universitas Pamulang dengan IPK 3,69 dan latar belakang pendidikan SMK Teknik Jaringan Komputer. Memiliki Sertifikat Kompetensi Network Administrator BNSP serta kemampuan dalam troubleshooting jaringan komputer, instalasi dan pemeliharaan perangkat IT, pengelolaan database, dan pengembangan aplikasi berbasis web menggunakan PHP, JavaScript, Laravel, dan MySQL. Memiliki pengalaman kerja di bidang operasional, administrasi data, pengelolaan inventaris, dan penggunaan sistem POS. Teliti, adaptif, dan memiliki motivasi tinggi untuk mengembangkan kompetensi di bidang teknologi informasi.",
  } as L,
  bioShort: {
    en: "Information Systems graduate with a computer-network background — building web applications with Laravel, PHP, JavaScript, and MySQL.",
    id: "S1 Sistem Informasi dengan latar belakang jaringan komputer — membangun aplikasi web dengan Laravel, PHP, JavaScript, dan MySQL.",
  } as L,
  principles: {
    en: [
      { title: "Meticulous", text: "Small details decide whether a system can be trusted." },
      { title: "Adaptable", text: "From networks and databases to web interfaces — learning whatever a project needs." },
      { title: "Always growing", text: "Highly motivated to deepen skills in information technology." },
    ],
    id: [
      { title: "Teliti", text: "Detail kecil menentukan apakah sebuah sistem bisa dipercaya." },
      { title: "Adaptif", text: "Dari jaringan, database, sampai antarmuka web — belajar apa pun yang dibutuhkan project." },
      { title: "Terus berkembang", text: "Motivasi tinggi untuk memperdalam kompetensi di bidang teknologi informasi." },
    ],
  } as L<{ title: string; text: string }[]>,
  interests: {
    en: ["Web application development", "Network administration", "Database management"],
    id: ["Pengembangan aplikasi web", "Administrasi jaringan", "Pengelolaan database"],
  } as L<string[]>,
  timeline: {
    en: [
      { kind: "Education", title: "S1 Information Systems", place: "Universitas Pamulang", note: "GPA 3.69" },
      { kind: "Certification", title: "Network Administrator", place: "BNSP", note: "Competency Certificate" },
      { kind: "Work", title: "Operations & data administration", place: "Inventory management and POS systems", note: "" },
      { kind: "Projects", title: "Four Laravel-based websites", place: "Education, transportation and business", note: "2025–2026" },
      { kind: "Education", title: "SMK Computer Network Engineering", place: "Vocational high school", note: "" },
    ],
    id: [
      { kind: "Pendidikan", title: "S1 Sistem Informasi", place: "Universitas Pamulang", note: "IPK 3,69" },
      { kind: "Sertifikasi", title: "Network Administrator", place: "BNSP", note: "Sertifikat Kompetensi" },
      { kind: "Pekerjaan", title: "Operasional & administrasi data", place: "Pengelolaan inventaris dan sistem POS", note: "" },
      { kind: "Project", title: "Empat website berbasis Laravel", place: "Pendidikan, transportasi, dan bisnis", note: "2025–2026" },
      { kind: "Pendidikan", title: "SMK Teknik Jaringan Komputer", place: "Sekolah menengah kejuruan", note: "" },
    ],
  } as L<{ kind: string; title: string; place: string; note: string }[]>,
};

export const getProfile = (lang: Locale) => ({
  ...base,
  title: text.title[lang],
  bio: text.bio[lang],
  bioShort: text.bioShort[lang],
  principles: text.principles[lang],
  interests: text.interests[lang],
  timeline: text.timeline[lang],
});
export type Profile = ReturnType<typeof getProfile>;
