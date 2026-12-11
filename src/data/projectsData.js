export const projectsData = [
  {
    id: "portal-agi",
    featured: true,
    isPrivate: true,
    statusLabel: "Enterprise · Active",
    repo: "PT Asano Gear Indonesia / portal-agi",
    repoUrl: "https://github.com/Farrassubahan",
    demoUrl: null,
    logo: "/logos/portalagi.svg",
    title: "Portal AGI: Alat Ukur QC",
    shortTitle: "Portal AGI",
    category: "Backend & API",
    filterKey: "Backend & API",
    role: "Maintainer & Backend Developer",
    description:
      "Melanjutkan pengembangan portal operasional PT Asano Gear Indonesia berbasis Laravel 8 dan PostgreSQL, mulai dari penambahan fitur sesuai permintaan user, perbaikan bug pada codebase eksisting, hingga pengelolaan alat ukur QC, kalibrasi, dan sertifikat.",
    tags: ["Maintainer", "Laravel 8", "PostgreSQL"],
    techStack: ["Laravel 8", "PHP", "PostgreSQL", "Blade", "JavaScript"],
    languages: {
      PHP: 62,
      Blade: 24,
      JavaScript: 14
    },
    overview: [
      "Portal AGI adalah sistem internal PT Asano Gear Indonesia berbasis Laravel 8 dan PostgreSQL yang sebelumnya sudah dibangun dan dijalankan oleh developer terdahulu. Di sini saya tidak membuat aplikasi dari nol untuk sekadar memantau status, melainkan melanjutkan pengembangan sistem operasional yang aktif dipakai sehari-hari.",
      "Pekerjaan utama saya berfokus pada melanjutkan fitur sesuai permintaan baru dari user (user request), menyesuaikan logika bisnis backend, serta menambah atau menyempurnakan alur pengelolaan metrologi QC, pelacakan kalibrasi alat ukur, dan sertifikat.",
      "Selain mengerjakan permintaan fitur baru, saya juga bertanggung jawab menelusuri serta memperbaiki bug yang muncul pada modul eksisting. Tantangannya adalah membaca struktur kode yang sudah ada, memahami relasi data di PostgreSQL, lalu menerapkan perbaikan atau perubahan logika tanpa mengganggu modul lain yang sudah berjalan."
    ],
    features: [
      {
        title: "Pengembangan Fitur Sesuai User Request",
        desc: "Menerjemahkan kebutuhan baru dari pengguna internal menjadi perubahan alur logika backend, validasi input, dan query PostgreSQL."
      },
      {
        title: "Investigasi & Perbaikan Bug Produksi",
        desc: "Menelusuri akar masalah pada codebase warisan developer sebelumnya dan memperbaiki bug logika maupun alur data."
      },
      {
        title: "Pengelolaan Kalibrasi & Sertifikat QC",
        desc: "Mengembangkan modul pencatatan alat ukur QC, jadwal kalibrasi berkala, serta keterkaitan data sertifikat."
      },
      {
        title: "Pemeliharaan Codebase Laravel 8 & PostgreSQL",
        desc: "Menjaga konsistensi skema database, hak akses pengguna, dan stabilitas transaksi saat fitur terus bertambah."
      }
    ],
    flow: [
      "Menerima laporan bug atau permintaan pengembangan fitur baru (user request) dari pengguna internal.",
      "Membaca kode eksisting di Laravel 8 serta memeriksa relasi tabel dan aturan data di PostgreSQL.",
      "Mengimplementasikan perbaikan bug atau logika fitur baru beserta validasi dan pengecekan hak akses.",
      "Menguji alur transaksi secara menyeluruh agar modul baru maupun modul lama tetap berjalan normal."
    ]
  },
  {
    id: "starship-data-plane",
    featured: true,
    isPrivate: true,
    statusLabel: "Private · Go Service",
    repo: "Farrassubahan/StarShip---Data-Plant",
    repoUrl: "https://github.com/Farrassubahan",
    demoUrl: null,
    logo: "/logos/starship.svg",
    title: "Starship Data Plane",
    shortTitle: "Starship Data Plane",
    category: "Backend & API",
    filterKey: "Backend & API",
    role: "Backend Engineer",
    description:
      "Layanan backend data plane untuk komputasi cloud yang dibangun bersih menggunakan Go standard library (stdlib) dan automasi skrip runtime.",
    tags: ["Go", "Cloud", "REST API"],
    techStack: ["Go (stdlib)", "REST API", "PowerShell", "Shell"],
    languages: {
      Go: 69,
      PowerShell: 20,
      Shell: 9
    },
    overview: [
      "Starship Data Plane adalah layanan backend yang dirancang dengan Go standard library tanpa bergantung pada framework berat.",
      "Fokus utama pengerjaannya terletak pada bagaimana layer data plane menerima request HTTP, memvalidasi kontrak layanan, serta mengembalikan respons JSON secara konsisten.",
      "Penggunaan skrip PowerShell dan Shell di dalam repositori membantu otomatisasi setup, pengujian lokal, dan alur eksekusi service di lingkungan yang berbeda."
    ],
    features: [
      {
        title: "Routing & Handler Go Stdlib",
        desc: "Menulis HTTP server dan pemetaan rute langsung di atas paket standar Go agar tetap ringan dan transparan."
      },
      {
        title: "Antarmuka REST API Terstruktur",
        desc: "Menyediakan endpoint JSON untuk kebutuhan komunikasi data plane dengan kontrol status HTTP yang jelas."
      },
      {
        title: "Skrip Otomasi Operasional",
        desc: "Didukung skrip PowerShell dan Shell untuk menjalankan tugas runner serta verifikasi alur service."
      }
    ],
    flow: [
      "Request masuk ke HTTP multiplexer Go dan melewati pemeriksaan method serta header.",
      "Handler memproses logika data plane sesuai endpoint yang dituju.",
      "Service menuliskan response JSON beserta status code yang sesuai ke pemanggil."
    ]
  },
  {
    id: "job-queue-simulator",
    featured: true,
    isPrivate: false,
    statusLabel: "Public · Backend Engine",
    repo: "Farrassubahan/php-job-queue-simulator",
    repoUrl: "https://github.com/Farrassubahan/php-job-queue-simulator",
    demoUrl: null,
    logo: "/logos/job-queue.svg",
    title: "Job Queue Simulator",
    shortTitle: "Job Queue Simulator",
    category: "Backend & API",
    filterKey: "Backend & API",
    role: "Backend Developer",
    description:
      "Engine antrean background job menggunakan Native PHP dan MySQL, lengkap dengan CLI worker daemon, mekanisme retry otomatis, dan Dead Letter Queue (DLQ).",
    tags: ["PHP", "MySQL", "CLI Worker"],
    techStack: ["Native PHP", "MySQL", "PDO", "CLI Worker Daemon", "AJAX Polling"],
    languages: null,
    overview: [
      "Tugas berat di aplikasi web seperti pengiriman email massal atau pemrosesan laporan sebaiknya dipindahkan ke proses latar belakang agar request pengguna tidak tertahan.",
      "Project ini dibangun dengan Native PHP dan MySQL tanpa framework untuk mempelajari mekanisme dasar sistem antrean seperti Laravel Queue atau message broker.",
      "Arsitekturnya memisahkan peran Producer yang mendaftarkan job ke tabel antrean dan CLI Worker Daemon yang mengeksekusi tugas secara asynchronous."
    ],
    features: [
      {
        title: "Arsitektur Producer-Consumer",
        desc: "Request web hanya memasukkan job ke antrean MySQL sehingga waktu tunggu di sisi klien tetap singkat."
      },
      {
        title: "CLI Worker Daemon & Atomic Lock",
        desc: "Worker berjalan di latar belakang dengan penguncian baris data agar tugas tidak diproses ganda."
      },
      {
        title: "Retry Policy & Dead Letter Queue",
        desc: "Job yang gagal dicoba ulang hingga batas percobaan sebelum dipindahkan ke tabel DLQ untuk peninjauan."
      },
      {
        title: "Panel Pemantauan Antrean",
        desc: "Menampilkan status pending, processing, selesai, serta durasi eksekusi setiap tugas."
      }
    ],
    flow: [
      "Producer mendaftarkan payload job baru dengan status awal pending ke tabel jobs di MySQL.",
      "Worker daemon membaca antrean, mengunci satu job, dan mengubah statusnya menjadi processing.",
      "Handler menjalankan logika tugas sambil mencatat waktu mulai dan durasi proses.",
      "Jika terjadi kegagalan berulang melebihi batas retry, job dipindahkan ke tabel dead_jobs."
    ]
  },
  {
    id: "php-api-client-server",
    featured: false,
    isPrivate: false,
    statusLabel: "Public · Client-Server",
    repo: "Farrassubahan/php-api-client-server-architecture",
    repoUrl: "https://github.com/Farrassubahan/php-api-client-server-architecture",
    demoUrl: null,
    logo: "/logos/php-api.svg",
    title: "PHP API Client-Server",
    shortTitle: "PHP API Client-Server",
    category: "Backend & API",
    filterKey: "Backend & API",
    role: "Backend & Architecture Developer",
    description:
      "Server REST API berbasis Native PHP yang dipasangkan dengan aplikasi klien MVC modular menggunakan PHP cURL untuk memisahkan logika data dan tampilan.",
    tags: ["Native PHP", "REST API", "cURL"],
    techStack: ["Native PHP", "REST API", "cURL", "MVC Architecture", "JSON"],
    languages: null,
    overview: [
      "Project ini mengeksplorasi pemisahan tegas antara layanan penyedia data (REST API server) dan aplikasi konsumen (MVC client) menggunakan Native PHP.",
      "Tujuannya adalah memahami alur komunikasi HTTP antar-aplikasi secara langsung tanpa bantuan abstraksi framework, mulai dari parsing method hingga membaca payload JSON lewat cURL."
    ],
    features: [
      {
        title: "REST API Server Mandiri",
        desc: "Menangani operasi CRUD, validasi payload, dan pengembalian status HTTP serta body JSON."
      },
      {
        title: "Aplikasi Klien MVC Modular",
        desc: "Mengonsumsi endpoint API server melalui wrapper PHP cURL sebelum menampilkan data ke view."
      },
      {
        title: "Pemisahan Layer Data & UI",
        desc: "Aplikasi klien tidak mengakses database langsung, seluruh mutasi data melewati endpoint API."
      }
    ],
    flow: [
      "Pengguna berinteraksi melalui halaman aplikasi klien MVC.",
      "Controller klien mengirimkan request HTTP (GET, POST, PUT, DELETE) ke API server menggunakan cURL.",
      "API server memvalidasi request, memproses data, dan membalas dengan JSON terstruktur.",
      "Klien mem-parsing JSON dan merender hasil atau pesan error ke pengguna."
    ]
  },
  {
    id: "dinetrack-reservasi-api",
    featured: false,
    isPrivate: false,
    statusLabel: "Public · REST API",
    repo: "Farrassubahan/reservasiapi",
    repoUrl: "https://github.com/Farrassubahan/reservasiapi",
    demoUrl: null,
    logo: "/logos/reservasi.svg",
    title: "DineTrack Reservasi API",
    shortTitle: "DineTrack Reservasi API",
    category: "Backend & API",
    filterKey: "Backend & API",
    role: "Backend Developer",
    description:
      "API reservasi meja restoran dan pre-order menu berbasis Laravel 10 yang dilengkapi autentikasi JWT serta integrasi payment gateway Midtrans.",
    tags: ["Laravel 10", "Midtrans", "JWT Auth"],
    techStack: ["Laravel 10", "JWT Auth", "Midtrans Snap", "REST API", "MySQL"],
    languages: null,
    overview: [
      "DineTrack Reservasi API berfokus pada logika pemesanan meja restoran agar tidak terjadi bentrok jadwal pada tanggal dan sesi jam yang sama.",
      "Selain mengatur reservasi meja dan pre-order menu makanan, backend ini mengelola autentikasi token JWT serta alur pembayaran nontunai lewat Midtrans beserta callback status transaksi."
    ],
    features: [
      {
        title: "Validasi Sesi & Ketersediaan Meja",
        desc: "Mengecek kapasitas dan jadwal meja yang belum terisi sebelum transaksi reservasi dibuat."
      },
      {
        title: "Autentikasi JWT Stateless",
        desc: "Mengamankan endpoint pelanggan dan staf menggunakan token JWT pada header Authorization."
      },
      {
        title: "Integrasi Pembayaran Midtrans",
        desc: "Menghasilkan token transaksi Midtrans dan memperbarui status pembayaran lewat webhook."
      },
      {
        title: "Pre-Order Menu Restoran",
        desc: "Menghubungkan data reservasi meja dengan daftar menu yang dipesan terlebih dahulu."
      }
    ],
    flow: [
      "Klien melakukan login untuk memperoleh token JWT.",
      "Pengguna memilih tanggal, jam berkunjung, meja yang tersedia, serta menu makanan.",
      "Backend membuat record reservasi dan meminta token transaksi ke API Midtrans.",
      "Notifikasi webhook dari Midtrans memperbarui status pembayaran reservasi secara otomatis."
    ]
  },
  {
    id: "pengaduan-fh-unsika",
    featured: false,
    isPrivate: false,
    statusLabel: "Public · Fullstack",
    repo: "Farrassubahan/web-pengaduan-FH-Unsika",
    repoUrl: "https://github.com/Farrassubahan/web-pengaduan-FH-Unsika",
    demoUrl: null,
    logo: "/logos/fh-unsika.svg",
    title: "Pengaduan FH Unsika",
    shortTitle: "Pengaduan FH Unsika",
    category: "Fullstack Web",
    filterKey: "Fullstack Web",
    role: "Full-Stack Web Developer",
    description:
      "Portal web pengaduan dan pelaporan Fakultas Hukum Unsika yang dibangun dengan Laravel 11, Blade, dan database MySQL.",
    tags: ["Laravel 11", "Blade", "MySQL"],
    techStack: ["Laravel 11", "Blade", "MySQL", "PHP"],
    languages: null,
    overview: [
      "Portal Pengaduan FH Unsika dibuat untuk menampung laporan dan aspirasi di lingkungan Fakultas Hukum secara terpusat menggantikan alur pelaporan yang tersebar.",
      "Backend Laravel 11 mengatur pengiriman laporan, lampiran bukti, serta pembaruan status tindak lanjut oleh pengelola portal."
    ],
    features: [
      {
        title: "Formulir Pelaporan Terstruktur",
        desc: "Mengumpulkan kategori pengaduan, kronologi laporan, dan data pendukung secara tervalidasi."
      },
      {
        title: "Pelacakan Status Pengaduan",
        desc: "Menyimpan status perkembangan laporan sehingga pengelola mudah menindaklanjuti setiap aduan."
      },
      {
        title: "Panel Administrasi Laravel 11",
        desc: "Memudahkan verifikasi dan pembaruan status laporan masuk melalui antarmuka Blade yang ringkas."
      }
    ],
    flow: [
      "Pelapor mengisi formulir pengaduan dan mengirimkan data melalui rute tervalidasi.",
      "Backend menyimpan data laporan ke MySQL dengan status awal menunggu peninjauan.",
      "Petugas atau admin memeriksa daftar pengaduan di dashboard dan memperbarui status penanganannya."
    ]
  },
  {
    id: "l-farpus-library",
    featured: false,
    isPrivate: false,
    statusLabel: "Public · Fullstack",
    repo: "Farrassubahan/Perpustakaan-Laravel-5",
    repoUrl: "https://github.com/Farrassubahan/Perpustakaan-Laravel-5",
    demoUrl: null,
    logo: "/logos/library.svg",
    title: "L Farpus Library",
    shortTitle: "L Farpus Library",
    category: "Fullstack Web",
    filterKey: "Fullstack Web",
    role: "Web Developer",
    description:
      "Sistem informasi perpustakaan dan pengelolaan sirkulasi peminjaman buku berbasis Laravel, MySQL, dan Bootstrap.",
    tags: ["Laravel", "MySQL", "Bootstrap"],
    techStack: ["Laravel", "MySQL", "Bootstrap", "Blade", "PHP"],
    languages: null,
    overview: [
      "L Farpus Library merupakan sistem informasi untuk mengelola katalog koleksi buku, data anggota, dan pencatatan sirkulasi peminjaman serta pengembalian.",
      "Project ini membangun dasar pemahaman alur transaksi CRUD relasional di Laravel dan penataan tampilan menggunakan Bootstrap."
    ],
    features: [
      {
        title: "Katalog Buku & Kategori",
        desc: "Pencatatan stok buku, informasi pengarang, penerbit, dan ketersediaan eksemplar."
      },
      {
        title: "Pencatatan Sirkulasi Peminjaman",
        desc: "Mengelola transaksi peminjaman dan pengembalian buku dengan pembaruan stok otomatis."
      },
      {
        title: "Manajemen Data Anggota",
        desc: "Menyimpan identitas peminjam untuk menghubungkan setiap transaksi sirkulasi di MySQL."
      }
    ],
    flow: [
      "Petugas menambahkan data buku dan anggota perpustakaan ke dalam sistem.",
      "Saat transaksi peminjaman dicatat, stok buku tersedia berkurang sesuai jumlah pinjaman.",
      "Ketika buku dikembalikan, status transaksi diperbarui dan stok buku kembali tersedia."
    ]
  },
  {
    id: "bprotic-web-academy",
    featured: false,
    isPrivate: false,
    statusLabel: "Public · Mobile App",
    repo: "Farrassubahan/FundamentalWeb---app",
    repoUrl: "https://github.com/Farrassubahan/FundamentalWeb---app",
    demoUrl: null,
    logo: "/logos/web-academy.png",
    title: "BPROTIC Web Academy",
    shortTitle: "BPROTIC Web Academy",
    category: "Mobile & Frontend",
    filterKey: "Mobile & Frontend",
    role: "Mobile App Developer",
    description:
      "Aplikasi mobile offline-first untuk belajar dasar HTML, CSS, dan JavaScript dengan materi terstruktur dan latihan interaktif.",
    tags: ["Expo", "React Native", "TypeScript"],
    techStack: ["Expo", "React Native", "TypeScript"],
    languages: null,
    overview: [
      "BPROTIC Web Academy dirancang agar pelajar dapat mempelajari fondasi pemrograman web (HTML, CSS, dan JavaScript) langsung dari perangkat mobile tanpa bergantung pada koneksi internet.",
      "Seluruh struktur modul, progres pembelajaran, dan latihan interaktif dijalankan secara lokal dengan arsitektur offline-first menggunakan Expo dan TypeScript."
    ],
    features: [
      {
        title: "Arsitektur Offline-First",
        desc: "Materi dan latihan tersimpan lokal sehingga aplikasi tetap dapat dipakai tanpa jaringan internet."
      },
      {
        title: "Latihan Materi Bertahap",
        desc: "Menyajikan jalur belajar HTML, CSS, dan JavaScript secara berurutan dengan latihan ringan."
      },
      {
        title: "Basis Kode TypeScript",
        desc: "Struktur modul dan tipe data komponen dijaga konsisten menggunakan TypeScript di Expo."
      }
    ],
    flow: [
      "Pengguna membuka aplikasi dan memilih jalur belajar HTML, CSS, atau JavaScript.",
      "Aplikasi memuat materi modul dan soal latihan secara lokal di perangkat.",
      "Progres penyelesaian disimpan agar pengguna dapat melanjutkan dari bagian terakhir."
    ]
  },
  {
    id: "bprotic-sempoa",
    featured: false,
    isPrivate: false,
    statusLabel: "Public · Mobile App",
    repo: "Farrassubahan/SEMPOA-BPROTIC",
    repoUrl: "https://github.com/Farrassubahan/SEMPOA-BPROTIC",
    demoUrl: null,
    logo: "/logos/sempoa.png",
    title: "BPROTIC Sempoa",
    shortTitle: "BPROTIC Sempoa",
    category: "Mobile & Frontend",
    filterKey: "Mobile & Frontend",
    role: "Mobile App Developer",
    description:
      "Aplikasi mobile latihan berhitung mental dan sempoa interaktif dengan mode offline-first menggunakan Expo, React Native, dan TypeScript.",
    tags: ["Expo", "React Native", "TypeScript"],
    techStack: ["Expo", "React Native", "TypeScript"],
    languages: null,
    overview: [
      "BPROTIC Sempoa membantu pengguna melatih kecepatan berhitung aritmetika mental dan penggunaan sempoa secara interaktif di perangkat seluler.",
      "Aplikasi dibangun dengan React Native Expo dan TypeScript agar responsif terhadap sentuhan serta dapat digunakan kapan saja tanpa koneksi internet."
    ],
    features: [
      {
        title: "Simulasi Sempoa Interaktif",
        desc: "Pengguna dapat menggeser manik-manik sempoa secara langsung untuk memahami nilai posisi angka."
      },
      {
        title: "Mode Latihan Offline-First",
        desc: "Sesi latihan berhitung berjalan sepenuhnya di perangkat tanpa ketergantungan server."
      },
      {
        title: "State Latihan Terstruktur",
        desc: "Validasi jawaban dan tingkat latihan dikelola rapi dengan state TypeScript."
      }
    ],
    flow: [
      "Pengguna memilih mode latihan sempoa atau berhitung mental.",
      "Aplikasi membangkitkan soal latihan dan merekam interaksi input pengguna.",
      "Hasil ketepatan jawaban langsung dievaluasi di perangkat secara instan."
    ]
  },
  {
    id: "bprotic-course-portal",
    featured: false,
    isPrivate: false,
    statusLabel: "Public · Web Portal",
    repo: "Farrassubahan/bprotic-online-course",
    repoUrl: "https://github.com/Farrassubahan/bprotic-online-course",
    demoUrl: null,
    logo: "/logos/bprotic-course.svg",
    title: "BPROTIC Course Portal",
    shortTitle: "BPROTIC Course Portal",
    category: "Mobile & Frontend",
    filterKey: "Mobile & Frontend",
    role: "Frontend Web Developer",
    description:
      "Portal silabus online untuk kursus pengembangan web dan mobile BPROTIC yang dibangun dengan JavaScript, Bootstrap, dan HTML5.",
    tags: ["JavaScript", "Bootstrap", "HTML5"],
    techStack: ["JavaScript", "Bootstrap", "HTML5", "CSS3"],
    languages: null,
    overview: [
      "BPROTIC Course Portal menjadi halaman referensi kurikulum dan silabus bagi peserta kelas pengembangan web maupun mobile di lingkungan BPROTIC.",
      "Dirancang ringan menggunakan HTML5, Bootstrap, dan JavaScript agar mudah diakses dari berbagai perangkat."
    ],
    features: [
      {
        title: "Daftar Silabus Terstruktur",
        desc: "Menampilkan pembagian materi belajar web dan mobile secara urut per pertemuan."
      },
      {
        title: "Antarmuka Ringan & Responsif",
        desc: "Menggunakan grid Bootstrap dan JavaScript ringan agar cepat dibuka di browser."
      }
    ],
    flow: [
      "Peserta membuka portal silabus untuk melihat daftar trek materi yang tersedia.",
      "Pengguna menavigasi detail topik per modul menggunakan kontrol JavaScript di halaman."
    ]
  },
  {
    id: "portofolio-farras",
    featured: false,
    isPrivate: false,
    statusLabel: "Public · Web App",
    repo: "Farrassubahan/Portofolio-Farras",
    repoUrl: "https://github.com/Farrassubahan/Portofolio-Farras",
    demoUrl: null,
    logo: "/logos/portfolio.svg",
    title: "Portofolio Farras",
    shortTitle: "Portofolio Farras",
    category: "Mobile & Frontend",
    filterKey: "Mobile & Frontend",
    role: "Full-Stack Web Developer",
    description:
      "Website portofolio pribadi yang menampilkan studi kasus project backend, alur kerja sistem, tech stack, dan simulasi endpoint interaktif.",
    tags: ["React 19", "Tailwind", "Vite"],
    techStack: ["React 19", "Tailwind CSS v4", "Vite", "React Router"],
    languages: null,
    overview: [
      "Portofolio Farras adalah aplikasi web SPA yang saya bangun untuk mendokumentasikan project backend, API, arsitektur sistem, serta aplikasi web maupun mobile yang pernah dikerjakan.",
      "Halaman ini mendukung mode tema gelap dan terang, halaman detail studi kasus terpisah untuk setiap project, serta sandbox interaktif untuk menelusuri alur logika backend."
    ],
    features: [
      {
        title: "Simulasi Alur Request Backend",
        desc: "Komponen interaktif yang memperlihatkan tahapan middleware, validasi, dan response JSON dari beberapa project."
      },
      {
        title: "Katalog & Filter 14 Project",
        desc: "Pencarian cepat, filter kategori, dan halaman detail studi kasus mandiri via React Router."
      },
      {
        title: "Tema Gelap & Terang",
        desc: "Palet warna adaptif yang tetap memenuhi rasio kontras keterbacaan WCAG AA."
      }
    ],
    flow: [
      "Pengunjung menjelajahi ringkasan backend logic sandbox dan daftar project utama di beranda.",
      "Filter kategori atau kotak pencarian menyaring daftar project secara instan di sisi klien.",
      "Mengklik salah satu project membuka rute /projects/:id dengan rincian arsitektur dan alur datanya."
    ]
  },
  {
    id: "unbound-social-fe",
    featured: false,
    isPrivate: false,
    statusLabel: "Public · Frontend",
    repo: "Farrassubahan/unbound-FE",
    repoUrl: "https://github.com/Farrassubahan/unbound-FE",
    demoUrl: null,
    logo: "/logos/unbound.svg",
    title: "Unbound Social FE",
    shortTitle: "Unbound Social FE",
    category: "Mobile & Frontend",
    filterKey: "Mobile & Frontend",
    role: "Frontend Developer",
    description:
      "Antarmuka web media sosial modern dengan fitur feed, halaman profil, dan tampilan dark mode menggunakan React, Tailwind CSS, serta shadcn/ui.",
    tags: ["React", "Tailwind", "shadcn/ui"],
    techStack: ["React", "Tailwind CSS", "shadcn/ui", "JavaScript"],
    languages: null,
    overview: [
      "Unbound Social FE merupakan implementasi sisi klien untuk platform media sosial yang berfokus pada pengalaman menjelajahi feed postingan dan halaman profil pengguna.",
      "Antarmukanya dirakit dari komponen modular React, Tailwind CSS, dan pola komponen shadcn/ui."
    ],
    features: [
      {
        title: "Tampilan Feed & Interaksi Konten",
        desc: "Menyusun tata letak timeline postingan dan navigasi antar-tampilan secara responsif."
      },
      {
        title: "Halaman Profil & Mode Gelap",
        desc: "Mendukung tampilan profil pengguna dengan palet tema gelap yang konsisten."
      }
    ],
    flow: [
      "Pengguna menjelajahi daftar postingan pada feed utama.",
      "Navigasi komponen berpindah ke halaman profil atau detail unggahan secara mulus di React."
    ]
  },
  {
    id: "cute-premium-photobooth",
    featured: false,
    isPrivate: false,
    statusLabel: "Public · Web App",
    repo: "Farrassubahan/Fotobooth",
    repoUrl: "https://github.com/Farrassubahan/Fotobooth",
    demoUrl: null,
    logo: "/logos/fotobooth.svg",
    title: "Cute Premium Photobooth",
    shortTitle: "Photobooth Web",
    category: "Tools & Desktop",
    filterKey: "Tools & Desktop",
    role: "Web Developer",
    description:
      "Aplikasi web kamera photobooth sisi klien menggunakan Canvas API dengan tampilan glassmorphic dan 10 pilihan tema frame.",
    tags: ["JavaScript", "Canvas API", "CSS3"],
    techStack: ["JavaScript", "HTML5 Canvas API", "MediaDevices API", "CSS3"],
    languages: null,
    overview: [
      "Cute Premium Photobooth berjalan sepenuhnya di sisi browser memanfaatkan Web MediaDevices API dan HTML5 Canvas API untuk mengambil beberapa bidikan kamera dan menyusunnya menjadi strip foto.",
      "Project ini mengeksplorasi manipulasi piksel serta penggabungan frame langsung di Canvas tanpa membutuhkan proses render di server."
    ],
    features: [
      {
        title: "Akses Kamera & Pengambilan Frame",
        desc: "Mengambil aliran video kamera perangkat langsung melalui browser dengan hitung mundur."
      },
      {
        title: "Komposisi HTML5 Canvas",
        desc: "Menggabungkan hasil foto dengan 10 pilihan tema frame menjadi gambar siap unduh."
      }
    ],
    flow: [
      "Pengguna memberikan izin akses kamera browser dan memilih tema frame.",
      "Aplikasi mengambil rangkaian gambar dan menggambarnya ke elemen Canvas beserta dekorasi bingkai.",
      "Hasil akhir dapat langsung diunduh sebagai file gambar dari sisi klien."
    ]
  },
  {
    id: "auto-clicker-gui",
    featured: false,
    isPrivate: false,
    statusLabel: "Public · Desktop Tool",
    repo: "Farrassubahan/auto-clicker-python",
    repoUrl: "https://github.com/Farrassubahan/auto-clicker-python",
    demoUrl: null,
    logo: "/logos/auto-clicker.svg",
    title: "Auto Clicker GUI",
    shortTitle: "Auto Clicker GUI",
    category: "Tools & Desktop",
    filterKey: "Tools & Desktop",
    role: "Python Developer",
    description:
      "Alat bantu otomasi klik desktop berbasis target jendela tertentu yang dibangun menggunakan Python, Tkinter, dan PyAutoGUI.",
    tags: ["Python", "Tkinter", "PyAutoGUI"],
    techStack: ["Python", "Tkinter", "PyAutoGUI"],
    languages: null,
    overview: [
      "Auto Clicker GUI adalah utilitas desktop ringan untuk mengotomatiskan aksi klik berulang yang diarahkan pada target jendela aplikasi tertentu.",
      "Dibuat dengan Python, antarmuka Tkinter, dan PyAutoGUI untuk mengatur interval klik, koordinat atau jendela target, serta kendali mulai/henti yang jelas."
    ],
    features: [
      {
        title: "Penargetan Jendela Spesifik",
        desc: "Membatasi eksekusi klik pada jendela aplikasi yang dipilih agar tidak mengganggu jendela lain."
      },
      {
        title: "Antarmuka Pengaturan Tkinter",
        desc: "Panel desktop sederhana untuk menentukan jeda interval serta mengaktifkan atau menghentikan proses."
      }
    ],
    flow: [
      "Pengguna memilih jendela target dan mengatur interval waktu klik pada antarmuka Tkinter.",
      "Skrip menjalankan loop event PyAutoGUI sesuai jadwal hingga pengguna menekan tombol hentikan."
    ]
  }
];

export const projectCategories = [
  "Semua",
  "Backend & API",
  "Fullstack Web",
  "Mobile & Frontend",
  "Tools & Desktop"
];
