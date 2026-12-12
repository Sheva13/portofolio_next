import { readdirSync, statSync, existsSync } from "node:fs";
import { join, basename, extname } from "node:path";
import { sql } from "drizzle-orm";
import { db, sqlClient } from "../src/db/index";
import {
  berkas,
  karya,
  karyaBerkas,
  karyaTeknologi,
  kategori,
  pengaturanSitus,
  proyek,
  proyekBerkas,
  proyekKategori,
  proyekTeknologi,
  teknologi,
} from "../src/db/schema";
import { PROJECTS, TECH_TITLES } from "../src/data/projects";
import { CREATIVE_WORKS } from "../src/data/creativeWorks";

const MIME: Record<string, string> = {
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".mp4": "video/mp4",
};

const TYPE_BY_SLUG: Record<string, string> = {
  typescript: "bahasa",
  javascript: "bahasa",
  python: "bahasa",
  php: "bahasa",
  cplusplus: "bahasa",
  nextdotjs: "framework",
  react: "framework",
  flutter: "framework",
  laravel: "framework",
  fastapi: "framework",
  qt: "framework",
  tailwindcss: "framework",
  vite: "alat",
  prisma: "framework",
  scikitlearn: "framework",
  pydantic: "framework",
  postgresql: "basis_data",
  sqlite: "basis_data",
  docker: "alat",
  vercel: "platform",
  git: "alat",
  github: "platform",
  cmake: "alat",
  nodedotjs: "platform",
  android: "platform",
};

const VIDEO_DIMS: Record<string, { lebar: number; tinggi: number }> = {
  "/works/video/after-movie.mp4": { lebar: 1280, tinggi: 720 },
  "/works/video/motion-1.mp4": { lebar: 1280, tinggi: 720 },
  "/works/video/motion-2.mp4": { lebar: 960, tinggi: 540 },
  "/works/video/motion-3.mp4": { lebar: 1080, tinggi: 608 },
  "/works/video/techcomfest-promo.mp4": { lebar: 1080, tinggi: 564 },
};

const CHIP_TO_KODE: Record<string, string> = {
  ADB: "android",
  aapt2: "aapt2",
  apksigner: "apksigner",
  "Stockfish 19": "stockfish",
  "chess.js": "chess-js",
  "react-chessboard": "react-chessboard",
  Alembic: "alembic",
};

// Isi detail contoh (phase berikutnya menyusul per project/karya lain).
const DETAIL_PROYEK: Record<
  string,
  { masalah?: string; peran?: string; proses?: string; implementasi?: string; hasil?: string; keterbatasan?: string }
