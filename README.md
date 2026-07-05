# Undangan.id — SaaS Undangan Digital (Starter Project)

Starter full-stack untuk SaaS undangan digital: Next.js 14 (App Router) + Prisma + PostgreSQL + NextAuth. Sudah dirancang supaya gampang di-hosting (Vercel untuk app, Supabase/Neon/Railway untuk database — semuanya ada tier gratis, **tidak butuh VPS**).

## Fitur yang sudah ada
**Inti**
- Auth (register/login), CRUD undangan dengan slug custom (`domain.com/to-indah-partner`)
- Tema dengan mini-preview visual, bisa difilter kategori
- RSVP publik + wall of wishes (ucapan tamu tampil otomatis)

**Tema budaya & agama**
- 11 preset tema: 3 umum, 5 adat (Jawa, Sunda, Batak, Minang, Bali), 3 agama (Islami, Kristiani, Hindu)
- Tiap tema punya palet warna, font, ornamen, dan greeting khas sendiri — lihat `src/components/themes/themeStyles.ts`
- Field `ethnicGroup` & `religion` di form create untuk pencatatan (rekomendasi tema masih manual oleh user, belum auto-suggest)

**Interaksi & personalisasi**
- Opening screen "tap untuk buka" dengan nama tamu personal (`?to=Nama` di link)
- Musik latar dengan tombol mengambang
- Animasi scroll-reveal di tiap section
- Rangkaian acara multi-waktu/lokasi (Siraman, Akad, Resepsi, dst)
- Tombol "Simpan ke Kalender" (Google Calendar + file .ics untuk Apple/Outlook)
- Live streaming embed (YouTube otomatis, Zoom/lainnya jadi link)
- Amplop digital — tampilkan rekening/e-wallet dengan tombol salin (belum payment gateway asli)
- Undangan privat dengan kode akses

**Untuk pemilik undangan**
- Generator link personal per tamu + kirim langsung ke WhatsApp
- Halaman statistik: jumlah dilihat, breakdown hadir/tidak/ragu, jumlah check-in
- Export daftar tamu ke CSV (buka mulus di Excel)
- QR code + halaman check-in tamu untuk panitia di hari-H
- Open Graph metadata otomatis (preview cantik saat link di-share ke WhatsApp)

## Yang masih perlu dilengkapi
1. **DompetX**: masih placeholder (lihat catatan di file webhook). Kirim dokumentasi API-nya kapan-kapan kalau mau lanjut ke fitur ini.
2. **Upload gambar** (galeri): perlu setup akun Cloudinary/S3, lalu tambah komponen upload di frontend yang kirim URL hasilnya ke `/api/gallery`.
3. **Custom domain per user**: field sudah ada di schema, implementasi butuh Vercel Domains API.
4. **QR scan kamera**: halaman check-in saat ini pencarian manual by nama. Untuk scan kamera sungguhan, tambah library seperti `html5-qrcode` di halaman check-in.
5. **Auto-suggest tema** berdasarkan `ethnicGroup`/`religion` yang dipilih user — saat ini user pilih tema secara manual sendiri.

## Cara menjalankan di lokal
```bash
npm install
cp .env.example .env      # isi DATABASE_URL dan secret lainnya
npx prisma migrate dev --name init
npx tsx prisma/seed.ts    # isi data tema contoh
npm run dev
```

## Cara hosting (paling praktis, tanpa VPS)
1. **Database**: buat project gratis di [Neon](https://neon.tech) atau [Supabase](https://supabase.com), copy connection string ke `DATABASE_URL`.
2. **App**: push project ini ke GitHub, import ke [Vercel](https://vercel.com), tambahkan environment variables yang sama seperti `.env`, deploy.
3. **Domain**: tambahkan domain kamu sendiri di setting Vercel.

## Struktur folder penting
```
prisma/schema.prisma            → semua model database
src/app/[slug]/page.tsx         → server page: fetch data + SEO metadata
src/components/InvitationView.tsx → perakit semua fitur halaman publik
src/app/dashboard/              → area setelah login (kelola undangan, statistik, check-in)
src/app/api/                    → semua endpoint backend
src/components/themes/          → konfigurasi visual tiap tema
```

## Roadmap lanjutan
- Integrasi DompetX (payment beneran)
- Upload foto galeri
- Auto-suggest tema dari adat/agama yang dipilih
- Multi-bahasa (ID/EN)
- White-label untuk vendor WO (subdomain per vendor)

