# LEAVE NOTHING BUT ECHOES — V5 EXTREME GOTHIC
Paket lengkap website untuk GitHub Pages, menggantikan V4 Anonymous Era.

## Pemasangan
1. Backup repository lama.
2. Ekstrak ZIP. Upload **isi ZIP** (bukan folder induknya) ke root repository `leavenothingbutechoes.github.io`, ganti file yang sama. Sertakan folder assets, account, gallery, shop, tickets, dan file .nojekyll.
3. Tunggu GitHub Pages selesai deploy, buka halaman utama dan tekan Ctrl+F5.
4. Tidak perlu menjalankan SQL ulang ataupun mengganti project Supabase.
5. File V4 motion.js dan assets/motion/ boleh dihapus karena sudah tidak dipakai.

## Visual baru
- Portal statis, kolase poster asimetris hitam-putih, masthead Blackletter besar, semua kategori menggunakan font lokal Echo Blackletter.
- Emblem utama Fallen Angel laki-laki berzirah dan enam poster tambahan: raven, crown of thorns, cathedral, eclipse, shield, shattered marble.
- Setiap poster terhubung ke kategori yang sesuai; artwork baru tersedia juga di galeri.
- Halaman internal memiliki dekorasi dan tipografi baru. Foto keenam personel, identitas rambut/tato/blur asli, album dan desain produk tetap dipertahankan.
- Tidak ada video background. Tidak memakai font eksternal.

## Navigasi, akun dan konten
Semua delapan kategori dan URL lama tetap berfungsi seperti sebelumnya. Profil Suno dan Discord tidak diubah. Konfigurasi Supabase, kode login, pemulihan password, data lagu, berita, produk, jadwal, dan logika preview tetap sama. Site URL dan Redirect URLs tidak berubah. Tidak perlu membuat akun Supabase baru.
- Jangan menyimpan secret key, service_role, token login atau password SMTP dalam repository.
- Ticketing dan merchandise tetap berupa preview nontransaksional, bukan tiket atau pesanan yang sah. Tidak ada sistem pembayaran.
- Timeline dan artwork adalah bagian dari proyek musik kreatif.

## Smoke test setelah deploy
Buka delapan kategori, periksa layout desktop/mobile, galeri dan unduhan poster. Test login dan reset password dengan email sendiri, serta wishlist/preview tiket. Paket dicek statis dan client akun disimulasikan; belum diuji di browser deployment.
