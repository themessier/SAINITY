# Panduan Firebase untuk SAINITY (tahap 1 dan 2)

Panduan ini untuk memasang aturan database, mencoba akun online, dan menayangkan ke GitHub Pages. Proyek Firebase yang dipakai: `sainity-8c2b3` (konfigurasinya ada di `js/firebase-config.js`).

## Langkah 1. Pasang aturan keamanan Firestore (wajib, sekali saja)

Database yang dibuat dalam mode *production* menolak semua penyimpanan sampai aturannya dipasang. Tanpa langkah ini, daftar akan gagal dengan pesan "Database menolak penyimpanan".

1. Buka [console.firebase.google.com](https://console.firebase.google.com) dan pilih proyek **sainity**.
2. Menu **Build > Firestore Database**, buka tab **Rules**.
3. Hapus seluruh isinya, lalu tempel isi berkas `firestore.rules`.
4. Klik **Publish**.

Artinya: pengguna yang sudah masuk hanya boleh membaca dan mengubah dokumennya sendiri. Semua jalur lain ditolak.

## Langkah 2. Cek Authentication

Menu **Build > Authentication > Sign-in method**: pastikan **Email/Password** berstatus *Enabled*.

## Langkah 3. Coba di komputer

1. Buka folder proyek di Visual Studio Code, klik kanan `index.html`, pilih **Open with Live Server**.
2. Buka **Masuk / Daftar**, tab **Daftar**. Isi nama pengguna (huruf kecil, angka, atau `_`, 3-20 karakter) dan kata sandi minimal 6 karakter.
3. Setelah masuk, selesaikan satu materi atau video agar XP bertambah.
4. Di Firebase Console, buka **Authentication > Users**. Akunmu muncul dengan email `namamu@sainity.app`. Buka juga **Firestore Database > Data**. Ada koleksi `users` berisi satu dokumen untukmu.
5. **Uji dua perangkat:** buka alamat yang sama di browser lain atau di HP, masuk dengan akun yang sama. XP harus sama.

## Langkah 4. Tayangkan di GitHub Pages

Ikuti bagian *Cara menayangkan di GitHub Pages* di `README.md`. Setelah tayang:

1. Di Firebase Console buka **Authentication > Settings > Authorized domains**, klik **Add domain**, lalu isi `NAMA-PENGGUNA.github.io`. Untuk masuk dengan email dan sandi biasanya tidak wajib, tetapi tidak ada ruginya.
2. Uji ulang daftar dan masuk dari alamat `github.io`, sebaiknya dari HP.

## Jika ada masalah

| Pesan atau gejala | Penyebab | Solusi |
| --- | --- | --- |
| "Database menolak penyimpanan" | Aturan Firestore belum dipasang | Ulangi Langkah 1 |
| "Metode Email/Password belum dinyalakan" | Sign-in method belum aktif | Ulangi Langkah 2 |
| "Nama pengguna ini sudah dipakai" | Nama sudah terdaftar | Pakai nama lain, atau masuk |
| "Nama pengguna atau kata sandi salah" | Salah ketik | Periksa huruf; nama pengguna tidak peka huruf besar-kecil |
| "Tidak dapat terhubung ke internet" | Jaringan terblokir atau offline | Coba jaringan lain (jaringan sekolah kadang memblokir Google) |
| Akun sudah ada di Authentication tetapi datanya kosong | Aturan belum dipasang saat daftar | Masuk saja lagi: datanya dibuat otomatis |
| Daftar atau masuk terasa lama (beberapa detik) | Jaringan lambat atau memblokir sebagian koneksi Google | Daftar menunggu database maksimal 4 detik lalu lanjut. Masuk dari perangkat baru memang menunggu database. Coba jaringan lain untuk membandingkan |
| Lupa kata sandi | Tidak ada fitur reset | Hapus akun lewat Firebase Console (Authentication > Users), lalu daftar ulang |
| Setelah mengunggah ke GitHub, tampilan rusak atau gambar hilang | Nama berkas beda huruf besar-kecil, atau `index.html` tidak di tingkat paling atas repositori | Periksa nama dan struktur folder |

## Yang belum dikerjakan

- **Tahap 3:** kelas nyata (guru membuat kelas, siswa bergabung, penugasan, laporan guru, peringkat) di database.
- **Tahap 4:** aturan keamanan untuk data kelas (saat ini hanya aturan untuk `users`).

Sampai tahap itu selesai, halaman Kelas, Peringkat, dan laporan guru masih memakai data contoh dan penyimpanan di browser.

## Catatan keamanan

- Isi `js/firebase-config.js` memang terlihat publik. Yang menjaga data adalah aturan di `firestore.rules`, jadi jangan lewatkan Langkah 1.
- Pengguna dapat mengubah datanya sendiri (misalnya XP) lewat DevTools, karena skor dihitung di browser. Hal ini normal untuk prototipe tanpa server sendiri.
- Gunakan nama panggilan, bukan nama lengkap, terutama untuk siswa.
