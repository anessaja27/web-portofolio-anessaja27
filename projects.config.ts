export type ProjectCategory = "Web" | "Mobile" | "Game" | "Desktop";

export type StackId =
  | "flutter"
  | "rust"
  | "react"
  | "php"
  | "python"
  | "godot";

export const STACK_OPTIONS: { id: StackId; label: string }[] = [
  { id: "flutter", label: "Flutter" },
  { id: "rust", label: "Rust" },
  { id: "react", label: "React" },
  { id: "php", label: "PHP & MySQL" },
  { id: "python", label: "Python" },
  { id: "godot", label: "Godot" },
];

export type CoverVariant =
  | "dashboard"
  | "wallet"
  | "game"
  | "store"
  | "wheel"
  | "balance"
  | "cashier";

export type Project = {
  /** Nama repositori GitHub sekaligus slug halaman detail. */
  repo: string;
  title: string;
  category: ProjectCategory;
  year: string;
  featured: boolean;
  /** Deskripsi singkat untuk kartu proyek. */
  tagline: string;
  /** Konteks tambahan untuk halaman detail. */
  intro: string;
  tech: string[];
  /** Filter teknologi di halaman /projects. */
  stacks: StackId[];
  /** Sampul ilustrasi bawaan saat thumbnail belum ditambahkan. */
  cover: CoverVariant;
  /**
   * Opsional. Isi dengan path di dalam folder public, misalnya
   * "/projects/SmadaPay.png". Jika dikosongkan, situs otomatis mencari
   * public/projects/<nama-repo>.(webp|jpg|jpeg|png|avif).
   */
  thumbnail?: string;
  /** Penulisan ulang tautan README yang tidak bisa dibuka publik. */
  readmeUrlReplacements?: Record<string, string>;
};

export const GITHUB_USER = "anessaja27";
export const GITHUB_PROFILE = `https://github.com/${GITHUB_USER}`;
export const LINKEDIN_URL = "https://www.linkedin.com/in/anessaja27";
export const EMAIL = "andranugraha2705@gmail.com";

export const PROJECT_REPO_URL = (repo: string) =>
  `${GITHUB_PROFILE}/${repo}`;

