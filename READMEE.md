==============================================================================
                                  SAINITY
                      Explore. Discover. Level Up.
==============================================================================

NAMA PROYEK : SAINITY - Website LMS Pembelajaran IPAS Berbasis Gamifikasi
VERSI       : 0.1 (prototipe awal)
TANGGAL     : 29 Desember 2026
PEMBUAT     : Desy Amanda H
              Program Studi Teknologi Pendidikan, FKIP,
              Universitas Muhammadiyah Bone
TEKNOLOGI   : HTML5, CSS, JavaScript (tanpa framework), Firebase
              (Authentication dan Firestore), GitHub Pages


------------------------------------------------------------------------------
1. DESKRIPSI
------------------------------------------------------------------------------
SAINITY adalah website pembelajaran IPAS dan sains untuk SD/MI, SMP/MTs,
dan SMA/MA. Siswa belajar lewat materi, video, simulasi, dan kuis, lalu
mengumpulkan XP, naik level, dan meraih badge. Guru dapat memiliki akun
dengan peran Guru.

Proyek ini dibuat untuk tugas kuliah berdasarkan laporan analisis dan
perancangan SAINITY (sitemap 32 halaman dan wireframe Beranda, Katalog
Materi, serta Halaman Belajar/Kuis). Versi 0.1 adalah prototipe: 14 halaman
dan 9 topik contoh (3 per jenjang).


------------------------------------------------------------------------------
2. CARA PENGGUNAAN
------------------------------------------------------------------------------
A. Menjalankan di komputer (Visual Studio Code)
   1. Ekstrak berkas ZIP proyek.
   2. Buka VS Code, pilih File > Open Folder, lalu pilih folder
      "sainity-firebase" (index.html harus langsung terlihat).
   3. Pasang ekstensi "Live Server" (Ritwick Dey) bila belum ada.
   4. Klik kanan index.html > Open with Live Server (atau klik "Go Live"
      di pojok kanan bawah). Browser terbuka di http://127.0.0.1:5500

B. Pertama kali memakai Firebase (sekali saja, oleh pembuat proyek)
   1. Firebase Console > Authentication > Sign-in method: aktifkan
      Email/Password.
   2. Firebase Console > Firestore Database > Rules: tempel isi berkas
      firestore.rules, lalu klik Publish.
   (Langkah rinci ada di PANDUAN_FIREBASE.md)

C. Memakai website
   1. Buka "Masuk / Daftar".
   2. Pilih "Daftar" untuk membuat akun online (nama pengguna, kata sandi
      minimal 6 karakter, jenjang, peran siswa atau guru).
      Atau klik "Coba Akun Demo" untuk langsung mencoba tanpa kata sandi.
   3. Buka "Katalog Materi", pilih topik, lalu ikuti empat langkah:
      Materi, Video, Simulasi, Kuis.
   4. XP, level, badge, dan progres terlihat di Beranda dan "Progres Saya".

D. Menayangkan di GitHub Pages
   1. Buat repositori Public di GitHub.
   2. Unggah ISI folder sainity-firebase (bukan folder-nya) agar index.html
      berada di tingkat paling atas repositori.
   3. Settings > Pages > Deploy from a branch > main > / (root) > Save.
   4. Tunggu 1-3 menit. Alamat web: https://NAMA-PENGGUNA.github.io/NAMA-REPO/


------------------------------------------------------------------------------
3. FITUR
------------------------------------------------------------------------------
SUDAH BERFUNGSI (versi 0.1)
  - Daftar, masuk, dan keluar dengan akun online (Firebase Authentication).
    Nama pengguna dijadikan email semu (nama@sainity.app), jadi tidak perlu
    email asli.
  - Progres tersimpan di database (Firestore) dan ikut terbawa ke perangkat
    lain.
  - Akun Demo (tanpa kata sandi, data hanya di perangkat itu).
  - Katalog dengan pencarian, filter, pengurutan, dan halaman.
  - Halaman belajar dengan empat tab: Materi, Video, Simulasi (PhET), Kuis.
  - Kuis pilihan ganda dengan petunjuk, pembahasan, dan pengatur waktu.
  - XP, 7 level, 14 badge, streak, misi harian, misi mingguan, dan tingkat
    penguasaan (Mulai, Berkembang, Mahir, Tuntas).
  - Profil: ubah jenjang dan peran, reset progres, hapus akun.
  - Tampilan responsif (ponsel, tablet, laptop).

