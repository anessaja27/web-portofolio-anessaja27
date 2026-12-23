import Link from "next/link";

export default function NotFound() {
  return (
    <section className="not-found" aria-labelledby="not-found-title">
      <div className="container not-found-inner">
        <p className="not-found-code" aria-hidden="true">
          404
        </p>
        <h1 id="not-found-title">Halaman ini tidak ada di peta.</h1>
        <p>
          Mungkin tautannya sudah berubah, atau alamatnya salah ketik. Tidak
          masalah — semua proyek bisa dicari dari halaman indeks.
        </p>
        <div className="not-found-actions">
          <Link href="/projects" className="btn btn-primary">
            Lihat semua proyek
          </Link>
          <Link href="/" className="btn btn-ghost">
            Kembali ke beranda
          </Link>
        </div>
      </div>
    </section>
  );
}
