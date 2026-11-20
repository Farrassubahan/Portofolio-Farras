# Muhammad Farras Subahan — Personal Web Portfolio

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![React Router](https://img.shields.io/badge/React_Router-v7-CA4245?style=flat-square&logo=react-router&logoColor=white)](https://reactrouter.com/)
[![Vercel Ready](https://img.shields.io/badge/Deploy-Vercel-black?style=flat-square&logo=vercel&logoColor=white)](https://vercel.com/)

Website portofolio pribadi untuk **Muhammad Farras Subahan** (`@Farrassubahan`), seorang Web Developer yang berdomisili di Karawang. Dibangun menggunakan **React, Vite, dan Tailwind CSS** dengan tema warna gelap khas **GitHub Dark Mode** (`#0d1117`, `#161b22`, `#30363d`), tata letak modern yang bersih, serta dilengkapi **halaman detail project terpisah** berbasis *client-side routing*.

---

## 📸 Tampilan & Konsep Desain

* **Warna Tema GitHub Asli:** Menggunakan palet resmi GitHub (`#0d1117` untuk latar kanvas utama, `#161b22` untuk kartu kontainer, `#30363d` untuk garis pembatas, teks primer `#e6edf3`, dan aksen biru `#58a6ff`).
* **Pendekatan Human-First (Anti AI-Slop):** Penjelasan profil ditulis secara wajar, jujur, dan mencerminkan kemampuan riil tanpa jargon berlebihan. Menampilkan fokus pada pemahaman alur sistem web dan pemanfaatan AI modern sebagai rekan coding untuk riset dan pemecahan masalah.
* **Halaman Detail Terpisah (`/projects/:id`):** Setiap project memiliki halaman studi kasus mandiri yang menyajikan latar belakang masalah, fitur utama, alur kerja sistem (*user flow*), dan navigasi ke project berikutnya.

---

## 🌟 Fitur & Bagian Website

1. **Sticky Navbar (`Farras.dev`):**
   * Navigasi instan ke setiap bagian halaman (*Home, Projects, Workflow, About, Contact*).
   * Tombol aksi cepat `Let's talk ↗`.

2. **Hero Section:**
   * Badge status ketersediaan kerja (*Available for work & freelance*).
   * Perkenalan peran sebagai Web Developer berbasis Laravel, PHP, dan Tailwind CSS.
   * Tombol CTA: *Lihat Project Gua*, tombol salin email dengan notifikasi *toast*, serta tautan ke GitHub dan LinkedIn.

3. **Featured Projects (Studi Kasus Nyata):**
   * Filter kategori: *All*, *Fullstack*, *Backend*, *Web App*.
   * Project nyata yang diangkat dari repositori lokal:
     * **BPROTIC Hub:** Web portal resmi dan CMS UKM Robotika Universitas Buana Perjuangan Karawang.
     * **DineTrack Resto:** Web reservasi meja dan menu restoran terintegrasi Midtrans Snap API.
     * **ArtisanHub:** Platform jasa pemesanan komisi gambar / ilustrasi digital dengan Google OAuth.
     * **Website Jurnal Ilmiah:** Sistem informasi pengajuan dan *peer-review* artikel ilmiah kampus.
     * **Job Queue Simulator:** Simulasi arsitektur background job worker asynchronous (PHP + MySQL).
     * **EcoVillage KKN:** Web edukasi pemilahan sampah dan profil kegiatan program KKN mahasiswa.

4. **Dedicated Project Detail Page (`/projects/:id`):**
   * Tautan kembali `← All projects`.
   * Badge tahun rilis dan judul besar studi kasus.
   * Tombol aksi *Share* (salin URL instan) dan tautan repositori *Source Code*.
   * Rincian spesifikasi peran, kategori, dan framework.
   * Latar belakang masalah yang diselesaikan.
   * Grid fitur dan fungsionalitas utama.
   * Alur kerja sistem (*flow step-by-step*).
   * Navigasi *Next & Previous Project* di bagian bawah.

5. **Bagaimana Alur Kerja Gua (Workflow):**
   Enam tahapan terstruktur yang selalu diterapkan dalam menangani project:
   * **Step 01 — Research & Kebutuhan Fitur:** Menggali kebutuhan klien, user story, dan batas fitur (MVP).
   * **Step 02 — Planning & Pemetaan Alur:** Menyusun alur kerja sistem, struktur database, dan prioritas halaman.
   * **Step 03 — Desain Halaman UI/UX:** Merancang tata letak yang bersih, intuitif, dan responsif di HP/laptop.
   * **Step 04 — Development (Coding):** Menulis kode modular dengan praktik terbaik dibantu AI modern.
   * **Step 05 — Testing & Bug Fixing:** Menguji fungsi formulir, validasi input, dan responsivitas layar.
   * **Step 06 — Deployment & Monitoring:** Setup ke hostingan/cloud, database, dan pemantauan kestabilan web.

6. **Tentang Gua & Matriks Keahlian:**
   * Narasi seputar cara kerja berbasis flow dan pemanfaatan AI.
   * Pengelompokan keahlian: *Backend & Database*, *Frontend & Styling*, serta *Tools & Daily Workflow*.

7. **Kontak & Formulir Pesan:**
   * Salin alamat email satu klik dengan notifikasi toast.
   * Tautan langsung ke profil GitHub dan LinkedIn.
   * Formulir pesan singkat terintegrasi *mailto client*.

---

## 🛠️ Tech Stack yang Digunakan

| Kategori | Teknologi |
| :--- | :--- |
| **Frontend Framework** | [React 19](https://react.dev/) |
| **Build Tool & Bundler** | [Vite 6](https://vitejs.dev/) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) |
| **Routing** | [React Router DOM v7](https://reactrouter.com/) |
| **Icons** | [Lucide React](https://lucide.dev/) + Custom SVG Icons |
| **Deployment Target** | [Vercel](https://vercel.com/) (Zero Config) |

---

## 📁 Struktur Direktori Project

```text
portofolio-web/
├── public/
│   ├── favicon.svg               # Favicon inisial FS
│   └── images/                   # Aset gambar publik
├── src/
│   ├── components/
│   │   ├── Navbar.jsx            # Header navigasi & tombol Let's talk
│   │   ├── Hero.jsx              # Hero banner & perkenalan profil
│   │   ├── Projects.jsx          # Grid kartu project dengan filter kategori
│   │   ├── Workflow.jsx          # 6 tahapan alur kerja pengerjaan project
│   │   ├── About.jsx             # Narasi tentang pengembang & cara kerja
│   │   ├── Skills.jsx            # Daftar teknologi & tools yang digunakan
│   │   ├── Contact.jsx           # Formulir kontak & salin email
│   │   ├── Footer.jsx            # Footer & copyright
│   │   ├── Icons.jsx             # Komponen icon SVG (GitHub & LinkedIn)
│   │   └── Toast.jsx             # Notifikasi toast mengambang
│   ├── data/
│   │   ├── projectsData.js       # Data lengkap 6 studi kasus project
│   │   ├── workflowData.js       # Data 6 tahapan alur kerja
│   │   └── experienceData.js     # Informasi profil & keahlian
│   ├── pages/
│   │   └── ProjectDetailPage.jsx # Halaman terpisah detail studi kasus project
│   ├── App.jsx                   # Konfigurasi routing utama
│   ├── index.css                 # Import Tailwind CSS & tema GitHub
│   └── main.jsx                  # Entry point React
├── index.html                    # Kerangka HTML utama & meta tag SEO
├── package.json
├── vercel.json                   # Konfigurasi SPA rewrite untuk Vercel
└── vite.config.js                # Konfigurasi Vite & Tailwind plugin
```

---

## 💻 Panduan Menjalankan Secara Lokal

Pastikan Anda telah menginstal [Node.js](https://nodejs.org/) di laptop Anda.

### 1. Clone Repositori
```bash
git clone https://github.com/Farrassubahan/Portofolio-Farras.git
cd Portofolio-Farras
```

### 2. Install Dependensi
```bash
npm install
```

### 3. Jalankan Server Development
```bash
npm run dev
```
Buka browser pada alamat: **`http://localhost:5173`**

### 4. Build untuk Produksi
```bash
npm run build
```
Hasil build yang dioptimalkan akan tersedia di folder `dist/`.

### 5. Preview Hasil Build
```bash
npm run preview
```
Buka browser pada alamat: **`http://localhost:4173`**

---

## 🚀 Panduan Deployment ke Vercel

Aplikasi ini adalah **100% Frontend (SPA)** dan dapat dideploy ke Vercel secara gratis dalam hitungan menit:

1. Push commit terbaru Anda ke GitHub:
   ```bash
   git add .
   git commit -m "feat: complete portfolio with separate project detail pages and workflow"
   git push origin main
   ```
2. Buka dashboard [Vercel](https://vercel.com) dan masuk dengan akun GitHub Anda.
3. Klik **"Add New Project"** lalu pilih repositori **`Portofolio-Farras`**.
4. Vercel akan otomatis mengenali framework **Vite**.
5. Klik **"Deploy"**. File `vercel.json` yang sudah disediakan akan memastikan rute halaman terpisah seperti `/projects/:id` tidak menghasilkan error 404 saat direfresh.

---

## 📬 Kontak & Hubungkan

* **Pengembang:** Muhammad Farras Subahan
* **GitHub:** [@Farrassubahan](https://github.com/Farrassubahan)
* **LinkedIn:** [Muhammad Farras Subahan](https://www.linkedin.com/in/muhammad-farras-subahan-76398b325/)
* **Email:** [muhammadfarrassubahan@gmail.com](mailto:muhammadfarrassubahan@gmail.com)
* **Lokasi:** Karawang, Jawa Barat, Indonesia

---

*© 2026 Muhammad Farras Subahan. All rights reserved.*
