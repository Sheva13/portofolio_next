# Software Page — Rencana Final (Disepakati)

> Dicatat sebelum eksekusi agar tidak lupa. Halaman: `/technology` (label “Software Development”),
> mengikuti PRD `docs/portfolio_farrel_sheva_prd.md` §3, §6.1–§6.3. Versi pertama: **list saja** —
> halaman detail per project (`/technology/projects/[slug]`) adalah phase berikutnya.

## 1. Isi halaman (5 project, semua ditampilkan)

| Urutan tampil | Project | Kategori | Stack inti | Link |
|---|---|---|---|---|
| Featured (kartu lebar) | Android-Auditor | Desktop, Security | C++, Qt, CMake, Android SDK/ADB, aapt2/apksigner | Repo: github.com/Sheva13/Android-Auditor |
| Baris list | Chess Review | Web App | Next.js, React, TypeScript, Tailwind, Stockfish 19, SQLite, Node.js | Repo: github.com/Sheva13/chess_review |
| Baris list | Klinik Gigi | Web App | Flutter (mobile), Laravel/PHP + Vite (backend) | Repo backend: github.com/Sheva13/klinik_gigi · App Flutter: github.com/wikadprly/klinikgigi |
| Baris list | PhishLens (UAS-URL-Checker) | Web App, Security | Next.js, TypeScript, Tailwind, FastAPI, Python, PostgreSQL, scikit-learn, Docker, Pydantic | Repo: github.com/Sheva13/UAS-URL-Checker |
| Baris list | Kompensasi Bebas Masalah | Web App | Next.js, Prisma, TypeScript, Tailwind | Repo + live: github.com/Akbarrama447/nextJS_kompensasi_bebas_masalah, https://next-js-kompensasi-bebas-masalah.vercel.app |

- Layout: hero ringkas → band logo tech stack → “Selected Works” (filter chip kategori:
  All / Web App / Desktop / Security) → 1 featured card + 4 baris list. Section selain project **tanpa card**.
- Field kartu: media panel (grafis, belum ada screenshot), judul, ringkasan jujur dari README repo,
  baris logo tech yang dipakai project itu, status/kategori, link Repository (+ Live Demo khusus Kompensasi).
- **Belum ada** (menunggu data dari pemilik): peran rinci di project tim (Kompensasi, PhishLens),
  tahun tiap project, screenshot aplikasi. Tidak diisi dummy. Statistik jumlah project dilarang (PRD §6.1).

## 2. Background

- Gelap penuh tapi **tidak rata**: base graphite `#171B22`, glow electric blue di sudut atas,
  steel-blue gelap di kanan bawah, vignette di tepi (token `--orb-*`/`--vignette` di `globals.css`).
- CursorGrid sel kecil (26px, opacity rendah) di atasnya — konsisten dengan gateway.
- AmbientBackground tetap **nonaktif** (file dipertahankan, tidak dirender).

## 3. Animasi React Bits yang disepakati

| Komponen | Penempatan | Catatan |
|---|---|---|
| TargetCursor | Cursor seluruh halaman | `hideDefaultCursor={false}`, lock ke elemen `.cursor-target` (kartu/baris project, link, tombol) |
| LineSidebar | Tepi kiri tengah (desktop) | Item: Top / Tech Stack / Projects / End — klik = smooth-scroll ke section. Dibungkus client wrapper. Sembunyi di mobile |
| TechText | Judul hero “Software Development” | Huruf menjadi dashed vector paths yang bereaksi ke kursor; intro assemble |
| Lanyard | Hero kanan | Depan: artwork `depan-software developer`, belakang: `belakang-software developer` (skill & tools), versi WebP lokal. Menggantikan CircularText |
| DecryptedText | Label section (“TECH STACK”, “SELECTED WORKS”) | Efek scramble singkat |
| GradientText | Kata aksen subjudul hero | Kilau biru tipis |
| LogoLoop | Band tech stack | Marquee logo lokal, pause on hover, tepi fade |
| FadeContent | Featured card, baris project, section | Reveal blur+naik berjenjang saat ke-scroll, `once` |
| FolderFloat | Header Selected Works | Folder project; kertas melayang = indeks 5 project, klik → lompat ke project terkait. Physics hanya saat terbuka |
| SlingButton | Paling akhir halaman | Tarik lalu lepas → mental melesat & halaman smooth-scroll ke top. Ada fallback teks “Back to top” |

**Dibongkar eksplisit:** BorderGlow, Magnet, SpotlightCard, ClickSpark, CountUp, SplashCursor,
PixelTrail, Crosshair, Aurora, Sentiment/clutter berlebihan. Efek kursor hanya untuk `pointer: fine`;
semua tunduk pada `prefers-reduced-motion`.

Dependency baru saat eksekusi: `gsap` (FadeContent), `motion` (CircularText/DecryptedText/
SlingButton), `matter-js` (FolderFloat), `@hugeicons/react` + `@hugeicons/core-free-icons`
(SlingButton). TargetCursor memakai `react-dom` yang sudah ada.

## 4. Logo tech stack — di-download lokal dulu

Diunduh sebagai SVG ke `public/tech/{slug}.svg` dari Simple Icons (CC0), diverifikasi tampil,
tanpa hotlink saat runtime. Daftar unik ±24 logo:

`typescript, javascript, python, php, cplusplus, nextdotjs, react, laravel, fastapi, qt,
tailwindcss, vite, prisma, postgresql, sqlite, docker, vercel, git, github, cmake, nodedotjs,
android, scikitlearn, pydantic`

Fallback teks (tidak ada ikon resmi di Simple Icons): Stockfish 19, chess.js, react-chessboard,
Alembic, SSE/Web Audio API, provider LLM PhishLens.

## 5. Urutan eksekusi & verifikasi

1. File ini. 2. Install komponen §3 via `shadcn add @react-bits/<Nama>-TS-TW`.
3. Download + verifikasi logo §4. 4. Data project (`src/data/projects.ts`).
5. Halaman `/technology` + wrapper client (SectionSidebar, ProjectsSection, BackToTopSling).
6. `npm run build` + smoke test (`/` dan `/technology` 200, logo terlayani).
