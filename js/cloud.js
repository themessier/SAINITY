/* ==========================================================
   cloud.js  -  Penghubung SAINITY dengan Firebase
   ----------------------------------------------------------
   Isi file ini:
   1. Menyalakan Firebase (Authentication dan Firestore)
   2. Daftar, masuk, keluar, dan hapus akun online
   3. Menyimpan dan menyinkronkan progres ke database (Firestore)
   4. Pesan error dalam bahasa Indonesia

   CARA KERJA SINGKAT
   - Pengguna masuk dengan NAMA PENGGUNA + KATA SANDI. Di belakang layar
     nama itu dijadikan email semu: desy -> desy@sainity.app.
     Jadi tidak perlu email asli dan tidak ada verifikasi email.
   - Seluruh data belajar satu pengguna disimpan sebagai satu dokumen
     di Firestore: users/<uid>.
   - localStorage tetap dipakai sebagai "salinan cepat" agar halaman
     langsung tampil. Setiap perubahan (simpan() di app.js) dikirim juga
     ke Firestore. Saat halaman dibuka, data yang lebih baru menang.

   Dimuat SETELAH app.js dan SEBELUM skrip halaman.
   Memakai: app.js (state, simpan, stateBaru, tulisStorage, dst).
   ========================================================== */

const DOMAIN_EMAIL = "@sainity.app";

let cloudAuth = null;   // layanan Authentication
let cloudDb = null;     // layanan Firestore

/* ---------- 1. Menyalakan Firebase ---------- */
(function nyalakanFirebase() {
  try {
    if (typeof firebase === "undefined" || typeof FIREBASE_CONFIG === "undefined") return;
    firebase.initializeApp(FIREBASE_CONFIG);
    cloudAuth = firebase.auth();
    cloudDb = firebase.firestore();
    try {
      // Memakai koneksi "long polling" yang lebih bisa lewat jaringan sekolah,
      // kantor, atau operator seluler. Tanpa ini, Firestore bisa menunggu
      // belasan detik dulu sebelum menyerah pada koneksi biasa.
      cloudDb.settings({ experimentalForceLongPolling: true, merge: true });
    } catch (e) { /* pengaturan opsional, boleh dilewati */ }
  } catch (e) {
    console.error("Firebase gagal dinyalakan:", e);
    cloudAuth = null;
    cloudDb = null;
  }
})();

function cloudSiap() {
  return cloudAuth !== null && cloudDb !== null;
}

/* ---------- 2. Nama pengguna, email semu, pesan error ---------- */

// Nama pengguna: huruf kecil, angka, garis bawah; 3 sampai 20 karakter
function bersihkanNama(nama) {
  return String(nama || "").trim().toLowerCase();
}

function periksaNama(nama) {
  if (!/^[a-z0-9_]{3,20}$/.test(nama)) {
    return "Nama pengguna 3-20 karakter: huruf (tanpa spasi), angka, atau garis bawah (_).";
  }
  return "";
}

function periksaSandi(sandi) {
  if (String(sandi).length < 6) return "Kata sandi minimal 6 karakter.";
  return "";
}

function emailDariNama(nama) {
  return nama + DOMAIN_EMAIL;
}

// Mengubah kode error Firebase menjadi kalimat yang mudah dipahami
function pesanError(e) {
  const kode = e && e.code ? e.code : "";
  const peta = {
    "auth/email-already-in-use": "Nama pengguna ini sudah dipakai. Pilih nama lain, atau masuk jika itu akunmu.",
    "auth/weak-password": "Kata sandi terlalu lemah. Pakai minimal 6 karakter.",
    "auth/invalid-email": "Nama pengguna tidak valid.",
    "auth/user-not-found": "Nama pengguna atau kata sandi salah.",
    "auth/wrong-password": "Nama pengguna atau kata sandi salah.",
    "auth/invalid-credential": "Nama pengguna atau kata sandi salah.",
    "auth/invalid-login-credentials": "Nama pengguna atau kata sandi salah.",
    "auth/too-many-requests": "Terlalu banyak percobaan. Tunggu beberapa menit lalu coba lagi.",
    "auth/network-request-failed": "Tidak dapat terhubung ke internet. Periksa koneksimu lalu coba lagi.",
    "auth/operation-not-allowed": "Metode Email/Password belum dinyalakan di Firebase (Authentication > Sign-in method).",
    "auth/requires-recent-login": "Demi keamanan, keluar lalu masuk lagi, kemudian ulangi.",
    "auth/user-disabled": "Akun ini dinonaktifkan.",
    "permission-denied": "Database menolak penyimpanan. Aturan Firestore belum dipasang atau belum benar (lihat firestore.rules).",
    "unavailable": "Database tidak dapat dijangkau. Periksa koneksi internetmu."
  };
  if (peta[kode]) return peta[kode];
  if (kode) return "Terjadi kesalahan (" + kode + "). Coba lagi.";
  return "Terjadi kesalahan. Coba lagi.";
}

