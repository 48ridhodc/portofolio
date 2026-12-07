import type { L, Locale, Project, ProjectData } from "@/types";

const year = "2025–2026";
const role: L = { en: "System Analyst & Web Developer", id: "System Analyst & Web Developer" };
const technologies = ["Laravel", "PHP", "JavaScript", "MySQL"];
const deliverables = ["PRD", "Use Case Diagram", "Activity Diagram", "Sequence Diagram", "Class Diagram", "ERD", "ERD → LRS", "LRS"];

// Same working method on all four projects (from the CV).
const process: L<string[]> = {
  en: [
    "Gathered user requirements (roles, problems, features) and wrote a Product Requirements Document (PRD) as the development reference.",
    "Designed the system with UML: use case, activity, sequence and class diagrams.",
    "Designed the database with an ERD, transformed it into an LRS, and implemented it in MySQL.",
    "Structured the website and planned the schedule and stages of the work.",
    "Built with Laravel using Agile Scrum and AI-assisted development.",
  ],
  id: [
    "Menggali kebutuhan pengguna (role, permasalahan, fitur) dan menyusun Product Requirements Document (PRD) sebagai acuan pengembangan.",
    "Merancang sistem dengan UML: use case, activity, sequence, dan class diagram.",
    "Merancang database melalui ERD, mentransformasikannya ke LRS, lalu mengimplementasikannya di MySQL.",
    "Menyusun struktur website serta mengatur jadwal dan tahapan pengerjaan proyek.",
    "Dikembangkan dengan Laravel menggunakan metode Agile Scrum dan pengembangan berbantuan AI.",
  ],
};

/**
 * Centralised project data, in English and Indonesian (facts taken from the CV).
 * Optional fields (problem, solution, results, liveUrl, githubUrl) render only when filled in.
 * Never put localhost URLs here. Diagrams: drop files into public/images/projects/<assetDir>/diagrams/.
 */
