export const workflowSteps = [
  {
    step: "01",
    title: "Pemetaan Kebutuhan & Batasan Fitur",
    badge: "Analisis",
    focus: "Menyamakan pemahaman soal masalah inti sebelum memilih struktur teknis.",
    backendArtifact: "Daftar aktor, aturan bisnis, dan ruang lingkup MVP",
    description:
      "Menggali kebutuhan utama aplikasi, siapa saja peran penggunanya, dan aturan bisnis apa yang tidak boleh dilanggar agar pengerjaan tetap fokus.",
    deliverables: [
      "Merangkum daftar fitur inti dan batasan hak akses tiap peran",
      "Memetakan skenario gagal atau edge case yang perlu ditangani sistem",
      "Menentukan alur prioritas dari fungsi backend yang paling krusial"
    ]
  },
  {
    step: "02",
    title: "Desain Skema Database & Kontrak API",
    badge: "Arsitektur",
    focus: "Menentukan bentuk data dan kontrak endpoint sejak awal supaya frontend dan backend sejalan.",
    backendArtifact: "Skema tabel relasional, relasi foreign key, dan daftar endpoint JSON",
    description:
      "Merancang struktur tabel database beserta relasinya, lalu menyusun format request, response, dan kode status HTTP sebelum menulis banyak logika.",
    deliverables: [
      "Menyusun tabel, tipe data, indeks, dan relasi di MySQL atau PostgreSQL",
      "Menentukan struktur endpoint REST API (method, payload, dan error response)",
      "Memetakan alur data mulai dari input pengguna hingga status akhir tersimpan"
    ]
  },
  {
    step: "03",
    title: "Implementasi Logika Backend",
    badge: "Server",
    focus: "Menulis alur backend yang bersih, tervalidasi, dan tahan terhadap input yang tidak terduga.",
    backendArtifact: "Routing, middleware auth, validasi request, dan transaction logic",
    description:
      "Membangun fondasi logika di sisi server: autentikasi, validasi request, pemrosesan transaksi database, atau worker queue menggunakan Laravel, PHP, maupun Go.",
    deliverables: [
      "Implementasi autentikasi dan otorisasi (JWT, session guard, atau RBAC)",
      "Menulis logika bisnis terstruktur dengan penanganan error yang jelas",
      "Menangani integrasi pihak ketiga seperti Midtrans webhook atau worker queue"
    ]
  },
  {
    step: "04",
    title: "Antarmuka Frontend & Integrasi",
    badge: "Client",
    focus: "Menyambungkan logic server ke tampilan yang rapi, responsif, dan jelas statusnya.",
    backendArtifact: "Konsumsi API, feedback loading/error state, dan tampilan responsif",
    description:
      "Menghubungkan endpoint atau controller ke tampilan Blade, React, maupun React Native agar pengguna mendapat umpan balik yang jelas saat berinteraksi.",
    deliverables: [
      "Menampilkan loading state, empty state, dan pesan error yang informatif",
      "Menjaga tata letak tetap nyaman dipakai di layar ponsel maupun desktop",
      "Memastikan alur formulir dan navigasi selaras dengan kontrak data backend"
    ]
  },
  {
    step: "05",
    title: "Pengujian Edge Case & Validasi",
    badge: "Uji Coba",
    focus: "Menguji skenario tidak ideal sebelum kode dianggap siap pakai.",
    backendArtifact: "Uji endpoint via Postman, cek validasi, dan verifikasi alur UI",
    description:
      "Menguji setiap endpoint dan form dengan data valid maupun tidak valid untuk memastikan tidak ada logika yang bocor atau alur yang berhenti di tengah jalan.",
    deliverables: [
      "Menguji endpoint, header auth, dan payload error melalui Postman",
      "Memeriksa ulang kasus bentrok data, input kosong, dan izin akses peran",
      "Menjalankan build serta mengecek tampilan dan kontrol keyboard di berbagai ukuran layar"
    ]
  },
  {
    step: "06",
    title: "Deployment & Pemantauan Stabilitas",
    badge: "Rilis",
    focus: "Menyiapkan environment produksi yang rapi serta memantau log setelah rilis.",
    backendArtifact: "Konfigurasi .env produksi, migrasi database, dan pengecekan pasca-rilis",
    description:
      "Menyiapkan konfigurasi environment, migrasi skema database, dan build produksi agar aplikasi berjalan stabil serta mudah dirawat ke depannya.",
    deliverables: [
      "Mengatur variabel environment, koneksi database, dan build aset produksi",
      "Memastikan rute SPA atau server berjalan normal tanpa error 404 atau CORS",
      "Melakukan pemeriksaan log dan fungsi inti setelah aplikasi dapat diakses"
    ]
  }
];
