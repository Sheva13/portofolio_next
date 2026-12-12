# Multimedia / Creative Page — Rencana Final (Disepakati)

> Halaman `/creative`, mengikuti PRD §6.4 (Creative Works). Kesan: kreatif & visual,
> bukan teknologi. Dipasangkan dengan halaman Software (`/technology`).

## 1. Isi halaman

- **Foto:** 8 foto pilihan dari 19 foto pameran DEKASE (Dewan Kesenian Semarang), nomor 1, 3, 4, 8, 10, 12, 15, 17.
  Master asli di `assets/dekase/`, versi web di `public/works/photos/`.
- **Desain grafis (hasil ngulik ulang, selamat):** 5 infografis + Pamflet Aspimasi + Banner GForm +
  2 Guest Lecture Germany (sumber `~/Pictures/portofolio-mulmed/`) dan poster Techcomfest 2026.
- **Typography (justbored):** 4 foto edit typography (`assets/instagram-justbored/` → `public/works/design/justbored-*.webp`).
- **Video & motion:** Techcomfest After Movie + Promo (dari Instagram @techcomfest), 3 motion graphic
  @rrel_sheva, dan dokumenter YouTube “Dibalik Butik Kebaya…” (OLIVIA XI 2026) **dipotar lewat embed
  YouTube di lightbox** (kualitas 1080p60, tanpa file besar di repo). Video lain diputar dari file lokal
  hasil unduhan Instagram yang dikompres ulang (semua 30fps — Instagram tidak menyediakan 60fps).
- Kategori filter galeri: All / Photography / Design / Video. Klik item membuka lightbox
  (gambar, atau player video/YouTube di dalam halaman — tidak redirect ke Instagram).

## 2. Animasi React Bits yang dipakai (dan di mana)

| Komponen | Penempatan |
|---|---|
| MagnetLines | Background fixed satu viewport: garis magnetis violet/coral mengikuti kursor, klik berdenyut, idle bergerak pelan |
| BlurText | Judul hero “Multimedia Designer” masuk blur-to-focus |
| DecryptedText | Label section (CREATIVE / SELECTED WORKS / dll.) — dipakai tipis saja |
| GradientText | Kata aksen pada subjudul hero |
| Lanyard | Hero kanan: depan `depan-multimedia designer`, belakang `belakang-multimedia designer` (Skill & Tools), WebP lokal |
| OrbitImages | Band visual di bawah hero, khusus fotografi: 8 foto DEKASE mengorbit mengelilingi badge teks “DEKASE Photography” (video/desain tidak dimasukkan) |
| Masonry | Galeri utama Selected Works (spring-in, lightbox dinonaktifkan, klik membuka lightbox sendiri) |
| Folder (×2) | Section folder di bawah gallery: folder Photography (4 foto DEKASE) dan folder Graphic Design (4 karya pilihan), klik folder membuka flap dan mengeluarkan gambar, klik gambar = lompat ke karya itu dan membuka lightbox |
| SlingButton | Paling bawah halaman (sama seperti halaman Software): tarik lalu lepas, mental ke atas / scroll ke top |
| FadeContent | Reveal section & pendukung saat scroll |
| LineSidebar | Navigasi section tepi kiri (Top / Orbit / Works / Folders / End), klik = lompat, mengikuti scroll |

**Sengaja tidak dipakai di halaman ini:** TargetCursor (terlalu “teknologi”), TechText, CursorGrid,
CircularText (dihapus sesuai revisi), BorderGlow, Magnet, TextCursor (background MagnetLines
sudah bereaksi ke kursor), AmbientBackground (tetap nonaktif, file dipertahankan).

Aksen halaman ini menimpa token lokal di `<main>`: violet `#A78BFA` / ungu `#7C3AED`, aksen coral `#FB8C72`
hanya di MagnetLines. Fondasi tetap graphite gelap tidak rata (gradasi + vignette).

## 3. Catatan aset

- Semua media web hasil kompresi: foto/dekase ±1400px WebP, desain ±1200px WebP, video MP4 ≤720p30
  (kecuali dokumenter yang embed YouTube), poster video dari frame terbaik.
- Master asli tetap di luar `public/` (`assets/dekase/`, `assets/instagram-techcomfest/`,
  `assets/videos/`, `~/Pictures/portofolio-mulmed/`) dan tidak diubah.
