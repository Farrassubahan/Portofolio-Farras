export const userProfile = {
  name: "Muhammad Farras Subahan",
  shortName: "Farras Subahan",
  username: "Farrassubahan",
  initials: "FS",
  role: "Backend & Full-Stack Web Developer",
  greetingPrefix: "Halo, saya ",
  bio: "Backend & Full-Stack Web Developer yang senang merancang logika server, REST API, skema database relasional, dan alur sistem web dengan Laravel, Go, PHP, serta React.",
  location: "Karawang, Jawa Barat, Indonesia",
  campus: "Teknik Informatika, Universitas Buana Perjuangan Karawang",
  organization: "UKM BPROTIC (Robotika UBP Karawang)",
  email: "muhammadfarrassubahan@gmail.com",
  githubUrl: "https://github.com/Farrassubahan",
  linkedinUrl: "https://www.linkedin.com/in/muhammad-farras-subahan-76398b325/",
  instagramUrl: "https://www.instagram.com/r4s_is",
  statusText: "Terbuka untuk kolaborasi, project freelance, dan peran backend atau full-stack developer",
  available: true,
  aboutParagraphs: [
    "Saya Farras, mahasiswa Teknik Informatika di Universitas Buana Perjuangan Karawang yang banyak menghabiskan waktu di sisi belakang sistem: merancang alur data, menulis logic API, mengatur validasi input, dan menjaga konsistensi skema database.",
    "Dalam keseharian membangun aplikasi, saya lebih nyaman memetakan kebutuhan dari belakang ke depan. Mulai dari bagaimana request masuk, bagaimana otorisasi peran diperiksa, bagaimana transaksi database dikunci agar tidak bentrok, hingga merangkai antarmuka frontend yang rapi agar alur kerjanya mudah dipakai.",
    "Selain ekosistem PHP dan Laravel, saya juga mengeksplorasi Go untuk layanan data plane yang ringan serta React, TypeScript, dan React Native saat membangun sisi klien. Saya memanfaatkan AI coding partner seperti Antigravity untuk mempercepat riset dokumentasi, meninjau skenario edge case, dan menelusuri bug secara terarah."
  ]
};

export const engineeringFocusTabs = [
  {
    id: "backend-logic",
    label: "Logika Backend & API",
    summary: "Merancang endpoint yang terprediksi, validasi berlapis, serta pemisahan tanggung jawab antara controller, service, dan layer data.",
    points: [
      "Membangun REST API dengan PHP Native, Laravel, dan Go standard library.",
      "Mengatur autentikasi berbasis JWT, session multi-guard, dan RBAC sesuai peran pengguna.",
      "Menangani integrasi webhook pembayaran (Midtrans Snap) serta antrean worker asynchronous."
    ],
    relatedIds: ["starship-data-plane", "dinetrack-reservasi-api", "job-queue-simulator", "php-api-client-server"]
  },
  {
    id: "database-flow",
    label: "Skema Database & Alur Data",
    summary: "Menjaga integritas data lewat relasi tabel yang jelas, atomic lock untuk proses paralel, dan alur status yang mudah dilacak.",
    points: [
      "Merancang skema relasional di MySQL dan PostgreSQL untuk sistem reservasi, perpustakaan, hingga portal QC.",
      "Menggunakan mekanisme penguncian baris data (atomic lock) dan retry policy pada pemrosesan job queue.",
      "Memastikan setiap transisi status (misalnya antrean atau pengaduan) tercatat rapi tanpa data yatim."
    ],
    relatedIds: ["portal-agi", "job-queue-simulator", "pengaduan-fh-unsika", "l-farpus-library"]
  },
  {
    id: "ai-workflow",
    label: "Alur Kerja dengan AI Partner",
    summary: "Memakai AI coding assistant secara sadar sebagai rekan diskusi teknis, bukan sekadar menempel kode tanpa memahami alurnya.",
    points: [
      "Menguji rancangan arsitektur dan mengidentifikasi celah validasi sebelum kode ditulis.",
      "Mempercepat eksplorasi library baru di Go, Laravel, maupun React Native Expo.",
      "Tetap meninjau setiap query, status HTTP, dan alur error handling agar sesuai logika sistem yang diinginkan."
    ],
    relatedIds: ["portofolio-farras", "bprotic-web-academy", "bprotic-sempoa"]
  }
];

