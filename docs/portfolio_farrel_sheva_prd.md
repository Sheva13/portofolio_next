# Personal Portfolio --- Farrel Sheva Basudewa

> **Dokumen:** Product Requirements Document (PRD) dan Design
> Specification\
> **Status:** Draft spesifikasi awal\
> **Versi:** 1.0\
> **Produk:** Personal portfolio hybrid --- Technology & Creative

------------------------------------------------------------------------

## 1. Ringkasan Produk

Website ini merupakan personal portfolio Farrel Sheva Basudewa yang
menampilkan dua ranah profesional secara terpisah dalam satu identitas
personal:

1.  **Technology** --- software development, web development, cloud
    computing, AI/ML, dan eksplorasi teknologi.
2.  **Creative** --- editing, visual design, image processing, dan karya
    kreatif lainnya.

Kedua ranah harus dapat diakses langsung dari halaman pembuka.
Pengunjung tidak boleh dipaksa melewati halaman Technology untuk
mencapai Creative, atau sebaliknya.

Website menggunakan pendekatan **hybrid**: - Halaman publik dapat
dirender secara statis atau di-cache agar cepat. - Konten portfolio
dikelola secara dinamis melalui CMS. - Backend dan database digunakan
untuk pengelolaan konten, autentikasi admin, dan pesan kontak. - Fitur
yang belum memiliki cukup data tidak perlu dipaksakan untuk ditampilkan.

### Tujuan utama

-   Memudahkan recruiter menemukan bidang yang sedang mereka cari.
-   Menampilkan bukti kemampuan melalui project dan karya, bukan hanya
    daftar skill.
-   Mempertahankan identitas kreatif tanpa mengaburkan positioning
    sebagai pengembang teknologi.
-   Memungkinkan pemilik portfolio memperbarui konten tanpa mengubah
    source code.
-   Menyediakan fondasi yang bisa berkembang setelah lulus dan
    memperoleh lebih banyak pengalaman.

### Bukan tujuan produk

-   Membuat aplikasi sosial atau komunitas.
-   Menambahkan fitur hanya agar website terlihat kompleks.
-   Memaksakan banyak project atau artikel ketika kontennya belum
    tersedia.
-   Menggunakan microservices atau infrastruktur kompleks tanpa
    kebutuhan nyata.

------------------------------------------------------------------------

## 2. Prinsip UX dan Positioning

### 2.1 Dual Entry Point

Landing page berfungsi sebagai **identity gateway**, bukan halaman
portfolio panjang.

Pengunjung langsung diberi dua pilihan utama: - **Programmer** → masuk
ke jalur Technology. - **Editor & Designer** → masuk ke jalur Creative.

Kedua pilihan memiliki bobot visual yang setara. Tidak ada jalur yang
menjadi prasyarat untuk mengakses jalur lainnya.

### 2.2 Navigasi independen

Setelah memilih jalur, pengunjung masuk ke pengalaman navigasi yang
sesuai.

-   Technology memiliki navigasi, kategori, project, dan konten teknis
    sendiri.
-   Creative memiliki navigasi, kategori, karya, dan detail karya
    sendiri.
-   Pengunjung tetap dapat berpindah ke jalur lain melalui tautan yang
    mudah ditemukan, tetapi tidak mengganggu tugas utama.

### 2.3 Direct linking

Halaman detail harus dapat dibuka langsung melalui URL. Contoh: -
`/technology/projects/crypto-prediction` -
`/creative/works/color-grading`

Pengunjung yang datang dari Google, LinkedIn, GitHub, atau tautan
langsung tidak boleh dipaksa kembali ke halaman gateway.

### 2.4 Kedalaman lebih penting daripada kuantitas

Project yang sedikit tetap layak ditampilkan jika dokumentasinya kuat.
Setiap project sebaiknya menjelaskan: - Masalah atau tujuan. - Peran dan
kontribusi pemilik. - Solusi dan proses pengerjaan. - Teknologi atau
software yang digunakan. - Hasil, demonstrasi, dan keterbatasan. -
Repository atau tautan terkait jika tersedia.

Jangan membuat konten placeholder seolah-olah merupakan project nyata.

------------------------------------------------------------------------

## 3. Information Architecture

