import { ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

import photo from "../assets/img/kaishoku-1b.webp";
import Faq from "../components/home/Faq";
import PageHeader from "../components/PageHeader";
import { site } from "../data/site";
import { usePageTitle } from "../lib/usePageTitle";

function Join() {
  usePageTitle("Gabung");
  return (
    <>
      <PageHeader title="Gabung Rinikkai" japanese="新メンバー募集中">
        <p>Tidak perlu sudah bisa. Cukup tertarik dengan bahasa atau budaya Jepang.</p>
      </PageHeader>

      <section className="wrap grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="section-title">Cara bergabung</h2>
          <ol className="mt-7 grid gap-6">
            <li>
              <h3 className="text-xl">Isi formulir pendaftaran</h3>
              <p className="mt-1 text-muted">Formulirnya di Google Forms, berjudul <span lang="ja">入会フォーム</span>.</p>
            </li>
            <li>
              <h3 className="text-xl">Ikuti Instagram kami</h3>
              <p className="mt-1 text-muted">Jadwal kegiatan diumumkan di {site.instagramHandle}. Pertanyaan juga bisa lewat DM.</p>
            </li>
            <li>
              <h3 className="text-xl">Datang ke kegiatan berikutnya</h3>
              <p className="mt-1 text-muted">
                Kaishoku paling santai untuk mulai kenalan. Lihat <Link to="/events" className="text-link">kegiatan sebelumnya</Link>.
              </p>
            </li>
          </ol>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={site.joinForm} target="_blank" rel="noreferrer" className="btn btn-primary">
              Buka formulir <ExternalLink size={18} aria-hidden />
            </a>
            <a href={site.instagram} target="_blank" rel="noreferrer" className="btn btn-quiet">Buka Instagram</a>
          </div>
        </div>
        <img src={photo} alt="Anggota Rinikkai duduk melingkar di Kantin Biogeo saat kaishoku" width={1200} height={900} className="w-full rounded-2xl" />
      </section>
      <Faq />
    </>
  );
}

export default Join;
