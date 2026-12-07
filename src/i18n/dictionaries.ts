import type { Locale } from "@/types";

const en = {
  nav: { home: "Home", about: "About", projects: "Projects", contact: "Contact" },
  common: {
    availability: "Available for selected projects", skip: "Skip to content", openMenu: "Open menu", closeMenu: "Close menu",
    primaryNav: "Primary", mobileNav: "Mobile", footerNav: "Footer", language: "Language", viewProject: "View Project",
    allProjects: "All projects", moreAbout: "More about me", technologies: "Technologies", backHome: "Back home",
    notFound: "Page not found.", siteDesc: "Web applications built with Laravel and MySQL — from requirements analysis and UML/ERD design to development — for education, transportation and e-commerce.",
    builtWith: "Built with Next.js", screenshot: "Screenshot",
  },
  marquee: { text: "DESIGN — DEVELOPMENT — CREATIVITY — DIGITAL EXPERIENCE —", sr: "Design, development, creativity, digital experience.", aria: "Disciplines" },
  hero: {
    eyebrow: "Hello, I'm a creative developer", lines: ["Building digital", "experiences"], last: "that", accent: "matter.",
    aria: "Building digital experiences that matter.",
    desc: "I create thoughtful websites and digital experiences by combining technology, creativity, and attention to detail.",
    ctaWork: "Explore My Work", ctaTalk: "Let's Talk", name: "Name", title: "Title", location: "Location", status: "Status", portraitAlt: "Portrait of {name}",
  },
  projects: {
    selected: "Selected work", all: "All projects", title: "Four systems,", accent: "analysed and built.",
    pageEyebrow: "Index — 2025–2026", pageTitle: "Projects", pageIntro: "Four web applications developed and run in a local environment (not yet published), presented through screenshots and design diagrams.",
    metaDesc: "Four Laravel and MySQL systems — analysed, designed (UML, ERD, LRS) and built — for education, transportation and e-commerce.",
  },
  about: {
    label: "About", previewTitle: "Careful with details,", previewAccent: "curious about systems.", interests: "Interests", cta: "More about me",
    eyebrow: "About", resume: "Download resume", resumeSoon: "Resume — coming soon", touch: "Get in touch", philosophy: "Philosophy",
    technical: "Technical interests", background: "Background",
    altFormal: "{name} in a white shirt and black trousers", altGrad: "Graduation ceremony in a university hall",
    altShow: "Holding a laptop and a certificate", altStairs: "Standing on an industrial staircase", altFull: "{name}, full-length portrait",
  },
  skills: { label: "Skills & technologies", title: "The toolbox,", accent: "honestly.", todo: "To be added — edit data/skills.ts" },
  cta: { label: "Contact", title: "Have an idea? Let's", accent: "make it happen.", button: "Start a conversation" },
  project: {
    back: "All projects", year: "Year", role: "Role", category: "Category", stack: "Stack", overview: "Overview",
    process: "Design & development process", processSoon: "Process notes will be added soon.", problem: "Problem", solution: "Solution",
    results: "Results", technologies: "Technologies", previewTitle: "Preview", previewAccent: "across devices.", dmTitle: "Desktop", dmAnd: "&", dmEnd: "mobile",
    moreTitle: "More", moreAccent: "screenshots.", live: "Live website", github: "GitHub", prev: "Previous", next: "Next", nav: "Project navigation",
    altPreview: "preview", altMain: "main screenshot", altDesktop: "desktop", altMobile: "mobile",
    features: "Key features", roles: "User roles", design: "System analysis & design",
    designIntro: "Requirements, design and database artefacts produced for this project.", deliverables: "Deliverables",
    localNote: "Developed and run in a local environment (not yet published) — screens and design diagrams are shown here.",
    diagrams: "Design diagrams", openFull: "Open full size",
    driveButton: "View diagrams on Google Drive", driveShow: "Preview folder here", driveHide: "Hide folder", driveNote: "Opens the project's diagram folder (UML, ERD, LRS) in Google Drive.",
    diagramNames: { "use-case": "Use Case Diagram", activity: "Activity Diagram", sequence: "Sequence Diagram", class: "Class Diagram", erd: "ERD", "erd-to-lrs": "ERD → LRS", lrs: "LRS" },
  },
  mockup: {
    size: "Preview size", desktop: "Desktop", tablet: "Tablet", mobile: "Mobile", livePreview: "Live preview", showShot: "Show screenshot",
    openLive: "Open Live Website", shotPreview: "Screenshot Preview", liveCaption: "Live preview (embedding permitted by the site)",
    screens: { main: "Main", login: "Login", dashboard: "Dashboard" }, screensLabel: "Mobile screens", scroll: "Scrollable preview", scaledNote: "Desktop capture scaled to tablet width.", scrollHint: "Scroll inside the preview to see the full page.",
  },
  gallery: { prev: "Previous screenshot", next: "Next screenshot", show: "Show screenshot {n}", slot: "gallery slot" },
  contact: {
    label: "Contact", titleA: "Let's", titleB: "talk.", intro: "Have a project or an idea? Send a message and I'll reply as soon as I can.",
    email: "Email", location: "Location", status: "Status", social: "Social", metaDesc: "Get in touch with {name}.",
    form: {
      name: "Name", email: "Email", subject: "Subject", message: "Message", send: "Send message", sending: "Sending…",
      successTitle: "Message sent.", successBody: "Thank you — I'll get back to you soon.", again: "Send another", generic: "Something went wrong.",
      errors: { name: "Please enter your name", email: "Enter a valid email address", subject: "Please add a subject", message: "Message should be at least 10 characters" },
    },
    api: { rate: "Too many messages. Please try again later.", invalid: "Invalid request.", notConfigured: "Contact form is not configured yet. Please email directly.", failed: "Could not send your message. Please try again or email directly." },
  },
  footer: { rights: "All rights reserved" },
};

