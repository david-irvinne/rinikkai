import belajar2026 from "../assets/img/belajar-2026-07.webp";
import jlpt2024 from "../assets/img/jlpt-2024-12.webp";
import jlpt2025 from "../assets/img/jlpt-2025-07.webp";
import jlpt2026 from "../assets/img/jlpt-2026-07.webp";
import kaishoku1 from "../assets/img/kaishoku-1.webp";
import kaishoku2 from "../assets/img/kaishoku-2.webp";
import sertifikat2025 from "../assets/img/sertifikat-2025-10.webp";
import yamagata2026 from "../assets/img/yamagata-2026-09.webp";

export interface RinikkaiEvent {
  slug: string;
  title: string;
  /** YYYY-MM-DD, atau YYYY-MM kalau tanggal pastinya tidak tercatat. */
  date: string;
  time?: string;
  place?: string;
  description: string;
  image?: { src: string; alt: string; width: number; height: number };
  /** Kata Jepang yang tampil kalau tidak ada foto. */
  word: string;
  instagram?: string;
}

/** Urutkan dari yang terbaru. Kegiatan baru cukup ditambahkan di paling atas. */
export const events: RinikkaiEvent[] = [
  {
    slug: "yamagata-2026",
    title: "Rinikkai x 山形大学",
    date: "2026-09",
    description: "Pertemuan Rinikkai dengan teman-teman dari Yamagata University, Jepang.",
    image: { src: yamagata2026, alt: "Anggota Rinikkai berswafoto bersama teman-teman dari Yamagata University di sebuah auditorium", width: 1080, height: 810 },
    word: "交流",
    instagram: "https://www.instagram.com/p/DdJm6dciRLL/",
  },
  {
    slug: "jlpt-juli-2026",
    title: "JLPT Juli 2026",
    date: "2026-07-05",
    place: "SMK N 2 Depok, Sleman",
    description: "Berangkat tes bareng. Hasilnya, dua anggota lulus N1 dan satu anggota lulus N2.",
    image: { src: jlpt2026, alt: "Lima anggota membentangkan bendera Rinikkai di depan SMK N 2 Depok", width: 1080, height: 810 },
    word: "合格",
    instagram: "https://www.instagram.com/p/Daal0D4CTzp/",
  },
  {
    slug: "benkyoukai-juli-2026",
    title: "Benkyoukai jelang JLPT",
    date: "2026-07",
    description: "Belajar bareng beberapa hari sebelum tes, lengkap dengan buku latihan dan laptop masing-masing.",
    image: { src: belajar2026, alt: "Anggota belajar mengelilingi meja dengan buku latihan dan laptop", width: 1080, height: 810 },
    word: "勉強会",
    instagram: "https://www.instagram.com/p/DaP0fhikZrV/",
  },
  {
    slug: "sertifikat-2025",
    title: "Foto bareng sertifikat JLPT",
    date: "2025-10",
    place: "Fakultas Ilmu Budaya UGM",
    description: "Anggota berfoto dengan sertifikat JLPT mereka. Wajahnya dirahasiakan, sertifikatnya asli.",
    image: { src: sertifikat2025, alt: "Anggota memegang sertifikat JLPT dan bendera Rinikkai, wajah mereka ditutup stiker anime", width: 800, height: 1067 },
    word: "証明書",
    instagram: "https://www.instagram.com/p/DP51GFWERO6/",
  },
  {
    slug: "kaishoku-3",
    title: "Kaishoku #3: Goukaku Oiwai",
    date: "2025-08-29",
    time: "12.30 WIB",
    place: "Kantin Biogeo",
    description: "Makan siang syukuran untuk merayakan anggota yang lulus JLPT Juli 2025.",
    word: "合格祝い",
    instagram: "https://www.instagram.com/p/DN5vQuZEWTN/",
  },
  {
    slug: "jlpt-juli-2025",
    title: "JLPT Juli 2025",
    date: "2025-07-06",
    place: "STMP Yogyakarta",
    description: "Lima anggota lulus N2 dan satu anggota lulus N5 pada sesi ini.",
    image: { src: jlpt2025, alt: "Lima anggota memegang bendera Rinikkai di depan dinding bertuliskan STMP Yogyakarta", width: 1200, height: 900 },
    word: "合格",
    instagram: "https://www.instagram.com/p/DN0T_FZ4hWT/",
  },
  {
    slug: "kaishoku-2",
    title: "Kaishoku #2: Main Karuta Bersama",
    date: "2025-02-19",
    time: "10.00 WIB",
    place: "Kantin Biogeo",
    description: "Main Seikatsu Karuta sambil latihan percakapan. Yang paling cepat mengenali kartunya, dia yang dapat.",
    image: { src: kaishoku2, alt: "Kartu karuta bertebaran di lantai saat anggota berebut mengambilnya", width: 530, height: 396 },
    word: "歌留多",
    instagram: "https://www.instagram.com/p/DGMzAYRSohl/",
  },
  {
    slug: "kaishoku-1",
    title: "Kaishoku #1: Makan Siang Bersama",
    date: "2025-02-12",
    time: "11.00 WIB",
    place: "Kantin Biogeo",
    description: "Makan siang, mengobrol, dan latihan percakapan bahasa Jepang. Terbuka untuk mahasiswa MIPA yang tertarik.",
    image: { src: kaishoku1, alt: "Anggota duduk melingkar di lantai Kantin Biogeo setelah makan siang, dengan papan catur di tengah", width: 1200, height: 900 },
    word: "会食",
    instagram: "https://www.instagram.com/p/DF7vl45yFs9/",
  },
  {
    slug: "jlpt-desember-2024",
    title: "JLPT Desember 2024",
    date: "2024-12-01",
    place: "Yogyakarta",
    description: "Tes bareng, dengan nama 理日会 yang ditulis tangan di tiga lembar kertas.",
    image: { src: jlpt2024, alt: "Empat anggota berswafoto sambil memegang kertas bertuliskan 理, 日, dan 会", width: 1200, height: 900 },
    word: "理日会",
  },
];