/* ---------- 3. Dokumen pengguna di Firestore ---------- */

function dokumenUser(uid) {
  return cloudDb.collection("users").doc(uid);
}

// Seluruh state diubah menjadi satu teks JSON agar mudah disimpan
function bungkusState(s) {
  return { data: JSON.stringify(s), diperbarui: s.diperbarui || Date.now() };
}

function bacaDokumen(snap) {
  const isi = snap.data();
  let s = null;
  try { s = JSON.parse(isi.data); } catch (e) { s = null; }
  return s ? { state: s, diperbarui: isi.diperbarui || 0 } : null;
}

// Menyimpan state ke localStorage dan menjadikannya pengguna aktif
function aktifkanCache(s) {
  tulisStorage(kunciUser(s.akun.nama), JSON.stringify(s));
  tulisStorage(KUNCI_AKTIF, s.akun.nama);
  state = s;
}

/* ---------- 4. Daftar, masuk, keluar, hapus ---------- */

function cloudDaftar(nama, sandi, jenjang, peran) {
  if (!cloudSiap()) return Promise.reject({ code: "auth/network-request-failed" });
  let uid = null;
  return cloudAuth.createUserWithEmailAndPassword(emailDariNama(nama), sandi)
    .then(function (cred) {
      uid = cred.user.uid;
      const s = stateBaru(nama, jenjang, peran);
      s.akun.cloud = true;
      s.akun.uid = uid;
      s.diperbarui = Date.now();
      // Menunggu database paling lama 4 detik. Jika masih lambat, lanjut saja:
      // data awal tetap dikirim di latar, dan dicoba lagi saat halaman berikutnya dibuka.
      const kirim = dokumenUser(uid).set(bungkusState(s));
      kirim.catch(function (e) { console.warn("Data awal belum tersimpan:", pesanError(e)); });
      const batas = new Promise(function (selesai) { setTimeout(selesai, 4000); });
      return Promise.race([kirim, batas]).then(function () {
        aktifkanCache(s);
        return s;
      });
    })
    .catch(function (e) {
      // Akun terlanjur dibuat tetapi data awal gagal disimpan: keluarkan
      // agar pengguna bisa masuk lagi setelah masalahnya diperbaiki.
      if (uid) cloudAuth.signOut();
      throw e;
    });
}

function cloudMasuk(nama, sandi) {
  if (!cloudSiap()) return Promise.reject({ code: "auth/network-request-failed" });
  return cloudAuth.signInWithEmailAndPassword(emailDariNama(nama), sandi)
    .then(function (cred) {
      const uid = cred.user.uid;
      return dokumenUser(uid).get().then(function (snap) {
        let hasil = snap.exists ? bacaDokumen(snap) : null;
        let s;
        if (hasil) {
          s = hasil.state;
        } else {
          // Akun ada tetapi datanya belum ada (mis. gagal saat daftar): buat baru
          s = stateBaru(nama, "SMP/MTs", "siswa");
          s.diperbarui = Date.now();
        }
        s.akun.nama = nama;
        s.akun.cloud = true;
        s.akun.uid = uid;
        if (!hasil) return dokumenUser(uid).set(bungkusState(s)).then(function () { aktifkanCache(s); return s; });
        aktifkanCache(s);
        return s;
      });
    });
}

// Keluar: data tetap aman di database, hanya penanda masuk yang dihapus
function cloudKeluar() {
  return cloudDorong().catch(function () { /* abaikan */ }).then(function () {
    hapusStorage(KUNCI_AKTIF);
    return cloudAuth ? cloudAuth.signOut() : null;
  });
}