``` text
/
├── /technology
│   ├── /projects
│   │   └── /[slug]
│   ├── /skills
│   ├── /journal                 (opsional)
│   │   └── /[slug]
│   └── /contact
│
├── /creative
│   ├── /works
│   │   └── /[slug]
│   ├── /categories
│   └── /contact
│
├── /contact                     (kontak umum, opsional)
│
└── /admin
    ├── /login
    ├── /dashboard
    ├── /projects
    ├── /creative-works
    ├── /categories
    ├── /technologies
    ├── /journal                  (jika journal diaktifkan)
    ├── /messages
    └── /settings
```

Catatan: - Nama domain belum ditentukan. Jangan mengunci identitas
website pada ekstensi `.dev`. - Path `/technology` dan `/creative` dapat
disesuaikan saat implementasi, tetapi pemisahan pengalaman harus
dipertahankan. - `/admin` harus dilindungi autentikasi dan tidak
ditautkan sebagai navigasi publik.

------------------------------------------------------------------------

## 4. Landing Page --- Interactive Identity Gateway

### 4.1 Tujuan

Memperkenalkan Farrel Sheva Basudewa dan memberi pilihan bidang secara
cepat melalui dua objek lanyard 3D interaktif.

### 4.2 Konten

Teks utama: - `Welcome to my space` - `Farrel Sheva Basudewa` -
`as a ...`

Dua lanyard: 1. `Programmer` 2. `Editor & Designer`

Petunjuk interaksi singkat: - `Drag · Rotate · Flip` -
`Interact with the badges to explore`

### 4.3 Layout dan perilaku

-   Mengisi satu viewport penuh (`100svh` atau pendekatan viewport yang
    sesuai).
-   Tidak memiliki halaman panjang yang perlu di-scroll.
-   Tidak menampilkan navbar penuh.
-   Tidak menampilkan daftar project, statistik, atau paragraf biografi
    panjang.
-   Dua lanyard menjadi fokus visual dan interaksi.
-   Tersedia fallback CTA yang jelas agar pengguna tidak wajib memahami
    gesture 3D.
-   Sediakan akses langsung ke masing-masing jalur melalui tombol atau
    area klik yang dapat digunakan keyboard dan perangkat sentuh.

### 4.4 Lanyard Programmer

Sisi depan: - Identitas `Programmer`. - Nama Farrel Sheva Basudewa. -
Visual yang mewakili Technology.

Sisi belakang: - Technology stack dan tools yang benar-benar
digunakan. - Contoh yang dapat dipertimbangkan: Ubuntu, Git, Docker,
PostgreSQL, Next.js, Python. - Daftar final harus dikurasi; jangan
menampilkan teknologi yang belum pernah digunakan hanya demi dekorasi.

CTA: - `Explore Technology`

### 4.5 Lanyard Editor & Designer

Sisi depan: - Identitas `Editor & Designer`. - Nama Farrel Sheva
Basudewa. - Visual yang mewakili Creative.

Sisi belakang: - Software editing dan design yang benar-benar
digunakan. - Contoh yang dapat dipertimbangkan: Photoshop, Premiere Pro,
After Effects, atau aplikasi lain sesuai pengalaman aktual. - Daftar
final harus dikonfirmasi sebelum dipublikasikan.

CTA: - `Explore Creative`

### 4.6 Interaksi 3D

Interaksi yang diharapkan: - Pointer/touch drag untuk menggerakkan
lanyard. - Gerakan ayun yang terasa natural. - Badge dapat berputar
sehingga sisi belakang terlihat. - Hover atau focus memberikan petunjuk
interaksi pada perangkat yang mendukung. - Klik CTA membuka jalur yang
dipilih. - Interaksi tidak boleh menjadi satu-satunya cara navigasi.

Teknik yang direkomendasikan: - Three.js melalui React Three Fiber. -
Drei untuk helper dan kontrol 3D. - Rapier untuk simulasi fisika jika
stabil dan diperlukan. - Model badge dapat dibuat sebagai GLB atau
dibangun melalui geometry. - Strap dapat menggunakan geometry/curve atau
solusi line/mesh yang sesuai. - Sisi depan dan belakang menggunakan
material atau texture terpisah.

### 4.7 Performa dan aksesibilitas

-   Batasi pixel ratio dan beban render pada perangkat mobile.
-   Hindari simulasi fisika terus-menerus ketika objek tidak
    berinteraksi jika dapat dihentikan atau diturunkan bebannya.
