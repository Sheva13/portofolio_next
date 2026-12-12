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
      "Phones hold a lot of apps, and it's not always obvious what each app can access or how it was signed. Checking them one by one through Settings and scattered command-line tools makes pulling together clear evidence a slow job, especially without root access.",
    peran:
      "Solo development, covering product documents, the desktop app, and testing on a real phone.",
    proses:
      "Development started with small technical spikes to prove out the riskiest parts first: talking to a phone over ADB, listing third-party packages, and pulling split APKs. Once those worked on a real device, the app was built around them, with sessions, evidence files, and a job queue that can be cancelled safely.",
    implementasi:
      "A native desktop app written in C++ with Qt. It talks to the phone over ADB, saves each package as an immutable evidence file, pulls split APKs with a checksum for every file, and analyzes what's already on disk using Android SDK tools. Core logic stays separate from the interface, so it can be tested without a display.",
    hasil:
      "On a real Xiaomi phone running Android 16, it inventoried 95 third-party packages in 117 milliseconds, matching the phone's own list exactly. Running the same collection again added nothing new. For a large app with 24 split files, every file arrived intact with a matching checksum, and static analysis of the set took about six seconds, listing its permissions, components, and signer details.",
    keterbatasan:
      "It doesn't judge whether an app is safe or malicious, and without root it can't see everything. Analysis is static only for now: no strings extraction, code metadata, or runtime behavior yet, and the findings and reporting features are still on the roadmap.",
  },
  "chess-review": {
    masalah:
      "Chess games are easy to replay but hard to learn from. After a match, you often don't know exactly where things went wrong, or whether a move you thought about in the moment was actually any good.",
    peran: "Solo development. Tested by reviewing games with a friend.",
    proses:
      "Development started with the review flow itself: import a game, step through it move by move, and follow the engine's judgment from start to finish. Then came the parts that make reviewing easier to live with: saved games, progress while the analysis runs, and trying a different move on the board without changing the original game.",
    implementasi:
      "A web app built with Next.js and TypeScript. Stockfish, a strong chess engine, handles the analysis right on your machine, and finished reviews are saved in a small local database. No accounts, nothing uploaded: everything stays on your own computer.",
    hasil:
      "It works end to end already. Import a game from PGN text or a file, run the review, then dig into the move classifications, accuracy scores, best-move suggestions, and the evaluation graph. What's left is calibration: checking its judgments against Chess.com over a set of games and polishing the interface.",
    keterbatasan:
      "It's a review tool, not a place to play against the computer or other people. The accuracy scores use a custom method, loosely based on common chess evaluation ideas, so they won't always match Chess.com exactly. It also runs locally only, so the engine has to be installed on the same machine.",
  },
  "klinik-gigi": {
    masalah:
      "A dental clinic has patient visits, services, and daily operations to keep track of, ideally all in one place. Spread across paper records and separate chats, that information is hard for staff to find quickly and easy to let drift out of sync.",
    peran:
      "Backend developer on an eight-person team: built and maintained the Laravel backend the Flutter app talks to.",
    proses:
      "Work was split between the mobile app and the backend. Backend scope included designing how the app stores and exchanges clinic data, and keeping a stable interface for the mobile app while the rest of the team built their screens on top of it.",
    implementasi:
      "The mobile app is built with Flutter. This repository holds the Laravel backend behind it: clinic data lives in a structured database and is served to the app over the web, keeping the screens and the records behind them in sync.",
    hasil:
      "Built alongside the wider team's mobile app, it gives 3K Dental Care a single mobile app backed by one central system for its records.",
    keterbatasan:
      "This repository is only the backend half. The screens patients and staff actually see live in the separate Flutter repository, and this backend has no public demo of its own.",
  },
  phishlens: {
    masalah:
      "Phishing messages often look ordinary at first glance: a parcel notification, a login warning, or an email that seems to come from a bank. Many people realize too late, after clicking a link or sharing personal information.",
    peran:
      "Built with a small team for an ethical hacking course. Scope: the analysis flow that turns a link, email, or message into a verdict with a risk score and the reasons behind it.",
    proses:
      "The problem was split into three checks, one each for links, emails, and chat or text messages. Each check looks for warning signs in its own way, and they combine into one score, so the result shows the reasons behind it instead of a bare yes or no.",
    implementasi:
      "The interface is a Next.js web app, and a Python backend handles the checking. Link and text analysis uses machine learning models trained for this task, while email analysis looks at sender checks and mismatched details. Everything runs through Docker, so the whole system starts with one command.",
    hasil:
      "Paste a suspicious link or message, or upload an email, and you get a risk score from 0 to 100, a list of indicators, and a suggested next action. Results can be saved, filtered, and exported from the history page.",
    keterbatasan:
      "A low score is not a guarantee that something is safe. The system can still miss new tricks or flag harmless messages by mistake, and it was trained on a limited set of examples. It also never opens the links it checks, by design.",
  },
  "kompensasi-bebas-masalah": {
    masalah:
      "Programs like Kompensasi Bebas Masalah juggle students, schedules, and attendance records that all have to line up. Managing that by hand makes it easy for details to slip between one list and the next.",
    peran: "Built with a team.",
    proses:
      "Development began by mapping out how the compensation process should work for students and staff. The screens and the records behind them were then built step by step, and a working version was shipped and continuously improved.",
    implementasi:
      "A Next.js web app, with data stored through Prisma in a structured database. It's deployed on Vercel, so students and staff can open it in a browser, nothing to install.",
    hasil:
      "It's live online, keeping student and program records together in one system.",
    keterbatasan:
      "Scope followed what the program needed for the term it was built in. As a team assignment, some choices fit the assignment rather than a production product.",
  },
};

const DETAIL_KARYA: Record<
  string,
  { ringkasan?: string; konsep?: string; peran?: string; catatanProses?: string }
> = {
  "documentary-olivia": {
    ringkasan:
      "A short documentary about Hidayah Ratna Febriani, a tailor with a disability who built Butik Kebaya Ida Modiste in Semarang and now teaches sewing to children with disabilities in her community.",
    konsep:
      "The film follows Ibu Hidayah and the boutique she built. It traces what she struggled with while starting the business, what she has achieved since, and how she now passes her sewing skills on to children with disabilities and opens up work opportunities for them. The point she keeps coming back to is simple: a disability doesn't stop anyone from having skills and building something of their own.",
    peran:
      "Part of a three-person production team, alongside Davin Alifianda Adytia and Gilang Maulanata Pramudya.",
    catatanProses:
      "Made as a student documentary for OLIVIA XI 2026 (Olimpiade Vokasi Indonesia), supervised by Muttabik Fathul Lathief of Politeknik Negeri Semarang's Electrical Engineering department. Ida Modiste, its staff, and Semarang's disability community supported the whole production.",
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