const data: ProjectData[] = [
  {
    slug: "konseling-smpn-2-teluknaga", number: "01", title: "Konseling SMPN 2 Teluknaga", year, technologies, role, deliverables, process,
    category: { en: "Education / School Counseling App", id: "Pendidikan / Aplikasi Bimbingan Konseling" },
    description: {
      en: "A school counseling service application with counseling and complaint monitoring, and user management with email-integrated registration.",
      id: "Aplikasi layanan bimbingan konseling sekolah dengan monitoring konseling, monitoring pengaduan, dan manajemen user dengan registrasi terintegrasi email.",
    },
    overview: {
      en: "A counseling service application for SMPN 2 Teluknaga, used by three roles: admin, teacher and student. It lets the school monitor counseling sessions and complaints, and manage users — registration is integrated with email.",
      id: "Aplikasi layanan bimbingan konseling untuk SMPN 2 Teluknaga yang digunakan tiga role: admin, guru, dan siswa. Sekolah dapat memonitor konseling dan pengaduan serta mengelola user — registrasi terintegrasi dengan email.",
    },
    features: { en: ["Counseling monitoring", "Complaint monitoring", "User management with email-integrated registration"], id: ["Monitoring konseling", "Monitoring pengaduan", "Manajemen user (registrasi dengan integrasi email)"] },
    userRoles: { en: ["Admin", "Teacher", "Student"], id: ["Admin", "Guru", "Siswa"] },
    diagramsUrl: "https://drive.google.com/drive/folders/1wxUVt4EHifAyf5JmEJlWaf3m_sb2wT_R?usp=drive_link",
    assetDir: "konseling-smpn", tone: { bg: "#C5FF41", fg: "#111111" },
  },
  {
    slug: "mts-ittihaadul-umam", number: "02", title: "SIAKAD MTs Ittihaadul Umam", year, technologies, role, deliverables, process,
    category: { en: "Education / Academic Information System", id: "Pendidikan / Sistem Informasi Akademik" },
    description: {
      en: "An academic information system covering finance and tuition (SPP), attendance and grade management, and academic administration.",
      id: "Sistem informasi akademik dengan fitur keuangan dan SPP, pengelolaan absensi dan nilai, serta pengelolaan akademik.",
    },
    overview: {
      en: "An academic information system (SIAKAD) for MTs Ittihaadul Umam with three user roles: admin, teacher and student. It brings finance and tuition, attendance and grades, and academic management into one application.",
      id: "Sistem informasi akademik (SIAKAD) untuk MTs Ittihaadul Umam dengan tiga role pengguna: admin, guru, dan siswa. Keuangan dan SPP, absensi dan nilai, serta pengelolaan akademik terkumpul dalam satu aplikasi.",
    },
    features: { en: ["Finance and tuition (SPP)", "Attendance management", "Grade management", "Academic management"], id: ["Keuangan dan SPP", "Pengelolaan absensi", "Pengelolaan nilai", "Pengelolaan akademik"] },
    userRoles: { en: ["Admin", "Teacher", "Student"], id: ["Admin", "Guru", "Siswa"] },
    diagramsUrl: "https://drive.google.com/drive/folders/1wxUVt4EHifAyf5JmEJlWaf3m_sb2wT_R?usp=drive_link",
    assetDir: "mts-ittihaadul-umam", tone: { bg: "#111111", fg: "#F5F0E8" },
  },
  {
    slug: "safari-dharma-raya", number: "03", title: "Safari Dharma Raya", year, technologies, role, deliverables, process,
    category: { en: "Transportation / Ticketing & Shipment System", id: "Transportasi / Sistem Tiket & Pengiriman" },
    description: {
      en: "A bus ticket sales and parcel shipment system with QR check-in and meal scanning, package tracking, and agent, bus, route and schedule management.",
      id: "Sistem penjualan tiket bus dan pengelolaan pengiriman dengan scan QR check-in dan makan, tracking paket, serta pengelolaan agen, bus, rute, dan jadwal.",
    },
    overview: {
      en: "A ticket sales and shipment management system for Safari Dharma Raya, used by three roles: super admin, agent admin and agency head. It handles bus ticket booking, QR scanning for check-in and meals, parcel shipping with tracking, and master data for agents, buses, routes and schedules.",
      id: "Sistem penjualan tiket dan pengelolaan pengiriman untuk Safari Dharma Raya yang digunakan tiga role: super admin, admin agen, dan kepala agen. Mencakup pemesanan tiket bus, scan QR untuk check-in dan makan, pengiriman paket dengan tracking, serta data agen, bus, rute, dan jadwal.",
    },
    features: {
      en: ["Bus ticket management and booking", "QR scan for check-in and meals", "Parcel shipment management and tracking", "Agent, bus, route and schedule data management"],
      id: ["Pengelolaan dan pemesanan tiket bus", "Scan QR untuk check-in dan makan", "Pengelolaan pengiriman dan tracking paket", "Pengelolaan data agen, bus, rute, dan jadwal"],
    },
    userRoles: { en: ["Super admin", "Agent admin", "Agency head"], id: ["Super admin", "Admin agen", "Kepala agen"] },
    diagramsUrl: "https://drive.google.com/drive/folders/1wxUVt4EHifAyf5JmEJlWaf3m_sb2wT_R?usp=drive_link",
    assetDir: "safari-dharma-raya", tone: { bg: "#8065FF", fg: "#F5F0E8" },
  },
  {
    slug: "whafi-light", number: "04", title: "Whafi Light", year, technologies: [...technologies, "Midtrans"], role, deliverables, process,
    category: { en: "Business / E-commerce", id: "Bisnis / E-commerce" },
    description: {
      en: "An online store for motorcycle accessories with category, product, brand, order and voucher management, live chat, and Midtrans payment gateway integration.",
      id: "Toko online aksesoris sepeda motor dengan manajemen kategori, produk, merk, pesanan, dan voucher, live chat, serta integrasi payment gateway Midtrans.",
    },
    overview: {
      en: "An e-commerce site for Whafi Light selling motorcycle accessories, with three roles: admin, customer and owner. The admin manages categories, products, brands, orders and vouchers; customers can chat live and pay through the Midtrans payment gateway.",
      id: "Situs e-commerce Whafi Light untuk aksesoris sepeda motor dengan tiga role: admin, customer, dan owner. Admin mengelola kategori, produk, merk, pesanan, dan voucher; customer dapat live chat dan membayar lewat payment gateway Midtrans.",
    },
    features: {
      en: ["Category, product and brand management", "Order and voucher management", "Live chat", "Midtrans payment gateway integration"],
      id: ["Manajemen kategori, produk, dan merk", "Manajemen pesanan dan voucher", "Live chat", "Integrasi payment gateway Midtrans"],
    },
    userRoles: { en: ["Admin", "Customer", "Owner"], id: ["Admin", "Customer", "Owner"] },
    diagramsUrl: "https://drive.google.com/drive/folders/1wxUVt4EHifAyf5JmEJlWaf3m_sb2wT_R?usp=drive_link",
    assetDir: "whafi-light", tone: { bg: "#FF6B4A", fg: "#111111" },
  },
];

const flat = (p: ProjectData, lang: Locale): Project => ({
  ...p,
  category: p.category[lang], description: p.description[lang], role: p.role[lang],
  features: p.features?.[lang], userRoles: p.userRoles?.[lang],
  overview: p.overview?.[lang], process: p.process?.[lang], problem: p.problem?.[lang], solution: p.solution?.[lang], results: p.results?.[lang],
});

export const getProjects = (lang: Locale): Project[] => data.map((p) => flat(p, lang));
export const getProject = (lang: Locale, slug: string) => getProjects(lang).find((p) => p.slug === slug);
export const projectSlugs = data.map((p) => p.slug);
