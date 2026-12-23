# Portofolio Andrasena Nugraha

Situs portofolio statis berbahasa Indonesia untuk **Andrasena Nugraha** (`anessaja27`). Dibangun dengan Next.js 16 (App Router), React 19, dan TypeScript. Data proyek, README, serta waktu pembaruan terakhir diambil dari repositori GitHub publik saat situs dibangun.

## Menjalankan secara lokal

Prasyarat: Node.js 20.9 atau lebih baru dan npm.

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

Perintah lain:

```bash
npm run lint    # pemeriksaan ESLint
npm run build   # build produksi + generate halaman statis
npm run start   # menjalankan hasil build
```

## Halaman

| Rute | Isi |
| --- | --- |
| `/` | Beranda: perkenalan, empat karya unggulan, studi kasus Dapur Manis, indeks proyek, alat, tentang, aktivitas GitHub, kontak |
| `/projects` | Semua proyek dengan filter kategori dan teknologi |
| `/projects/[repo]` | Detail proyek + README asli dari GitHub (7 halaman statis) |
| lainnya | Halaman 404 |

## Mengubah data proyek

Semua data proyek ada di [`projects.config.ts`](./projects.config.ts). Bahasa, kategori, teknologi, dan deskripsi diambil dari berkas ini — bukan dari metadata `language` GitHub yang sering tidak akurat.

Field penting:

- `repo`: nama repositori GitHub sekaligus slug URL `/projects/<repo>`.
- `title`, `category`, `year`, `tagline`, `intro`: teks yang tampil di kartu dan halaman detail.
- `featured`: `true` untuk tampil di bagian karya unggulan beranda.
- `tech`: daftar teknologi yang ditampilkan di kartu dan ringkasan proyek.
- `stacks`: filter teknologi di `/projects` (`flutter`, `rust`, `react`, `php`, `python`, `godot`).
- `cover`: jenis ilustrasi SVG bawaan saat thumbnail belum tersedia.
- `thumbnail`: opsional, path manual di dalam `public`, misalnya `/projects/SmadaPay.png`.
- `readmeUrlReplacements`: opsional, pemetaan URL di README ke URL publik lain.

README diambil dari `https://api.github.com/repos/anessaja27/<repo>/readme` dengan cadangan `raw.githubusercontent.com`. Baris placeholder `ISI-LINK-ITCH-IO` disaring otomatis.

## Menambahkan thumbnail proyek

Letakkan gambar di folder `public/projects/` dengan nama sesuai nama repositori:

```text
public/projects/
├─ dapurmanis-dashboard-rust.png
├─ SmadaPay.jpg
├─ a-farmer-s-tale.webp
└─ diet_in.png   ← huruf kecil, sama persis dengan nama repo
```

Ekstensi yang dikenali: `.webp`, `.jpg`, `.jpeg`, `.png`, `.avif`. Pencarian dilakukan otomatis berdasarkan nama repo. Jika tidak ada berkas maupun nilai `thumbnail` di konfigurasi, situs memakai ilustrasi SVG bawaan (`ProjectCover`). Disarankan rasio 4:3 dengan sisi terpanjang sekitar 1600 px.

## Token GitHub (opsional)

Tanpa token, GitHub API dibatasi 60 permintaan per jam per IP. Untuk build lokal yang lebih stabil, buat `.env.local`:

```env
GITHUB_TOKEN=ghp_token_pribadi_anda
```

Token hanya dibaca di sisi server dan tidak pernah dikirim ke browser. Jika GitHub tidak dapat diakses atau terkena batas, situs tetap dibangun: halaman detail menampilkan pesan bahwa README belum bisa dimuat beserta tautan ke repositori, dan tanggal pembaruan GitHub disembunyikan. Data GitHub di-cache dengan `use cache` + `cacheLife("days")`; jalankan build ulang untuk memperbarui konten README dan tanggal.

## Struktur proyek

```text
app/
├─ layout.tsx                 # shell, font, metadata
├─ page.tsx                   # beranda (8 bagian)
├─ projects/page.tsx          # daftar + filter proyek
├─ projects/[repo]/page.tsx   # detail proyek + README
├─ not-found.tsx              # halaman 404
├─ globals.css                # token warna, tipografi, seluruh gaya
└─ icon.svg                   # favicon
components/
├─ HeroArt.tsx, ProjectCover.tsx   # ilustrasi SVG
├─ ProjectCard.tsx, ProjectsExplorer.tsx
├─ ReadmeMarkdown.tsx         # react-markdown + remark-gfm
├─ SiteHeader.tsx, SiteFooter.tsx
lib/
├─ github.ts                  # pengambilan repo & README (cached)
├─ projects.ts                # helper konfigurasi & deteksi thumbnail
├─ readme-links.ts            # penulisan ulang tautan relatif README
└─ format.ts                  # format tanggal Indonesia
projects.config.ts            # data seluruh proyek
public/projects/              # lokasi thumbnail proyek
```

## Catatan desain

- Palet: kertas biru sangat muda (`#f3f8fb`), tinta biru gelap (`#0b2433`), laut (`#0b6a94`), langit (`#8ecbe8`), dan aksen hangat (`#f0ad55`).
- Tipografi: Bricolage Grotesque (judul), Plus Jakarta Sans (isi), IBM Plex Mono (label teknis), dimuat lewat `next/font`.
- Navigasi seluler dapat ditutup dengan tombol, tautan, atau tombol `Escape`.
- Proyek ini saat ini hanya untuk penggunaan lokal; belum ada target deploy.
