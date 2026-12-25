"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";

const NAV_LINKS = [
  { href: "/#karya", label: "Karya" },
  { href: "/projects", label: "Proyek", section: "/projects" },
  { href: "/#tentang", label: "Tentang" },
  { href: "/#kontak", label: "Kontak" },
];

const THEME_EVENT = "portfolio-theme-change";

function subscribeToTheme(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  return () => window.removeEventListener(THEME_EVENT, callback);
}

function getThemeSnapshot() {
  return document.documentElement.dataset.theme === "dark";
}

function getServerThemeSnapshot() {
  return false;
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const darkMode = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const nextTheme = savedTheme === "dark" || (!savedTheme && prefersDark)
      ? "dark"
      : "light";

    if (document.documentElement.dataset.theme !== nextTheme) {
      document.documentElement.dataset.theme = nextTheme;
      window.dispatchEvent(new Event(THEME_EVENT));
    }
  }, []);

  function toggleTheme() {
    const nextTheme = darkMode ? "light" : "dark";
    const changeTheme = () => {
      document.documentElement.dataset.theme = nextTheme;
      window.localStorage.setItem("portfolio-theme", nextTheme);
      window.dispatchEvent(new Event(THEME_EVENT));
    };

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const documentWithTransition = document as Document & {
      startViewTransition?: (update: () => void) => unknown;
    };
    const hasViewTransition =
      typeof documentWithTransition.startViewTransition === "function";

    if (hasViewTransition && !reducedMotion) {
      documentWithTransition.startViewTransition(changeTheme);
    } else {
      document.documentElement.classList.add("theme-is-changing");
      changeTheme();
      window.setTimeout(() => {
        document.documentElement.classList.remove("theme-is-changing");
      }, 280);
    }
  }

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
          className="theme-toggle"
          aria-label={darkMode ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
          aria-pressed={darkMode}
          onClick={toggleTheme}
        >
          <span className="theme-toggle-icon" aria-hidden="true">
            {darkMode ? "☼" : "☾"}
          </span>
          <span className="theme-toggle-label">{darkMode ? "Terang" : "Gelap"}</span>
        </button>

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
