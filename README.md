# Rinikkai

Situs Rinikkai (理学部日本語勉強会), komunitas belajar bahasa Jepang FMIPA UGM. Dibuat dengan React, TypeScript, Vite, dan Tailwind CSS 4.

## Menjalankan

```sh
npm install
npm run dev      # server pengembangan
npm test         # tes jadwal JLPT (butuh Node 22.18 ke atas)
npm run lint
npm run build
```

Artikel diambil dari backend. Isi alamatnya di `.env`:

```
VITE_CORS_URL=http://alamat-backend
```

## Mengubah isi situs

| Yang diubah | Berkas |
| --- | --- |
| Kegiatan | `src/data/events.ts`, yang terbaru di paling atas |
| Anggota | `src/data/members.ts` |
| FAQ | `src/data/faqs.ts` |
| Link Instagram, formulir, dan menu | `src/data/site.ts` |
| Info level JLPT | `src/data/jlptLevels.ts` |

Foto disimpan di `src/assets/img`. Sebaiknya WebP dengan lebar maksimum 1200 px.

## Jadwal JLPT

Hitung mundur tidak memakai tanggal yang ditulis manual. `src/lib/jlpt.ts` menghitung hari Minggu pertama bulan Juli dan Desember, lalu berganti ke sesi berikutnya pukul 00.00 WIB setelah hari tes.

## Mengelola artikel

Halaman `/manage_articles` dipakai untuk menulis, mengubah, dan menghapus artikel. Halaman ini tidak ditautkan dari menu, tetapi **belum dilindungi login**. Pembatasan aksesnya harus dibuat di backend.