-   Sediakan fallback visual 2D atau CTA jika WebGL tidak tersedia.
-   Hormati `prefers-reduced-motion`.
-   Sediakan label aksesibel untuk tombol pemilihan jalur.
-   Jangan membuat navigasi bergantung pada hover karena perangkat
    mobile tidak memilikinya.
-   Pastikan teks tetap terbaca di atas canvas 3D.

------------------------------------------------------------------------

## 5. Design System

### 5.1 Arah visual

Nama arah visual: **Electric Graphite**.

Karakter: - Modern dan profesional. - Cerah dalam kontras, meskipun
menggunakan dark theme. - Tidak memakai hitam murni sebagai seluruh
background. - Electric blue menjadi aksen utama. - Surface dibuat lebih
terang daripada background agar hierarki visual jelas. - Tetap cukup
netral untuk Technology dan Creative.

### 5.2 Theme

Website menyediakan: - Dark Mode - Light Mode

**Default theme: Dark Mode.**

Perilaku theme: 1. Pada kunjungan pertama, gunakan Dark Mode sebagai
default. 2. Pengunjung dapat mengganti ke Light Mode melalui theme
toggle. 3. Simpan pilihan eksplisit pengunjung di `localStorage`. 4.
Pada kunjungan berikutnya, gunakan pilihan tersimpan. 5. Jika belum ada
pilihan tersimpan, gunakan Dark Mode; jangan otomatis mengganti ke Light
berdasarkan preferensi sistem. 6. Terapkan theme secara konsisten pada
Gateway, Technology, Creative, dan Admin. 7. Hindari flash warna tema
yang salah saat initial page load.

### 5.3 Color tokens

  Token              Light Mode   Dark Mode
  ------------------ ------------ -----------
  Background         `#F3F5F8`    `#171B22`
  Surface            `#FFFFFF`    `#242B35`
  Elevated Surface   `#E5EAF1`    `#303A48`
  Primary Text       `#172033`    `#F5F7FA`
  Secondary Text     `#596579`    `#B8C4D3`
  Primary Accent     `#2563EB`    `#3B82F6`
  Bright Accent      `#1D4ED8`    `#2563EB`
  Border             `#D8DEE8`    `#414C5B`

Pedoman: - Gunakan primary accent untuk tombol utama, link, focus state,
dan interaksi penting. - Jangan mewarnai seluruh elemen dengan biru. -
Pastikan kontras teks dan kontrol memenuhi pedoman aksesibilitas. -
Gunakan surface untuk membangun kedalaman, bukan shadow berlebihan. -
Status sukses, peringatan, dan error harus tetap dapat dibedakan dan
tidak hanya mengandalkan warna.

### 5.4 Perbedaan aksen per jalur

Fondasi Light/Dark tetap sama.

Technology: - Dominan Electric Blue. - Nuansa graphite, steel blue, dan
cool gray. - Tampilan terstruktur dan teknis.

Creative: - Tetap memakai fondasi graphite/light surface yang sama. -
Boleh memakai aksen sekunder yang lebih ekspresif, misalnya violet
`#A78BFA` atau coral `#FB8C72`. - Aksen sekunder tidak menggantikan
identitas Electric Blue secara keseluruhan. - Karya visual harus menjadi
fokus; jangan memberi semua karya satu filter warna yang seragam.

### 5.5 Komponen visual

Komponen yang perlu memiliki state Light dan Dark: - Header dan
navigation. - Cards. - Buttons dan links. - Inputs dan form. - Filter
chips. - Modal/dialog. - Dropdown. - Toast/notification. - Admin
tables. - Empty states. - Loading states. - Error states.

------------------------------------------------------------------------

## 6. Fitur Publik

### 6.1 Dynamic Project Showcase --- Wajib

Pusat portfolio Technology.

Kemampuan: - Menampilkan daftar project dari CMS/database. - Mendukung
thumbnail, judul, ringkasan, kategori, teknologi, tahun, dan status. -
Mendukung featured project. - Mendukung urutan tampil yang dapat diatur
admin. - Mendukung status publikasi: draft dan published. - Mendukung
pagination atau load more jika jumlah project bertambah.

Ketentuan: - Jangan menampilkan statistik project jika jumlahnya terlalu
sedikit atau tidak bermakna. - Jangan mengisi daftar dengan project
dummy di production. - Featured project harus dipilih berdasarkan
kualitas bukti dan relevansi, bukan semata-mata kebaruan.