// Hapus akun online: butuh kata sandi lagi demi keamanan
function cloudHapusAkun(sandi) {
  const user = cloudAuth && cloudAuth.currentUser;
  if (!user || !state) return Promise.reject({ code: "auth/requires-recent-login" });
  const nama = state.akun.nama;
  const kredensial = firebase.auth.EmailAuthProvider.credential(emailDariNama(nama), sandi);
  return user.reauthenticateWithCredential(kredensial)
    .then(function () { return dokumenUser(user.uid).delete(); })
    .then(function () { return user.delete(); })
    .then(function () {
      hapusStorage(kunciUser(nama));
      hapusStorage(KUNCI_AKTIF);
    });
}

/* ---------- 5. Menyimpan dan menyinkronkan progres ---------- */

let pewaktuSimpan = null;

// Dipanggil oleh simpan() di app.js. Ditunda sebentar agar tidak mengirim
// berkali-kali saat banyak perubahan beruntun.
function cloudSimpan() {
  if (!cloudSiap() || !state || !state.akun.cloud) return;
  clearTimeout(pewaktuSimpan);
  pewaktuSimpan = setTimeout(function () {
    cloudDorong().catch(function (e) { console.warn("Simpan ke database tertunda:", pesanError(e)); });
  }, 400);
}

// Mengirim state sekarang ke Firestore (mengembalikan Promise)
function cloudDorong() {
  clearTimeout(pewaktuSimpan);
  if (!cloudSiap() || !state || !state.akun.cloud) return Promise.resolve();
  const user = cloudAuth.currentUser;
  if (!user || user.uid !== state.akun.uid) return Promise.resolve();
  return dokumenUser(user.uid).set(bungkusState(state));
}

// Dipanggil saat halaman dibuka: membandingkan data di perangkat dengan database
let sudahSinkron = false;

function cloudSinkron() {
  if (!cloudSiap() || !state || !state.akun.cloud) return;
  cloudAuth.onAuthStateChanged(function (user) {
    if (sudahSinkron) return;
    sudahSinkron = true;

    // Sesi login sudah habis atau milik akun lain: kembali ke halaman masuk
    if (!user || user.uid !== state.akun.uid) {
      hapusStorage(KUNCI_AKTIF);
      if (user) cloudAuth.signOut();
      if (window.location.pathname.indexOf("masuk.html") === -1) {
        window.location.replace("masuk.html");
      }
      return;
    }

    dokumenUser(user.uid).get().then(function (snap) {
      const lokal = state.diperbarui || 0;
      if (!snap.exists) { cloudDorong(); return; }
      const jauh = bacaDokumen(snap);
      if (!jauh) { cloudDorong(); return; }

      if (jauh.diperbarui > lokal) {
        // Database lebih baru (mis. belajar di perangkat lain): pakai itu
        const s = jauh.state;
        s.akun.cloud = true;
        s.akun.uid = user.uid;
        s.diperbarui = jauh.diperbarui;
        tulisStorage(kunciUser(s.akun.nama), JSON.stringify(s));
        tulisStorage(KUNCI_AKTIF, s.akun.nama);
        muatUlangSekali();
      } else if (lokal > jauh.diperbarui) {
        // Perangkat ini lebih baru (mis. tadi belajar tanpa internet): kirim
        cloudDorong().catch(function (e) { console.warn(pesanError(e)); });
      }
    }).catch(function (e) {
      console.warn("Sinkron belum berhasil:", pesanError(e));
    });
  });
}

// Memuat ulang halaman SATU kali agar tampilan memakai data terbaru
function muatUlangSekali() {
  let terakhir = 0;
  try { terakhir = Number(sessionStorage.getItem("sainity_muat_ulang") || 0); } catch (e) { terakhir = 0; }
  if (Date.now() - terakhir < 8000) return;
  try { sessionStorage.setItem("sainity_muat_ulang", String(Date.now())); } catch (e) { /* abaikan */ }
  window.location.reload();
}

// Saat tab ditutup atau pindah halaman, kirim perubahan terakhir
window.addEventListener("pagehide", function () {
  if (pewaktuSimpan) cloudDorong().catch(function () { /* abaikan */ });
});

document.addEventListener("DOMContentLoaded", cloudSinkron);