export const stackCategories = [
  {
    id: "backend",
    category: "Backend & Core",
    subtitle: "server",
    summary: "Bahasa, framework, dan komponen inti untuk logika server, API, serta autentikasi.",
    items: [
      {
        name: "Laravel",
        desc: "Framework utama untuk web portal, CMS, dan REST API",
        projectIds: ["portal-agi", "dinetrack-reservasi-api", "pengaduan-fh-unsika", "l-farpus-library"]
      },
      {
        name: "PHP",
        desc: "Native PHP, OOP, cURL client-server, dan CLI worker",
        projectIds: ["job-queue-simulator", "php-api-client-server", "portal-agi"]
      },
      {
        name: "Go",
        desc: "Layanan backend ringan dan cloud data plane dengan stdlib",
        projectIds: ["starship-data-plane"]
      },
      {
        name: "Python",
        desc: "Otomasi desktop dan skrip utilitas",
        projectIds: ["auto-clicker-gui"]
      },
      {
        name: "REST API",
        desc: "Perancangan kontrak endpoint JSON, status code, dan webhook",
        projectIds: ["starship-data-plane", "dinetrack-reservasi-api", "php-api-client-server"]
      },
      {
        name: "JWT Auth",
        desc: "Autentikasi token stateless dan proteksi rute API",
        projectIds: ["dinetrack-reservasi-api"]
      },
      {
        name: "Blade",
        desc: "Server-rendered view untuk aplikasi Laravel",
        projectIds: ["portal-agi", "pengaduan-fh-unsika", "l-farpus-library"]
      },
      {
        name: "Composer",
        desc: "Manajemen dependensi dan autoloading PSR-4 di PHP",
        projectIds: ["dinetrack-reservasi-api", "pengaduan-fh-unsika"]
      }
    ]
  },
  {
    id: "frontend",
    category: "Frontend & Mobile",
    subtitle: "client",
    summary: "Teknologi antarmuka untuk web SPA, portal materi, hingga aplikasi mobile offline-first.",
    items: [
      {
        name: "JavaScript",
        desc: "Interaksi DOM, Canvas API, dan konsumsi API asinkron",
        projectIds: ["bprotic-course-portal", "cute-premium-photobooth", "portal-agi"]
      },
      {
        name: "TypeScript",
        desc: "Pengembangan aplikasi mobile yang lebih terstruktur",
        projectIds: ["bprotic-web-academy", "bprotic-sempoa"]
      },
      {
        name: "React",
        desc: "Komponen UI interaktif dan routing sisi klien",
        projectIds: ["portofolio-farras", "unbound-social-fe"]
      },
      {
        name: "React Native",
        desc: "Aplikasi mobile Android dengan Expo dan mode offline-first",
        projectIds: ["bprotic-web-academy", "bprotic-sempoa"]
      },
      {
        name: "Tailwind CSS",
        desc: "Styling utility-first yang konsisten dan responsif",
        projectIds: ["portofolio-farras", "unbound-social-fe"]
      },
      {
        name: "Bootstrap",
        desc: "Komponen tata letak cepat untuk portal informasi",
        projectIds: ["bprotic-course-portal", "l-farpus-library"]
      },
      {
        name: "HTML5 & CSS3",
        desc: "Markup semantik dan layouting dasar web",
        projectIds: ["bprotic-course-portal", "cute-premium-photobooth"]
      },
      {
        name: "Vite & Expo",
        desc: "Build tooling modern untuk React web dan React Native",
        projectIds: ["portofolio-farras", "bprotic-web-academy", "bprotic-sempoa"]
      }
    ]
  },
  {
    id: "database-tools",
    category: "Database & Tools",
    subtitle: "workflow",
    summary: "Penyimpanan data relasional serta alat bantu pengembangan dan pengujian sehari-hari.",
    items: [
      {
        name: "PostgreSQL",
        desc: "Database relasional untuk pencatatan kalibrasi dan sertifikat QC",
        projectIds: ["portal-agi"]
      },
      {
        name: "MySQL",
        desc: "Penyimpanan utama antrean job, reservasi, dan sistem kampus",
        projectIds: ["job-queue-simulator", "pengaduan-fh-unsika", "l-farpus-library"]
      },
      {
        name: "Git & GitHub",
        desc: "Version control, pengelolaan branch, dan repositori project",
        projectIds: ["portofolio-farras", "starship-data-plane"]
      },
      {
        name: "Postman",
        desc: "Uji kontrak request, header auth, dan payload response API",
        projectIds: ["dinetrack-reservasi-api", "php-api-client-server", "starship-data-plane"]
      },
      {
        name: "Laragon",
        desc: "Lingkungan server lokal untuk pengembangan PHP dan MySQL",
        projectIds: ["job-queue-simulator", "php-api-client-server"]
      },
      {
        name: "VS Code",
        desc: "Editor utama untuk penulisan kode backend dan frontend",
        projectIds: ["portofolio-farras"]
      },
      {
        name: "Antigravity (AI Coding Partner)",
        desc: "Pendamping riset arsitektur, peninjauan alur logika, dan debugging",
        projectIds: ["portofolio-farras"]
      }
    ]
  }
];