> = {
  "android-auditor": {
    masalah:
      "Android phones hold a lot of apps, and it is not always obvious what those apps can access or how they were signed. Checking one app at a time through settings and scattered command line tools makes it slow to gather clear evidence, especially without root access.",
    peran:
      "Solo developer. I wrote the product documents, built the desktop app, and tested it on a real phone.",
    proses:
      "I started with small technical spikes to prove the risky parts first: talking to a phone over ADB, listing third party packages, and pulling split APKs. Only after those worked on a real device did I build the app around it, with sessions, evidence files, and a job queue that can be cancelled safely.",
    implementasi:
      "The app is a native desktop program written in C++ with Qt. It talks to the phone through ADB, saves each package as an immutable evidence file, pulls split APKs with a checksum for every file, and analyses what is already on disk with Android SDK tools. The core logic is kept separate from the interface so it can be tested without a display.",
    hasil:
      "On a real Xiaomi phone with Android 16, it inventoried 95 third party packages in 117 milliseconds. Every package matched the phone's own list, and running the same collection again added nothing new. For a large app with 24 split files, every file arrived intact and its checksum matched the phone exactly. A static analysis of that set took about six seconds and listed its permissions, components, and signer details.",
    keterbatasan:
      "It does not judge whether an app is safe or malicious, and without root it cannot see everything. The current analysis is static only. Strings extraction, code metadata, and runtime behaviour are not covered yet, and the findings and report features are still on the roadmap.",
  },
  "chess-review": {
    masalah:
      "Chess games are easy to replay but hard to learn from. After a match you often do not know exactly where things started to go wrong, or whether a move you considered in the moment was actually a good one.",
    peran: "I built this app on my own and used it together with a friend to review our own games.",
    proses:
      "I started by making the review flow work: import a game, step through it move by move, and follow the engine's judgement from start to finish. After that I added the parts that make reviewing easier, like saved games, progress while the analysis runs, and trying a different move on the board without changing the original game.",
    implementasi:
      "It is a web app built with Next.js and TypeScript. Stockfish, a strong chess engine, does the analysis on the computer where the app runs, and finished reviews are saved in a small local database. Everything stays on your own machine. There is no account and nothing is uploaded to a server.",
    hasil:
      "The app already works end to end. You can import a game from PGN text or a file, run the review, and then explore the move classifications, accuracy scores, best move suggestions, and the evaluation graph. What remains is calibration, comparing its judgements with Chess.com across a set of games and polishing the interface.",
    keterbatasan:
      "It is a review tool, not a place to play against the computer or other people. Its accuracy scores use my own method inspired by common chess evaluation ideas, so they will not always match Chess.com exactly. It also only runs locally, so the engine has to be installed on the same computer.",
  },
  "klinik-gigi": {
    masalah:
      "A dental clinic needs its patient visits, services, and daily operations organised in one place. Keeping that on paper or across separate chats makes it hard for staff to find information quickly and to keep records consistent.",
    peran:
      "Backend developer on an eight person team. I built and maintained the Laravel backend that the Flutter mobile app talks to.",
    proses:
      "Our team split the work between the mobile app and the backend. I focused on the backend side: designing how the app stores and exchanges clinic data, and keeping the interface the mobile app uses stable while the rest of the team built screens against it.",
    implementasi:
      "The mobile app is built with Flutter. The backend in this repository is a Laravel web application that stores the clinic's data in a structured database and serves it to the app over the web, so the screens and the records behind them stay in sync.",
    hasil:
      "The backend grew across more than 200 commits alongside the mobile app built by the wider team, giving 3K Dental Care one mobile app backed by a central system for its records.",
    keterbatasan:
      "This repository is only the backend half of the project. The screens that patients and staff see live in the separate Flutter repository, and this backend has no public demo of its own.",
  },
  phishlens: {
    masalah:
      "Phishing messages often look ordinary at first glance: a parcel notification, a login warning, or an email that seems to come from a bank. Many people realize too late, after clicking a link or sharing personal information.",
    peran:
      "Built with a small team for our ethical hacking course. My part was the analysis flow that turns a link, email, or message into a verdict with a risk score and the reasons behind it.",
    proses:
      "We split the problem into three checks, one each for links, emails, and chat or text messages. Each check looks for warning signs in its own way, then they combine into one score, so a person sees the reasons behind the result instead of a bare yes or no.",
    implementasi:
      "The web interface is built with Next.js, and a Python backend does the checking. Link and text analysis uses machine learning models trained for this task, while email analysis looks at sender checks and mismatched details. Everything runs through Docker, so the whole system starts with one command.",
    hasil:
      "A user can paste a suspicious link or message, or upload an email, and get a risk score from 0 to 100 with a list of indicators and a suggested next action. Results can be saved, filtered, and exported from a history page.",
    keterbatasan:
      "A low score is not a guarantee that something is safe. The system can still miss new tricks or flag harmless messages by mistake, and it was trained on a limited set of examples. It also never opens the links it checks, by design.",
  },
  "kompensasi-bebas-masalah": {
    masalah:
      "Programmes like Kompensasi Bebas Masalah involve students, schedules, and attendance records that have to match up. Managing that by hand makes it easy for details to get lost between one list and the next.",
    peran: "I built this web application with a team.",
    proses:
      "As a team we first mapped how the compensation process should work for students and staff, then built the web screens and the records behind them step by step, and deployed a working version that we kept improving.",
    implementasi:
      "It is a Next.js web application with its data stored through Prisma in a structured database. The app is deployed on Vercel, so staff and students can reach it from a browser without installing anything.",
    hasil:
      "The finished application is deployed and reachable online, and it keeps student and programme records together in one system.",
    keterbatasan:
      "The scope follows what the programme needed for the term it was built in. It was a team assignment, so some choices were made to fit the assignment rather than a production product.",
  },
};

const DETAIL_KARYA: Record<
  string,
  { ringkasan?: string; konsep?: string; peran?: string; catatanProses?: string }
