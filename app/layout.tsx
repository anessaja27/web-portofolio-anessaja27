import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  IBM_Plex_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

import "./globals.css";

const display = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const sans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const mono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Andrasena Nugraha — Portofolio Proyek",
    template: "%s · Andrasena Nugraha",
  },
  description:
    "Portofolio Andrasena Nugraha (anessaja27): proyek web, mobile, game, dan desktop yang dibangun dari nol — lengkap dengan cerita dan README aslinya.",
  authors: [{ name: "Andrasena Nugraha" }],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Andrasena Nugraha",
    title: "Andrasena Nugraha — Portofolio Proyek",
    description:
      "Proyek web, mobile, game, dan desktop yang dibangun dari nol, dari Flutter dan Rust sampai Godot dan Python.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Andrasena Nugraha — Portofolio Proyek",
    description:
      "Proyek web, mobile, game, dan desktop yang dibangun dari nol, lengkap dengan cerita dan README aslinya.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: `(() => { try { const saved = localStorage.getItem('portfolio-theme'); const dark = saved === 'dark' || (!saved && matchMedia('(prefers-color-scheme: dark)').matches); document.documentElement.dataset.theme = dark ? 'dark' : 'light'; } catch {} })();`,
          }}
        />
        <a href="#isi" className="skip-link">
          Lewati ke konten
        </a>
        <SiteHeader />
        <main id="isi">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
