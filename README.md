# LEAVE NOTHING BUT ECHOES — V3 / THE ECHO PORTAL

Paket lengkap website statis untuk GitHub Pages. Tema baru hitam-putih dengan The Fallen Angel sebagai emblem utama, navigasi portal kategori dan halaman terpisah.

## Cara update
1. Simpan salinan repository lama terlebih dahulu.
2. Ekstrak ZIP; upload isi ZIP ke root repository `leavenothingbutechoes.github.io`, bukan folder ZIP-nya. Ganti file yang namanya sama, termasuk folder dan subfolder. Pertahankan `.nojekyll`.
3. Tunggu deployment GitHub Pages selesai dan buka URL website. Tekan Ctrl+F5 jika aset lama masih terlihat.
4. Lihat REMOVE_OLD_FILES.txt untuk pembersihan opsional file lama yang tidak digunakan. Jangan hapus folder account, shop, tickets, gallery, echo-nation atau konfigurasi Supabase.

## Halaman
- `index.html` — The Echo Portal
- `band.html` — enam co-founder, foto grup anonymous era, detail/crop keenam personel dari foto yang sama
- `music.html` — diskografi, tracklist, pencarian, favorit, link profil Suno
- `tour.html` — jadwal konsep dan filter; `tickets/index.html` — Ticketing Preview
- `shop/index.html` — koleksi merchandise, wishlist dan order preview
- `newsroom.html` — arsip berita; `news.html?article=...` — artikel
- `gallery/index.html` — foto grup, enam detail profil, artwork dan desain merchandise
- `echo-nation/index.html` — komunitas
- `account/index.html` — email login, signup, recovery, profile, saved items
- `account/reset.html` — password recovery; `account/staff.html` — redirect ke akun biasa

URL lama seperti `/#music`, `/#band`, `/#tour` dialihkan ke halaman yang sesuai. Link Suno dan Discord yang sudah ada dipertahankan. Artwork cover album dan produk tidak diubah; tema UI monokrom tidak memerlukan recolor produk.

## Akun
Konfigurasi dan client Supabase identik dengan paket sebelumnya. Tidak perlu membuat project baru atau menjalankan SQL ulang. Tidak ada perubahan pada database, RLS, staff-role grants atau email templates.
- Site URL: https://leavenothingbutechoes.github.io/
- Redirect URLs: https://leavenothingbutechoes.github.io/account/index.html dan https://leavenothingbutechoes.github.io/account/reset.html
- Email provider dan konfirmasi email tetap aktif.
- UI staff dan pendaftaran MFA baru disederhanakan. Akun yang telah memasang autentikator tetap menjalani verifikasi ketika diperlukan; tidak ada bypass.
- Jangan menyimpan service_role, secret key, token login atau SMTP password dalam repository.
- Reset password: request reset dari halaman akun, buka link email di browser yang sama, masukkan kata sandi baru, login kembali.

## Pengujian
Pemeriksaan statis HTML, referensi lokal, syntax JavaScript, parsing JSON, dan tes simulasi client akun lulus. Enam crop menggunakan foto asli yang disetujui, bukan enam pemotretan baru. Browser visual end-to-end dan email reset live belum dijalankan dari workspace ini; lakukan smoke test di deployment.

## Batas fungsi
Situs merupakan proyek musik dengan artwork karakter dan timeline kreatif. Jadwal konser, ticketing dan order merchandise masih preview; tidak menerima pembayaran maupun membuat tiket/admission atau pesanan sungguhan. Untuk peluncuran merchandise sungguhan, hubungkan proses penjualan dan pembayaran yang sah bersama wali/penanggung jawab yang berwenang. Pilihan mailing tersimpan sebagai preferensi, layanan email mailing belum terhubung.
