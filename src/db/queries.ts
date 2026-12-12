import { asc, eq, isNotNull } from "drizzle-orm";
import { db } from "./index";
import { karya, proyek, teknologi } from "./schema";
import type { CreativeCategory, CreativeWork } from "../data/creativeWorks";
import type { Lang } from "../lib/i18n";

function pickText(en: string | null, indo: string | null, lang: Lang): string {
  return lang === "id" && indo ? indo : (en ?? "");
}

function pickNullable(en: string | null, indo: string | null, lang: Lang): string | null {
  return lang === "id" && indo ? indo : en;
}

export type TechProjectView = {
  slug: string;
  title: string;
  initials: string;
  summary: string;
  status: string;
  categories: string[];
  featured: boolean;
  technologies: Array<{ nama: string; kode: string; logo: string | null }>;
  repo: string | null;
  demo: string | null;
  mobileRepo: string | null;
  accentFrom: string;
  accentTo: string;
};

function publicPath(lokasiFile: string): string {
  return lokasiFile.startsWith("public/") ? `/${lokasiFile.slice("public/".length)}` : `/${lokasiFile}`;
}

function deriveInitials(title: string): string {
  const words = title.split(/[^A-Za-z0-9]+/).filter(Boolean);
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
  return (words[0] ?? "").slice(0, 2).toUpperCase();
}

export async function getProyek(lang: Lang = "en"): Promise<TechProjectView[]> {
  const rows = await db.query.proyek.findMany({
    where: eq(proyek.status, "terbit"),
    orderBy: [asc(proyek.urutanTampil)],
    with: {
      kategori: { with: { kategori: { columns: { nama: true } } } },
      teknologi: { with: { teknologi: { columns: { nama: true, kode: true, logo: true } } } },
    },
  });

  return rows.map((r) => ({
    slug: r.kode,
    title: r.judul,
    initials: r.inisial ?? deriveInitials(r.judul),
    summary: pickText(r.ringkasan, r.ringkasanIndo, lang),
    status: pickText(r.labelStatus, r.labelStatusIndo, lang),
    categories: r.kategori.map((j) => j.kategori.nama),
    featured: r.unggulan,
    technologies: r.teknologi.map((j) => j.teknologi),
    repo: r.alamatRepo,
    demo: r.alamatDemo,
    mobileRepo: r.alamatRepoMobile,
    accentFrom: r.warnaDari ?? "#2563eb",
    accentTo: r.warnaSampai ?? "#172554",
  }));
}

export async function getKarya(lang: Lang = "en"): Promise<CreativeWork[]> {
  const rows = await db.query.karya.findMany({
    where: eq(karya.status, "terbit"),
    orderBy: [asc(karya.urutanTampil)],
    with: {
      kategori: { columns: { nama: true } },
      sampul: true,
      teknologi: { with: { teknologi: { columns: { nama: true } } } },
      berkas: { with: { berkas: true } },
    },
  });

  return rows.map((r) => {
    const videoBerkas = r.berkas.map((j) => j.berkas).find((b) => b.jenis === "video");
    const base: CreativeWork = {
      id: r.kode,
      title: r.judul,
      category: (r.kategori?.nama ?? "Design") as CreativeCategory,
      img: r.sampul ? publicPath(r.sampul.lokasiFile) : "",
      width: r.sampul?.lebar ?? 0,
      height: r.sampul?.tinggi ?? 0,
      tools: r.teknologi.map((j) => j.teknologi.nama),
    };
    if (r.subjudul || r.subjudulIndo) base.subtitle = pickText(r.subjudul, r.subjudulIndo, lang);
    if (r.tahun !== null) base.year = r.tahun;
    if (videoBerkas) base.videoSrc = publicPath(videoBerkas.lokasiFile);
    if (r.idVideoYoutube) base.youtubeId = r.idVideoYoutube;
    const desc = pickNullable(r.ringkasan, r.ringkasanIndo, lang);
    if (desc) base.description = desc;
    return base;
  });
}

export async function getTeknologiLogoItems() {
  const rows = await db
    .select({ nama: teknologi.nama, logo: teknologi.logo })
    .from(teknologi)
    .where(isNotNull(teknologi.logo))
    .orderBy(teknologi.id);
  return rows.map((r) => ({
    src: `/tech/${r.logo}`,
    alt: r.nama,
    title: r.nama,
    width: 32,
    height: 32,
  }));
}

export type ProyekDetail = TechProjectView & {
  masalah: string | null;
  peran: string | null;
  proses: string | null;
  implementasi: string | null;
  hasil: string | null;
  keterbatasan: string | null;
  tahun: number | null;
};

