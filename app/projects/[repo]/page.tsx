import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { ProjectCover } from "@/components/ProjectCover";
import { ReadmeMarkdown } from "@/components/ReadmeMarkdown";
import { formatDate } from "@/lib/format";
import { getReadme, getRepoInfo } from "@/lib/github";
import {
  allProjects,
  getNextProject,
  getProject,
  getThumbnail,
} from "@/lib/projects";
import { PROJECT_REPO_URL } from "@/projects.config";

type ProjectPageProps = PageProps<"/projects/[repo]">;

export function generateStaticParams() {
  return allProjects.map((project) => ({ repo: project.repo }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { repo } = await params;
  const project = getProject(repo);

  if (!project) {
    return { title: "Proyek tidak ditemukan" };
  }

  return {
    title: project.title,
    description: project.tagline,
    openGraph: {
      title: `${project.title} · Andrasena Nugraha`,
      description: project.tagline,
      type: "article",
    },
  };
}

/**
 * `params` dibaca di dalam Suspense supaya kerangka halaman tetap bisa
 * di-prefetch dan navigasi ke halaman proyek tetap instan.
 */
export default function ProjectPage({ params }: ProjectPageProps) {
  return (
    <Suspense fallback={<ProjectDetailFallback />}>
      <ProjectDetail params={params} />
    </Suspense>
  );
}

function ProjectDetailFallback() {
  return (
    <div className="detail-page" aria-busy="true">
      <div className="container detail-loading">
        <p>Memuat proyek…</p>
      </div>
    </div>
  );
}

async function ProjectDetail({
  params,
}: {
  params: ProjectPageProps["params"];
}) {
  const { repo } = await params;
  const project = getProject(repo);

  if (!project) notFound();

  const [readme, repoInfo] = await Promise.all([
    getReadme(project.repo),
    getRepoInfo(project.repo),
  ]);

  const repoUrl = PROJECT_REPO_URL(project.repo);
  const thumbnail = getThumbnail(project);
  const updatedAt = formatDate(repoInfo?.pushedAt);
  const nextProject = getNextProject(project.repo);
  const nextHref =
    nextProject.repo === project.repo
      ? "/projects"
      : `/projects/${nextProject.repo}`;

  return (
    <div className="detail-page">
      <header className="detail-top">
        <div className="container">
          <nav className="crumbs" aria-label="Jejak navigasi">
            <Link href="/">Beranda</Link>
            <span aria-hidden="true">/</span>
            <Link href="/projects">Proyek</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{project.title}</span>
          </nav>

          <div className="detail-head">
            <div className="detail-copy">
              <h1>{project.title}</h1>
              <p className="detail-lede">{project.tagline}</p>
              <p className="detail-intro">{project.intro}</p>

              <div className="detail-actions">
                <a
                  href={repoUrl}
                  className="btn btn-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Lihat kode di GitHub
                </a>
                <Link href="/projects" className="btn btn-ghost">
                  Kembali ke semua proyek
                </Link>
              </div>

              <p className="detail-tech">{project.tech.join(" · ")}</p>
            </div>

            <div className="detail-cover">
              {thumbnail ? (
                // Thumbnail milik pemilik situs; rasio mengikuti gaya object-fit.
                // eslint-disable-next-line @next/next/no-img-element
                <img src={thumbnail} alt="" />
              ) : (
                <ProjectCover
                  variant={project.cover}
                  idPrefix={`detail-${project.repo}`}
                />
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="container detail-body">
        <section className="readme-panel" aria-labelledby="readme-title">
          <div className="readme-top">
            <h2 id="readme-title">README proyek</h2>
            <p className="readme-source">
              Diambil dari repositori GitHub publik saat situs dibangun.
            </p>
          </div>

          {readme ? (
            <div className="readme-card">
              <ReadmeMarkdown
                markdown={readme}
                repo={project.repo}
                overrides={project.readmeUrlReplacements}
              />
            </div>
          ) : (
            <div className="readme-empty">
              <p>
                README untuk proyek ini belum bisa dimuat saat situs dibangun.
                Kode dan dokumentasi aslinya tetap bisa dibaca langsung di
                GitHub.
              </p>
              <a
                href={repoUrl}
                className="btn btn-primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                Buka repositori di GitHub
              </a>
            </div>
          )}
        </section>

        <aside className="detail-aside" aria-label="Informasi proyek">
          <section className="fact-card" aria-labelledby="fakta-title">
            <h2 id="fakta-title" className="fact-title">
              Ringkasan proyek
            </h2>
            <dl className="fact-list">
              <div className="fact-item">
                <dt>Repositori</dt>
                <dd>
                  <a
                    href={repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {project.repo}
                  </a>
                </dd>
              </div>
              <div className="fact-item">
                <dt>Kategori</dt>
                <dd>{project.category}</dd>
              </div>
              <div className="fact-item">
                <dt>Tahun</dt>
                <dd>{project.year}</dd>
              </div>
              <div className="fact-item">
                <dt>Teknologi</dt>
                <dd>{project.tech.join(", ")}</dd>
              </div>
              {updatedAt ? (
                <div className="fact-item">
                  <dt>Terakhir diperbarui di GitHub</dt>
                  <dd>{updatedAt}</dd>
                </div>
              ) : null}
            </dl>
          </section>

          <Link href={nextHref} className="next-card">
            <span className="next-label">
              {nextProject.repo === project.repo
                ? "Lihat semuanya"
                : "Proyek berikutnya"}
            </span>
            <span className="next-title">
              {nextProject.repo === project.repo
                ? "Semua proyek"
                : nextProject.title}
            </span>
          </Link>

          <Link href="/projects" className="aside-back">
            ← Kembali ke indeks proyek
          </Link>
        </aside>
      </div>
    </div>
  );
}