MASIH BERUPA DATA CONTOH (belum memakai database)
  - Kelas, penugasan, dan laporan guru.
  - Papan peringkat (nama selain "Kamu" adalah data karangan).
  Direncanakan untuk versi berikutnya.


------------------------------------------------------------------------------
4. PEMECAHAN MASALAH
------------------------------------------------------------------------------
Pesan "Database menolak penyimpanan"
   Aturan Firestore belum dipasang. Ulangi langkah 2.B nomor 2.

Pesan "Metode Email/Password belum dinyalakan"
   Aktifkan Email/Password di Authentication > Sign-in method.

Pesan "Nama pengguna ini sudah dipakai"
   Pilih nama lain, atau masuk bila itu akunmu.

Pesan "Nama pengguna atau kata sandi salah"
   Periksa ketikan. Nama pengguna tidak peka huruf besar-kecil.

Pesan "Tidak dapat terhubung ke internet"
   Periksa koneksi. Jaringan sekolah atau kantor kadang memblokir layanan
   Google. Coba jaringan lain.

Daftar atau masuk terasa lama
   Biasanya karena jaringan lambat. Daftar menunggu database maksimal
   4 detik lalu lanjut.

Lupa kata sandi
   Belum ada fitur reset. Hapus akun lewat Firebase Console (Authentication
   > Users), lalu daftar ulang.

Halaman kosong atau tombol tidak berfungsi
   JavaScript harus aktif di browser. Buka lewat Live Server, jangan klik
   dua kali berkas. Tekan F12 > Console untuk melihat pesan error.

Gambar atau gaya tidak muncul setelah diunggah ke GitHub
   GitHub membedakan huruf besar dan kecil pada nama berkas. Pastikan
   index.html berada di tingkat paling atas repositori, lalu muat ulang
   dengan Ctrl+F5 setelah beberapa menit.

Video tidak tampil
   Berkas video MP4 belum disertakan. Letakkan di folder assets/video
   dengan nama seperti di js/data.js (lihat assets/video/README.txt).

Simulasi tidak terbuka
   Simulasi PhET membutuhkan internet dan dibuka di tab baru.


------------------------------------------------------------------------------
5. INFORMASI KONTAK
------------------------------------------------------------------------------
Pembuat : Daisy
Kampus  : Universitas Muhammadiyah Bone, Program Studi Teknologi Pendidikan
Email   : vvd9975@gmail.com
GitHub  : https://github.com/serenabaddie


------------------------------------------------------------------------------
6. KONTRIBUSI
------------------------------------------------------------------------------
Proyek ini dibuat untuk keperluan belajar.

------------------------------------------------------------------------------
7. LISENSI
------------------------------------------------------------------------------
Status: BELUM DITETAPKAN. Selama belum ada berkas LICENSE, hak cipta kode dan isi proyek tetap
dipegang pembuat (Desy Amanda H) dan orang lain belum otomatis boleh
memakainya ulang. Komponen pihak ketiga yang ikut mengikuti lisensinya masing-masing:
  - Firebase JavaScript SDK (folder js/vendor): Apache License 2.0.
  - Simulasi PhET Interactive Simulations, University of Colorado Boulder
    (https://phet.colorado.edu): hanya ditautkan, mengikuti ketentuan
    lisensi PhET.


------------------------------------------------------------------------------
8. CATATAN
------------------------------------------------------------------------------
  - Versi 0.1 adalah prototipe untuk tugas kuliah, bukan sistem ujian.
  - Skor dan XP dihitung di browser. Kunci jawaban kuis ada di js/data.js,
    sehingga dapat dilihat dan diubah pengguna yang paham DevTools.
  - Siapa pun dapat memilih peran Guru saat mendaftar (belum ada verifikasi).
  - Belajar di dua perangkat bersamaan dapat membuat sebagian progres
    tertimpa (data yang disimpan terakhir yang dipakai).
  - Isi kuis dan materi sebaiknya ditinjau guru bidang studi sebelum
    dipakai sungguhan. Tautan simulasi PhET belum diuji satu per satu.
  - Nama pada papan peringkat dan data kelas contoh adalah fiktif.
  - Rencana versi berikutnya: kelas, penugasan, laporan guru, dan peringkat
    memakai database, serta aturan keamanan untuk data kelas.

Terakhir diperbarui: 29 Desember 2026
