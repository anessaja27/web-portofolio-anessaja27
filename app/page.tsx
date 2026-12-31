import Link from "next/link";

import { HeroArt } from "@/components/HeroArt";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectCover } from "@/components/ProjectCover";
import { ToolsScrollProgress } from "@/components/ToolsScrollProgress";
import { getRepoInfos } from "@/lib/github";
import { formatDate } from "@/lib/format";
import {
  allProjects,
  featuredProjects,
  getThumbnail,
} from "@/lib/projects";
import { EMAIL, GITHUB_PROFILE, LINKEDIN_URL } from "@/projects.config";

const CASES = [
  {
    label: "Untuk pembeli",
    title: "Storefront Dapur Manis",
    body: "Katalog 20 menu kue dan pastry, keranjang belanja, voucher, lalu checkout yang tersimpan ke database MySQL.",
    stack: "HTML · CSS · JavaScript · PHP · MySQL",
    repo: "dapurmanis_test",
  },
  {
    label: "Untuk pemilik toko",
    title: "Dashboard Dapur Manis",
    body: "Tujuh panel admin untuk katalog, produk, dapur, voucher, analitik, sampai query multi-tabel, dengan backend Rust dan frontend React.",
    stack: "Rust · Axum · sqlx · React 19 · Vite",
    repo: "dapurmanis-dashboard-rust",
  },
  {
    label: "Untuk kasir",
    title: "Dapur Manis POS",
    body: "Aplikasi desktop dengan sistem kasir POS, antrean dapur, manajemen stok bahan, dan navigasi rute kurir berbasis algoritma Dijkstra.",
    stack: "Python · Tkinter",
    repo: "dapurmanis_oop_uas_pbo",
  },
] as const;

const TOOLS = [
  {
    name: "Flutter & Dart",
    body: "Tiga aplikasi mobile: e-wallet untuk lingkungan sekolah, pembagi kelompok acak, dan penghitung berat badan ideal.",
    repos: [
      { label: "SmadaPay", repo: "SmadaPay" },
      { label: "Wheel Spin Inter'25", repo: "Wheel-Spin-Inter-25" },
      { label: "Diet_In", repo: "diet_in" },
    ],
  },
  {
    name: "Rust, Axum & sqlx",
    body: "Backend REST API dashboard Dapur Manis, terhubung ke MySQL dan memakai ulang skema, view, serta trigger database yang sudah ada.",
    repos: [{ label: "Dashboard Dapur Manis", repo: "dapurmanis-dashboard-rust" }],
  },
  {
    name: "React, TypeScript & Vite",
    body: "Frontend dashboard admin dengan React 19, React Router, dan tujuh panel yang memanggil API Rust.",
    repos: [{ label: "Dashboard Dapur Manis", repo: "dapurmanis-dashboard-rust" }],
  },
  {
    name: "HTML, CSS & JavaScript",
    body: "Tampilan storefront, keranjang belanja yang tersimpan di browser, filter katalog, dan alur voucher pintar.",
    repos: [{ label: "Storefront Dapur Manis", repo: "dapurmanis_test" }],
  },
  {
    name: "PHP & MySQL",
    body: "Backend storefront Dapur Manis untuk menyimpan pesanan, data pelanggan, dan voucher ke database.",
    repos: [{ label: "Storefront Dapur Manis", repo: "dapurmanis_test" }],
  },
  {
    name: "Python & Tkinter",
    body: "Aplikasi kasir desktop Dapur Manis dengan pendekatan pemrograman berorientasi objek.",
    repos: [{ label: "Dapur Manis POS", repo: "dapurmanis_oop_uas_pbo" }],
  },
  {
    name: "Godot 4 & GDScript",
    body: "Game simulasi bertani 2D bergaya pixel art: siklus hari, lima tanaman, toko, sistem simpan, dan peta dunia.",
    repos: [{ label: "A Farmer's Tale", repo: "a-farmer-s-tale" }],
  },
];

const ABOUT_FACTS = [
  { label: "Asal", value: "Kota Probolinggo, Jawa Timur" },
  {
    label: "Pendidikan",
    value: "D4 Manajemen Informatika, Fakultas Vokasi, Universitas Negeri Surabaya",
  },
  { label: "Fokus", value: "Mobile & Web development dan UI/UX" },
  { label: "Kegiatan", value: "Desain, fotografi, dan eksplorasi teknologi" },
];

