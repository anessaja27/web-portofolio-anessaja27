import { isValidElement, type ComponentPropsWithoutRef, type ReactNode } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import type { Root, RootContent } from "hast";
import remarkGfm from "remark-gfm";

import { resolveReadmeUrl } from "@/lib/readme-links";

type ReadmeMarkdownProps = {
  markdown: string;
  repo: string;
  overrides?: Record<string, string>;
};

function nodeText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(nodeText).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return nodeText(node.props.children);
  }
  return "";
}

/** Tiruan slug judul GitHub supaya tautan seperti #akun--rbac tetap bekerja. */
function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .replace(/\s/g, "-");
}

/**
 * Judul utama README sering mengulang nama proyek yang sudah tampil di
 * kepala halaman. Buang H1 pertama supaya isi README langsung masuk ke inti.
 */
function stripLeadingHeading(markdown: string): string {
  return markdown.replace(/^\uFEFF?\s*#\s+[^\n]+\r?\n+/, "");
}

/**
 * Sisipkan word joiner setelah pemisah angka (mis. 2025/2026) supaya angka
 * tidak terpotong di tengah pada layar sempit atau ukuran huruf besar.
 * Hanya menyentuh node teks, bukan blok kode atau atribut tautan.
 */
function rehypeKeepNumbersTogether() {
  return (tree: Root) => {
    const walk = (node: Root | RootContent) => {
      if (node.type === "text") {
        node.value = node.value.replace(/(\d[.,/])(?=\d)/g, "$1\u2060");
        return;
      }
      if (node.type === "element" && (node.tagName === "code" || node.tagName === "pre")) {
        return;
      }
      if ("children" in node) {
        for (const child of node.children) walk(child);
      }
    };
    walk(tree);
  };
}

export function ReadmeMarkdown({
  markdown,
  repo,
  overrides,
}: ReadmeMarkdownProps) {
  const seenHeadings = new Map<string, number>();

  function headingId(children: ReactNode): string {
    const base = slugifyHeading(nodeText(children)) || "bagian";
    const count = seenHeadings.get(base) ?? 0;
    seenHeadings.set(base, count + 1);
    return count === 0 ? base : `${base}-${count}`;
  }

  const heading =
    (Tag: "h1" | "h2" | "h3" | "h4" | "h5" | "h6") =>
    function Heading({ children }: ComponentPropsWithoutRef<"h2">) {
      return <Tag id={headingId(children)}>{children}</Tag>;
    };

  const components: Components = {
    h1: heading("h1"),
    h2: heading("h2"),
    h3: heading("h3"),
    h4: heading("h4"),
    h5: heading("h5"),
    h6: heading("h6"),
    a({ href, children }) {
      const url = href
        ? resolveReadmeUrl(href, repo, "link", overrides)
        : "";

      if (!url) return <span>{children}</span>;

      const external = /^https?:\/\//i.test(url);

      return (
        <a
          href={url}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {children}
        </a>
      );
    },
    img({ src, alt, title }) {
      if (typeof src !== "string" || !src.trim()) return null;

      const url = resolveReadmeUrl(src, repo, "image", overrides);
      if (!url) return null;

      const isBadge = /img\.shields\.io/i.test(url);

      return (
        // Gambar README berasal dari repositori GitHub; ukurannya bervariasi.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={url}
          alt={alt ?? ""}
          title={title ?? undefined}
          loading="lazy"
          decoding="async"
          className={isBadge ? "readme-badge" : "readme-image"}
        />
      );
    },
    table({ children }) {
      return (
        <div className="readme-table-wrap">
          <table>{children}</table>
        </div>
      );
    },
  };

  return (
    <div className="readme">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeKeepNumbersTogether]}
        components={components}
        // Tautan `file://` dari README lokal perlu diteruskan ke resolver
        // sendiri; transformasi bawaan akan mengosongkannya lebih dulu.
        urlTransform={(url) => url}
      >
        {stripLeadingHeading(markdown)}
      </ReactMarkdown>
    </div>
  );
}
