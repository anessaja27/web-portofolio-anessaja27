import type { Metadata } from "next";

import { ProjectsExplorer } from "@/components/ProjectsExplorer";
import { allProjects, getThumbnail } from "@/lib/projects";
import { EMAIL, GITHUB_PROFILE } from "@/projects.config";

export const metadata: Metadata = {
  title: "Semua Proyek",
  description:
    "Jelajahi tujuh proyek Andrasena Nugraha — saring berdasarkan kategori web, mobile, game, atau desktop, dan berdasarkan teknologi yang dipakai.",
};

export default function ProjectsPage() {
  const projects = allProjects.map((project) => ({
    repo: project.repo,
    title: project.title,
    category: project.category,
    year: project.year,
    tagline: project.tagline,
    tech: project.tech,
    stacks: project.stacks,
    cover: project.cover,
    thumbnail: getThumbnail(project),
  }));

  return (
    <>
      <section className="page-head" aria-labelledby="projects-title">
        <div className="container">
          <h1 id="projects-title">Semua proyek saya.</h1>
          <p>
            Tujuh proyek dari 2025–2026: aplikasi mobile untuk teman sekelas,
            backend Rust, game pixel art, sampai kasir desktop. Gunakan filter
            di bawah untuk melihat berdasarkan platform atau teknologi.
          </p>
        </div>
      </section>

      <section className="explorer" aria-label="Daftar proyek">
        <div className="container">
          <ProjectsExplorer projects={projects} />
        </div>
      </section>

      <section className="index-cta" aria-labelledby="index-cta-title">
        <div className="container index-cta-inner">
          <div>
            <h2 id="index-cta-title">Tertarik pada salah satu proyek?</h2>
            <p>
              Setiap proyek punya halaman sendiri berisi README aslinya. Kalau
              ada yang ingin ditanyakan, kirim email saja.
            </p>
          </div>
          <div className="index-cta-actions">
            <a href={`mailto:${EMAIL}`} className="btn btn-light">
              Kirim email
            </a>
            <a
              href={GITHUB_PROFILE}
              className="btn btn-outline-light"
              target="_blank"
              rel="noopener noreferrer"
            >
              Lihat GitHub
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
