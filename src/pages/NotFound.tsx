import { Link } from "react-router-dom";

import { usePageTitle } from "../lib/usePageTitle";

function NotFound() {
  usePageTitle("Halaman tidak ditemukan");
  return (
    <section className="relative overflow-hidden">
      <div className="kanji-wall kanji-wall-hero" aria-hidden />
      <div className="wrap relative py-28 text-center">
        <p className="font-serif text-6xl font-bold text-blue" lang="ja" aria-hidden>迷子</p>
        <h1 className="mt-5 text-3xl">Halaman tidak ditemukan</h1>
        <p className="mt-3 text-muted">Alamatnya mungkin salah ketik atau halamannya sudah dipindah.</p>
        <Link to="/" className="btn btn-primary mt-8">Kembali ke beranda</Link>
      </div>
    </section>
  );
}

export default NotFound;
