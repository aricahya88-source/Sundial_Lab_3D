# Sundial Lab 3D

Website pembelajaran dan simulasi 3D untuk lima jenis jam matahari:

1. Sundial Horizontal
2. Sundial Vertical
3. Sundial Equatorial
4. Sundial Polar
5. Sundial Analemmatic

Setiap jenis mempunyai tiga menu: **Materi**, **Cara Membuat**, dan **Simulasi**.

## Fitur

- Input lintang, bujur, UTC offset, tanggal, dan waktu.
- Tombol GPS menggunakan Browser Geolocation API.
- Posisi Matahari, azimut, ketinggian, deklinasi, waktu terbit/transit/terbenam.
- Perkiraan waktu matahari semu dan koreksi persamaan waktu.
- Model 3D interaktif dengan orbit, zoom, bayangan, garis jam, dan animasi waktu.
- Responsif untuk desktop, tablet, dan telepon seluler.
- Siap deploy ke GitHub Pages melalui `.github/workflows/deploy.yml`.

## Menjalankan secara lokal

Pastikan Node.js 22 atau yang lebih baru tersedia.

```bash
npm install
npm run dev
```

Buka alamat yang ditampilkan Vite, biasanya `http://localhost:5173`.

## Pemeriksaan dan build

```bash
npm run check
npm run build
npm run preview
```

Hasil build berada di folder `dist`.

## Deploy ke GitHub Pages

1. Buat repository GitHub baru.
2. Ekstrak ZIP dan unggah **seluruh isi folder proyek**, termasuk folder `.github`.
3. Pastikan branch utama bernama `main`.
4. Buka **Settings → Pages**.
5. Pada bagian **Build and deployment**, pilih **GitHub Actions**.
6. Push perubahan ke branch `main`.
7. Buka tab **Actions** untuk memantau proses build dan deploy.

Konfigurasi Vite menggunakan `base: './'`, sehingga build dapat berjalan pada project page, user page, maupun custom domain tanpa perlu mengganti nama repository.

## Struktur penting

```text
.github/workflows/deploy.yml   Workflow GitHub Pages
src/data/sundials.ts           Materi lima sundial
src/lib/solar.ts               Posisi Matahari dan waktu matahari
src/components/sundials/       Model 3D masing-masing sundial
src/components/Simulator.tsx   Kontrol simulasi
```

## Catatan ilmiah

- Sistem koordinat 3D: X = timur, Y = atas, Z = utara.
- Azimut kompas: 0° utara, 90° timur, 180° selatan, 270° barat.
- Posisi Matahari dihitung menggunakan SunCalc.
- UTC offset harus disesuaikan dengan lokasi yang dipilih.
- Sundial membaca waktu matahari semu, bukan selalu waktu resmi.
- Model 3D ditujukan untuk pembelajaran dan prototipe. Konstruksi permanen tetap perlu pengukuran orientasi, kerataan, azimut dinding, dan kalibrasi lapangan.

## Teknologi

- React
- TypeScript
- Vite
- Three.js
- React Three Fiber
- Drei
- SunCalc
