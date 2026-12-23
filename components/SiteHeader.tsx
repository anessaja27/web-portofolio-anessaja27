"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "/#karya", label: "Karya" },
  { href: "/projects", label: "Proyek", section: "/projects" },
  { href: "/#tentang", label: "Tentang" },
  { href: "/#kontak", label: "Kontak" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  const isProjectsActive =
    pathname === "/projects" || pathname.startsWith("/projects/");

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link
          href="/"
          className="brand"
          aria-label="Andrasena Nugraha — beranda"
          onClick={() => setOpen(false)}
        >
          anessaja27
          <span className="brand-dot" aria-hidden="true" />
        </Link>

        <nav className="desktop-nav" aria-label="Navigasi utama">
          {NAV_LINKS.map((link) => {
            const active = Boolean(link.section) && isProjectsActive;
            return (
              <Link
                key={link.href}
                href={link.href}
                className="nav-link"
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-mobile"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="nav-toggle-label">{open ? "Tutup" : "Menu"}</span>
          <span className="nav-toggle-icon" aria-hidden="true" data-open={open} />
        </button>
      </div>

      <div id="nav-mobile" className="mobile-nav" hidden={!open}>
        <nav className="container mobile-nav-inner" aria-label="Navigasi seluler">
          {NAV_LINKS.map((link) => {
            const active = Boolean(link.section) && isProjectsActive;
            return (
              <Link
                key={link.href}
                href={link.href}
                className="mobile-link"
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
