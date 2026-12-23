"use client";

import { useMemo, useState } from "react";

import { ProjectCard } from "@/components/ProjectCard";
import {
  CATEGORIES,
  STACK_OPTIONS,
  type Project,
  type ProjectCategory,
  type StackId,
} from "@/projects.config";

export type ExplorerProject = Pick<
  Project,
  | "repo"
  | "title"
  | "category"
  | "year"
  | "tagline"
  | "tech"
  | "stacks"
  | "cover"
> & {
  thumbnail: string | null;
};

type CategoryFilter = "Semua" | ProjectCategory;
type StackFilter = "Semua" | StackId;

type ProjectsExplorerProps = {
  projects: ExplorerProject[];
};

type FilterableProject = Pick<Project, "category" | "stacks">;

function matchesCategory(project: FilterableProject, category: CategoryFilter) {
  return category === "Semua" || project.category === category;
}

function matchesStack(project: FilterableProject, stack: StackFilter) {
  return stack === "Semua" || project.stacks.includes(stack);
}

export function ProjectsExplorer({ projects }: ProjectsExplorerProps) {
  const [category, setCategory] = useState<CategoryFilter>("Semua");
  const [stack, setStack] = useState<StackFilter>("Semua");

  const categoryOptions = useMemo(() => {
    const all: CategoryFilter[] = ["Semua", ...CATEGORIES];
    return all.map((option) => ({
      option,
      count: projects.filter(
        (project) =>
          matchesCategory(project, option) && matchesStack(project, stack),
      ).length,
    }));
  }, [projects, stack]);

  const stackOptions = useMemo(() => {
    const all: { id: StackFilter; label: string }[] = [
      { id: "Semua", label: "Semua" },
      ...STACK_OPTIONS,
    ];
    return all.map(({ id, label }) => ({
      id,
      label,
      count: projects.filter(
        (project) =>
          matchesStack(project, id) && matchesCategory(project, category),
      ).length,
    }));
  }, [projects, category]);

  const visible = useMemo(
    () =>
      projects.filter(
        (project) =>
          matchesCategory(project, category) && matchesStack(project, stack),
      ),
    [projects, category, stack],
  );

  const isFiltered = category !== "Semua" || stack !== "Semua";

  function resetFilters() {
    setCategory("Semua");
    setStack("Semua");
  }

  return (
    <div className="explorer">
      <div className="filters" aria-label="Filter proyek">
        <div className="filter-group" role="group" aria-label="Kategori proyek">
          <span className="filter-label">Kategori</span>
          <div className="filter-options">
            {categoryOptions.map(({ option, count }) => (
              <button
                key={option}
                type="button"
                className="filter-btn"
                aria-pressed={category === option}
                disabled={count === 0 && category !== option}
                onClick={() => setCategory(option)}
              >
                {option}
                <span className="filter-count" aria-hidden="true">
                  {count}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="filter-group" role="group" aria-label="Teknologi proyek">
          <span className="filter-label">Teknologi</span>
          <div className="filter-options">
            {stackOptions.map(({ id, label, count }) => (
              <button
                key={id}
                type="button"
                className="filter-btn"
                aria-pressed={stack === id}
                disabled={count === 0 && stack !== id}
                onClick={() => setStack(id)}
              >
                {label}
                <span className="filter-count" aria-hidden="true">
                  {count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="results-row">
        <p className="results-count" role="status" aria-live="polite">
          Menampilkan {visible.length} dari {projects.length} proyek
        </p>
        {isFiltered && (
          <button type="button" className="filter-reset" onClick={resetFilters}>
            Tampilkan semua
          </button>
        )}
      </div>

      {visible.length > 0 ? (
        <div className="projects-grid">
          {visible.map((project) => (
            <ProjectCard
              key={project.repo}
              project={project}
              thumbnail={project.thumbnail}
              className="grid-card"
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>Belum ada proyek dengan kombinasi filter itu.</p>
          <button type="button" className="btn btn-primary" onClick={resetFilters}>
            Tampilkan semua proyek
          </button>
        </div>
      )}
    </div>
  );
}
