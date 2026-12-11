# Muhammad Farras Subahan (@Farrassubahan) | Portofolio Web

Website portofolio pribadi untuk **Muhammad Farras Subahan** (`@Farrassubahan`), seorang **Backend & Full-Stack Web Developer** yang berdomisili di Karawang. Project ini dibangun dengan **React 19, Vite, Tailwind CSS v4, dan React Router DOM v7** untuk menampilkan fokus pada arsitektur backend, perancangan REST API, skema database relasional, serta daftar lengkap 14 project yang diselaraskan dengan profil GitHub.

## Fitur Utama

1. **Header & Pengalih Tema (Dark / Light):**
   - Navigasi cepat ke bagian halaman (`Overview`, `Project`, `Alur Kerja`, `Tech Stack`, `Kontak`), tautan langsung ke GitHub (`https://github.com/Farrassubahan`), serta menu seluler yang ramah keyboard.
   - Mendukung mode tema gelap dan terang yang tersimpan otomatis di `localStorage`.

2. **Hero Interaktif & Simulasi Alur Logic API:**
   - Sapaan *"Halo, saya Muhammad Farras Subahan."* dengan animasi ketik dari kiri ke kanan (dilengkapi tombol ulangi animasi dan dukungan `prefers-reduced-motion`).
   - Panel interaktif **Simulasi Alur Logic API** (`BackendFlowSandbox`) untuk menelusuri alur middleware, validasi input, dan contoh request/response JSON dari project **DineTrack Reservasi API**, **Job Queue Simulator**, **Starship Data Plane**, dan **Portal AGI**.

3. **Katalog 14 Project & Halaman Studi Kasus (`/projects/:id`):**
   - Sorotan utama untuk project backend dan enterprise (**Portal AGI: Alat Ukur QC**, **Starship Data Plane**, **Job Queue Simulator**).
   - Filter kategori (`Semua`, `Backend & API`, `Fullstack Web`, `Mobile & Frontend`, `Tools & Desktop`), pencarian kata kunci, dan pengalih tampilan **Kartu / Daftar**.
   - Setiap project memiliki halaman detail terpisah (`/projects/:id`) berisi latar belakang teknis, fitur utama, alur kerja sistem, komposisi bahasa repositori (jika tersedia), serta tautan ke repositori GitHub.

4. **Alur Kerja Pengembangan & Matriks Tech Stack Interaktif:**
   - Penjelajah 6 tahapan alur kerja dari analisis kebutuhan hingga deployment dan pemantauan.
   - Matriks tech stack (**Backend & Core**, **Frontend & Mobile**, **Database & Tools**) yang terhubung langsung ke daftar project terkait.

5. **Kontak & Validasi Formulir:**
   - Tombol salin email satu klik dengan notifikasi toast yang mendukung tombol `Escape`.
   - Formulir ringkasan kebutuhan dengan pemilihan topik, validasi kolom, dan integrasi `mailto:`.

## Tech Stack

- **Frontend Framework:** React 19
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4
- **Routing:** React Router DOM v7
- **Linter:** Oxlint
- **Deployment Target:** Vercel (dengan `vercel.json` SPA rewrite)

## Struktur Project

```text
portofolio-web/
├── public/
│   ├── favicon.svg
│   └── logos/                    # 14 logo project dari profil GitHub
├── src/
│   ├── components/
│   │   ├── About.jsx             # Narasi fokus teknis & tab pendekatan kerja
│   │   ├── BackendFlowSandbox.jsx# Simulasi interaktif alur endpoint & guard 422
│   │   ├── Contact.jsx           # Kanal kontak & formulir dengan validasi
│   │   ├── Footer.jsx            # Navigasi footer & tautan profil
│   │   ├── Hero.jsx              # Sapaan animasi ketik & metadata profil
│   │   ├── Icons.jsx             # Kumpulan ikon SVG khusus
│   │   ├── Navbar.jsx            # Navigasi sticky, tema, & menu mobile
│   │   ├── Projects.jsx          # Sorotan flagship, filter, cari, & daftar 14 project
│   │   ├── Skills.jsx            # Matriks tech stack terhubung ke project
│   │   ├── Toast.jsx             # Notifikasi status mengambang
│   │   └── Workflow.jsx          # Penjelajah 6 tahapan alur kerja
│   ├── data/
│   │   ├── experienceData.js     # Profil, fokus teknis, stack, & skenario API sandbox
│   │   ├── projectsData.js       # Data lengkap 14 project dari profil GitHub
│   │   └── workflowData.js       # Data 6 tahapan pengerjaan sistem
│   ├── pages/
│   │   └── ProjectDetailPage.jsx # Halaman detail studi kasus per project
│   ├── App.jsx                   # Routing utama, state tema, & skip link
│   ├── index.css                 # Token warna dark/light & aturan aksesibilitas
│   └── main.jsx
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```

## Menjalankan Secara Lokal

Pastikan [Node.js](https://nodejs.org/) sudah terpasang.

```bash
npm install
npm run dev
```

Buka `http://localhost:5173` di browser.

Perintah lain yang tersedia:
- `npm run lint` untuk menjalankan `oxlint`
- `npm run build` untuk membuat build produksi di `dist/`
- `npm run preview` untuk meninjau hasil build di `http://localhost:4173`

## Tautan

- **GitHub:** [https://github.com/Farrassubahan](https://github.com/Farrassubahan)
- **LinkedIn:** [Muhammad Farras Subahan](https://www.linkedin.com/in/muhammad-farras-subahan-76398b325/)
- **Email:** [muhammadfarrassubahan@gmail.com](mailto:muhammadfarrassubahan@gmail.com)
