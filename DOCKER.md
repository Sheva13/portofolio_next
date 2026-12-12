# Deploy dengan Docker di VPS

## 1. Persiapan di VPS

Clone repo ini di VPS, lalu buat file `.env` (jangan nama `.env.local`, file itu untuk pengembangan lokal):

```bash
cp .env.example .env   # .env.example sudah tidak memuat secret; isi nilainya di VPS
nano .env
```

Isi minimal:

- `POSTGRES_PASSWORD` — password database yang kuat
- `RESEND_API_KEY`, `RESEND_FROM`
- `CONTACT_TO_EMAIL`
- `TURNSTILE_SECRET_KEY` dan `NEXT_PUBLIC_TURNSTILE_SITE_KEY`
- `NEXT_PUBLIC_SITE_URL` — URL publik situs, mis. `https://portofolio.example.com` (dipakai untuk sitemap/robots)

Catatan: `NEXT_PUBLIC_*` dibaca saat **build**, jadi setiap kali nilainya berubah harus rebuild: `docker compose up -d --build`.

## 2. Jalankan

```bash
docker compose up -d --build
```

Bagian app otomatis menjalankan migrasi database (`migrate.mjs`) sebelum server start, dan restart sendiri bila mati (`restart: unless-stopped`). Situs akan ada di `http://<IP-VPS>:3000` sampai kamu pasang reverse proxy (Caddy/Nginx) + domain + HTTPS di depannya.

## 3. Seed konten (sekali, setelah pertama run)

Database di dalam container mulai dalam keadaan kosong. Isi kontennya dari host (mesinmu sendiri atau VPS) lewat port yang diteruskan khusus ke localhost (`127.0.0.1:5433`):

```bash
# dari folder repo (butuh Node + dependency terinstall, mis. setelah `npm ci`):
DATABASE_URL=postgresql://portofolio:<POSTGRES_PASSWORD>@localhost:5433/portofolio npm run db:seed
```

Kalau seed dijalankan dari luar VPS, buat tunnel SSH dulu: `ssh -L 5433:localhost:5433 user@<IP-VPS>`.

## 4. Update nanti

```bash
git pull
docker compose up -d --build
```

Migrasi otomatis berjalan saat container start. Ulangi langkah seed hanya bila konten di `scripts/seed.ts` / `src/data/` berubah (seed mengosongkan ulang tabel konten; akun admin dan pesan kontak tidak disentuh).
