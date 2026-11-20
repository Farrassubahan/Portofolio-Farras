export const workflowSteps = [
  {
    step: "01",
    title: "Research & Kebutuhan Fitur",
    badge: "Tahap Awal",
    description: "Mencari tahu kebutuhan apa saja yang diperlukan dalam project, memahami masalah yang ingin diselesaikan, serta mendata daftar fitur utama yang wajib ada.",
    deliverables: [
      "Mengumpulkan requirements dari klien atau ide project",
      "Mencatat user story (siapa yang pakai dan apa tujuannya)",
      "Menentukan batasan fitur (MVP) agar pengerjaan fokus dan terarah"
    ]
  },
  {
    step: "02",
    title: "Planning & Pemetaan Alur",
    badge: "Arsitektur",
    description: "Menentukan planning alur mana yang akan dikerjakan lebih awal, memetakan relasi data/database sederhana, dan menakar seberapa kompleks halaman-halaman yang akan dibuat.",
    deliverables: [
      "Menyusun alur kerja (flowchart / user flow) dari awal sampai akhir",
      "Merancang struktur tabel database & relasi dasarnya",
      "Membuat timeline prioritas: fitur inti dulu, baru fitur pendukung"
    ]
  },
  {
    step: "03",
    title: "Desain Halaman UI/UX",
    badge: "Tampilan",
    description: "Merancang tata letak (wireframe) dan tampilan antarmuka halaman agar rapi, intuitif, nyaman dilihat, dan mudah dipakai oleh pengguna umum.",
    deliverables: [
      "Eksplorasi layout yang bersih dan tidak membingungkan",
      "Memastikan tampilan responsif di layar HP dan monitor laptop",
      "Menentukan konsistensi warna, tombol, dan tipografi"
    ]
  },
  {
    step: "04",
    title: "Development (Coding)",
    badge: "Eksekusi",
    description: "Building with clean code, modular architecture, and best practices. Menulis kode terstruktur dengan memanfaatkan tool modern dan bantuan AI untuk mempercepat implementasi logika & flow.",
    deliverables: [
      "Setup struktur project yang rapi (MVC / modular component)",
      "Implementasi backend: routing, controller, validasi, dan query database",
      "Slicing frontend yang presisi menggunakan Tailwind CSS dan Blade/React"
    ]
  },
  {
    step: "05",
    title: "Testing & Bug Fixing",
    badge: "Uji Coba",
    description: "Melakukan pengujian menyeluruh pada fungsionalitas web sebelum rilis, memastikan tidak ada form yang jebol atau alur yang macet di tengah jalan.",
    deliverables: [
      "Uji coba form input, validasi error, dan proses simpan data",
      "Mengecek tampilan responsif di berbagai resolusi layar browser",
      "Memperbaiki bug atau logika alur yang belum sesuai kebutuhan"
    ]
  },
  {
    step: "06",
    title: "Deployment & Monitoring",
    badge: "Go Live",
    description: "Deploy aplikasi web ke layanan hosting atau cloud platform, konfigurasi domain/SSL, serta memonitor agar web berjalan stabil saat diakses publik.",
    deliverables: [
      "Setup environment produksi (Vercel, VPS, atau shared hosting)",
      "Konfigurasi database produksi dan environment (.env)",
      "Pemeriksaan akhir untuk memastikan semua fitur online berjalan lancar"
    ]
  }
];
