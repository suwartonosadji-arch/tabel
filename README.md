# TaBel Ummi Alfabet Semesta — Bootstrap 5

Landing page statis yang mengikuti referensi desain:
- Header dan navigasi
- Hero Play. Learn. Grow.
- Program dengan kartu putih pada latar mustard
- About + kartu informasi kegiatan
- Learning Philosophy dengan foto bulat bergantian
- Enrollment CTA teal dengan gelombang
- Story section dan footer mustard

## Teknologi
Bootstrap 5.3.3, HTML5, CSS3, JavaScript, Bootstrap Icons, Google Fonts Nunito.

## Gambar lokal
Letakkan foto di `assets/img/` dengan nama:
`hero-anak.jpg`, `program-ummi.jpg`, `program-alfabet.jpg`, `program-english.jpg`, `program-semesta.jpg`, `opening.jpg`, `filosofi-1.jpg`, `filosofi-2.jpg`, `filosofi-3.jpg`, `enrollment.jpg`, `story.jpg`, `story-1.jpg`, `story-2.jpg`.

Jika foto lokal belum tersedia, foto contoh online dipakai sebagai fallback. Sebaiknya ganti dengan foto kegiatan asli TaBel.

## Sebelum dipublikasikan
1. Ganti nomor WhatsApp `6281234567890` di `assets/js/main.js`.
2. Ganti foto contoh dengan foto asli TaBel.
3. Sesuaikan jadwal, biaya, alamat, email, dan deskripsi program.

## Upload ke GitHub Pages
1. Buat repository GitHub baru.
2. Ekstrak ZIP dan upload seluruh isi folder ke root repository.
3. Buka Settings → Pages.
4. Pilih Deploy from a branch, branch `main`, folder `/ (root)`, lalu Save.
5. Tunggu proses deploy. Website akan mendapat alamat `https://username.github.io/nama-repository/`.

Website ini statis, jadi bisa berjalan di GitHub Pages tanpa PHP atau database. Bootstrap, font, ikon, dan foto fallback membutuhkan internet.

## Bentuk foto organik
Bentuk foto tidak beraturan dibuat dengan CSS `border-radius` empat sudut horizontal dan vertikal. Atur variasi persentase pada bagian akhir `assets/css/style.css` untuk mengubah lekukan.

## Foto sudah dipasang
Foto dari arsip RAR sudah ditempatkan pada seluruh bagian website. Semua foto disimpan lokal di `assets/img/` dan nama filenya sudah sesuai dengan referensi di `index.html`.
