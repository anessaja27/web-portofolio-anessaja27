import { cacheLife, cacheTag } from "next/cache";

import { GITHUB_USER } from "@/projects.config";

export type RepoInfo = {
  pushedAt: string | null;
  stars: number;
};

type GitHubRepo = {
  name: string;
  pushed_at?: string | null;
  stargazers_count?: number;
};

function githubHeaders(accept: string): HeadersInit {
  const headers: Record<string, string> = {
    Accept: accept,
    "User-Agent": "anessaja27-portfolio",
    "X-GitHub-Api-Version": "2022-11-28",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  return headers;
}

/**
 * Satu panggilan daftar repo untuk metadata semua proyek.
 * Di-cache harian supaya tidak cepat kena batas 60 request/jam GitHub.
 */
export async function getRepoInfos(): Promise<Record<string, RepoInfo>> {
  "use cache";
  cacheLife("days");
  cacheTag("github");

  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&type=owner&sort=pushed`,
      {
        headers: githubHeaders("application/vnd.github+json"),
        signal: AbortSignal.timeout(10_000),
      },
    );

    if (!response.ok) return {};

    const repos = (await response.json()) as GitHubRepo[];
    const infos: Record<string, RepoInfo> = {};

    for (const repo of repos) {
      infos[repo.name] = {
        pushedAt: repo.pushed_at ?? null,
        stars: repo.stargazers_count ?? 0,
      };
    }

    return infos;
  } catch {
    return {};
  }
}

export async function getRepoInfo(repo: string): Promise<RepoInfo | null> {
  const infos = await getRepoInfos();
  return infos[repo] ?? null;
}

/**
 * README yang masih berisi placeholder tautan itch.io tidak ditampilkan
 * sebagai tautan yang bisa diklik.
 */
function sanitizeReadme(markdown: string): string {
  return (
    markdown
      .split(/\r?\n/)
      .filter((line) => !/ISI-LINK-ITCH-IO/i.test(line))
      .join("\n")
      .replace(/\n{3,}/g, "\n\n")
      .trimEnd() + "\n"
  );
}

async function fetchReadmeFromApi(repo: string): Promise<string | null> {
  try {
    const response = await fetch(
      `https://api.github.com/repos/${GITHUB_USER}/${repo}/readme`,
      {
        headers: githubHeaders("application/vnd.github.raw+json"),
        signal: AbortSignal.timeout(10_000),
      },
    );

    if (!response.ok) return null;

    return await response.text();
  } catch {
    return null;
  }
}

async function fetchReadmeFromRaw(repo: string): Promise<string | null> {
  try {
    const response = await fetch(
      `https://raw.githubusercontent.com/${GITHUB_USER}/${repo}/main/README.md`,
      { signal: AbortSignal.timeout(10_000) },
    );

    if (!response.ok) return null;

    return await response.text();
  } catch {
    return null;
  }
}

export async function getReadme(repo: string): Promise<string | null> {
  "use cache";
  cacheLife("days");
  cacheTag("github");

  const markdown =
    (await fetchReadmeFromApi(repo)) ?? (await fetchReadmeFromRaw(repo));

  return markdown ? sanitizeReadme(markdown) : null;
}
