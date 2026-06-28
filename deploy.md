# Panduan Deploy Portofolio ke Vercel 🚀

Panduan ini menjelaskan langkah-langkah untuk mempublikasikan website portofolio Next.js Anda ke Vercel, baik menggunakan repositori GitHub Publik maupun Privat.

---

## Langkah 1: Persiapan dan Push Kode ke GitHub

Pastikan seluruh perubahan kode terakhir Anda (termasuk foto profil, pengaturan bahasa, dan penghapusan menu) sudah disimpan dan dikirim ke GitHub. Jalankan perintah berikut secara berurutan di terminal Anda:

1. **Simpan semua perubahan lokal (staging):**
   ```bash
   git add .
   ```

2. **Buat commit baru:**
   ```bash
   git commit -m "Update assets, language localizations, and layout adjustments"
   ```

3. **Kirim commit ke repositori GitHub (Push):**
   ```bash
   git push origin main
   ```
   *(Catatan: Ganti `main` dengan nama branch utama Anda jika menggunakan nama lain, misalnya `master`).*

---

## Langkah 2: Deploy ke Vercel

1. **Masuk ke Vercel:**
   * Buka browser dan pergi ke [vercel.com](https://vercel.com).
   * Pilih **Log In** dan masuk menggunakan akun **GitHub** Anda.

2. **Impor Proyek:**
   * Pada dashboard Vercel, klik tombol **"Add New..."** di sudut kanan atas, lalu pilih **"Project"**.
   * Anda akan melihat daftar repositori GitHub Anda. Cari repositori bernama **`portofolio`** (meskipun privat, repositori ini akan tetap muncul karena Anda login menggunakan akun GitHub).
   * Klik tombol **"Import"** di sebelah repositori tersebut.

3. **Konfigurasi Project & Deploy:**
   * Di bagian **Framework Preset**, Vercel akan otomatis mendeteksi **Next.js**. Biarkan pengaturan ini apa adanya.
   * Di bagian **Root Directory**, biarkan default `./` (karena proyek berada di folder utama).
   * (Opsional) Jika Anda memiliki Environment Variables di file `.env`, Anda bisa memasukkannya di bagian *Environment Variables*. Jika tidak ada, abaikan saja.
   * Klik tombol **"Deploy"** di bagian paling bawah.
   * Tunggu sekitar 1–2 menit hingga proses build selesai. Setelah selesai, website Anda akan langsung aktif secara publik!

---

## Langkah 3: Update Otomatis di Masa Depan (CI/CD)

Salah satu kelebihan utama menggunakan Vercel adalah adanya fitur **Continuous Integration & Deployment (CI/CD)** otomatis:

* Setiap kali Anda melakukan perubahan kode di VS Code di masa depan, Anda cukup melakukan perintah **Langkah 1** (`git add`, `git commit`, `git push`).
* Vercel akan mendeteksi commit baru tersebut di GitHub secara otomatis, lalu membangun (*re-build*) dan memperbarui website live Anda dalam hitungan detik tanpa perlu melakukan konfigurasi ulang di website Vercel!

---

*Selamat mencoba! Jika Anda mengalami error atau kendala saat proses deploy, silakan tanyakan kepada saya.*

---

## Bonus: Edit dari HP Tanpa Laptop 📱

Setelah website di-deploy ke Vercel, Anda **bisa mengedit konten portofolio langsung dari HP** menggunakan browser — tanpa perlu install apapun. Caranya memanfaatkan fitur **GitHub.dev**, yaitu VS Code versi web yang langsung bisa diakses dari browser HP.

### Cara Edit dari HP

1. **Buka repositori GitHub** portofolio Anda di browser HP (Chrome/Safari):
   ```
   https://github.com/username/portofolio
   ```

2. **Ganti `.com` menjadi `.dev`** di URL-nya:
   ```
   https://github.dev/username/portofolio
   ```
   Ini akan membuka editor VS Code langsung di browser, tanpa perlu install apapun.

3. **Edit file yang diinginkan**, misalnya:
   - `src/data/mockData.ts` → ubah deskripsi proyek, tambah/hapus tag, ganti gambar, dll.
   - `src/components/Hero.tsx` → ubah teks di halaman utama.

4. **Simpan & Commit perubahan:**
   * Setelah selesai edit, buka panel **Source Control** (ikon cabang di sidebar kiri).
   * Tulis pesan commit, lalu klik **Commit & Push**.

5. **Vercel otomatis re-deploy** dalam ~1–2 menit. Website live Anda langsung terupdate!

### Yang Bisa & Tidak Bisa Dilakukan dari HP

| Bisa ✅ | Tidak Bisa ❌ |
|---|---|
| Edit teks, deskripsi proyek | Jalankan `npm run dev` (preview lokal) |
| Ubah tags, kategori, data | Install dependensi baru (`npm install`) |
| Ganti path gambar | Upload gambar baru (harus lewat laptop) |
| Commit & Push ke GitHub | Menjalankan build secara manual |

> **Tips:** Untuk mengganti gambar proyek dari HP, Anda perlu upload gambarnya terlebih dahulu ke folder `public/images/` di GitHub melalui browser (klik **Add file → Upload files** di halaman repositori GitHub), baru kemudian ubah path-nya di `mockData.ts`.

