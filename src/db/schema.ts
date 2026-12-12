import {
  boolean,
  integer,
  pgEnum,
  pgTable,
  primaryKey,
  index,
  serial,
  text,
  timestamp,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

export const statusPublikasiEnum = pgEnum("status_publikasi", ["draf", "terbit", "arsip"]);
export const lingkupKategoriEnum = pgEnum("lingkup_kategori", ["teknologi", "kreatif", "bersama"]);
export const jenisBerkasEnum = pgEnum("jenis_berkas", ["gambar", "video"]);
export const statusPesanEnum = pgEnum("status_pesan", ["baru", "dibaca", "arsip"]);

const waktuDibuat = () => timestamp("dibuat_pada", { withTimezone: true }).notNull().defaultNow();
const waktuDiubah = () =>
  timestamp("diubah_pada", { withTimezone: true }).notNull().defaultNow();

export const admin = pgTable("admin", {
  id: serial("id").primaryKey(),
  nama: text("nama").notNull(),
  email: text("email").notNull().unique(),
  kataSandi: text("kata_sandi").notNull(),
  dibuatPada: waktuDibuat(),
});

export const kategori = pgTable("kategori", {
  id: serial("id").primaryKey(),
  nama: text("nama").notNull(),
  kode: text("kode").notNull().unique(),
  lingkup: lingkupKategoriEnum("lingkup").notNull(),
  keterangan: text("keterangan"),
});

export const teknologi = pgTable("teknologi", {
  id: serial("id").primaryKey(),
  nama: text("nama").notNull(),
  kode: text("kode").notNull().unique(),
  tipe: text("tipe").notNull(),
  logo: text("logo"),
});

export const berkas = pgTable("berkas", {
  id: serial("id").primaryKey(),
  lokasiFile: text("lokasi_file").notNull().unique(),
  namaAsli: text("nama_asli").notNull(),
  tipeFile: text("tipe_file").notNull(),
  jenis: jenisBerkasEnum("jenis").notNull(),
  ukuranFile: integer("ukuran_file").notNull(),
  lebar: integer("lebar"),
  tinggi: integer("tinggi"),
  teksAlt: text("teks_alt"),
  dibuatPada: waktuDibuat(),
});

export const proyek = pgTable(
  "proyek",
  {
    id: serial("id").primaryKey(),
    judul: text("judul").notNull(),
    kode: text("kode").notNull().unique(),
    ringkasan: text("ringkasan"),
    masalah: text("masalah"),
    peran: text("peran"),
    proses: text("proses"),
    implementasi: text("implementasi"),
    hasil: text("hasil"),
    keterbatasan: text("keterbatasan"),
    labelStatus: text("label_status"),
    ringkasanIndo: text("ringkasan_indo"),
    masalahIndo: text("masalah_indo"),
    peranIndo: text("peran_indo"),
    prosesIndo: text("proses_indo"),
    implementasiIndo: text("implementasi_indo"),
    hasilIndo: text("hasil_indo"),
    keterbatasanIndo: text("keterbatasan_indo"),
    labelStatusIndo: text("label_status_indo"),
    inisial: text("inisial"),
    warnaDari: text("warna_dari"),
    warnaSampai: text("warna_sampai"),
    tahun: integer("tahun"),
    status: statusPublikasiEnum("status").notNull().default("draf"),
    unggulan: boolean("unggulan").notNull().default(false),
    urutanTampil: integer("urutan_tampil").notNull().default(0),
    sampulId: integer("sampul_id").references(() => berkas.id, { onDelete: "set null" }),
    alamatRepo: text("alamat_repo"),
    alamatDemo: text("alamat_demo"),
    alamatRepoMobile: text("alamat_repo_mobile"),
    diterbitkanPada: timestamp("diterbitkan_pada", { withTimezone: true }),
    dibuatPada: waktuDibuat(),
    diubahPada: waktuDiubah(),
  },
  (t) => [index("proyek_status_urutan_idx").on(t.status, t.urutanTampil)],
);

export const proyekKategori = pgTable(
  "proyek_kategori",
  {
    proyekId: integer("proyek_id")
      .notNull()
      .references(() => proyek.id, { onDelete: "cascade" }),
    kategoriId: integer("kategori_id")
      .notNull()
      .references(() => kategori.id, { onDelete: "cascade" }),
  },
  (t) => [
    primaryKey({ columns: [t.proyekId, t.kategoriId] }),
    index("proyek_kategori_kategori_idx").on(t.kategoriId),
  ],
);

export const proyekTeknologi = pgTable(
  "proyek_teknologi",
  {
    proyekId: integer("proyek_id")
      .notNull()
      .references(() => proyek.id, { onDelete: "cascade" }),
    teknologiId: integer("teknologi_id")
      .notNull()
      .references(() => teknologi.id, { onDelete: "cascade" }),
    urutan: integer("urutan").notNull().default(0),
  },
  (t) => [
    primaryKey({ columns: [t.proyekId, t.teknologiId] }),
    index("proyek_teknologi_teknologi_idx").on(t.teknologiId),
  ],
);

export const proyekBerkas = pgTable(
  "proyek_berkas",
  {
    proyekId: integer("proyek_id")
      .notNull()
      .references(() => proyek.id, { onDelete: "cascade" }),
    berkasId: integer("berkas_id")
      .notNull()
      .references(() => berkas.id, { onDelete: "cascade" }),
    urutan: integer("urutan").notNull().default(0),
  },
  (t) => [
    primaryKey({ columns: [t.proyekId, t.berkasId] }),
    index("proyek_berkas_berkas_idx").on(t.berkasId),
  ],
);

export const karya = pgTable(
  "karya",
  {
    id: serial("id").primaryKey(),
    judul: text("judul").notNull(),
    kode: text("kode").notNull().unique(),
    subjudul: text("subjudul"),
    subjudulIndo: text("subjudul_indo"),
    ringkasan: text("ringkasan"),
    ringkasanIndo: text("ringkasan_indo"),
    konsep: text("konsep"),
    konsepIndo: text("konsep_indo"),
    kategoriId: integer("kategori_id").references(() => kategori.id, { onDelete: "set null" }),
    peran: text("peran"),
    peranIndo: text("peran_indo"),
    catatanProses: text("catatan_proses"),
    catatanProsesIndo: text("catatan_proses_indo"),
    tahun: integer("tahun"),
    status: statusPublikasiEnum("status").notNull().default("draf"),
    unggulan: boolean("unggulan").notNull().default(false),
    urutanTampil: integer("urutan_tampil").notNull().default(0),
    sampulId: integer("sampul_id").references(() => berkas.id, { onDelete: "set null" }),
    idVideoYoutube: text("id_video_youtube"),
    diterbitkanPada: timestamp("diterbitkan_pada", { withTimezone: true }),
    dibuatPada: waktuDibuat(),
    diubahPada: waktuDiubah(),
  },
  (t) => [index("karya_status_urutan_idx").on(t.status, t.urutanTampil)],
);

export const karyaTeknologi = pgTable(
  "karya_teknologi",
  {
    karyaId: integer("karya_id")
      .notNull()
      .references(() => karya.id, { onDelete: "cascade" }),
    teknologiId: integer("teknologi_id")
      .notNull()
      .references(() => teknologi.id, { onDelete: "cascade" }),
    urutan: integer("urutan").notNull().default(0),
  },
  (t) => [
    primaryKey({ columns: [t.karyaId, t.teknologiId] }),
    index("karya_teknologi_teknologi_idx").on(t.teknologiId),
  ],
);

export const karyaBerkas = pgTable(
  "karya_berkas",
  {
    karyaId: integer("karya_id")
      .notNull()
      .references(() => karya.id, { onDelete: "cascade" }),
    berkasId: integer("berkas_id")
      .notNull()
      .references(() => berkas.id, { onDelete: "cascade" }),
    urutan: integer("urutan").notNull().default(0),
  },
  (t) => [
    primaryKey({ columns: [t.karyaId, t.berkasId] }),
    index("karya_berkas_berkas_idx").on(t.berkasId),
  ],
);

export const pesanKontak = pgTable("pesan_kontak", {
  id: serial("id").primaryKey(),
  nama: text("nama").notNull(),
  email: text("email").notNull(),
  subjek: text("subjek"),
  isi: text("isi").notNull(),
  jalur: text("jalur").notNull().default("umum"),
  status: statusPesanEnum("status").notNull().default("baru"),
  dikirimPada: timestamp("dikirim_pada", { withTimezone: true }).notNull().defaultNow(),
});

export const pengaturanSitus = pgTable("pengaturan_situs", {
  id: serial("id").primaryKey(),
  kunci: text("kunci").notNull().unique(),
  nilai: text("nilai").notNull(),
  diubahPada: waktuDiubah(),
});

// --- Relasi untuk query relasional (db.query) ---

export const proyekRelations = relations(proyek, ({ one, many }) => ({
  sampul: one(berkas, { fields: [proyek.sampulId], references: [berkas.id] }),
  kategori: many(proyekKategori),
  teknologi: many(proyekTeknologi),
  berkas: many(proyekBerkas),
}));

export const proyekKategoriRelations = relations(proyekKategori, ({ one }) => ({
  proyek: one(proyek, { fields: [proyekKategori.proyekId], references: [proyek.id] }),
  kategori: one(kategori, { fields: [proyekKategori.kategoriId], references: [kategori.id] }),
}));

export const proyekTeknologiRelations = relations(proyekTeknologi, ({ one }) => ({
  proyek: one(proyek, { fields: [proyekTeknologi.proyekId], references: [proyek.id] }),
  teknologi: one(teknologi, { fields: [proyekTeknologi.teknologiId], references: [teknologi.id] }),
}));

export const proyekBerkasRelations = relations(proyekBerkas, ({ one }) => ({
  proyek: one(proyek, { fields: [proyekBerkas.proyekId], references: [proyek.id] }),
  berkas: one(berkas, { fields: [proyekBerkas.berkasId], references: [berkas.id] }),
}));

export const karyaRelations = relations(karya, ({ one, many }) => ({
  kategori: one(kategori, { fields: [karya.kategoriId], references: [kategori.id] }),
  sampul: one(berkas, { fields: [karya.sampulId], references: [berkas.id] }),
  teknologi: many(karyaTeknologi),
  berkas: many(karyaBerkas),
}));

export const karyaTeknologiRelations = relations(karyaTeknologi, ({ one }) => ({
  karya: one(karya, { fields: [karyaTeknologi.karyaId], references: [karya.id] }),
  teknologi: one(teknologi, { fields: [karyaTeknologi.teknologiId], references: [teknologi.id] }),
}));

export const karyaBerkasRelations = relations(karyaBerkas, ({ one }) => ({
  karya: one(karya, { fields: [karyaBerkas.karyaId], references: [karya.id] }),
  berkas: one(berkas, { fields: [karyaBerkas.berkasId], references: [berkas.id] }),
}));

export const kategoriRelations = relations(kategori, ({ many }) => ({
  proyek: many(proyekKategori),
  karya: many(karya),
}));

export const teknologiRelations = relations(teknologi, ({ many }) => ({
  proyek: many(proyekTeknologi),
  karya: many(karyaTeknologi),
}));

export const berkasRelations = relations(berkas, ({ many }) => ({
  proyekSampul: many(proyek),
  karyaSampul: many(karya),
  proyek: many(proyekBerkas),
  karya: many(karyaBerkas),
}));