export async function getProyekDetail(kode: string, lang: Lang = "en"): Promise<ProyekDetail | null> {
  const r = await db.query.proyek.findFirst({
    where: eq(proyek.kode, kode),
    with: {
      kategori: { with: { kategori: { columns: { nama: true } } } },
      teknologi: { with: { teknologi: { columns: { nama: true, kode: true, logo: true } } } },
    },
  });
  if (!r || r.status !== "terbit") return null;
  return {
    slug: r.kode,
    title: r.judul,
    initials: r.inisial ?? deriveInitials(r.judul),
    summary: pickText(r.ringkasan, r.ringkasanIndo, lang),
    status: pickText(r.labelStatus, r.labelStatusIndo, lang),
    categories: r.kategori.map((j) => j.kategori.nama),
    featured: r.unggulan,
    technologies: r.teknologi.map((j) => j.teknologi),
    repo: r.alamatRepo,
    demo: r.alamatDemo,
    mobileRepo: r.alamatRepoMobile,
    accentFrom: r.warnaDari ?? "#2563eb",
    accentTo: r.warnaSampai ?? "#172554",
    masalah: pickNullable(r.masalah, r.masalahIndo, lang),
    peran: pickNullable(r.peran, r.peranIndo, lang),
    proses: pickNullable(r.proses, r.prosesIndo, lang),
    implementasi: pickNullable(r.implementasi, r.implementasiIndo, lang),
    hasil: pickNullable(r.hasil, r.hasilIndo, lang),
    keterbatasan: pickNullable(r.keterbatasan, r.keterbatasanIndo, lang),
    tahun: r.tahun,
  };
}

export async function getProyekLain(kodeSaatIni: string) {
  const rows = await db
    .select({ judul: proyek.judul, kode: proyek.kode })
    .from(proyek)
    .where(eq(proyek.status, "terbit"))
    .orderBy(asc(proyek.urutanTampil));
  return rows.filter((r) => r.kode !== kodeSaatIni).slice(0, 3);
}

export type KaryaDetail = CreativeWork & {
  konsep: string | null;
  peran: string | null;
  catatanProses: string | null;
};

export async function getKaryaDetail(kode: string, lang: Lang = "en"): Promise<KaryaDetail | null> {
  const r = await db.query.karya.findFirst({
    where: eq(karya.kode, kode),
    with: {
      kategori: { columns: { nama: true } },
      sampul: true,
      teknologi: { with: { teknologi: { columns: { nama: true } } } },
      berkas: { with: { berkas: true } },
    },
  });
  if (!r || r.status !== "terbit") return null;
  // Halaman detail Multimedia saat ini hanya untuk karya video.
  if (r.kategori?.nama !== "Video") return null;
  const videoBerkas = r.berkas.map((j) => j.berkas).find((b) => b.jenis === "video");
  const base: KaryaDetail = {
    id: r.kode,
    title: r.judul,
    category: (r.kategori?.nama ?? "Design") as CreativeCategory,
    img: r.sampul ? publicPath(r.sampul.lokasiFile) : "",
    width: r.sampul?.lebar ?? 0,
    height: r.sampul?.tinggi ?? 0,
    tools: r.teknologi.map((j) => j.teknologi.nama),
    konsep: pickNullable(r.konsep, r.konsepIndo, lang),
    peran: pickNullable(r.peran, r.peranIndo, lang),
    catatanProses: pickNullable(r.catatanProses, r.catatanProsesIndo, lang),
  };
  if (r.subjudul || r.subjudulIndo) base.subtitle = pickText(r.subjudul, r.subjudulIndo, lang);
  if (r.tahun !== null) base.year = r.tahun;
  if (videoBerkas) base.videoSrc = publicPath(videoBerkas.lokasiFile);
  if (r.idVideoYoutube) base.youtubeId = r.idVideoYoutube;
  const desc = pickNullable(r.ringkasan, r.ringkasanIndo, lang);
  if (desc) base.description = desc;
  return base;
}

export async function getKaryaLain(kodeSaatIni: string, kategoriNama: string) {
  const rows = await db.query.karya.findMany({
    where: eq(karya.status, "terbit"),
    orderBy: [asc(karya.urutanTampil)],
    with: { kategori: { columns: { nama: true } }, sampul: { columns: { lokasiFile: true } } },
  });
  return rows
    .filter((r) => r.kode !== kodeSaatIni)
    .filter((r) => r.kategori?.nama === kategoriNama)
    .slice(0, 3)
    .map((r) => ({
      id: r.kode,
      title: r.judul,
      img: r.sampul ? publicPath(r.sampul.lokasiFile) : "",
    }));
}
