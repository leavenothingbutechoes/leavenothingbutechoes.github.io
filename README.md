# LEAVE NOTHING BUT ECHOES — THE ANONYMOUS ERA
Paket lengkap website GitHub Pages. Ini menggantikan V3 The Echo Portal sebelumnya.

## Pemasangan
1. Simpan salinan repository lama.
2. Ekstrak ZIP. Upload **isi ZIP** ke root repository `leavenothingbutechoes.github.io`, bukan folder induknya.
3. Ganti file yang sama. Sertakan semua folder, khususnya `assets/motion`, `assets/fonts`, `account`, dan `.nojekyll`.
4. Tunggu GitHub Pages selesai deploy, lalu buka halaman utama dan tekan Ctrl+F5 untuk memuat ulang CSS.
5. Tidak perlu menjalankan SQL ulang atau membuat project Supabase baru.

## Perubahan visual
- Portal full-screen sinematik: Fallen Angel dalam visual katedral monokrom, layout poster konser asimetris, delapan menu vertikal dengan hover terdistorsi ringan.
- Video asli MP4, 1920 × 1080, 24 fps, 12 detik, tanpa audio, dikompresi sekitar 1.4 MB. Efek berasal dari gerakan kamera virtual dan lapisan kabut animasi pada artwork. Video memutar berulang; ada tombol pause/play. Poster tetap tampil jika autoplay diblokir. Preferensi reduced-motion atau data saver tidak mengunduh video. Pada tab tersembunyi video berhenti.
- Font lokal Echo Blackletter (Fraktur modifikasi dari Noto Sans Math) dan Barlow Condensed Bold Italic sebagai gaya Industrial Metal. Lisensi font disertakan. Tidak memakai font eksternal.
- Halaman The Band, Discography, Live & Tour, Merchandise, News, Gallery, Echo Nation, Account dan Ticketing Preview memiliki treatment editorial yang sesuai konten.
- Emblem Fallen Angel asli dan foto enam personel tetap sama; hanya latar atmosferik baru yang dibuat dari referensi emblem. Warna artwork album dan produk tetap sama.
- Tidak ada perubahan pada data lagu, jadwal, produk, berita, konfigurasi Supabase atau client autentikasi.

## Navigasi
`index.html` portal, `band.html`, `music.html`, `tour.html`, `shop/index.html`, `newsroom.html`, `news.html?article=...`, `gallery/index.html`, `echo-nation/index.html`, `account/index.html`.
`tickets/index.html` tetap merupakan ticketing preview, bukan tiket konser yang berlaku. Tautan lama seperti /#music, /#band, /#tour tetap dialihkan melalui portal.js. Link profil Suno dan Discord yang ada tidak berubah.

## Akun dan recovery
Project URL, publishable key, RLS, staff-role grants dan email templates tetap seperti paket V3.
- Site URL: https://leavenothingbutechoes.github.io/
- Redirect URLs: https://leavenothingbutechoes.github.io/account/index.html dan https://leavenothingbutechoes.github.io/account/reset.html
- Request reset password, buka link email di browser yang sama, set kata sandi baru, login lagi.
- Tidak ada UI enrollment MFA baru. Akun yang telah memasang autentikator tetap diverifikasi bila diperlukan.
- Jangan menyimpan secret key, service_role, token login atau SMTP password dalam repository.

## Smoke test setelah deploy
- Desktop: video homepage berjalan otomatis dan loop; klik Pause motion lalu Play motion.
- Mobile: menu terbaca, tidak melebar di luar layar, video berjalan bila perangkat mengizinkan. Jika diblokir, poster tetap terlihat.
- Cek semua delapan kategori, filter, link track, wishlist, galeri, dan tiket preview. Pastikan keenam foto personel sama.
- Coba login/test reset password menggunakan email sendiri.
- Paket telah diperiksa statis, file referensi lokal dan JS valid; simulasi client akun dan perilaku pemutar video lulus. Belum diuji langsung di browser deployment karena browser lokal tidak tersedia.
- Website adalah proyek musik dengan artwork karakter dan timeline kreatif. Tour/ticketing dan order merchandise masih preview. Tidak menerima pembayaran atau membuat tiket maupun pesanan sungguhan. Pilihan mailing tersimpan, layanan mailing belum terhubung.
