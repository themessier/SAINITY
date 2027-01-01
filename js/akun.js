/* ==========================================================
   akun.js  -  Halaman MASUK / DAFTAR (masuk.html) dan PROFIL (profil.html)
   Akun online memakai Firebase (lihat cloud.js). Akun Demo tetap
   hanya di perangkat ini (localStorage) dan tidak perlu kata sandi.
   ========================================================== */

function tampilkanPesanAkun(id, teks) {
  const el = $(id);
  el.textContent = teks;
  el.hidden = false;
}

// Mengunci tombol saat menunggu jawaban dari internet
function kunciTombol(tombol, terkunci, teksAwal) {
  tombol.disabled = terkunci;
  tombol.textContent = terkunci ? "Mohon tunggu..." : teksAwal;
}

/* ---------- Halaman Masuk / Daftar ---------- */
function siapkanHalamanMasuk() {
  // Pengguna yang sudah masuk langsung dibawa ke profil
  if (state) {
    window.location.replace("profil.html");
    return;
  }
  siapkanTab("masuk");

  // Pesan bila sesi login habis dan pengguna dikembalikan ke halaman ini
  if (!cloudSiap()) {
    tampilkanPesanAkun("#pesan-masuk", "Layanan akun online belum dapat dimuat. Muat ulang halaman. Akun Demo tetap bisa dipakai.");
  }

  /* --- Masuk --- */
  $("#form-masuk").addEventListener("submit", function (e) {
    e.preventDefault();
    const tombol = $("#form-masuk button[type=submit]");
    const nama = bersihkanNama($("#masuk-nama").value);
    const sandi = $("#masuk-sandi").value;
    $("#pesan-masuk").hidden = true;
    if (!nama || !sandi) {
      tampilkanPesanAkun("#pesan-masuk", "Isi nama pengguna dan kata sandi.");
      return;
    }
    kunciTombol(tombol, true, "Masuk");
    cloudMasuk(nama, sandi).then(function () {
      window.location.href = "index.html";
    }).catch(function (err) {
      kunciTombol(tombol, false, "Masuk");
      tampilkanPesanAkun("#pesan-masuk", pesanError(err));
    });
  });

  /* --- Daftar --- */
  $("#form-daftar").addEventListener("submit", function (e) {
    e.preventDefault();
    const tombol = $("#form-daftar button[type=submit]");
    const nama = bersihkanNama($("#daftar-nama").value);
    const sandi = $("#daftar-sandi").value;
    const ulang = $("#daftar-sandi2").value;
    $("#pesan-daftar").hidden = true;

    const salah = periksaNama(nama) || periksaSandi(sandi) ||
      (sandi !== ulang ? "Kata sandi dan ulangannya tidak sama." : "");
    if (salah) {
      tampilkanPesanAkun("#pesan-daftar", salah);
      return;
    }
    const peran = $('input[name="peran"]:checked').value;
    kunciTombol(tombol, true, "Daftar");
    cloudDaftar(nama, sandi, $("#daftar-jenjang").value, peran).then(function () {
      window.location.href = "index.html";
    }).catch(function (err) {
      kunciTombol(tombol, false, "Daftar");
      tampilkanPesanAkun("#pesan-daftar", pesanError(err));
    });
  });

  /* --- Akun Demo (tetap lokal) --- */
  $("#tombol-demo").addEventListener("click", function () {
    buatAkunDemo();
    window.location.href = "index.html";
  });
}

/* ---------- Halaman Profil ---------- */
function siapkanHalamanProfil() {
  if (!state) {
    $("#profil-tamu").innerHTML = htmlPerluMasuk("Masuk untuk melihat dan mengubah profilmu.");
    return;
  }
  const online = !!state.akun.cloud;
  $("#profil-isi").hidden = false;
  const lv = infoLevel(state.xp);
  $("#profil-avatar").textContent = state.akun.nama.charAt(0).toUpperCase();
  $("#profil-nama").textContent = state.akun.nama;
  $("#profil-level").textContent = "Level " + lv.level + " · " + lv.gelar + " · " + formatAngka(state.xp) + " XP";
  $("#profil-jenis").textContent = online
    ? "Akun online: progresmu tersimpan di database dan bisa dibuka dari perangkat lain."
    : "Akun Demo: data hanya ada di perangkat ini. Daftar akun online agar tersimpan permanen.";
  $("#profil-jenjang").value = state.akun.jenjang;
  $("#profil-peran").value = state.akun.peran;
  $("#profil-peringkat").checked = state.akun.tampilPeringkat;

  $("#form-profil").addEventListener("submit", function (e) {
    e.preventDefault();
    state.akun.jenjang = $("#profil-jenjang").value;
    state.akun.peran = $("#profil-peran").value;
    state.akun.tampilPeringkat = $("#profil-peringkat").checked;
    simpan();
    const el = $("#pesan-profil");
    el.textContent = online ? "Perubahan tersimpan dan sedang dikirim ke database." : "Perubahan tersimpan.";
    el.hidden = false;
  });

  $("#tombol-keluar").addEventListener("click", function () {
    if (online) {
      cloudKeluar().then(function () { window.location.href = "index.html"; });
    } else {
      keluarAkun();
      window.location.href = "index.html";
    }
  });

  $("#tombol-reset").addEventListener("click", function () {
    if (!window.confirm("Reset progres? Seluruh XP, badge, dan riwayat belajarmu akan dihapus.")) return;
    const baru = stateBaru(state.akun.nama, state.akun.jenjang, state.akun.peran);
    baru.akun.tampilPeringkat = state.akun.tampilPeringkat;
    if (online) {
      baru.akun.cloud = true;
      baru.akun.uid = state.akun.uid;
    }
    state = baru;
    simpan();
    const selesai = function () { window.location.href = "index.html"; };
    if (online) cloudDorong().then(selesai, selesai); else selesai();
  });

  $("#tombol-hapus").addEventListener("click", function () {
    if (!window.confirm("Hapus akun ini beserta seluruh progresnya? Tindakan ini tidak dapat dibatalkan.")) return;
    if (!online) {
      hapusAkunAktif();
      window.location.href = "index.html";
      return;
    }
    const sandi = window.prompt("Masukkan kata sandimu untuk memastikan penghapusan akun:");
    if (!sandi) return;
    cloudHapusAkun(sandi).then(function () {
      window.location.href = "index.html";
    }).catch(function (err) {
      window.alert(pesanError(err));
    });
  });
}

document.addEventListener("DOMContentLoaded", function () {
  if ($("#form-masuk")) siapkanHalamanMasuk();
  if ($("#form-profil")) siapkanHalamanProfil();
});