### 6.2 Project Detail Pages --- Wajib

Setiap project memiliki halaman detail dengan struktur fleksibel.

Field yang disarankan: - Title dan slug. - Short summary. - Problem /
objective. - Role dan kontribusi. - Team/collaboration (jika relevan). -
Process dan implementation. - Architecture atau diagram (opsional). -
Technology stack. - Screenshots, video, atau demo. - Results dan
evaluation. - Limitations / lessons learned. - Repository, live demo,
atau external links. - Related projects.

Project detail harus jujur tentang kontribusi individu dan kontribusi
anggota tim.

### 6.3 Category & Technology Filter --- Wajib

Filter pada halaman project: - Kategori. - Teknologi. - Search
berdasarkan judul atau ringkasan. - Sorting bila diperlukan.

Perilaku: - Filter dapat dikombinasikan. - Filter aktif terlihat
jelas. - Ada tombol reset filter. - URL query parameter boleh digunakan
agar hasil filter dapat dibagikan. - Jika tidak ada hasil, tampilkan
empty state yang membantu.

Jangan membuat terlalu banyak kategori. Kategori harus cukup luas dan
konsisten.

### 6.4 Creative Works Section --- Wajib

Galeri karya kreatif dengan kebutuhan metadata yang sesuai karya visual.

Field yang disarankan: - Title. - Slug. - Category. -
Description/concept. - Tools/software. - Role. - Year. - Cover image. -
Gallery/media. - Process notes (opsional). - Credits (jika ada). -
Publication status.

Detail karya dapat berbeda dari detail software project. Contohnya: -
Video editing: tujuan, konsep, editing approach, software, hasil. -
Graphic design: brief, visual direction, tools, hasil. - Image
processing: input, proses, teknik, dan output.

Jangan memaksa semua karya menggunakan format studi kasus software
engineering.

### 6.5 Technical Journal --- Opsional

Disediakan jika ada tulisan yang layak dipublikasikan.

Topik yang mungkin: - Linux dan Ubuntu. - Web development. - Docker dan
deployment. - Cloud computing. - AI/ML experiments. - Troubleshooting
dan technical notes.

Tidak wajib aktif pada peluncuran pertama. Jika belum ada artikel,
jangan tampilkan halaman kosong atau artikel dummy.

### 6.6 GitHub Integration --- Opsional

Integrasi dapat mengambil data publik GitHub, misalnya: - Repository
publik. - Deskripsi repository. - Bahasa utama. - Link repository. -
Aktivitas publik jika API dan batas akses memungkinkan.

Ketentuan: - Data GitHub bukan pengganti kurasi portfolio. - Hanya
tampilkan repository yang relevan. - Jangan menampilkan semua repository
secara otomatis sebagai project unggulan. - Tangani API failure, rate
limit, dan data yang tidak tersedia. - Gunakan cache agar halaman tidak
bergantung pada request GitHub setiap kali dibuka.

### 6.7 Contact Form --- Disarankan

Field minimum: - Name. - Email. - Subject (opsional). - Message.

Perilaku: - Validasi input di client dan server. - Proteksi spam/rate
limiting. - Simpan pesan ke database. - Tampilkan konfirmasi setelah
pesan berhasil dikirim. - Kirim email notification jika konfigurasi
email tersedia. - Sediakan alternatif email atau social link. - Pesan
hanya dapat dibaca melalui Admin yang terautentikasi.

------------------------------------------------------------------------

## 7. Admin CMS

### 7.1 Tujuan

Memungkinkan pemilik mengelola konten tanpa mengubah source code.

### 7.2 Modul

Wajib: - Admin authentication. - Dashboard overview. - CRUD projects. -
CRUD creative works. - CRUD categories. - CRUD technology/tool tags. -
Media upload dan management. - Draft/publish workflow. - Contact message
inbox. - Website settings dasar.

Opsional: - CRUD journal. - GitHub integration settings. - Analytics
overview.

### 7.3 Perilaku CMS

-   Admin dapat membuat, melihat, mengubah, menghapus, dan
    memublikasikan konten.
