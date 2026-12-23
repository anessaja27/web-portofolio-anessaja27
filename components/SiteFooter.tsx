import Link from "next/link";

import { EMAIL, GITHUB_PROFILE, LINKEDIN_URL } from "@/projects.config";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <p className="footer-name">
            Andrasena Nugraha<span className="brand-dot" aria-hidden="true" />
          </p>
          <p className="footer-note">
            Portofolio pribadi. Data proyek diambil dari repositori GitHub
            publik saat situs ini di-build.
          </p>
        </div>

        <nav className="footer-links" aria-label="Tautan footer">
          <a href={`mailto:${EMAIL}`}>Email</a>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={GITHUB_PROFILE} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <Link href="/#pembuka">Kembali ke atas</Link>
        </nav>

        <p className="footer-copy">© 2026 Andrasena Nugraha</p>
      </div>
    </footer>
  );
}
