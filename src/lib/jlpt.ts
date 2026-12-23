/**
 * Jadwal JLPT di Indonesia: Minggu pertama bulan Juli dan Desember.
 *
 * Semua tanggal dihitung dari aturan itu, jadi tidak ada tanggal yang perlu
 * diperbarui manual. Perhitungan memakai kalender WIB supaya semua pengunjung
 * melihat angka yang sama, apa pun zona waktu perangkatnya.
 */

const DAY_MS = 24 * 60 * 60 * 1000;
const WIB_OFFSET_MS = 7 * 60 * 60 * 1000;
const JLPT_MONTHS = [7, 12] as const;

export interface JlptSession {
  /** YYYY-MM-DD */
  iso: string;
  /** Selisih hari kalender WIB dari `now`; 0 berarti tes berlangsung hari ini. */
  daysLeft: number;
}

/** Nomor hari (sejak 1970-01-01) untuk tanggal hari ini di WIB. */
function todayInWib(now: Date): number {
  return Math.floor((now.getTime() + WIB_OFFSET_MS) / DAY_MS);
}

function firstSunday(year: number, month: number): number {
  const first = new Date(Date.UTC(year, month - 1, 1));
  const offset = (7 - first.getUTCDay()) % 7;
  return first.getTime() / DAY_MS + offset;
}

/**
 * Sesi JLPT mulai dari yang terdekat. Pada hari tes sesi itu masih muncul
 * (daysLeft = 0), lalu berganti ke sesi berikutnya tepat pukul 00.00 WIB.
 */
export function getUpcomingJlpt(now: Date, count = 1): JlptSession[] {
  const today = todayInWib(now);
  const sessions: JlptSession[] = [];
  let year = new Date(today * DAY_MS).getUTCFullYear();

  while (sessions.length < count) {
    for (const month of JLPT_MONTHS) {
      const day = firstSunday(year, month);
      if (day >= today && sessions.length < count) {
        sessions.push({
          iso: new Date(day * DAY_MS).toISOString().slice(0, 10),
          daysLeft: day - today,
        });
      }
    }
    year += 1;
  }
  return sessions;
}