-   Slug dibuat otomatis dari judul tetapi dapat diedit.
-   Validasi field wajib.
-   Preview sebelum publish.
-   Draft tidak tampil di halaman publik.
-   Penghapusan konten perlu konfirmasi.
-   Upload media memiliki validasi tipe dan ukuran file.
-   Admin dapat mengatur featured status dan urutan konten.
-   Perubahan konten tidak memerlukan rebuild manual jika menggunakan
    mekanisme revalidation/cache invalidation yang sesuai.

### 7.4 Keamanan

-   Tidak menyediakan registrasi admin publik.
-   Lindungi seluruh route dan operasi admin di server.
-   Gunakan password hashing yang aman atau provider authentication yang
    sesuai.
-   Terapkan session management dan CSRF protection sesuai mekanisme
    framework.
-   Validasi dan sanitasi input.
-   Batasi tipe dan ukuran upload.
-   Simpan secret di environment variables.
-   Jangan mengekspos credential database atau token GitHub di client.
-   Terapkan rate limit pada login dan contact form.
-   Gunakan HTTPS pada deployment production.

------------------------------------------------------------------------

## 8. Model Data Awal

Skema berikut adalah rancangan konseptual dan dapat disesuaikan ketika
implementasi dimulai.

### 8.1 `Project`

-   `id`
-   `title`
-   `slug`
-   `summary`
-   `problem`
-   `role`
-   `process`
-   `implementation`
-   `results`
-   `limitations`
-   `year`
-   `status` (`draft`, `published`, `archived`)
-   `is_featured`
-   `sort_order`
-   `cover_media_id`
-   `published_at`
-   `created_at`
-   `updated_at`

### 8.2 `CreativeWork`

-   `id`
-   `title`
-   `slug`
-   `summary`
-   `concept`
-   `category_id`
-   `role`
-   `process_notes`
-   `year`
-   `status`
-   `is_featured`
-   `sort_order`
-   `cover_media_id`
-   `published_at`
-   `created_at`
-   `updated_at`

### 8.3 `Category`

-   `id`
-   `name`
-   `slug`
-   `scope` (`technology`, `creative`, atau `shared`)
-   `description`

### 8.4 `Technology`

-   `id`
-   `name`
-   `slug`
-   `type` (language, framework, database, tool, platform, dan
    sebagainya)

Relasi project dan technology menggunakan tabel penghubung many-to-many.

### 8.5 `Media`

-   `id`
-   `storage_key`
-   `file_name`
-   `mime_type`
-   `file_size`
-   `alt_text`
-   `created_at`

### 8.6 `JournalArticle` (opsional)

-   `id`
-   `title`
-   `slug`
-   `excerpt`
-   `body`
-   `status`
-   `published_at`
-   `created_at`
-   `updated_at`

### 8.7 `ContactMessage`

-   `id`
-   `name`
-   `email`
-   `subject`
-   `message`
-   `status` (`unread`, `read`, `archived`)
-   `created_at`

### 8.8 `SiteSetting`

-   `id`
-   `key`
-   `value`
-   `updated_at`

Jangan menyimpan file gambar berukuran besar sebagai blob database jika
object/file storage lebih sesuai. Simpan metadata dan storage key di
database.

------------------------------------------------------------------------

## 9. Rekomendasi Teknologi

  Layer                  Rekomendasi
  ---------------------- -----------------------------------------
  Framework              Next.js
  Language               TypeScript
  UI styling             Tailwind CSS
  UI animation           Motion
  3D rendering           Three.js
  React 3D integration   React Three Fiber
  3D helpers             Drei
  Physics                Rapier, jika dibutuhkan
  Backend                Next.js Route Handlers / Server Actions
  Database               PostgreSQL
  ORM                    Prisma atau Drizzle
  Authentication         Auth.js atau solusi setara
  Deployment             Docker
  Reverse proxy          Caddy atau Nginx

### Catatan arsitektur

-   Mulai dengan modular monolith, bukan microservices.
-   Redis tidak wajib untuk versi awal.
-   Kubernetes tidak diperlukan untuk kebutuhan portfolio awal.
-   Gunakan static generation/ISR atau strategi caching untuk halaman
    publik yang cocok.
-   Gunakan server-side validation untuk operasi sensitif.
-   Pisahkan komponen 3D dari bagian halaman lain agar kegagalan WebGL
    tidak merusak seluruh website.

------------------------------------------------------------------------

## 10. Responsivitas dan Aksesibilitas

### Desktop

