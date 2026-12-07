import type { L, Locale, Social } from "@/types";

/** Edit everything about you here (text fields exist in English and Indonesian). */
const base = {
  name: "Ridho Dwi Cahyo",
  monogram: "RDC",
  location: "Tangerang Selatan, Indonesia",
  email: "ridho.dwi.cahyo.484@gmail.com",
  /** Put a file in /public (e.g. /cv-ridho.pdf) and set the path to enable the download button. */
  resumeUrl: undefined as string | undefined,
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
  title: { en: "Web Developer & System Analyst", id: "Web Developer & System Analyst" } as L,
  bio: {
    en: "S1 Information Systems graduate from Universitas Pamulang (GPA 3.69) with a vocational background in Computer Network Engineering. Experienced in running the full system development cycle on four Laravel and MySQL web applications — from requirements analysis and writing PRDs to system design with UML, database design (ERD, LRS) and structuring the application — using Agile Scrum and AI-assisted development. Holds a BNSP Network Administrator certification; meticulous, adaptable, and motivated to keep growing in information technology.",
    id: "Lulusan S1 Sistem Informasi Universitas Pamulang (IPK 3,69) berlatar belakang SMK Teknik Jaringan Komputer. Berpengalaman menjalankan siklus pengembangan sistem pada empat aplikasi web berbasis Laravel dan MySQL, mulai dari analisis kebutuhan, penyusunan PRD, perancangan sistem dengan UML, perancangan database (ERD, LRS), hingga penyusunan struktur aplikasi, dengan metode Agile Scrum dan pengembangan berbantuan AI. Memiliki sertifikasi BNSP Network Administrator, teliti, adaptif, dan termotivasi untuk terus mengembangkan kompetensi di bidang teknologi informasi.",
  } as L,
  bioShort: {
    en: "Information Systems graduate with a computer-network background — analysing, designing and building web applications with Laravel and MySQL.",
    id: "S1 Sistem Informasi dengan latar belakang jaringan komputer — menganalisis, merancang, dan membangun aplikasi web dengan Laravel dan MySQL.",
  } as L,
  principles: {
    en: [
      { title: "Meticulous", text: "Small details decide whether a system can be trusted." },
      { title: "Adaptable", text: "From networks and databases to web interfaces — learning whatever a project needs." },
      { title: "Always growing", text: "Motivated to keep deepening skills in information technology." },
    ],
    id: [
      { title: "Teliti", text: "Detail kecil menentukan apakah sebuah sistem bisa dipercaya." },
      { title: "Adaptif", text: "Dari jaringan, database, sampai antarmuka web — belajar apa pun yang dibutuhkan project." },
      { title: "Terus berkembang", text: "Termotivasi untuk terus memperdalam kompetensi di bidang teknologi informasi." },
    ],
  } as L<{ title: string; text: string }[]>,
  interests: {
    en: ["Web application development", "System analysis & design (UML, ERD)", "Network administration"],
    id: ["Pengembangan aplikasi web", "Analisis & perancangan sistem (UML, ERD)", "Administrasi jaringan"],
  } as L<string[]>,
  timeline: {
    en: [
      { kind: "Projects", title: "Four Laravel & MySQL systems", place: "Education, transportation and e-commerce", note: "2025–2026" },
      { kind: "Education", title: "S1 Information Systems", place: "Universitas Pamulang · GPA 3.69", note: "Graduated 2026" },
      { kind: "Certification", title: "Network Administrator", place: "BNSP Competency Certificate (LSP Universitas Pamulang)", note: "Jan 2026" },
      { kind: "Work", title: "Motorcycle Delivery Driver Partner", place: "PT Astro Technologies Indonesia (Astro)", note: "Jun – Sep 2025" },
      { kind: "Work", title: "Employee", place: "PT Inspirasi Bisnis Nusantara (Haus) — miniPOS, stock and inventory", note: "Jan – Apr 2024" },
      { kind: "Work", title: "Warehouse Freelance", place: "J&T Express DC. Tekno — barcode scanning, package status", note: "Aug – Sep 2023" },
      { kind: "Work", title: "Kitchen Helper", place: "Pastoz Pamulang", note: "May – Oct 2022" },
      { kind: "Education", title: "Computer Network Engineering", place: "SMK Muhammadiyah 3 Tangsel", note: "2022" },
    ],
    id: [
      { kind: "Project", title: "Empat sistem Laravel & MySQL", place: "Pendidikan, transportasi, dan e-commerce", note: "2025–2026" },
      { kind: "Pendidikan", title: "S1 Sistem Informasi", place: "Universitas Pamulang · IPK 3,69", note: "Lulus 2026" },
      { kind: "Sertifikasi", title: "Network Administrator", place: "Sertifikat Kompetensi BNSP (LSP Universitas Pamulang)", note: "Jan 2026" },
      { kind: "Pekerjaan", title: "Mitra Driver Motor", place: "PT Astro Technologies Indonesia (Astro)", note: "Jun – Sep 2025" },
      { kind: "Pekerjaan", title: "Karyawan", place: "PT Inspirasi Bisnis Nusantara (Haus) — miniPOS, stok, dan inventaris", note: "Jan – Apr 2024" },
      { kind: "Pekerjaan", title: "Freelance Gudang", place: "J&T Express DC. Tekno — pemindaian barcode, status paket", note: "Agu – Sep 2023" },
      { kind: "Pekerjaan", title: "Helper Kitchen", place: "Pastoz Pamulang", note: "Mei – Okt 2022" },
      { kind: "Pendidikan", title: "Teknik Jaringan Komputer", place: "SMK Muhammadiyah 3 Tangsel", note: "2022" },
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
