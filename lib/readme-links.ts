import { GITHUB_USER } from "@/projects.config";

/**
 * README di GitHub memakai tautan relatif (gambar, dokumen) yang akan rusak
 * kalau dirender langsung di situs. Fungsi ini mengarahkannya ke GitHub.
 */
export function resolveReadmeUrl(
  raw: string,
  repo: string,
  kind: "image" | "link",
  overrides?: Record<string, string>,
): string {
  const url = raw.trim();

  if (!url) return "";
  if (overrides && url in overrides) return overrides[url];
  if (url.startsWith("#")) return url;
  if (
    /^(?:https?:|mailto:|tel:|data:)/i.test(url) ||
    url.startsWith("//")
  ) {
    return url;
  }

  // Tautan file:// lokal tidak bisa dibuka pengunjung; arahkan ke repositori.
  if (/^file:/i.test(url)) {
    return `https://github.com/${GITHUB_USER}/${repo}`;
  }

  const clean = url.replace(/^\.\//, "").replace(/^\//, "");
  const match = clean.match(/^([^?#]*)(.*)$/);
  const pathPart = (match?.[1] ?? clean)
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
  const suffix = match?.[2] ?? "";

  if (kind === "image") {
    return `https://raw.githubusercontent.com/${GITHUB_USER}/${repo}/main/${pathPart}${suffix}`;
  }

  return `https://github.com/${GITHUB_USER}/${repo}/blob/main/${pathPart}${suffix}`;
}