-   Gateway menampilkan dua lanyard sebagai fokus utama.
-   Halaman portfolio menggunakan grid dan layout yang memberi ruang
    pada media.
-   Hover interaction boleh digunakan sebagai enhancement.

### Tablet

-   Lanyard menyesuaikan ukuran dan jarak.
-   Konten tetap mudah dipindai.
-   Hindari elemen yang bertumpuk.

### Mobile

-   Gateway tetap satu layar jika memungkinkan, dengan penyesuaian
    ukuran dan komposisi.
-   Dua lanyard harus tetap mudah dipilih.
-   Gesture drag harus nyaman untuk touch.
-   Sediakan tombol eksplisit untuk membuka Technology atau Creative.
-   Halaman detail menggunakan layout satu kolom.
-   Filter dapat menggunakan drawer atau dropdown yang ramah sentuhan.

### Aksesibilitas

-   Navigasi keyboard.
-   Focus indicator terlihat.
-   Alt text pada media informatif.
-   Kontras teks memadai.
-   Semantic heading dan landmark.
-   Form memiliki label dan pesan error.
-   Reduced motion didukung.
-   Jangan mengandalkan warna atau hover sebagai satu-satunya penanda.

------------------------------------------------------------------------

## 11. SEO, Analitik, dan Privasi

### SEO

-   Setiap project dan creative work memiliki title dan description
    sendiri.
-   Gunakan metadata Open Graph.
-   Gunakan canonical URL jika diperlukan.
-   Buat sitemap dan robots rules.
-   Pastikan halaman publik dapat diindeks.
-   Halaman admin tidak boleh diindeks.

### Analytics

Analytics merupakan fitur opsional. Jika diaktifkan: - Gunakan data
agregat seperlunya. - Hindari pengumpulan data pribadi yang tidak
diperlukan. - Sediakan pemberitahuan privasi yang sesuai. - Jangan
menampilkan statistik palsu atau angka pengunjung buatan.

### Privasi

-   Jangan mengekspos pesan kontak.
-   Jangan menyimpan data lebih banyak dari yang diperlukan.
-   Lindungi endpoint admin.
-   Jangan memasukkan token atau secret ke repository publik.

------------------------------------------------------------------------

## 12. Prioritas Pengembangan

### Phase 1 --- Fondasi dan pengalaman utama

-   Setup Next.js dan TypeScript.
-   Setup design tokens Light/Dark.
-   Dark Mode sebagai default.
-   Implementasi identity gateway.
-   Implementasi dua lanyard dan CTA.
-   Implementasi route Technology dan Creative.
-   Layout responsif dan aksesibilitas dasar.

### Phase 2 --- Portfolio publik

-   Dynamic Project Showcase.
-   Project Detail Pages.
-   Category & Technology Filter.
-   Creative Works.
-   Detail Creative Works.
-   Contact page/form.

### Phase 3 --- CMS

-   Admin authentication.
-   Dashboard.
-   CRUD projects dan creative works.
-   Category dan technology management.
-   Media management.
-   Draft/publish workflow.
-   Contact inbox.

### Phase 4 --- Fitur tambahan

-   Technical Journal.
-   GitHub Integration.
-   Analytics.
-   Peningkatan SEO dan optimasi performa.

Fitur Phase 4 hanya dikerjakan jika konten dan kebutuhan sudah tersedia.

------------------------------------------------------------------------

## 13. Acceptance Criteria

### Gateway

-   [ ] Halaman root menampilkan identitas Farrel Sheva Basudewa.
-   [ ] Dua pilihan Programmer dan Editor & Designer terlihat jelas.
-   [ ] Halaman root tidak menjadi halaman panjang yang harus di-scroll.
-   [ ] Kedua lanyard dapat diinteraksikan dengan pointer dan touch.
-   [ ] Sisi belakang dapat menampilkan daftar teknologi/software.
-   [ ] Ada CTA eksplisit untuk masuk ke masing-masing jalur.
-   [ ] Pengunjung dapat menggunakan gateway tanpa WebGL melalui
    fallback.
-   [ ] Dark Mode menjadi default.

### Navigation

-   [ ] Technology dapat diakses langsung.
-   [ ] Creative dapat diakses langsung.
-   [ ] Tidak ada jalur yang harus melewati jalur lainnya.
-   [ ] URL detail dapat dibuka langsung.
-   [ ] Pengunjung dapat berpindah jalur tanpa kembali ke root.

