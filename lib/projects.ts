import fs from "node:fs";
import path from "node:path";

import { projects, type Project } from "@/projects.config";

export const allProjects = projects;

export const featuredProjects = projects.filter((project) => project.featured);

export function getProject(repo: string): Project | undefined {
  return projects.find((project) => project.repo === repo);
}

const THUMBNAIL_EXTENSIONS = ["webp", "jpg", "jpeg", "png", "avif"];

/**
 * Cari thumbnail proyek di public/projects/<nama-repo>.<ekstensi>.
 * Kolom `thumbnail` di projects.config.ts dipakai lebih dulu bila diisi.
 * Kalau belum ada, ProjectCover akan memakai sampul ilustrasi bawaan.
 */
export function getThumbnail(project: Project): string | null {
  if (project.thumbnail) return project.thumbnail;

  for (const extension of THUMBNAIL_EXTENSIONS) {
    const relativePath = path.join(
      "public",
      "projects",
      `${project.repo}.${extension}`,
    );
    const absolutePath = path.join(process.cwd(), relativePath);

    if (fs.existsSync(absolutePath)) {
      return `/projects/${project.repo}.${extension}`;
    }
  }

  return null;
}

export function getNextProject(repo: string): Project {
  const index = projects.findIndex((project) => project.repo === repo);
  return projects[(index + 1) % projects.length];
}