> = {
  "documentary-olivia": {
    ringkasan:
      "A short documentary about Hidayah Ratna Febriani, a tailor with a physical disability who built Butik Kebaya Ida Modiste in Semarang and now teaches sewing to disabled children in her community.",
    konsep:
      "The film follows Ibu Hidayah and the butik she founded. It looks at what she struggled with while building the business, what she has achieved since, and how she now passes her sewing skills on to disabled children and opens work opportunities for them. The point she keeps returning to is simple: a disability does not stop someone from having skills and building something of their own.",
    peran:
      "One of a three person production team, together with Davin Alifianda Adytia and Gilang Maulanata Pramudya.",
    catatanProses:
      "Produced as a student documentary for OLIVIA XI 2026 (Olimpiade Vokasi Indonesia), supervised by Muttabik Fathul Lathief from the Electrical Engineering department at Politeknik Negeri Semarang. The whole production was supported by Ida Modiste, its staff, and the Semarang disability community.",
  },
};

// Terjemahan Bahasa Indonesia untuk field konten di atas (--indo).
const PROYEK_INDO: Record<
  string,
  {
    ringkasanIndo: string;
    labelStatusIndo?: string;
    masalahIndo?: string;
    peranIndo?: string;
    prosesIndo?: string;
    implementasiIndo?: string;
    hasilIndo?: string;
    keterbatasanIndo?: string;
  }
> = {
  "android-auditor": {
    ringkasanIndo:
      "Aplikasi desktop yang membantumu memeriksa aplikasi Android lewat koneksi USB. Kamu bisa melihat aplikasi apa saja yang terpasang di HP, menarik file aplikasinya, dan membaca ringkasan izin serta komponennya dalam bahasa yang mudah dipahami. Semuanya bekerja tanpa root, jadi tidak ada yang perlu diubah di HP.",
    labelStatusIndo: "Masih dikembangkan",
    masalahIndo:
      "HP Android menyimpan banyak aplikasi, dan tidak selalu jelas aplikasi-aplikasi itu bisa mengakses apa saja atau ditandatangani oleh siapa. Memeriksa satu aplikasi setiap kali lewat pengaturan dan alat baris perintah yang terpisah membuat pengumpulan bukti yang jelas jadi lambat, apalagi tanpa akses root.",
    peranIndo:
      "Dikerjakan sendiri. Aku menulis dokumen produknya, membangun aplikasi desktopnya, dan mengujinya di HP sungguhan.",
    prosesIndo:
      "Aku mulai dari uji teknis kecil untuk membuktikan bagian yang paling berisiko dulu: berbicara ke HP lewat ADB, mendaftarkan paket pihak ketiga, dan menarik APK yang terbagi. Setelah itu berhasil di perangkat sungguhan, barulah aku membangun aplikasinya di sekelilingnya, dengan sesi, file bukti, dan antrean pekerjaan yang bisa dibatalkan dengan aman.",
    implementasiIndo:
      "Aplikasinya adalah program desktop native yang ditulis dalam C++ dengan Qt. Ia berkomunikasi dengan HP lewat ADB, menyimpan setiap paket sebagai file bukti yang tidak bisa diubah, menarik APK split dengan checksum untuk setiap file, dan menganalisis isi disk dengan alat Android SDK. Logika intinya dipisah dari antarmuka supaya bisa diuji tanpa layar.",
    hasilIndo:
      "Di HP Xiaomi sungguhan dengan Android 16, aplikasi ini mendaftar 95 paket pihak ketiga dalam 117 milidetik. Setiap paket cocok dengan daftar dari HP itu sendiri, dan menjalankan pengumpulan yang sama lagi tidak menambah apa pun. Untuk satu aplikasi besar dengan 24 file split, semua file tiba utuh dan checksum-nya cocok persis dengan di HP. Analisis statis terhadap set itu memakan waktu sekitar enam detik dan mendaftar izin, komponen, serta detail penandatangannya.",
    keterbatasanIndo:
      "Aplikasi ini tidak menilai apakah sebuah aplikasi aman atau berbahaya, dan tanpa root ia tidak bisa melihat semuanya. Analisis saat ini sifatnya statis saja. Ekstraksi strings, metadata kode, dan perilaku runtime belum tercakup, dan fitur temuan serta laporan masih ada di roadmap.",
  },
  "chess-review": {
    ringkasanIndo:
      "Aplikasi analisis catur yang ditenagai Stockfish. Tempelkan atau unggah satu permainan, lalu aplikasi ini memandumu melewati setiap langkah, menunjukkan di mana permainan mulai melenceng, menyarankan langkah yang lebih baik, dan memberi skor akurasi. Dibuat untuk pemain yang ingin memahami kembali permainannya setelah bertanding.",
    labelStatusIndo: "Sudah bisa dipakai",
  },
  "klinik-gigi": {
    ringkasanIndo:
      "Aplikasi web yang membantu klinik gigi mengelola informasi pasien dan layanan sehari-harinya dalam satu tempat.",
  },
  phishlens: {
    ringkasanIndo:
      "Alat yang membantumu mengenali indikasi phishing pada tautan, email, dan pesan teks. Kirimkan sesuatu yang mencurigakan dan kamu akan dapat skor risiko lengkap dengan alasannya, supaya kamu bisa melihat hal yang janggal sebelum mengklik atau membalas.",
    labelStatusIndo: "Masih dikembangkan",
  },
  "kompensasi-bebas-masalah": {
    ringkasanIndo:
      "Aplikasi web untuk mengelola program Kompensasi Bebas Masalah di kampus. Aplikasi ini membantu prosesnya tetap rapi untuk mahasiswa dan staf yang terlibat. Aplikasi ini kubangun bersama tim.",
    labelStatusIndo: "Sudah online",
  },
};

