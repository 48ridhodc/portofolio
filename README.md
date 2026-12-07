# Ridho Dwi Cahyo — Portfolio (Next.js 15 + TypeScript + Tailwind 4)

    npm install
    cp .env.example .env.local   # isi RESEND_API_KEY untuk form kontak
    npm run dev                  # atau: npm run build && npm start

## Yang perlu kamu isi
- `src/data/profile.ts` — nama, bio, email, sosial media (kosong = disembunyikan), `resumeUrl`
- `src/data/projects.ts` — deskripsi, `overview`, `process`, `liveUrl`, `githubUrl` (opsional)
- `src/data/skills.ts` — skill (grup "Design & Interaction" masih kosong)
- Screenshot project: taruh `cover.webp`, `desktop.webp`, `mobile.webp`, dan file di `gallery/`
  pada `public/images/projects/<folder>/` — placeholder otomatis berganti.

## Otomatis ambil screenshot project lokal
    npx playwright install chromium      # sekali saja
    # edit URL tiap project di scripts/capture.mjs, jalankan project-nya, lalu:
    npm run shots                        # atau: npm run shots -- konseling-smpn

## Dua bahasa (EN / ID)
- URL: `/en/...` dan `/id/...`. Kunjungan ke `/` diarahkan otomatis (cookie `lang` → bahasa browser → English).
- Teks antarmuka: `src/i18n/dictionaries.ts` (satu objek `en`, satu objek `id`).
- Data: `data/profile.ts`, `data/projects.ts`, `data/skills.ts` — tiap teks punya `{ en, id }`.
- Menambah project: isi `category`, `description`, dan (opsional) `overview`/`process` dalam dua bahasa.

## Mockup perangkat (Desktop / Tablet / Mobile)
- `desktop.webp`, `tablet.webp`, `mobile.webp` boleh berupa screenshot **halaman penuh** — pratinjau bisa digulir di dalam bingkai.
- Tanpa `tablet.webp`, mode Tablet memakai tangkapan desktop yang diskalakan (landscape). Dengan `tablet.webp` → tampil portrait.
- Tanpa `mobile.webp`, mode Mobile menampilkan placeholder (tidak memalsukan tampilan ponsel).
- `npm run shots` membuat ketiganya otomatis dari project lokal.

## Beberapa layar mobile
Taruh beberapa file di folder project: `mobile.webp` atau `mobile-<nama>.webp` (mis. `mobile-dashboard.webp`, `mobile-login.webp`).
Jika ada lebih dari satu, muncul tombol pilihan di bawah bingkai ponsel (Dashboard / Login). Label `login` & `dashboard` sudah diterjemahkan.

## Diagram perancangan (UML, ERD, LRS)
Taruh gambar di `public/images/projects/<folder>/diagrams/` dengan nama:
`use-case.webp`, `activity.webp`, `sequence.webp`, `class.webp`, `erd.webp`, `erd-to-lrs.webp`, `lrs.webp`
(boleh lebih dari satu per jenis: `activity-login.webp`, `activity-pembayaran.webp`). Tab diagram muncul otomatis di halaman detail project.

## Link Google Drive untuk diagram
Di `src/data/projects.ts`, buka komentar `// diagramsUrl: ...` pada project dan isi dengan link folder Drive.
Folder harus dibagikan "Siapa saja yang memiliki link → Viewer", kalau tidak pengunjung akan diminta akses.
