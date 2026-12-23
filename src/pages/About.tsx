import fmipa from "../assets/img/fmipa.webp";
import namePhoto from "../assets/img/jlpt-2024-12.webp";
import JoinBand from "../components/JoinBand";
import PageHeader from "../components/PageHeader";
import { usePageTitle } from "../lib/usePageTitle";

const nameParts = [
  { kanji: "理", color: "bg-blue text-white", from: "理学部", reading: "rigakubu", meaning: "Fakultas MIPA" },
  { kanji: "日", color: "bg-red-deep text-white", from: "日本語", reading: "nihongo", meaning: "bahasa Jepang" },
  { kanji: "会", color: "bg-yellow", from: "勉強会", reading: "benkyoukai", meaning: "kelompok belajar" },
];

function About() {
  usePageTitle("Tentang");
  return (
    <>
      <PageHeader title="Tentang Rinikkai" japanese="理学部日本語勉強会">
        <p>Komunitas belajar bahasa Jepang di FMIPA UGM, tempat kamu bisa berkembang bersama.</p>
      </PageHeader>

      <section className="wrap grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="section-title">Tiga huruf, satu nama</h2>
          <ul className="mt-7 grid gap-5">
            {nameParts.map(({ kanji, color, from, reading, meaning }) => (
              <li key={kanji} className="flex items-center gap-5">
                <span className={`grid size-18 shrink-0 place-items-center rounded-full font-serif text-4xl font-bold ${color}`} lang="ja" aria-hidden>{kanji}</span>
                <p>
                  <span className="block font-serif text-xl font-bold" lang="ja">{from}</span>
                  <span className="text-muted"><i>{reading}</i>, {meaning}</span>
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-7 max-w-prose">
            Digabung, ketiganya dibaca <strong lang="ja">りにっかい</strong> (rinikkai). Nama lengkapnya 理学部日本語勉強会, kelompok belajar bahasa Jepang FMIPA.
          </p>
        </div>
        <img src={namePhoto} alt="Anggota memegang kertas bertuliskan 理, 日, dan 会 saat JLPT Desember 2024" width={1200} height={900} className="w-full rounded-2xl" />
      </section>

      <section className="bg-wash">
        <div className="wrap grid gap-10 py-14 sm:py-20 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <h2 className="section-title">Ruang untuk belajar dan bersenang-senang</h2>
            <div className="mt-5 grid max-w-prose gap-4 text-lg">
              <p>Di sini kamu bisa menemukan teman belajar, berdiskusi seputar bahasa dan budaya Jepang, berbagi materi menarik, dan mempersiapkan diri untuk JLPT.</p>
              <p>Ada juga ruang seru untuk membahas J‑Pop culture seperti anime, manga, film, dan musik.</p>
            </div>
          </div>
          <div>
            <h2 className="section-title">Tempat berkumpul</h2>
            <p className="mt-5 text-lg">Kaishoku biasanya diadakan di Kantin Biogeo, FMIPA UGM. Lokasi tiap kegiatan diumumkan lewat Instagram.</p>
          </div>
        </div>
        <img src={fmipa} alt="Gedung Departemen Ilmu Komputer dan Elektronika FMIPA UGM" width={1260} height={450} loading="lazy" className="h-64 w-full object-cover sm:h-96" />
      </section>
      <JoinBand />
    </>
  );
}

export default About;
