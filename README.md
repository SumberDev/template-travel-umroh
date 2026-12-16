# Rihlah Umroh: Template Website dan Panel Admin Travel Umroh

Template website travel umroh untuk calon jamaah (landing page) dan panel admin untuk pemilik dan staf (dashboard), berbasis **React 19**, **Vite**, **React Router**, **Tailwind CSS v4**, dan **Three.js**.
Seluruhnya statis (Single Page Application): tidak butuh server backend maupun database. Semua data di dalam template adalah **data contoh (dummy)** yang bisa Anda ganti dengan data dari API Anda sendiri. Nama usaha, alamat, dan nomor telepon di dalamnya fiktif.

Isi template:

- **Website untuk pelanggan** (`/`): hero bertipografi besar dengan koper kabin 3D kecil (dimuat setelah halaman siap, berhenti saat tidak terlihat), daftar janji dengan foto, tabel tarif paket dengan pilihan tipe kamar, jadwal keberangkatan di atas latar lava metaball, ulasan jamaah, tanya jawab, lokasi dengan peta sederhana, dan form reservasi dengan validasi.
- **Panel admin**: halaman masuk, daftar, dan lupa kata sandi (tampilan saja), beranda berisi denah kursi interaktif dan grafik, serta lima halaman manajemen: Paket Umroh, Data Jamaah, Jadwal Keberangkatan, Cicilan dan Pembayaran, Dokumen dan Visa (cari, urut, filter, paginasi, form di modal, konfirmasi hapus).
- Mode **terang / gelap / ikuti sistem**, tersimpan di browser tanpa kedipan saat halaman dibuka.
- Dua bahasa: **Indonesia** (bawaan) dan **Inggris**.
- Format Rupiah dan tanggal Indonesia.
- Font dan ikon tersimpan lokal (tanpa CDN), Content Security Policy ketat.
- Foto contoh dari Pixabay (lihat `static/photos/CREDITS.txt`). Ganti dengan foto usaha Anda sendiri.

## Kebutuhan

- Node.js **20.19 atau lebih baru** (disarankan versi LTS terbaru) dan npm.

## Memulai

```bash
npm ci            # pasang dependency persis sesuai package-lock.json
npm run dev       # jalankan server pengembangan, alamatnya tampil di terminal (port 5173)
```

Perintah lain:

| Perintah | Kegunaan |
| --- | --- |
| `npm run build` | Membuat situs statis siap unggah di folder `build/` |
| `npm run preview` | Mencoba hasil build secara lokal |

## Struktur singkat

```
index.html                  kerangka HTML + Content Security Policy
src/app.css                 warna, font, radius (token desain)
src/main.jsx                titik masuk React
src/App.jsx                 daftar rute (React Router)
src/lib/i18n/id.json        teks Bahasa Indonesia
src/lib/i18n/en.json        teks Bahasa Inggris
src/lib/components/         Button, Card, Badge, Stat, Input, Select, Modal, DataTable, dll.
src/lib/charts/             grafik SVG buatan sendiri (area, batang, donat, gauge, corong)
src/lib/layout/             sidebar, navbar, breadcrumb, tombol tema & bahasa
src/lib/three/scenes/       adegan 3D koper pada landing page
src/lib/data/dummy.js       data contoh (paket, grup keberangkatan, jamaah, kursi)
src/lib/config/nav.js       menu sidebar
src/routes/                 halaman (Landing, landing/ bagian-bagiannya, auth/, dashboard/)
static/                     file statis (favicon, skrip tema)
```

## Kustomisasi

### Warna

Semua warna ada di `src/app.css`:

- `--color-primary-50` sampai `950` (emas) dan `--color-accent-50` sampai `950` (terakota) di blok `@theme`: skala warna utama dan aksen (format `oklch`).
- `--c1` sampai `--c5` di `:root` dan `.dark`: palet grafik.
- Blok `:root` (mode terang) dan `.dark` (mode gelap): warna latar, permukaan, garis, teks, dan warna utama yang dipakai komponen.

