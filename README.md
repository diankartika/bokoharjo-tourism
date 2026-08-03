# Bokoharjo Digital Heritage Repository

Situs informasi & wisata untuk Kalurahan Bokoharjo (Prambanan, Sleman, DIY) —
rumah bagi Candi Prambanan, Istana Ratu Boko, dan Candi Banyunibo. Dibangun
sebagai bagian dari program KKN-PPM UGM 2026.

**Live:** https://bokoharjo-heritage.web.app

---

## Tech Stack

- **React 18 + TypeScript** — semua konten & tipe data type-safe (kalau ada
  terjemahan yang lupa diisi, `npm run build` akan gagal duluan sebelum
  ke-deploy, bukan ketauan belakangan pas user buka situs)
- **Vite** — build tool, bukan Next.js (artinya situs ini client-side
  rendered, lihat bagian [Keterbatasan](#keterbatasan-yang-perlu-diketahui)
  di bawah)
- **Tailwind CSS** — semua styling
- **Leaflet.js** — peta interaktif di section Kartografi Desa, dimuat dari
  CDN saat runtime (bukan npm package)
- **Firebase Hosting** — tempat situs ini di-deploy

---

## Menjalankan di Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`. Perubahan kode otomatis ke-refresh (hot reload).

## Build & Deploy

```bash
npm run build              # cek tipe TypeScript + build ke folder dist/
firebase deploy --only hosting
```

Kalau belum pernah setup Firebase CLI di device ini:
```bash
firebase login
firebase use --add         # hubungkan ke project Firebase kamu
```

---

## Struktur Folder

```
src/
├── App.tsx                 # komposer utama, urutan semua section
├── types/index.ts           # semua TypeScript interface/type
├── data/
│   ├── locales.ts           # SEMUA teks situs, 3 bahasa (ID/EN/JA)
│   ├── temples.ts           # data 3 candi (sejarah, koordinat, dll)
│   ├── gallery.ts           # data galeri foto
│   └── guidebooks.ts        # path ke 3 file PDF guidebook
├── components/               # 1 file per section/komponen UI
├── hooks/                    # custom React hooks (theme, leaflet, dll)
└── utils/
    └── getLocalizedText.ts  # helper ambil teks sesuai bahasa aktif

public/
├── images/
│   ├── temples/              # foto 3 candi (prambanan.jpg, dll)
│   ├── gallery/               # foto galeri (gallery-2.jpg s/d gallery-7.jpg)
│   └── sections/              # foto section Kehidupan Desa
├── guidebooks/                # 3 PDF (guidebook-id.pdf, -en.pdf, -ja.pdf)
├── robots.txt
└── sitemap.xml
```

---

## Cara Update Konten

### Ganti foto
Taruh file baru di folder `public/images/...` **dengan nama persis** yang
sudah dipakai (lihat struktur di atas) — kode sudah menunjuk ke nama-nama
itu, jadi tidak perlu edit file `.tsx`/`.ts` apa pun, tinggal timpa filenya.

Update juga teks kredit foto (`imageCredit` di `temples.ts`, `credit` di
`gallery.ts`) supaya sesuai siapa yang motret.

### Ganti/tambah PDF guidebook
Taruh 3 file di `public/guidebooks/` dengan nama:
`guidebook-id.pdf`, `guidebook-en.pdf`, `guidebook-ja.pdf`.

**Kompres dulu PDF-nya sebelum upload** (pakai iLovePDF/Smallpdf) — Firebase
Hosting gratis punya limit 360MB transfer/hari, jadi PDF besar (>10-15MB)
bisa cepat menghabiskan kuota itu kalau banyak yang download.

### Edit teks / terjemahan
Semua teks situs ada di **satu file**: `src/data/locales.ts`, dipisah per
bahasa (`id`, `en`, `ja`). TypeScript akan otomatis memberi tahu (lewat
error saat `npm run build`) kalau ada key yang hilang di salah satu bahasa.

### Tambah/edit info candi
Edit `src/data/temples.ts` — satu objek per candi, semua field
(`history`, `architecture`, `timeline`, `visitInfo`, dst) dalam 3 bahasa
sekaligus lewat tipe `MultiLangText`.

---

## Keterbatasan yang Perlu Diketahui

1. **Bukan SSR** — ini React CSR (client-side rendered) via Vite, bukan
   Next.js. Google modern bisa tetap meng-index situs ini (lihat
   `index.html` untuk meta tags, `robots.txt`, `sitemap.xml` yang sudah
   disiapkan), tapi prosesnya lebih lambat dibanding situs SSR, dan preview
   link di WhatsApp/social media kadang tidak sempurna. Migrasi ke Next.js
   memungkinkan di masa depan tanpa nulis ulang dari nol (semua
   `types/`, `data/`, dan sebagian besar `components/` portable).

2. **Google Places API kemungkinan tidak berfungsi di production** — fitur
   pencarian foto live dari Google (kalau diaktifkan lagi nanti) akan kena
   blokir CORS karena endpoint itu didesain untuk dipanggil dari server,
   bukan langsung dari browser. Perlu backend proxy kalau mau diaktifkan.

3. **Batas wilayah desa & jalur Sungai Opak di peta itu ilustrasi**, bukan
   data GIS survei resmi. Koordinat 3 candi (`lat`/`lng` di `temples.ts`)
   juga belum diverifikasi ulang ke sumber resmi.

4. **Beberapa detail sejarah** (nama peneliti, tanggal penemuan kembali
   situs) disederhanakan/dilembutkan di beberapa tempat karena tidak bisa
   diverifikasi saat pembuatan konten — cek ulang ke sumber akademis kalau
   mau dipakai untuk keperluan resmi/publikasi ilmiah.

---

## Kredit

Dikembangkan oleh Tim KKN-PPM Universitas Gadjah Mada, Periode 2, 2026,
sebagai bagian dari program pengabdian kepada masyarakat untuk mendukung
pelestarian, promosi digital, dan dokumentasi warisan budaya Kalurahan
Bokoharjo, Kapanewon Prambanan, Kabupaten Sleman, D.I. Yogyakarta.
