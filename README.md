# TURARE · Prototipe Aplikasi Interaktif

Web app statis (HTML + CSS + JavaScript murni). Tidak perlu install atau build. Berisi 15 layar aplikasi TURARE yang bisa diklik.

## Isi folder
```
index.html              halaman utama
css/app.css             tampilan + animasi
js/app.js               logika & 15 layar
assets/                 logo, ikon aplikasi, favicon
fonts/                  font Poppins (lokal, tidak perlu internet)
manifest.webmanifest    agar bisa dipasang di HP ("Add to Home Screen")
sw.js                   service worker, bisa dibuka offline setelah kunjungan pertama
netlify.toml, vercel.json, .nojekyll   konfigurasi hosting
```

## Coba di komputer
Klik dua kali `index.html`, atau jalankan server lokal di folder ini:
```
python -m http.server 8000
```
lalu buka http://localhost:8000

## Deploy (pilih salah satu)
### Netlify Drop (paling mudah, sekitar 1 menit)
1. Ekstrak zip ini.
2. Buka https://app.netlify.com/drop
3. Seret folder `turare-app` ke halaman tersebut. Link langsung jadi, dan namanya bisa diganti di *Site settings*.

### Vercel
1. Buka https://vercel.com/new, lalu upload folder ini (atau jalankan `npx vercel` di dalam folder).
2. Framework preset: **Other**. Build command & output dikosongkan.

### GitHub Pages
1. Buat repository baru, lalu upload seluruh **isi** folder `turare-app` (index.html harus di root).
2. Settings, lalu Pages, lalu Branch `main` dan folder `/ (root)`, lalu Save.

## Pasang di HP
Buka link hasil deploy di Chrome/Safari, lalu pilih menu **Add to Home Screen** / **Tambahkan ke Layar Utama**. TURARE tampil layar penuh seperti aplikasi.

Catatan: semua data bersifat simulasi dan kembali ke awal setiap halaman dimuat ulang.