export default async function HomePage() {
  const repoInfos = await getRepoInfos();
  const thumbnailByRepo = new Map(
    allProjects.map((project) => [project.repo, getThumbnail(project)]),
  );

  const indexProjects = [...allProjects].sort((a, b) =>
    b.year.localeCompare(a.year),
  );

  const updates = allProjects
    .map((project) => {
      const info = repoInfos[project.repo];
      return {
        project,
        pushedAt: info?.pushedAt ?? null,
        date: formatDate(info?.pushedAt),
      };
    })
    .filter((item) => item.date !== null)
    .sort((a, b) => (b.pushedAt ?? "").localeCompare(a.pushedAt ?? ""));

  return (
    <>
      {/* 1 — Pembuka */}
      <div className="hero-dive-scene">
        <section id="pembuka" className="hero" aria-labelledby="hero-title">
          <div className="container hero-grid">
            <div className="hero-copy">
              <h1 id="hero-title">
                <span className="hero-name-line">Andrasena</span>
                <span className="hero-name-line">Nugraha<span className="hero-name-line-dot">.</span></span>
              </h1>
              <p className="hero-lede">
                Mahasiswa D4 Manajemen Informatika yang hobi membangun aplikasi{" "}
                <strong>Mobile</strong>,{" "}
                <strong>Web</strong>, dan{" "}
                <strong>UI / UX Design </strong>. Dari konsep hingga jadi.
              </p>

              <div className="hero-actions">
                <Link href="/#karya" className="btn btn-primary">
                  Lihat karya pilihan
                </Link>
                <Link href="/projects" className="text-link">
                  Jelajahi semua proyek
                </Link>
              </div>
            </div>

            <div className="hero-art">
              <div className="hero-art-card">
                <HeroArt />
              </div>
            </div>
          </div>
          <div className="hero-dive-wash" aria-hidden="true" />
        </section>
      </div>

      {/* 2 — Karya pilihan */}
      <section
        id="karya"
        className="section works-section"
        aria-labelledby="karya-title"
      >
        <div className="container">
          <div className="section-head">
            <h2 id="karya-title">Empat karya yang paling mewakili.</h2>
            <div>
              <p>
                Dua di antaranya hidup di web, satu di ponsel, dan satu lagi
                adalah game pixel art yang saya bangun sendiri. Klik salah satu
                untuk membaca cerita dan README aslinya.
              </p>
            </div>
          </div>

          <div className="featured-grid">
            {featuredProjects.map((project, index) => (
              <ProjectCard
                key={project.repo}
                project={project}
                thumbnail={thumbnailByRepo.get(project.repo) ?? null}
                className={`feature-${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3 — Dapur Manis dalam tiga wujud */}
      <section className="case-section" aria-labelledby="kasus-title">
        <div className="container">
          <div className="case-head">
            <h2 id="kasus-title">
              Satu toko kue, <span>tiga wujud.</span>
            </h2>
            <p>
              Dapur Manis muncul di tiga proyek berbeda. Masing-masing
              menyelesaikan bagiannya sendiri, dari etalase sampai dapur dan
              meja kasir.
            </p>
          </div>

          <div className="case-rail">
            {CASES.map((item) => (
              <article key={item.repo} className="case-item">
                <p className="case-label">{item.label}</p>
                <h3>{item.title}</h3>
                <p className="case-body">{item.body}</p>
                <p className="case-stack">{item.stack}</p>
                <Link href={`/projects/${item.repo}`} className="case-link">
                  Buka proyek <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4 — Indeks proyek */}
      <section className="section index-section" aria-labelledby="indeks-title">
        <div className="container">
          <div className="section-head">
            <h2 id="indeks-title">Indeks proyek.</h2>
            <div>
              <p>
                Tujuh proyek, diurutkan dari yang paling baru. Semua kode dan
                README aslinya terbuka di GitHub.
              </p>
            </div>
          </div>

          <ul className="index-grid">
            {indexProjects.map((project, index) => {
              const thumbnail = thumbnailByRepo.get(project.repo) ?? null;

              return (
                <li
                  key={project.repo}
                  className={
                    index === 0 ? "index-item index-item-lead" : "index-item"
                  }
                >
                  <Link href={`/projects/${project.repo}`} className="index-tile">
                    <span className="index-thumb">
                      {thumbnail ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={thumbnail}
                          alt=""
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        <ProjectCover
                          variant={project.cover}
                          idPrefix={`index-${project.repo}`}
                        />
                      )}
                    </span>
                    <span className="index-caption">
                      <span className="index-name">{project.title}</span>
                      <span className="index-meta">
                        <span className="index-cat">{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.year}</span>
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}

            <li className="index-item index-item-cta">
              <div className="index-bento-cta">
                <div>
                  <p className="index-bento-title">Semua proyek.</p>
                  <p className="index-bento-copy">
                    Saring berdasarkan platform atau teknologi yang Anda cari.
                  </p>
                </div>
                <Link href="/projects" className="btn btn-light index-bento-btn">
                  Lihat semua proyek <span aria-hidden="true">→</span>
                </Link>
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* 5 — Alat & teknologi */}
      <section className="section tools-section" aria-labelledby="alat-title">
        <div className="container tools-grid">
          <div className="tools-intro">
            <h2 id="alat-title">Alat yang saya pakai.</h2>
            <p>
              Tidak ada daftar teknologi yang saya tempel tanpa alasan. Setiap
              baris di sini benar-benar dipakai di salah satu proyek di atas.
            </p>
            <ToolsScrollProgress
              listId="alat-list"
              steps={TOOLS.map((tool) => tool.name)}
            />
          </div>

          <dl id="alat-list" className="tools-list">
            {TOOLS.map((tool) => (
              <div key={tool.name} className="tool-row">
                <dt>{tool.name}</dt>
                <dd>
                  <p>{tool.body}</p>
                  <p className="tool-links">
                    {tool.repos.map((repo) => (
                      <Link key={repo.repo} href={`/projects/${repo.repo}`}>
                        {repo.label}
                      </Link>
                    ))}
                  </p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 6 — Tentang */}
      <section
        id="tentang"
        className="section about-section"
        aria-labelledby="tentang-title"
      >
        <div className="container about-grid">
          <div className="about-copy">
            <h2 id="tentang-title">Di balik layar dan di depan kamera.</h2>
            <p>
              Saya Andrasena Nugraha, lulusan SMAN 2 Kota Probolinggo yang sekarang
              menempuh studi D4 Manajemen Informatika di Universitas Negeri
              Surabaya. Di kampus dan di luar kelas, saya tertarik pada
              pengembangan aplikasi mobile dan UI/UX mulai dari merancang
              tampilan sampai membangun aplikasinya.
            </p>
            <p>
              Di luar koding, saya aktif di desain, fotografi, dan mengeksplor teknologi. 
              Ketiganya membantu saya melihat produk bukan cuma sebagai kumpulan fitur, 
              tetapi sebagai pengalaman yang harus terasa jelas bagi orang yang memakainya.
            </p>
          </div>

          <aside className="about-card" aria-label="Ringkasan profil">
            <div className="about-card-top">
              <span className="about-monogram" aria-hidden="true">
                AN
              </span>
              <div>
                <p className="about-name">Andrasena Nugraha</p>
                <p className="about-role">
                  anessaja27
                  <br />
                  Mahasiswa D4 Manajemen Informatika
                </p>
              </div>
            </div>

            <dl className="about-facts">
              {ABOUT_FACTS.map((fact) => (
                <div key={fact.label} className="about-fact">
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      {/* 7 — Jejak pembaruan GitHub */}
      <section className="section github-section" aria-labelledby="jejak-title">
        <div className="container github-grid">
          <div className="github-intro">
            <h2 id="jejak-title">Terakhir disentuh di GitHub.</h2>
            <p>
              Repositori publik di atas diperbarui dari waktu ke waktu. Info
              tanggal di sini diambil langsung dari GitHub saat situs ini
              dibangun, lalu disimpan sehari sekali.
            </p>
            <a
              href={GITHUB_PROFILE}
              className="btn btn-ghost"
              target="_blank"
              rel="noopener noreferrer"
            >
              Kunjungi GitHub saya
            </a>
          </div>

          {updates.length > 0 ? (
            <ul className="update-list" aria-label="Pembaruan repositori">
              {updates.map(({ project, date }) => (
                <li key={project.repo} className="update-item">
                  <Link
                    href={`/projects/${project.repo}`}
                    className="update-row"
                  >
                    <span className="update-date">{date}</span>
                    <span className="update-name">{project.title}</span>
                    <span className="update-cat">{project.category}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="readme-empty">
              <p>
                Data pembaruan GitHub sedang tidak bisa diambil saat situs ini
                dibangun. Anda tetap bisa melihat semua repositori langsung di
                profil GitHub.
              </p>
              <a
                href={GITHUB_PROFILE}
                className="text-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                Buka profil GitHub
              </a>
            </div>
          )}
        </div>
      </section>

      {/* 8 — Kontak */}
      <section
        id="kontak"
        className="contact-section"
        aria-labelledby="kontak-title"
      >
        <div className="container contact-grid">
          <div className="contact-copy">
            <h2 id="kontak-title">Punya ide aplikasi?</h2>
            <p>
              Saya senang mendengar proyek baru, pertanyaan tentang cara saya
              membangun sesuatu, atau kesempatan untuk belajar bersama. Email
              adalah jalur tercepat untuk menghubungi saya.
            </p>
          </div>

          <div className="contact-card">
            <a href={`mailto:${EMAIL}`} className="contact-email">
              {EMAIL}
            </a>
            <div className="contact-actions">
              <a
                href={`mailto:${EMAIL}`}
                className="btn btn-light"
              >
                Kirim email
              </a>
              <a
                href={LINKEDIN_URL}
                className="btn btn-outline-light"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              <a
                href={GITHUB_PROFILE}
                className="btn btn-outline-light"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
