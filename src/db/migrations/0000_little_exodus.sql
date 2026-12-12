CREATE TYPE "public"."jenis_berkas" AS ENUM('gambar', 'video');--> statement-breakpoint
CREATE TYPE "public"."lingkup_kategori" AS ENUM('teknologi', 'kreatif', 'bersama');--> statement-breakpoint
CREATE TYPE "public"."status_pesan" AS ENUM('baru', 'dibaca', 'arsip');--> statement-breakpoint
CREATE TYPE "public"."status_publikasi" AS ENUM('draf', 'terbit', 'arsip');--> statement-breakpoint
CREATE TABLE "admin" (
	"id" serial PRIMARY KEY NOT NULL,
	"nama" text NOT NULL,
	"email" text NOT NULL,
	"kata_sandi" text NOT NULL,
	"dibuat_pada" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "admin_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "berkas" (
	"id" serial PRIMARY KEY NOT NULL,
	"lokasi_file" text NOT NULL,
	"nama_asli" text NOT NULL,
	"tipe_file" text NOT NULL,
	"jenis" "jenis_berkas" NOT NULL,
	"ukuran_file" integer NOT NULL,
	"lebar" integer,
	"tinggi" integer,
	"teks_alt" text,
	"dibuat_pada" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "berkas_lokasi_file_unique" UNIQUE("lokasi_file")
);
--> statement-breakpoint
CREATE TABLE "karya" (
	"id" serial PRIMARY KEY NOT NULL,
	"judul" text NOT NULL,
	"kode" text NOT NULL,
	"ringkasan" text,
	"konsep" text,
	"kategori_id" integer,
	"peran" text,
	"catatan_proses" text,
	"tahun" integer,
	"status" "status_publikasi" DEFAULT 'draf' NOT NULL,
	"unggulan" boolean DEFAULT false NOT NULL,
	"urutan_tampil" integer DEFAULT 0 NOT NULL,
	"sampul_id" integer,
	"id_video_youtube" text,
	"diterbitkan_pada" timestamp with time zone,
	"dibuat_pada" timestamp with time zone DEFAULT now() NOT NULL,
	"diubah_pada" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "karya_kode_unique" UNIQUE("kode")
);
--> statement-breakpoint
CREATE TABLE "karya_berkas" (
	"karya_id" integer NOT NULL,
	"berkas_id" integer NOT NULL,
	"urutan" integer DEFAULT 0 NOT NULL,
	CONSTRAINT "karya_berkas_karya_id_berkas_id_pk" PRIMARY KEY("karya_id","berkas_id")
);
--> statement-breakpoint
CREATE TABLE "karya_teknologi" (
	"karya_id" integer NOT NULL,
	"teknologi_id" integer NOT NULL,
	"urutan" integer DEFAULT 0 NOT NULL,
	CONSTRAINT "karya_teknologi_karya_id_teknologi_id_pk" PRIMARY KEY("karya_id","teknologi_id")
);
--> statement-breakpoint
CREATE TABLE "kategori" (
	"id" serial PRIMARY KEY NOT NULL,
	"nama" text NOT NULL,
	"kode" text NOT NULL,
	"lingkup" "lingkup_kategori" NOT NULL,
	"keterangan" text,
	CONSTRAINT "kategori_kode_unique" UNIQUE("kode")
);
--> statement-breakpoint
CREATE TABLE "pengaturan_situs" (
	"id" serial PRIMARY KEY NOT NULL,
	"kunci" text NOT NULL,
	"nilai" text NOT NULL,
	"diubah_pada" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "pengaturan_situs_kunci_unique" UNIQUE("kunci")
);
--> statement-breakpoint
CREATE TABLE "pesan_kontak" (
	"id" serial PRIMARY KEY NOT NULL,
	"nama" text NOT NULL,
	"email" text NOT NULL,
	"subjek" text,
	"isi" text NOT NULL,
	"status" "status_pesan" DEFAULT 'baru' NOT NULL,
	"dikirim_pada" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "proyek" (
	"id" serial PRIMARY KEY NOT NULL,
	"judul" text NOT NULL,
	"kode" text NOT NULL,
	"ringkasan" text,
	"masalah" text,
	"peran" text,
	"proses" text,
	"implementasi" text,
	"hasil" text,
	"keterbatasan" text,
	"label_status" text,
	"tahun" integer,
	"status" "status_publikasi" DEFAULT 'draf' NOT NULL,
	"unggulan" boolean DEFAULT false NOT NULL,
	"urutan_tampil" integer DEFAULT 0 NOT NULL,
	"sampul_id" integer,
	"alamat_repo" text,
	"alamat_demo" text,
	"diterbitkan_pada" timestamp with time zone,
	"dibuat_pada" timestamp with time zone DEFAULT now() NOT NULL,
	"diubah_pada" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "proyek_kode_unique" UNIQUE("kode")
);
--> statement-breakpoint
CREATE TABLE "proyek_berkas" (
	"proyek_id" integer NOT NULL,
	"berkas_id" integer NOT NULL,
	"urutan" integer DEFAULT 0 NOT NULL,
	CONSTRAINT "proyek_berkas_proyek_id_berkas_id_pk" PRIMARY KEY("proyek_id","berkas_id")
);
--> statement-breakpoint
CREATE TABLE "proyek_kategori" (
	"proyek_id" integer NOT NULL,
	"kategori_id" integer NOT NULL,
	CONSTRAINT "proyek_kategori_proyek_id_kategori_id_pk" PRIMARY KEY("proyek_id","kategori_id")
);
--> statement-breakpoint
CREATE TABLE "proyek_teknologi" (
	"proyek_id" integer NOT NULL,
	"teknologi_id" integer NOT NULL,
	"urutan" integer DEFAULT 0 NOT NULL,
	CONSTRAINT "proyek_teknologi_proyek_id_teknologi_id_pk" PRIMARY KEY("proyek_id","teknologi_id")
);
--> statement-breakpoint
CREATE TABLE "teknologi" (
	"id" serial PRIMARY KEY NOT NULL,
	"nama" text NOT NULL,
	"kode" text NOT NULL,
	"tipe" text NOT NULL,
	"logo" text,
	CONSTRAINT "teknologi_kode_unique" UNIQUE("kode")
);
--> statement-breakpoint
ALTER TABLE "karya" ADD CONSTRAINT "karya_kategori_id_kategori_id_fk" FOREIGN KEY ("kategori_id") REFERENCES "public"."kategori"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "karya" ADD CONSTRAINT "karya_sampul_id_berkas_id_fk" FOREIGN KEY ("sampul_id") REFERENCES "public"."berkas"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "karya_berkas" ADD CONSTRAINT "karya_berkas_karya_id_karya_id_fk" FOREIGN KEY ("karya_id") REFERENCES "public"."karya"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "karya_berkas" ADD CONSTRAINT "karya_berkas_berkas_id_berkas_id_fk" FOREIGN KEY ("berkas_id") REFERENCES "public"."berkas"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "karya_teknologi" ADD CONSTRAINT "karya_teknologi_karya_id_karya_id_fk" FOREIGN KEY ("karya_id") REFERENCES "public"."karya"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "karya_teknologi" ADD CONSTRAINT "karya_teknologi_teknologi_id_teknologi_id_fk" FOREIGN KEY ("teknologi_id") REFERENCES "public"."teknologi"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "proyek" ADD CONSTRAINT "proyek_sampul_id_berkas_id_fk" FOREIGN KEY ("sampul_id") REFERENCES "public"."berkas"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "proyek_berkas" ADD CONSTRAINT "proyek_berkas_proyek_id_proyek_id_fk" FOREIGN KEY ("proyek_id") REFERENCES "public"."proyek"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "proyek_berkas" ADD CONSTRAINT "proyek_berkas_berkas_id_berkas_id_fk" FOREIGN KEY ("berkas_id") REFERENCES "public"."berkas"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "proyek_kategori" ADD CONSTRAINT "proyek_kategori_proyek_id_proyek_id_fk" FOREIGN KEY ("proyek_id") REFERENCES "public"."proyek"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "proyek_kategori" ADD CONSTRAINT "proyek_kategori_kategori_id_kategori_id_fk" FOREIGN KEY ("kategori_id") REFERENCES "public"."kategori"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "proyek_teknologi" ADD CONSTRAINT "proyek_teknologi_proyek_id_proyek_id_fk" FOREIGN KEY ("proyek_id") REFERENCES "public"."proyek"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "proyek_teknologi" ADD CONSTRAINT "proyek_teknologi_teknologi_id_teknologi_id_fk" FOREIGN KEY ("teknologi_id") REFERENCES "public"."teknologi"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "karya_status_urutan_idx" ON "karya" USING btree ("status","urutan_tampil");--> statement-breakpoint
CREATE INDEX "karya_berkas_berkas_idx" ON "karya_berkas" USING btree ("berkas_id");--> statement-breakpoint
CREATE INDEX "karya_teknologi_teknologi_idx" ON "karya_teknologi" USING btree ("teknologi_id");--> statement-breakpoint
CREATE INDEX "proyek_status_urutan_idx" ON "proyek" USING btree ("status","urutan_tampil");--> statement-breakpoint
CREATE INDEX "proyek_berkas_berkas_idx" ON "proyek_berkas" USING btree ("berkas_id");--> statement-breakpoint
CREATE INDEX "proyek_kategori_kategori_idx" ON "proyek_kategori" USING btree ("kategori_id");--> statement-breakpoint
CREATE INDEX "proyek_teknologi_teknologi_idx" ON "proyek_teknologi" USING btree ("teknologi_id");