export type Dict = typeof en;

const id: Dict = {
  nav: { home: "Beranda", about: "Tentang", projects: "Project", contact: "Kontak" },
  common: {
    availability: "Tersedia untuk project pilihan", skip: "Langsung ke konten", openMenu: "Buka menu", closeMenu: "Tutup menu",
    primaryNav: "Utama", mobileNav: "Seluler", footerNav: "Footer", language: "Bahasa", viewProject: "Lihat Project",
    allProjects: "Semua project", moreAbout: "Selengkapnya tentang saya", technologies: "Teknologi", backHome: "Kembali ke beranda",
    notFound: "Halaman tidak ditemukan.", siteDesc: "Aplikasi web berbasis Laravel dan MySQL — dari analisis kebutuhan dan perancangan UML/ERD hingga pengembangan — untuk pendidikan, transportasi, dan e-commerce.",
    builtWith: "Dibuat dengan Next.js", screenshot: "Screenshot",
  },
  marquee: { text: "DESAIN — PENGEMBANGAN — KREATIVITAS — PENGALAMAN DIGITAL —", sr: "Desain, pengembangan, kreativitas, pengalaman digital.", aria: "Bidang keahlian" },
  hero: {
    eyebrow: "Halo, saya developer kreatif", lines: ["Membangun", "pengalaman", "digital yang"], last: "", accent: "berarti.",
    aria: "Membangun pengalaman digital yang berarti.",
    desc: "Saya membuat website dan pengalaman digital yang matang dengan memadukan teknologi, kreativitas, dan perhatian pada detail.",
    ctaWork: "Lihat Karya Saya", ctaTalk: "Mari Bicara", name: "Nama", title: "Profesi", location: "Lokasi", status: "Status", portraitAlt: "Potret {name}",
  },
  projects: {
    selected: "Karya pilihan", all: "Semua project", title: "Empat sistem,", accent: "dianalisis dan dibangun.",
    pageEyebrow: "Indeks — 2025–2026", pageTitle: "Project", pageIntro: "Empat aplikasi web yang dikembangkan dan dijalankan di lingkungan lokal (belum dipublikasikan), ditampilkan lewat screenshot dan diagram perancangan.",
    metaDesc: "Empat sistem Laravel dan MySQL — dianalisis, dirancang (UML, ERD, LRS), dan dibangun — untuk pendidikan, transportasi, dan e-commerce.",
  },
  about: {
    label: "Tentang", previewTitle: "Teliti pada detail,", previewAccent: "penasaran pada sistem.", interests: "Minat", cta: "Selengkapnya tentang saya",
    eyebrow: "Tentang", resume: "Unduh CV", resumeSoon: "CV — segera hadir", touch: "Hubungi saya", philosophy: "Prinsip kerja",
    technical: "Minat teknis", background: "Latar belakang",
    altFormal: "{name} berkemeja putih dan bercelana hitam", altGrad: "Upacara wisuda di aula universitas",
    altShow: "Memegang laptop dan sertifikat", altStairs: "Berdiri di tangga industrial", altFull: "{name}, potret seluruh badan",
  },
  skills: { label: "Skill & teknologi", title: "Perangkat kerja,", accent: "apa adanya.", todo: "Segera ditambahkan — edit data/skills.ts" },
  cta: { label: "Kontak", title: "Punya ide? Mari", accent: "wujudkan bersama.", button: "Mulai percakapan" },
  project: {
    back: "Semua project", year: "Tahun", role: "Peran", category: "Kategori", stack: "Stack", overview: "Ikhtisar",
    process: "Proses desain & pengembangan", processSoon: "Catatan proses akan segera ditambahkan.", problem: "Masalah", solution: "Solusi",
    results: "Hasil", technologies: "Teknologi", previewTitle: "Pratinjau", previewAccent: "di semua perangkat.", dmTitle: "Desktop", dmAnd: "&", dmEnd: "mobile",
    moreTitle: "Screenshot", moreAccent: "tambahan.", live: "Website live", github: "GitHub", prev: "Sebelumnya", next: "Berikutnya", nav: "Navigasi project",
    altPreview: "pratinjau", altMain: "screenshot utama", altDesktop: "desktop", altMobile: "mobile",
    features: "Fitur utama", roles: "Role pengguna", design: "Analisis & perancangan sistem",
    designIntro: "Artefak kebutuhan, perancangan, dan database yang dihasilkan untuk project ini.", deliverables: "Hasil kerja",
    localNote: "Dikembangkan dan dijalankan di lingkungan lokal (belum dipublikasikan) — tampilan dan diagram perancangan ditampilkan di sini.",
    diagrams: "Diagram perancangan", openFull: "Buka ukuran penuh",
    driveButton: "Lihat diagram di Google Drive", driveShow: "Tampilkan folder di halaman", driveHide: "Sembunyikan folder", driveNote: "Membuka folder diagram project (UML, ERD, LRS) di Google Drive.",
    diagramNames: { "use-case": "Use Case Diagram", activity: "Activity Diagram", sequence: "Sequence Diagram", class: "Class Diagram", erd: "ERD", "erd-to-lrs": "ERD → LRS", lrs: "LRS" },
  },
  mockup: {
    size: "Ukuran pratinjau", desktop: "Desktop", tablet: "Tablet", mobile: "Mobile", livePreview: "Pratinjau langsung", showShot: "Tampilkan screenshot",
    openLive: "Buka Website Live", shotPreview: "Pratinjau Screenshot", liveCaption: "Pratinjau langsung (penyematan diizinkan oleh situs)",
    screens: { main: "Utama", login: "Login", dashboard: "Dashboard" }, screensLabel: "Layar mobile", scroll: "Pratinjau yang bisa digulir", scaledNote: "Tangkapan desktop yang diskalakan ke lebar tablet.", scrollHint: "Gulir di dalam pratinjau untuk melihat seluruh halaman.",
  },
  gallery: { prev: "Screenshot sebelumnya", next: "Screenshot berikutnya", show: "Tampilkan screenshot {n}", slot: "slot galeri" },
  contact: {
    label: "Kontak", titleA: "Mari", titleB: "bicara.", intro: "Punya project atau ide? Kirim pesan dan saya akan membalas secepatnya.",
    email: "Email", location: "Lokasi", status: "Status", social: "Sosial media", metaDesc: "Hubungi {name}.",
    form: {
      name: "Nama", email: "Email", subject: "Subjek", message: "Pesan", send: "Kirim pesan", sending: "Mengirim…",
      successTitle: "Pesan terkirim.", successBody: "Terima kasih — saya akan segera membalas.", again: "Kirim lagi", generic: "Terjadi kesalahan.",
      errors: { name: "Silakan isi nama", email: "Masukkan alamat email yang valid", subject: "Silakan isi subjek", message: "Pesan minimal 10 karakter" },
    },
    api: { rate: "Terlalu banyak pesan. Silakan coba lagi nanti.", invalid: "Permintaan tidak valid.", notConfigured: "Formulir kontak belum dikonfigurasi. Silakan kirim email langsung.", failed: "Pesan tidak dapat dikirim. Coba lagi atau kirim email langsung." },
  },
  footer: { rights: "Hak cipta dilindungi" },
};

export const dictionaries: Record<Locale, Dict> = { en, id };
export const getDict = (lang: Locale) => dictionaries[lang];
