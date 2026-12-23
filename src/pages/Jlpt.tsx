import { CalendarPlus } from "lucide-react";

import Countdown from "../components/home/Countdown";
import JoinBand from "../components/JoinBand";
import PageHeader from "../components/PageHeader";
import { jlptLevels } from "../data/jlptLevels";
import { site } from "../data/site";
import { downloadJlptCalendar } from "../lib/calendar";
import { formatDate } from "../lib/dates";
import { usePageTitle } from "../lib/usePageTitle";
import { useUpcomingJlpt } from "../lib/useUpcomingJlpt";

const Jlpt = () => {
  usePageTitle("JLPT");
  const sessions = useUpcomingJlpt(4);

  return (
    <>
      <PageHeader title="JLPT" japanese="日本語能力試験">
        <p>Di Indonesia, tes kemampuan bahasa Jepang ini diadakan dua kali setahun: hari Minggu pertama bulan Juli dan Desember.</p>
      </PageHeader>

      <section className="wrap grid items-start gap-10 py-14 sm:py-20 lg:grid-cols-[24rem_1fr] lg:gap-16">
        <Countdown />
        <div>
          <h2 className="section-title">Jadwal berikutnya</h2>
          <ul className="mt-6 border-t border-line">
            {sessions.map((session) => (
              <li key={session.iso} className="flex items-center justify-between gap-4 border-b border-line py-3">
                <div>
                  <p className="font-medium">{formatDate(session.iso, true)}</p>
                  <p className="text-muted">{session.daysLeft === 0 ? "Hari ini" : `${session.daysLeft} hari lagi`}</p>
                </div>
                <button
                  type="button"
                  className="btn btn-quiet px-4"
                  onClick={() => downloadJlptCalendar(session)}
                  aria-label={`Simpan JLPT ${formatDate(session.iso)} ke kalender`}
                >
                  <CalendarPlus size={18} aria-hidden />
                  <span className="hidden sm:inline">Simpan ke kalender</span>
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-muted">
            Tanggal dihitung dari pola Minggu pertama. Sebelum mendaftar, pastikan lagi di{" "}
            <a href={site.jlptOfficial} target="_blank" rel="noreferrer" className="text-link">situs resmi JLPT</a>.
          </p>
        </div>
      </section>

      <section className="bg-wash py-14 sm:py-20">
        <div className="wrap">
          <h2 className="section-title">Lima level, dari N5 ke N1</h2>
          <p className="mt-3 max-w-2xl text-muted">
            Nilai maksimum tiap level adalah 180. Untuk lulus, nilai total dan nilai minimum setiap bagian harus sama-sama tercapai.
          </p>
          <ul className="mt-8 grid gap-4">
            {jlptLevels.map((level) => (
              <li key={level.level} className="grid gap-x-8 gap-y-4 rounded-2xl bg-white p-6 md:grid-cols-[4rem_1fr_1.1fr] md:items-center">
                <h3 className="text-4xl text-blue-deep">{level.level}</h3>
                <p>{level.summary}</p>
                <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5">
                  <dt className="text-muted">Lulus</dt>
                  <dd><strong>{level.passMark}</strong>/180, minimum {level.sectionMinimum}</dd>
                  <dt className="text-muted">Durasi</dt>
                  <dd><strong>{level.minutes}</strong> menit. {level.sections}</dd>
                </dl>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap grid gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="section-title">Mendaftar dari Indonesia</h2>
          <ol className="mt-6 grid list-decimal gap-3 pl-5 marker:font-bold marker:text-blue">
            <li>Tentukan level. Kalau ragu, coba contoh soal di situs resmi JLPT dulu.</li>
            <li>
              Pantau pembukaan pendaftaran di{" "}
              <a href={site.jlptIndonesia} target="_blank" rel="noreferrer" className="text-link">jlptonline.or.id</a>.
              Pendaftaran ditutup jauh sebelum hari tes, jadi jangan menunggu bulan tesnya.
            </li>
            <li>Pilih kota tes. Yogyakarta termasuk salah satunya.</li>
            <li>Kabari anggota Rinikkai lain supaya bisa belajar dan berangkat bareng.</li>
          </ol>
        </div>
        <div>
          <h2 className="section-title">Hasil anggota Rinikkai</h2>
          <dl className="mt-6 grid gap-5">
            <div className="border-l-4 border-red pl-5">
              <dt className="text-muted">Juli 2026</dt>
              <dd className="text-xl font-medium">2 lulus N1, 1 lulus N2</dd>
            </div>
            <div className="border-l-4 border-blue pl-5">
              <dt className="text-muted">Juli 2025</dt>
              <dd className="text-xl font-medium">5 lulus N2, 1 lulus N5</dd>
            </div>
          </dl>
        </div>
      </section>
      <JoinBand />
    </>
  );
};

export default Jlpt;