const KARYA_INDO: Record<
  string,
  { ringkasanIndo?: string; konsepIndo?: string; peranIndo?: string; catatanProsesIndo?: string; subjudulIndo?: string }
> = {
  "documentary-olivia": {
    subjudulIndo: "Dokumenter — OLIVIA XI 2026",
    ringkasanIndo:
      "Dokumenter pendek tentang Hidayah Ratna Febriani, seorang penjahit difabel yang membangun Butik Kebaya Ida Modiste di Semarang dan kini mengajarkan menjahit kepada anak-anak difabel di komunitasnya.",
    konsepIndo:
      "Film ini mengikuti Ibu Hidayah dan butik yang beliau bangun. Film ini melihat perjuangan beliau saat membangun usaha tersebut, pencapaian beliau sejak itu, dan bagaimana beliau sekarang meneruskan keahlian menjahitnya kepada anak-anak difabel serta membuka kesempatan kerja bagi mereka. Poin yang selalu beliau tekankan sederhana: disabilitas bukan penghalang untuk berkarya, memiliki keahlian, dan membangun usaha sendiri.",
    peranIndo:
      "Salah satu dari tim produksi tiga orang, bersama Davin Alifianda Adytia dan Gilang Maulanata Pramudya.",
    catatanProsesIndo:
      "Diproduksi sebagai dokumenter mahasiswa untuk OLIVIA XI 2026 (Olimpiade Vokasi Indonesia), dibimbing oleh Muttabik Fathul Lathief dari Jurusan Teknik Elektro Politeknik Negeri Semarang. Seluruh produksi didukung penuh oleh Ida Modiste, seluruh stafnya, dan komunitas difabel Semarang.",
  },
  "justbored-1": {
    ringkasanIndo: "Malam yang sunyi, dua kaleng, dan terlalu banyak tugas. Edit foto dan typography dari seri justbored saya.",
  },
  "justbored-2": {
    ringkasanIndo: "Sudah saatnya fokus lagi. Edit foto dan typography dari seri justbored saya.",
  },
  "justbored-3": {
    ringkasanIndo: "Tempat yang menenangkan untuk kembali. Edit foto dan typography dari seri justbored saya.",
  },
  "justbored-4": {
    ringkasanIndo: "Ucapan Idulfitri dari foto langit dan typography, dari seri justbored saya.",
  },
};