Komponen memakai kelas seperti `bg-surface`, `text-fg`, `text-muted`, `bg-primary`, sehingga mengganti token cukup untuk mengubah seluruh tampilan, termasuk mode gelap.

### Font

Font bawaan: Crimson Pro (judul) dan Schibsted Grotesk (teks), dipasang dari paket `@fontsource-variable/*` dan diimpor di `src/app.css`. Untuk mengganti, pasang font lain
(`npm i -E @fontsource-variable/nama-font`), ganti baris `@import`, lalu ubah `--font-sans` / `--font-display`.

### Bahasa & teks

Semua teks antarmuka ada di `src/lib/i18n/id.json` dan `en.json` (struktur kuncinya harus sama). Di komponen, teks dipanggil dengan
`t('kunci.bertitik')` dari `src/lib/i18n/index.js`. Bahasa bawaan diatur oleh `DEFAULT_LOCALE` di file yang sama.

### Menu & halaman

- Tambah halaman dasbor: buat komponen baru di `src/routes/dashboard/NamaHalaman.jsx`, lalu daftarkan di `src/App.jsx`
  dengan `<Route path="/dashboard/nama-halaman" element={<NamaHalaman />} />` (tulis path lengkap).
- Tambahkan ke menu di `src/lib/config/nav.js`, lalu tambahkan teks menunya di kedua file bahasa.
- Untuk link internal gunakan `link('/dashboard/nama-halaman')` dari `src/lib/utils/paths.js` bersama komponen `AppLink` atau `Button href`,
  agar tetap benar bila situs dipasang di sub-folder.

### Data

Data contoh dibuat oleh `src/lib/data/dummy.js`. Ganti dengan data dari API Anda (mis. `fetch` di dalam `useEffect`, atau pustaka pengambil data pilihan Anda).
Jika memanggil API di domain lain, tambahkan domain tersebut ke `connect-src` pada meta Content Security Policy di `index.html`.

### Visual 3D

Adegan 3D ada di `src/lib/three/scenes/suitcase.js` dan dipasang lewat komponen `ThreeCanvas`. Komponen ini memuat Three.js hanya setelah halaman siap,
membatasi resolusi, berhenti saat tidak terlihat, menghormati pengaturan "kurangi animasi", dan menampilkan gambar pengganti bila perangkat tidak mendukung WebGL.

## Build & deploy

```bash
npm run build
```

Isi folder `build/` bisa diunggah ke hosting statis apa pun (Nginx, Apache, Netlify, Vercel, Cloudflare Pages, GitHub Pages, dll.).

- Situs dipasang di **sub-folder** (mis. `domain-anda.com/aplikasi/`)? Build dengan `BASE_PATH=/aplikasi npm run build`.
- Setiap rute di `src/App.jsx` ikut dibuatkan `nama-halaman/index.html`. Untuk alamat lain, arahkan server ke `200.html` (salinan `index.html`) supaya React Router yang menanganinya.

Contoh Nginx:

```nginx
location / {
    try_files $uri $uri/ /200.html;
}
```

## Catatan keamanan

Template ini menyertakan Content Security Policy lewat meta tag di `index.html` (tanpa skrip inline). Jika Anda menambahkan skrip, font, gambar, atau API dari domain lain,
tambahkan domain tersebut ke direktif yang sesuai. Jangan menyimpan kunci API rahasia di kode frontend.
Saat `npm run dev`, meta CSP dilepas otomatis karena fitur muat ulang cepat React membutuhkan skrip inline; hasil build tetap memakai CSP.

## Lisensi

Lihat `LICENSE.txt`. Singkatnya: boleh dipakai untuk proyek pribadi maupun proyek klien, **tidak boleh** dijual ulang atau dibagikan ulang sebagai template.

© SumberDev
