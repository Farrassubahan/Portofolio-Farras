export const projectsData = [
  {
    id: "bprotic-hub",
    year: "2024",
    title: "BPROTIC Hub — UKM Robotika Universitas Buana Perjuangan Karawang",
    shortTitle: "BPROTIC Hub",
    category: "Fullstack Web App",
    description: "Web portal resmi dan sistem manajemen konten (CMS) untuk Unit Kegiatan Mahasiswa (UKM) Robotika di Universitas Buana Perjuangan Karawang.",
    role: "Fullstack Web Developer",
    techStack: ["Laravel 11", "Tailwind CSS", "MySQL", "Blade Template", "Vite", "Alpine.js"],
    repoUrl: "https://github.com/Farrassubahan",
    demoUrl: null,
    overview: [
      "BPROTIC (Buana Perjuangan University Robotics Club) merupakan organisasi mahasiswa yang berfokus pada riset software, IoT, dan hardware robotika. Sebelumnya, publikasi divisi dan dokumentasi prestasi tersebar di media sosial tanpa adanya portal arsip terpusat.",
      "Project ini dibangun untuk menjadi wajah digital resmi BPROTIC: menyajikan profil 4 divisi riset (Software Engineering, AI, IoT, dan Hardware), etalase karya produk inovasi, publikasi artikel kegiatan, serta formulir rekrutmen anggota baru.",
      "Dilengkapi dashboard admin mandiri agar pengurus UKM dapat memperbarui berita, artikel, dan dokumentasi foto tanpa perlu menyentuh kode program sama sekali."
    ],
    features: [
      {
        title: "Katalog Divisi & Etalase Karya",
        desc: "Halaman interaktif yang menampilkan fokus riset masing-masing divisi dan produk prototipe yang pernah dibuat."
      },
      {
        title: "Hall of Fame Prestasi Lomba",
        desc: "Arsip pencapaian kejuaraan kompetisi robotika yang diraih anggota UKM dari tingkat regional hingga nasional."
      },
      {
        title: "Content Management System (Admin)",
        desc: "Dashboard bagi pengurus untuk membuat artikel baru, mengatur kategori berita, dan mengunggah dokumentasi galeri."
      },
      {
        title: "Manajemen Kontak & Rekrutmen",
        desc: "Formulir interaktif yang menampung pesan masyarakat dan pendaftaran calon anggota baru secara terstruktur."
      }
    ],
    flow: [
      "1. Pengunjung membuka halaman utama dan dapat menjelajahi profil divisi riset serta artikel terbaru.",
      "2. Calon anggota atau sponsor dapat mengirimkan pertanyaan melalui formulir kontak publik.",
      "3. Pengurus login ke panel admin yang aman untuk mengelola data artikel, produk, dan pesan masuk.",
      "4. Data tersimpan di basis data MySQL dan disajikan secara responsif menggunakan Tailwind CSS."
    ]
  },
  {
    id: "dinetrack-resto",
    year: "2024",
    title: "DineTrack — Reservasi Meja & Pemesanan Menu Resto",
    shortTitle: "DineTrack Resto",
    category: "Fullstack Web App",
    description: "Aplikasi web pemesanan meja dan menu restoran secara online dengan pengecekan ketersediaan sesi secara real-time dan pembayaran Midtrans Snap.",
    role: "Fullstack Web Developer",
    techStack: ["Laravel", "MySQL", "Midtrans Snap API", "Tailwind CSS", "RESTful API", "Blade"],
    repoUrl: "https://github.com/Farrassubahan",
    demoUrl: null,
    overview: [
      "Restoran seringkali mengalami masalah no-show atau penumpukan tamu saat jam sibuk karena pencatatan reservasi masih manual via WhatsApp atau buku tamu.",
      "DineTrack dibangun untuk memfasilitasi pelanggan dalam mengecek ketersediaan meja berdasarkan tanggal, jam, dan kapasitas tempat duduk secara otomatis. Jika slot tersedia, pelanggan dapat langsung memesan menu dan membayar DP/lunas melalui Midtrans.",
      "Sistem ini juga menyediakan antarmuka bagi staf pelayan dan dapur untuk melihat antrean pesanan yang harus disiapkan secara tepat waktu."
    ],
    features: [
      {
        title: "Pengecekan Meja Real-Time",
        desc: "Endpoint dinamis (/reservasi/sesi-tersedia) untuk memvalidasi meja kosong dan mencegah bentrok jadwal reservasi."
      },
      {
        title: "Integrasi Payment Gateway Midtrans",
        desc: "Pembayaran nontunai menggunakan Midtrans Snap dengan notifikasi otomatis (webhook) saat transaksi sukses."
      },
      {
        title: "Pre-order Menu Makanan & Minuman",
        desc: "Pelanggan dapat memilih hidangan terlebih dahulu sebelum datang sehingga waktu penyajian lebih cepat."
      },
      {
        title: "Multi-Role Dashboard",
        desc: "Akses terpisah untuk Pelanggan (riwayat reservasi), Dapur (daftar pesanan masak), dan Admin (laporan omset)."
      }
    ],
    flow: [
      "1. Pelanggan memilih tanggal, sesi jam berkunjung, dan jumlah orang.",
      "2. Sistem memfilter meja yang belum terisi di jam tersebut dan menampilkan pilihan meja yang pas.",
      "3. Pelanggan memilih menu makanan, lalu diarahkan ke popup Midtrans Snap untuk pembayaran QRIS / Bank Transfer.",
      "4. Setelah sukses, pesanan masuk ke antrean staf resto dan pelanggan mendapatkan tiket reservasi digital."
    ]
  },
  {
    id: "artisanhub-jasa-gambar",
    year: "2024",
    title: "ArtisanHub — Platform Jasa Komisi Gambar & Ilustrasi Digital",
    shortTitle: "ArtisanHub",
    category: "Fullstack Web App",
    description: "Web marketplace khusus jasa ilustrasi digital yang menghubungkan kreator gambar dengan klien komersial maupun personal.",
    role: "Fullstack Web Developer",
    techStack: ["Laravel", "Blade", "Tailwind CSS", "MySQL", "Google OAuth 2.0", "Payment Gateway"],
    repoUrl: "https://github.com/Farrassubahan",
    demoUrl: null,
    overview: [
      "Banyak ilustrator digital berbakat kesulitan mengelola transaksi komisi secara rapi karena alur revisi, brief spesifikasi, dan pembayaran sering tercecer di direct message media sosial.",
      "ArtisanHub menyediakan etalase terstruktur bagi kreator untuk memajang portofolio, menetapkan paket harga komisi, dan mengelola alur pesanan mulai dari sketsa awal hingga pengiriman file resolusi tinggi.",
      "Klien dapat login praktis dengan Google OAuth, mengisi form brief kebutuhan gambar, dan memantau progres pengerjaan karya secara transparan."
    ],
    features: [
      {
        title: "Profil & Etalase Portofolio Kreator",
        desc: "Kreator dapat menampilkan galeri karya terbaik lengkap dengan paket harga (Headshot, Halfbody, Fullbody)."
      },
      {
        title: "Google OAuth 2.0 Login",
        desc: "Pendaftaran dan login instan dengan akun Google tanpa perlu repot mengisi formulir pendaftaran panjang."
      },
      {
        title: "Sistem Order Berdasarkan Brief",
        desc: "Klien mengisi referensi gambar, deskripsi karakter, dan batas waktu penyelesaian yang disepakati."
      },
      {
        title: "Review & Penilaian Klien",
        desc: "Sistem ulasan bintang dan testimoni asli setelah hasil karya final diserahkan ke klien."
      }
    ],
    flow: [
      "1. Klien melihat-lihat portofolio ilustrator dan memilih paket layanan yang sesuai kebutuhan.",
      "2. Klien mengisi form spesifikasi brief gambar, upload referensi, dan menyepakati harga.",
      "3. Ilustrator menerima pesanan, mengupload progress sketsa bertahap, dan menerima revisi jika ada.",
      "4. Klien mengonfirmasi hasil akhir dan file resolusi tinggi otomatis dapat diunduh."
    ]
  },
  {
    id: "website-jurnal-kampus",
    year: "2023",
    title: "Sistem Pengajuan & Publikasi Jurnal Ilmiah Kampus",
    shortTitle: "Jurnal Ilmiah Buana",
    category: "Fullstack Web App",
    description: "Sistem informasi pengelolaan artikel ilmiah dengan alur double-blind peer review untuk fakultas di universitas.",
    role: "Fullstack Web Developer",
    techStack: ["Laravel", "Blade", "Tailwind CSS", "MySQL", "Multi-Guard Authentication"],
    repoUrl: "https://github.com/Farrassubahan",
    demoUrl: null,
    overview: [
      "Pengelolaan naskah karya ilmiah membutuhkan alur yang ketat dan transparan antara penulis naskah, dewan editor, dan reviewer anonim.",
      "Aplikasi ini menyederhanakan siklus hidup naskah ilmiah: mulai dari pengunggahan manuskrip pertama oleh penulis, penunjukan reviewer oleh editor, proses review berkas, siklus perbaikan (revisi), hingga penerbitan resmi dalam volume dan nomor terbitan.",
      "Dibangun menggunakan Laravel dengan sistem autentikasi multi-guard agar data hak akses setiap peran terpisah secara aman."
    ],
    features: [
      {
        title: "Multi-Guard Role Separation",
        desc: "Pemisahan hak akses khusus untuk Penulis, Reviewer, Dewan Redaksi (Editor), dan Super Admin."
      },
      {
        title: "Manajemen Siklus Naskah",
        desc: "Tracking status naskah secara kronologis: Draft, Under Review, Revision Required, Accepted, hingga Published."
      },
      {
        title: "Penyimpanan Berkas PDF Terstruktur",
        desc: "Manajemen upload berkas naskah utama dan berkas revisi tambahan yang aman dan terdokumentasi."
      },
      {
        title: "Katalog Volume & Edisi Publik",
        desc: "Pencarian artikel publik berdasarkan kategori keilmuan, volume, serta abstrak dan daftar penulis."
      }
    ],
    flow: [
      "1. Penulis mendaftar akun, mengunggah naskah PDF beserta abstrak dan data co-author.",
      "2. Editor memeriksa kelayakan awal dan menugaskan reviewer independen.",
      "3. Reviewer memberikan nilai, catatan revisi, dan rekomendasi keputusan.",
      "4. Penulis mengunggah berkas revisi sampai naskah dinyatakan accepted dan dimasukkan ke volume terbitan."
    ]
  },
  {
    id: "queue-simulator",
    year: "2024",
    title: "Distributed Job Queue Simulator (PHP + MySQL)",
    shortTitle: "Job Queue Simulator",
    category: "Backend Architecture",
    description: "Project studi arsitektur background job processing dan antrean asynchronous menggunakan Native PHP murni dan MySQL.",
    role: "Backend Developer",
    techStack: ["Native PHP", "MySQL", "CLI Worker Daemon", "AJAX Polling", "PDO"],
    repoUrl: "https://github.com/Farrassubahan",
    demoUrl: null,
    overview: [
      "Dalam aplikasi web, tugas berat seperti mengirim email massal, mengolah gambar, atau menghasilkan laporan PDF ribuan baris tidak boleh dijalankan langsung di thread web request utama karena akan membuat user menunggu lama (loading timeout).",
      "Project ini dibuat sebagai sarana eksplorasi mandiri untuk memahami bagaimana engine antrean seperti Laravel Queue, RabbitMQ, atau AWS SQS bekerja di balik layar tanpa bergantung pada framework.",
      "Sistem memisahkan tugas Producer (yang mendaftarkan tugas ke database) dan Worker (proses daemon latar belakang yang mengambil dan mengeksekusi tugas secara asynchronous)."
    ],
    features: [
      {
        title: "Pola Producer-Consumer Murni",
        desc: "Web request selesai dalam hitungan milidetik karena tugas berat hanya didaftarkan ke antrean database."
      },
      {
        title: "Worker Daemon dengan Atomic Lock",
        desc: "Script worker di background yang mengambil antrean secara aman tanpa bentrok antar worker."
      },
      {
        title: "Retry Policy & Dead Letter Queue (DLQ)",
        desc: "Tugas yang gagal akan dicoba ulang otomatis hingga batas tertentu sebelum dipindah ke tabel penampungan gagal."
      },
      {
        title: "Dashboard Telemetri Real-Time",
        desc: "Halaman web yang menampilkan statistik jumlah antrean pending, processing, success, dan durasi eksekusi (ms)."
      }
    ],
    flow: [
      "1. Producer (script web) membuat job (misal: SendEmailJob) dan memasukkannya ke tabel jobs.",
      "2. Worker (background daemon) mendeteksi job pending, mengunci baris data, dan mengubah status ke processing.",
      "3. Job processor menjalankan logika kerja dan mencatat durasi eksekusi dalam milidetik.",
      "4. Jika gagal, attempts bertambah; jika melampaui batas maksimal, job otomatis dipindahkan ke dead_jobs."
    ]
  },
  {
    id: "ecovillage-kkn",
    year: "2024",
    title: "EcoVillage — Portal Informasi & Edukasi Lingkungan (Project KKN)",
    shortTitle: "EcoVillage KKN",
    category: "Web Application",
    description: "Web informasi masyarakat untuk edukasi pemilahan sampah mandiri dan dokumentasi program kerja Kuliah Kerja Nyata (KKN).",
    role: "Web Developer",
    techStack: ["Laravel", "Tailwind CSS", "MySQL", "Blade Template"],
    repoUrl: "https://github.com/Farrassubahan",
    demoUrl: null,
    overview: [
      "Selama program KKN mahasiswa, terdapat kebutuhan untuk mengedukasi warga desa tentang pentingnya pengelolaan sampah rumah tangga dan mempromosikan produk olahan kerajinan ramah lingkungan warga.",
      "Web EcoVillage dibangun dengan desain sederhana dan tata letak yang ramah bagi pengguna awam, memudahkan warga membaca panduan pemilahan sampah organik, anorganik, dan B3.",
      "Selain edukasi, website ini juga mempublikasikan agenda kegiatan gotong royong dan artikel dokumentasi mahasiswa bersama warga desa."
    ],
    features: [
      {
        title: "Panduan Pemilahan Sampah Interaktif",
        desc: "Halaman panduan sederhana untuk membedakan sampah organik, anorganik, dan sampah B3 dengan visual jelas."
      },
      {
        title: "Dokumentasi Kegiatan & Agenda KKN",
        desc: "Arsip berita dan foto kegiatan program kerja mahasiswa bersama masyarakat setempat."
      },
      {
        title: "Katalog Produk Kerajinan Warga",
        desc: "Menampilkan produk-produk kreatif hasil daur ulang buatan warga desa untuk memperluas jangkauan pembeli."
      },
      {
        title: "Desain Ringan & Mobile-Friendly",
        desc: "Dioptimalkan agar loading sangat cepat saat dibuka menggunakan koneksi internet seluler di pedesaan."
      }
    ],
    flow: [
      "1. Warga membuka website lewat smartphone dan dapat langsung membaca panduan pemilahan sampah.",
      "2. Pengunjung dapat melihat agenda gotong royong dan foto dokumentasi kegiatan desa.",
      "3. Pengurus tim KKN memperbarui artikel kegiatan berkala melalui backend sistem."
    ]
  }
];

export const projectCategories = ["All", "Fullstack", "Backend", "Web App"];