export const backendSandboxPipelines = [
  {
    id: "reservasi-checkout",
    method: "POST",
    path: "/api/v1/reservasi/checkout",
    projectId: "dinetrack-reservasi-api",
    projectLabel: "DineTrack Reservasi API",
    stack: "Laravel 10 · JWT · Midtrans Snap",
    summary: "Validasi token pengguna, pengecekan bentrok sesi meja, penyimpanan transaksi pre-order menu, hingga pembuatan token pembayaran Midtrans.",
    requestSample: {
      headers: {
        Authorization: "Bearer <jwt_access_token>",
        "Content-Type": "application/json"
      },
      body: {
        table_id: 12,
        session_date: "2026-12-18",
        time_slot: "19:00-21:00",
        guests: 4,
        items: [{ menu_id: 7, qty: 2 }]
      }
    },
    steps: [
      {
        stage: "Middleware JWT",
        detail: "Verifikasi signature token dan status sesi user sebelum menyentuh controller.",
        status: "PASS"
      },
      {
        stage: "Slot Conflict Guard",
        detail: "Query ketersediaan meja pada tanggal dan rentang jam agar tidak terjadi double booking.",
        status: "PASS"
      },
      {
        stage: "DB Transaction & Snap",
        detail: "Simpan record reservasi dan item pre-order, lalu minta snap_token ke Midtrans.",
        status: "PASS"
      }
    ],
    responseSample: {
      statusCode: 201,
      statusText: "201 Created",
      body: {
        ok: true,
        reservation_code: "RSV-20261218-012",
        payment_status: "pending",
        snap_token: "66e4fa55-xxxx-xxxx-xxxx-midtrans"
      }
    }
  },
  {
    id: "job-queue-dispatch",
    method: "POST",
    path: "/worker/jobs/dispatch",
    projectId: "job-queue-simulator",
    projectLabel: "Job Queue Simulator",
    stack: "Native PHP · PDO MySQL · CLI Daemon",
    summary: "Memisahkan proses request HTTP yang cepat dari eksekusi tugas berat lewat antrean database, atomic lock worker, retry counter, dan Dead Letter Queue.",
    requestSample: {
      headers: {
        "Content-Type": "application/json"
      },
      body: {
        job_type: "SendInvoicePdfJob",
        payload: { order_id: 408, recipient: "client@contoh.id" },
        max_attempts: 3
      }
    },
    steps: [
      {
        stage: "Producer Enqueue",
        detail: "Insert payload job dengan status pending ke tabel antrean MySQL.",
        status: "PASS"
      },
      {
        stage: "Worker Atomic Lock",
        detail: "CLI daemon mengunci satu baris job pending agar tidak diambil worker lain secara bersamaan.",
        status: "PASS"
      },
      {
        stage: "Retry / DLQ Policy",
        detail: "Eksekusi handler; bila attempts melebihi batas, pindahkan otomatis ke dead_jobs.",
        status: "PASS"
      }
    ],
    responseSample: {
      statusCode: 202,
      statusText: "202 Accepted",
      body: {
        queued: true,
        job_id: 94,
        queue: "default",
        state: "pending_worker_pickup"
      }
    }
  },
  {
    id: "starship-data-plane",
    method: "GET",
    path: "/data-plane/v1/nodes/status",
    projectId: "starship-data-plane",
    projectLabel: "Starship Data Plane",
    stack: "Go stdlib · REST API · Cloud Service",
    summary: "Layanan backend data plane berbasis Go standard library yang menangani routing HTTP ringan, pemeriksaan state node, dan respons JSON terstruktur.",
    requestSample: {
      headers: {
        Accept: "application/json",
        "X-Service-Scope": "internal-plane"
      },
      body: null
    },
    steps: [
      {
        stage: "HTTP Mux & Header Check",
        detail: "Validasi method GET dan header scope pada router Go stdlib.",
        status: "PASS"
      },
      {
        stage: "Node State Probe",
        detail: "Baca status handler layanan data plane dan pastikan payload siap dikirim.",
        status: "PASS"
      },
      {
        stage: "JSON Encoder",
        detail: "Serialisasi response konsisten dengan header Content-Type application/json.",
        status: "PASS"
      }
    ],
    responseSample: {
      statusCode: 200,
      statusText: "200 OK",
      body: {
        service: "starship-data-plane",
        runtime: "go-stdlib",
        status: "ready",
        checks: ["routing", "payload_serialization"]
      }
    }
  },
  {
    id: "portal-agi-qc",
    method: "POST",
    path: "/qc/kalibrasi/verifikasi",
    projectId: "portal-agi",
    projectLabel: "Portal AGI - Alat Ukur QC",
    stack: "Laravel 8 · PostgreSQL · Enterprise Portal",
    summary: "Melanjutkan pengembangan sistem warisan developer sebelumnya di Laravel 8 dan PostgreSQL: menangani permintaan fitur baru (user request), memperbaiki bug alur data, serta memperbarui pencatatan kalibrasi alat ukur QC dan sertifikat.",
    requestSample: {
      headers: {
        "X-Role-Guard": "qc-maintainer",
        "Content-Type": "application/json"
      },
      body: {
        instrument_code: "MTR-CAL-019",
        calibration_date: "2026-12-10",
        result: "within_tolerance"
      }
    },
    steps: [
      {
        stage: "Role Guard Validation",
        detail: "Pastikan akun memiliki izin pengelola kalibrasi QC sebelum mengubah data master.",
        status: "PASS"
      },
      {
        stage: "Metrology History Log",
        detail: "Catat riwayat pemeriksaan ke PostgreSQL dan hitung ulang tanggal kalibrasi berikutnya.",
        status: "PASS"
      },
      {
        stage: "Certificate Status Sync",
        detail: "Perbarui status kelayakan alat ukur dan tautkan arsip sertifikat kalibrasi.",
        status: "PASS"
      }
    ],
    responseSample: {
      statusCode: 200,
      statusText: "200 OK",
      body: {
        updated: true,
        instrument_code: "MTR-CAL-019",
        certificate_state: "valid"
      }
    }
  }
];