async function main() {
  await db.transaction(async (tx) => {
    // Bersihkan data konten lama (tabel admin sengaja tidak disentuh).
    await tx.delete(karyaBerkas);
    await tx.delete(proyekBerkas);
    await tx.delete(proyekTeknologi);
    await tx.delete(proyekKategori);
    await tx.delete(karya);
    await tx.delete(proyek);
    await tx.delete(berkas);
    await tx.delete(teknologi);
    await tx.delete(kategori);
    await tx.delete(pengaturanSitus);

    // --- Kategori ---
    const kategoriRows = [
      { nama: "Web App", kode: "web-app", lingkup: "teknologi" as const },
      { nama: "Desktop", kode: "desktop", lingkup: "teknologi" as const },
      { nama: "Security", kode: "security", lingkup: "bersama" as const },
      { nama: "Photography", kode: "photography", lingkup: "kreatif" as const },
      { nama: "Design", kode: "design", lingkup: "kreatif" as const },
      { nama: "Video", kode: "video", lingkup: "kreatif" as const },
    ];
    const kategoriByName = new Map<string, number>();
    for (const row of kategoriRows) {
      const [inserted] = await tx.insert(kategori).values(row).returning({ id: kategori.id });
      kategoriByName.set(row.nama, inserted.id);
    }

    // --- Teknologi ---
    const teknologiByKode = new Map<string, number>();
    const teknologiByName = new Map<string, number>();
    const insertTeknologi = async (nama: string, kode: string, tipe: string, logo: string | null) => {
      if (teknologiByKode.has(kode)) return;
      const [inserted] = await tx
        .insert(teknologi)
        .values({ nama, kode, tipe, logo })
        .returning({ id: teknologi.id });
      teknologiByKode.set(kode, inserted.id);
      teknologiByName.set(nama.toLowerCase(), inserted.id);
    };
    for (const [slug, title] of Object.entries(TECH_TITLES)) {
      const logoFile = `${slug}.svg`;
      await insertTeknologi(
        title,
        slug,
        TYPE_BY_SLUG[slug] ?? "alat",
        existsSync(join("public/tech", logoFile)) ? logoFile : null,
      );
    }
    const extraTeknologi: Array<[string, string, string, string | null]> = [
      ["Adobe Premiere Pro", "adobepremierepro", "perangkat_lunak", "adobepremierepro.svg"],
      ["Adobe After Effects", "adobeaftereffects", "perangkat_lunak", "adobeaftereffects.svg"],
      ["Figma", "figma", "perangkat_lunak", "figma.svg"],
      ["CorelDRAW", "coreldraw", "perangkat_lunak", "coreldraw.svg"],
      ["Stockfish 19", "stockfish", "alat", null],
      ["chess.js", "chess-js", "framework", null],
      ["react-chessboard", "react-chessboard", "framework", null],
      ["Alembic", "alembic", "alat", null],
      ["aapt2", "aapt2", "alat", null],
      ["apksigner", "apksigner", "alat", null],
    ];
    for (const [nama, kode, tipe, logo] of extraTeknologi) {
      await insertTeknologi(nama, kode, tipe, logo);
    }

    // --- Berkas ---
    const berkasByLokasi = new Map<string, number>();
    const registerBerkas = async (
      lokasi: string,
      opts: { jenis?: "gambar" | "video"; lebar?: number; tinggi?: number; teksAlt?: string | null } = {},
    ) => {
      const existing = berkasByLokasi.get(lokasi);
      if (existing) return existing;
      const ext = extname(lokasi).toLowerCase();
      const jenis = opts.jenis ?? (ext === ".mp4" ? "video" : "gambar");
      const [inserted] = await tx
        .insert(berkas)
        .values({
          lokasiFile: lokasi,
          namaAsli: basename(lokasi),
          tipeFile: MIME[ext] ?? "application/octet-stream",
          jenis,
          ukuranFile: statSync(lokasi).size,
          lebar: opts.lebar ?? null,
          tinggi: opts.tinggi ?? null,
          teksAlt: opts.teksAlt ?? null,
        })
        .returning({ id: berkas.id });
      berkasByLokasi.set(lokasi, inserted.id);
      return inserted.id;
    };

    for (const file of readdirSync("public/tech").sort()) {
      if (file.endsWith(".svg")) await registerBerkas(`public/tech/${file}`);
    }
    for (const file of readdirSync("public/lanyard").sort()) {
      if (file.endsWith(".webp")) await registerBerkas(`public/lanyard/${file}`);
    }
    for (const work of CREATIVE_WORKS) {
      await registerBerkas(`public${work.img}`, {
        lebar: work.width,
        tinggi: work.height,
        teksAlt: work.title,
      });
      if (work.videoSrc) {
        const dims = VIDEO_DIMS[work.videoSrc];
        await registerBerkas(`public${work.videoSrc}`, {
          jenis: "video",
          lebar: dims?.lebar,
          tinggi: dims?.tinggi,
          teksAlt: work.title,
        });
      }
    }

    // --- Proyek (dari halaman Software sekarang) ---
    let urutan = 0;
    for (const p of PROJECTS) {
      urutan += 1;
      const [inserted] = await tx
        .insert(proyek)
        .values({
          judul: p.title,
          kode: p.slug,
          ringkasan: p.summary,
          labelStatus: p.status || null,
          ...(DETAIL_PROYEK[p.slug] ?? {}),
          ...(PROYEK_INDO[p.slug] ?? {}),
          inisial: p.initials,
          warnaDari: p.accentFrom,
          warnaSampai: p.accentTo,
          status: "terbit",
          unggulan: Boolean(p.featured),
          urutanTampil: urutan,
          alamatRepo: p.repo,
          alamatDemo: p.demo ?? null,
          alamatRepoMobile: p.mobileRepo ?? null,
          diterbitkanPada: new Date(),
        })
        .returning({ id: proyek.id });
      const proyekId = inserted.id;

      for (const catName of p.categories) {
        const kategoriId = kategoriByName.get(catName);
        if (kategoriId) await tx.insert(proyekKategori).values({ proyekId, kategoriId });
      }

      const linkedTeknologi = new Set<number>();
      let tUrutan = 0;
      const linkTeknologi = async (teknologiId: number) => {
        if (linkedTeknologi.has(teknologiId)) return;
        linkedTeknologi.add(teknologiId);
        tUrutan += 1;
        await tx.insert(proyekTeknologi).values({ proyekId, teknologiId, urutan: tUrutan });
      };
      for (const slug of p.logos) {
        const tid = teknologiByKode.get(slug);
        if (tid) await linkTeknologi(tid);
      }
      for (const chip of p.techChips) {
        const kode = CHIP_TO_KODE[chip];
        const tid = kode ? teknologiByKode.get(kode) : teknologiByName.get(chip.toLowerCase());
        if (tid) await linkTeknologi(tid);
      }
    }

    // --- Karya kreatif (dari halaman Multimedia sekarang) ---
    const workCategoryToKategori: Record<string, string> = {
      Photography: "Photography",
      Design: "Design",
      Video: "Video",
    };
    let wUrutan = 0;
    for (const w of CREATIVE_WORKS) {
      wUrutan += 1;
      const sampulId = berkasByLokasi.get(`public${w.img}`) ?? null;
      const [inserted] = await tx
        .insert(karya)
        .values({
          judul: w.title,
          kode: w.id,
          subjudul: w.subtitle ?? null,
          ...(KARYA_INDO[w.id] ?? {}),
          ringkasan: DETAIL_KARYA[w.id]?.ringkasan ?? w.description ?? null,
          konsep: DETAIL_KARYA[w.id]?.konsep ?? null,
          kategoriId: kategoriByName.get(workCategoryToKategori[w.category]) ?? null,
          peran: DETAIL_KARYA[w.id]?.peran ?? null,
          catatanProses: DETAIL_KARYA[w.id]?.catatanProses ?? null,
          tahun: w.year ?? null,
          status: "terbit",
          unggulan: false,
          urutanTampil: wUrutan,
          sampulId,
          idVideoYoutube: w.youtubeId ?? null,
          diterbitkanPada: new Date(),
        })
        .returning({ id: karya.id });
      const karyaId = inserted.id;

      let tUrutan = 0;
      for (const toolName of w.tools) {
        const tid = teknologiByName.get(toolName.toLowerCase());
        if (tid) {
          tUrutan += 1;
          await tx.insert(karyaTeknologi).values({ karyaId, teknologiId: tid, urutan: tUrutan });
        }
      }
      if (w.videoSrc) {
        const vidId = berkasByLokasi.get(`public${w.videoSrc}`);
        if (vidId) await tx.insert(karyaBerkas).values({ karyaId, berkasId: vidId, urutan: 1 });
      }
    }

    // --- Pengaturan situs ---
    await tx.insert(pengaturanSitus).values([
      { kunci: "nama_situs", nilai: "Farrel Sheva Basudewa — Portfolio" },
      { kunci: "judul_situs", nilai: "Farrel Sheva Basudewa — Software Developer & Multimedia Designer" },
    ]);
  });

  const counts = await db.execute(sql`
    select
      (select count(*) from proyek) as proyek,
      (select count(*) from karya) as karya,
      (select count(*) from kategori) as kategori,
      (select count(*) from teknologi) as teknologi,
      (select count(*) from berkas) as berkas,
      (select count(*) from proyek_kategori) as proyek_kategori,
      (select count(*) from proyek_teknologi) as proyek_teknologi,
      (select count(*) from karya_berkas) as karya_berkas
  `);
  console.log("Seed selesai:", counts[0]);
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await sqlClient.end();
  });
