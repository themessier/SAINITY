/* ==========================================================
   peringkat.js  -  Halaman PAPAN PERINGKAT (mingguan dan kelas)
   Catatan: tanpa server, nama lain hanyalah data contoh.
   ========================================================== */

function tabelPeringkat(daftar, judulXP) {
  const baris = daftar.map(function (s, i) {
    return '<tr class="' + (s.saya ? "baris-saya" : "") + '"><td>' + (i + 1) + "</td><td>" + aman(s.nama) + "</td><td>" + formatAngka(s.xp) + " XP</td></tr>";
  }).join("");
  return '<table class="tabel"><thead><tr><th>Peringkat</th><th>Nama</th><th>' + judulXP + "</th></tr></thead><tbody>" + baris + "</tbody></table>";
}

function isiMingguan() {
  const daftar = PERINGKAT_MINGGUAN.map(function (s) { return { nama: s.nama, xp: s.xp, saya: false }; });
  let catatan = "";
  if (state && state.akun.tampilPeringkat) {
    daftar.push({ nama: "Kamu", xp: xpMingguIni(), saya: true });
  } else if (state) {
    catatan = '<p class="teks-redup teks-kecil">Kamu disembunyikan dari peringkat. Ubah di <a href="profil.html">Pengaturan Profil</a>.</p>';
  } else {
    catatan = '<p class="teks-redup teks-kecil"><a href="masuk.html">Masuk</a> untuk melihat posisimu.</p>';
  }
  daftar.sort(function (a, b) { return b.xp - a.xp; });
  $("#isi-p-mingguan").innerHTML = tabelPeringkat(daftar, "XP minggu ini") + catatan;
}

function isiKelas() {
  const el = $("#isi-p-kelas");
  const p = peringkatKelas();
  if (!state) {
    el.innerHTML = htmlPerluMasuk("Masuk dan gabung ke kelas untuk melihat peringkat kelasmu.");
  } else if (!p) {
    el.innerHTML = '<p>Kamu belum bergabung ke kelas mana pun.</p><a class="tombol tombol-cyan" href="kelas.html">Gabung Kelas</a>';
  } else {
    el.innerHTML = '<p class="teks-redup">' + aman(p.kelas.nama) + " &middot; Guru: " + aman(p.kelas.guru) + " &middot; Berdasarkan total XP</p>" +
      tabelPeringkat(p.daftar, "Total XP");
  }
}

document.addEventListener("DOMContentLoaded", function () {
  isiMingguan();
  isiKelas();
  siapkanTab("mingguan");
});