### Portfolio

-   [ ] Project berasal dari konten yang dipublikasikan.
-   [ ] Project detail menampilkan kontribusi, proses, teknologi, dan
    hasil.
-   [ ] Filter kategori dan teknologi dapat digunakan.
-   [ ] Creative works memiliki format detail yang sesuai karya visual.
-   [ ] Draft tidak muncul di halaman publik.

### CMS

-   [ ] Admin dapat login.
-   [ ] Admin dapat mengelola project dan creative works.
-   [ ] Admin dapat mengelola kategori dan teknologi.
-   [ ] Admin dapat mengunggah dan mengelola media.
-   [ ] Admin dapat mengatur draft dan publish.
-   [ ] Admin dapat membaca dan mengarsipkan pesan kontak.
-   [ ] Operasi admin dilindungi di sisi server.

### Theme dan responsive

-   [ ] Light Mode dan Dark Mode tersedia.
-   [ ] Pilihan theme tersimpan.
-   [ ] Semua halaman mengikuti theme aktif.
-   [ ] Layout dapat digunakan pada desktop, tablet, dan mobile.
-   [ ] Focus state dan kontras dapat digunakan dengan baik.
-   [ ] Reduced motion dihormati.

------------------------------------------------------------------------

## 14. Risiko dan Mitigasi

  -----------------------------------------------------------------------
  Risiko                              Mitigasi
  ----------------------------------- -----------------------------------
  Lanyard 3D berat pada mobile        Optimasi model, pixel ratio, render
                                      loop, dan fallback 2D

  Interaksi 3D membingungkan          Sediakan CTA eksplisit dan petunjuk
                                      singkat

  Konten awal sedikit                 Tampilkan project terkurasi dan
                                      dokumentasi mendalam

  CMS terlalu kompleks                Bangun modul inti terlebih dahulu

  GitHub API rate limit               Cache dan graceful fallback

  Form menerima spam                  Server validation dan rate limiting

  Theme flash saat load               Terapkan theme sebelum render UI

  Scope proyek melebar                Ikuti prioritas phase dan
                                      acceptance criteria
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 15. Keputusan Produk yang Sudah Ditetapkan

1.  Satu personal portfolio dengan dua jalur independen: Technology dan
    Creative.
2.  Landing page menjadi fullscreen interactive identity gateway.
3.  Tidak ada kewajiban scroll pada halaman gateway.
4.  Dua lanyard 3D:
    -   Programmer.
    -   Editor & Designer.
5.  Sisi belakang lanyard menampilkan technology stack atau creative
    software.
6.  Pengunjung dapat memilih jalur secara langsung.
7.  Halaman Technology dan Creative memiliki navigasi dan konten
    masing-masing.
8.  Keduanya menggunakan backend dan CMS bersama.
9.  Dynamic Project Showcase, Project Detail Pages, Category &
    Technology Filter, Admin CMS, dan Creative Works menjadi fitur
    wajib.
10. Technical Journal dan GitHub Integration bersifat opsional.
11. Contact Form disarankan.
12. Design direction menggunakan Electric Graphite.
13. Light Mode dan Dark Mode tersedia.
14. **Dark Mode menjadi default.**
15. Pengunjung dapat mengganti theme dan preferensi tersimpan.
16. Implementasi awal menggunakan modular monolith; Redis, Kubernetes,
    dan microservices tidak menjadi kebutuhan awal.
17. Domain dan ekstensi domain belum ditentukan.

------------------------------------------------------------------------

## 16. Hal yang Masih Perlu Dikonfirmasi

Hal berikut belum boleh dianggap sebagai keputusan final: - Domain dan
hosting production. - Daftar final technology stack pada lanyard
Programmer. - Daftar final software pada lanyard Editor & Designer. -
Model dan artwork 3D final. - Font final dan skala tipografi. - Aksen
sekunder final untuk Creative. - Penyedia email notification. - Penyedia
file/object storage. - Analytics yang akan digunakan, jika ada. - Konten
project dan creative works yang dipublikasikan pada peluncuran pertama.

Dokumen ini menjadi acuan awal desain dan implementasi. Detail teknis
dapat disempurnakan tanpa mengubah prinsip utama: **pengunjung harus
dapat langsung menuju bidang yang mereka cari, sementara pemilik dapat
mengelola kedua portfolio dari satu sistem.**
