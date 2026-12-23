import Link from "next/link";

import { ProjectCover } from "@/components/ProjectCover";
import type { Project } from "@/projects.config";

export type ProjectCardData = Pick<
  Project,
  "repo" | "title" | "category" | "year" | "tagline" | "tech" | "cover"
>;

type ProjectCardProps = {
  project: ProjectCardData;
  thumbnail: string | null;
  className?: string;
};

export function ProjectCard({ project, thumbnail, className }: ProjectCardProps) {
  const shownTech = project.tech.slice(0, 4);
  const extraTech = project.tech.length - shownTech.length;

  return (
    <article className={className ? `project-card ${className}` : "project-card"}>
      <div className="project-cover">
        {thumbnail ? (
          // Thumbnail ditambahkan manual oleh pemilik situs; ukurannya bebas.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={thumbnail} alt="" loading="lazy" decoding="async" />
        ) : (
          <ProjectCover
            variant={project.cover}
            idPrefix={`card-${project.repo}`}
          />
        )}
      </div>

      <div className="project-copy">
        <p className="project-meta">
          {project.category} <span aria-hidden="true">·</span> {project.year}
        </p>
        <h3 className="project-title">
          <Link href={`/projects/${project.repo}`} className="project-link">
            {project.title}
          </Link>
        </h3>
        <p className="project-tagline">{project.tagline}</p>
        <p className="project-tech">
          {shownTech.join(" · ")}
          {extraTech > 0 ? ` · +${extraTech}` : ""}
        </p>
      </div>
    </article>
  );
}
