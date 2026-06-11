# Cara Memasang di GitHub Pages

1. Ekstrak berkas ZIP di komputer.
2. Buat repository GitHub baru, misalnya `sundial-lab-3d`.
3. Unggah seluruh isi folder hasil ekstraksi. Pastikan folder tersembunyi `.github` ikut terunggah.
4. Pastikan file `.github/workflows/deploy.yml` terlihat di repository.
5. Buka **Settings → Pages**.
6. Pada **Build and deployment → Source**, pilih **GitHub Actions**.
7. Buka tab **Actions** dan tunggu workflow berstatus hijau.
8. Alamat website akan muncul pada halaman deployment atau bagian GitHub Pages.

## Melalui Git di terminal

```bash
git init
git add .
git commit -m "Initial Sundial Lab 3D"
git branch -M main
git remote add origin https://github.com/NAMA-ANDA/NAMA-REPOSITORY.git
git push -u origin main
```

## Bila workflow gagal

- Pastikan branch bernama `main`.
- Pastikan `package-lock.json` ikut diunggah karena workflow menjalankan `npm ci`.
- Pastikan GitHub Pages memakai sumber **GitHub Actions**, bukan branch biasa.
- Buka log pada tab **Actions** untuk melihat tahap yang gagal.
