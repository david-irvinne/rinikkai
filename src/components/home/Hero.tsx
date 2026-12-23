import { Link } from "react-router-dom";

import Countdown from "./Countdown";

const Hero = () => (
  <section className="relative overflow-hidden border-b border-line">
    <div className="kanji-wall kanji-wall-hero" aria-hidden />
    <div className="wrap relative grid items-center gap-10 py-12 sm:py-16 lg:min-h-[38rem] lg:grid-cols-[1fr_auto_24rem] lg:gap-12">
      <div>
        <h1 className="page-title">Belajar bahasa Jepang lebih seru kalau bareng.</h1>
        <p className="mt-4 font-serif text-lg font-semibold text-blue-deep lg:hidden" lang="ja">
          みんなで一緒に楽しんで勉強しよう。
        </p>
        <p className="mt-5 max-w-lg text-lg text-muted">
          Rinikkai adalah komunitas belajar bahasa Jepang di FMIPA UGM. Anggotanya dari N5 sampai N1, dan semuanya saling bantu.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/join" className="btn btn-primary">Gabung Rinikkai</Link>
          <Link to="/events" className="btn btn-quiet">Lihat kegiatan</Link>
        </div>
      </div>

      <p className="vertical-jp hidden text-3xl leading-[1.6] lg:block" lang="ja">
        みんなで一緒に
        <br />
        楽しんで勉強しよう。
      </p>

      <Countdown />
    </div>
  </section>
);

export default Hero;
