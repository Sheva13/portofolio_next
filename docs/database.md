# Database — Rencana & Status

> Phase 3 ditarik ke depan sebagian: database dan skema dibuat dulu.
> Halaman publik `/technology` dan `/creative` **sudah dihubungkan ke database**
> (query di `src/db/queries.ts`, halaman bersifat dynamic). Langkah berikutnya:
> halaman detail, contact form, lalu admin CMS.

## Teknologi

- PostgreSQL 18 lokal, database `portofolio` (koneksi socket: `postgresql:///portofolio?host=/var/run/postgresql`)
- Drizzle ORM + drizzle-kit; schema di `src/db/schema.ts`, migrasi di `src/db/migrations/`
- Semua nama tabel & kolom dalam **Bahasa Indonesia** (disepakati), normalisasi **3NF** (praktis BCNF)

## Tabel (13)

| Tabel | Isi |
|---|---|
| `admin` | Akun admin CMS (belum di-seed; dibuat saat auth dikerjakan) |
| `kategori` | `nama, kode, lingkup (teknologi/kreatif/bersama), keterangan` |
| `teknologi` | `nama, kode, tipe, logo` — logo menunjuk file SVG di `public/tech/` |
| `berkas` | Metadata file: `lokasi_file, nama_asli, tipe_file, jenis (gambar/video), ukuran_file, lebar, tinggi, teks_alt` |
| `proyek` | Judul, kode, ringkasan, masalah, peran, proses, implementasi, hasil, keterbatasan, label_status, tahun, status (draf/terbit/arsip), unggulan, urutan_tampil, sampul_id → `berkas`, alamat_repo, alamat_demo |
| `proyek_kategori` | Junction M↔N proyek↔kategori (PK komposit) |
| `proyek_teknologi` | Junction M↔N proyek↔teknologi + `urutan` |
| `proyek_berkas` | Junction gallery proyek↔berkas + `urutan` |
| `karya` | Judul, kode, ringkasan, konsep, kategori_id → `kategori`, peran, catatan_proses, tahun, status, unggulan, urutan_tampil, sampul_id → `berkas`, id_video_youtube |
| `karya_teknologi` | Junction M↔N karya↔teknologi (tools/software) + `urutan` |
| `karya_berkas` | Junction gallery karya↔berkas + `urutan` |
| `pesan_kontak` | `nama, email, subjek, isi, status (baru/dibaca/arsip), dikirim_pada` |
| `pengaturan_situs` | `kunci (unique), nilai` — key-value |

Relasi: `kategori` 1→N `karya` (FK langsung) dan M↔N `proyek` (junction);
`teknologi` M↔N ke `proyek` dan `karya` (junction terpisah);
`berkas` dirujuk sebagai sampul (FK) dan isi gallery (junction).

## Seed (sudah terisi dari data statis sekarang)

Perintah: `npm run db:migrate` lalu `npm run db:seed` (helper di `package.json`).
Isi saat ini: 5 proyek, 27 karya (8 Photography, 13 Design, 6 Video), 6 kategori,
35 teknologi, 65 berkas terdaftar, 2 pengaturan situs. Script seed idempoten untuk
data konten (tabel konten dibersihkan lalu diisi ulang; tabel `admin` tidak disentuh).

## Langkah berikutnya

1. ~~Hubungkan halaman publik (`/technology`, `/creative`) membaca dari database.~~ **Selesai** — keduanya query tabel `proyek`/`karya` + relasinya (`src/db/queries.ts`), file statis di `src/data/` kini hanya sumber seed.
2. ~~Halaman detail per project/karya~~ **Selesai untuk Software (5 project terisi) & video Multimedia** — `/technology/projects/[slug]` (Android-Auditor, Chess Review, Klinik Gigi, PhishLens, Kompensasi) dan `/creative/works/[slug]` **hanya untuk karya video** (foto/desain tidak punya halaman detail, slug-nya 404). Teks detail Software masih draft untuk diaudit pemilik.
3. ~~Contact form~~ **Selesai** — `/technology/contact` & `/creative/contact`: validasi server + honeypot + rate-limit + Turnstile opsional (env), tersimpan ke `pesan_kontak` (kolom `jalur`), lalu email via SMTP ke `CONTACT_TO_EMAIL`. Email aktif setelah `SMTP_USER`/`SMTP_PASS` diisi di `.env.local`. Tampil di inbox admin menyusul CMS.
4. Auth admin (`admin`) + halaman CMS: CRUD proyek, karya, kategori, teknologi, berkas.
5. ~~Bahasa antarmuka ID/EN~~ **Selesai termasuk isi konten** — toggle EN/ID di header semua halaman, pilihan tersimpan di cookie `bahasa` (default EN); istilah role & nama project tidak diterjemahkan. Field teks konten punya pasangan `*_indo` di database (ringkasan & field detail yang terisi), halaman memilih sesuai bahasa aktif dengan fallback ke Inggris.