export const projects: Project[] = [
  {
    repo: "dapurmanis-dashboard-rust",
    title: "Dashboard Dapur Manis",
    category: "Web",
    year: "2026",
    featured: true,
    tagline:
      "Dashboard admin toko kue Dapur Manis yang ditulis ulang dengan arsitektur terpisah: backend Rust + Axum, database MySQL, dan frontend React 19 + Vite.",
    intro:
      "Tampilan mempertahankan identitas merek lama — burgundy, krem, dan aksen amber — dengan tujuh panel: Ringkasan, Katalog, Produk, Dapur, Voucher, Analitik, dan Multi-Table JOIN. Skema, view, dan trigger database lama tetap dipakai tanpa perubahan.",
    tech: ["Rust", "Axum", "sqlx", "MySQL", "React 19", "TypeScript", "Vite"],
    stacks: ["rust", "react"],
    cover: "dashboard",
  },
  {
    repo: "SmadaPay",
    title: "SmadaPay",
    category: "Mobile",
    year: "2025",
    featured: true,
    tagline:
      "Aplikasi e-wallet berbasis Flutter untuk lingkungan SMAN 2 Probolinggo — login dengan PIN, top up saldo, kirim saldo, bayar di toko, dan riwayat transaksi.",
    intro:
      "Dibuat untuk belajar membangun aplikasi mobile dari nol: alur transaksi, pengelolaan saldo, sampai riwayat dengan filter dan pencarian.",
    tech: ["Flutter", "Dart"],
    stacks: ["flutter"],
    cover: "wallet",
  },
  {
    repo: "a-farmer-s-tale",
    title: "A Farmer's Tale",
    category: "Game",
    year: "2026",
    featured: true,
    tagline:
      "Game simulasi bertani 2D bergaya pixel art: pindah ke desa kecil, garap ladang, kenali empat tetangga, dan hidupkan kembali Plaza dalam cerita 30 hari.",
    intro:
      "Dibuat dengan Godot Engine 4.7 untuk UAS mata kuliah Pemrograman Game — lengkap dengan siklus hari, lima jenis tanaman, toko, sistem simpan tiga slot, peta dunia, dan musik latar per area.",
    tech: ["Godot 4", "GDScript"],
    stacks: ["godot"],
    cover: "game",
  },
  {
    repo: "dapurmanis_test",
    title: "Dapur Manis Storefront",
    category: "Web",
    year: "2026",
    featured: true,
    tagline:
      "Toko kue dan pastry online Dapur Manis: storefront dan dashboard dalam satu proyek UAS Pemrograman Web, dengan palet burgundy dan warm cream.",
    intro:
      "Katalog berisi 20 menu kue dan pastry, keranjang belanja yang tersimpan di browser, voucher pintar, dan checkout yang terhubung ke database MySQL lewat backend PHP.",
    tech: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"],
    stacks: ["php"],
    cover: "store",
  },
  {
    repo: "Wheel-Spin-Inter-25",
    title: "Wheel Spin Inter'25",
    category: "Mobile",
    year: "2025",
    featured: false,
    tagline:
      "Aplikasi roda putar untuk membagi anggota kelompok secara acak — buat daftar nama, tentukan jumlah kelompok, lalu biarkan roda memilih.",
    intro:
      "Dibangun dengan Flutter sebagai proyek akhir IDCamp 2025; nama yang sudah terpilih otomatis dihapus, dan hasil pembagian kelompok tampil di halaman terpisah.",
    tech: ["Flutter", "Dart"],
    stacks: ["flutter"],
    cover: "wheel",
  },
  {
    repo: "diet_in",
    title: "Diet_In",
    category: "Mobile",
    year: "2025",
    featured: false,
    tagline:
      "Aplikasi penghitung berat badan ideal (BBI) berdasarkan tinggi badan, berat badan, dan jenis kelamin.",
    intro:
      "Aplikasi Flutter dengan tampilan sederhana, splash screen, dan ikon kustom. Data sementara disimpan memakai SharedPreferences.",
    tech: ["Flutter", "Dart"],
    stacks: ["flutter"],
    cover: "balance",
  },
  {
    repo: "dapurmanis_oop_uas_pbo",
    title: "Dapur Manis POS",
    category: "Desktop",
    year: "2026",
    featured: false,
    tagline:
      "Aplikasi desktop kasir (POS) Dapur Manis berbasis Python dan Tkinter — sistem manajemen bakery yang juga mencakup stok, resep, keuangan, dan navigasi kurir.",
    intro:
      "Dibuat untuk UAS mata kuliah Pemrograman Berorientasi Objek dengan pendekatan OOP: mengelola antrean dapur, rute kurir, stok bahan, dan laporan keuangan.",
    tech: ["Python", "Tkinter"],
    stacks: ["python"],
    cover: "cashier",
    readmeUrlReplacements: {
      "file:///c:/anessaja27/PBO_UAS/DapurManis_OOP/docs/class_diagram.png": `${GITHUB_PROFILE}/dapurmanis_oop_uas_pbo/blob/main/docs/class_diagram.png`,
      // README menautkan versi di docs/, padahal berkas PDF ada di root repo.
      "file:///c:/anessaja27/PBO_UAS/DapurManis_OOP/docs/Laporan_UAS_PBO_DapurManis.pdf": `${GITHUB_PROFILE}/dapurmanis_oop_uas_pbo/blob/main/Laporan_UAS_PBO_DapurManis.pdf`,
      "file:///c:/anessaja27/PBO_UAS/DapurManis_OOP/Laporan_UAS_PBO_DapurManis.pdf": `${GITHUB_PROFILE}/dapurmanis_oop_uas_pbo/blob/main/Laporan_UAS_PBO_DapurManis.pdf`,
    },
  },
];

export const CATEGORIES: ProjectCategory[] = [
  "Web",
  "Mobile",
  "Game",
  "Desktop",
];
