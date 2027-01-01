/* ==========================================================
   beranda.js  -  Mengisi bagian dinamis halaman BERANDA
   Memakai: data.js dan app.js (harus dimuat lebih dulu).
   ========================================================== */

// Satu kartu topik kecil untuk bagian "Topik Populer"
function kartuPopuler(t) {
  return '<a class="kartu kartu-mini" href="' + urlTopik(t.id) + '">' +
    '<img src="' + t.gambar + '" alt="" width="400" height="225" loading="lazy">' +
    "<h3>" + t.judul + "</h3>" +
    '<div class="baris-label"><span class="label label-' + kelasJenjang(t.jenjang) + '">' + t.jenjang + "</span></div>" +
    '<div class="kartu-mini-bawah"><span class="xp">+' + XP.tuntas + ' XP</span><span class="lihat">Lihat &rsaquo;</span></div>' +
    "</a>";
}

function isiTopikPopuler() {
  const populer = TOPIK.filter(function (t) { return t.populer; });
  $("#topik-populer").innerHTML = populer.map(kartuPopuler).join("");
}

// Kartu "Lanjutkan Belajar": topik terakhir yang dibuka
function isiLanjut() {
  const el = $("#isi-lanjut");
  const t = state.terakhir ? cariTopik(state.terakhir) : null;
  if (!t) {
    el.innerHTML = "<p>Kamu belum memulai topik apa pun. Pilih topik pertamamu di katalog.</p>" +
      '<a class="tombol tombol-cyan" href="katalog.html">Buka Katalog</a>';
    return;
  }
  const berikut = langkahBerikut(t.id);
  const persen = persenTopik(t.id);
  el.innerHTML =
    '<div class="lanjut">' +
    '<img class="lanjut-gambar" src="' + t.gambar + '" alt="" width="400" height="225">' +
    '<div class="lanjut-info"><h3>' + t.judul + "</h3>" +
    '<p class="teks-redup">' + berikut.teks + " &middot; " + t.jenjang + "</p>" +
    htmlBar(persen) +
    '<p class="teks-kecil teks-redup">' + persen + "% selesai</p>" +
    '<a class="tombol tombol-cyan" href="' + urlBelajar(t.id, berikut.kunci) + '">Lanjutkan</a>' +
    "</div></div>";
}

// Kartu "Statistik Saya": level, XP, streak, badge, topik dicoba
function isiStatistik() {
  const lv = infoLevel(state.xp);
  let keterangan;
  if (lv.berikut) {
    keterangan = formatAngka(state.xp) + " / " + formatAngka(lv.berikut.xp) + " XP menuju Level " + lv.berikut.level;
  } else {
    keterangan = formatAngka(state.xp) + " XP - level tertinggi tercapai";
  }
  $("#isi-statistik").innerHTML =
    '<p class="stat-level">Level ' + lv.level + " &middot; " + lv.gelar + "</p>" +
    htmlBar(lv.persen, "bar-tebal") +
    '<p class="teks-kecil teks-redup">' + keterangan + "</p>" +
    '<div class="stat-angka">' +
    "<div><strong>" + state.streak + "</strong><span>hari streak</span></div>" +
    "<div><strong>" + state.badge.length + "</strong><span>badge</span></div>" +
    "<div><strong>" + Object.keys(state.topik).length + "</strong><span>topik dicoba</span></div>" +
    "</div>";
}

// Kartu "Misi Hari Ini": tiga misi harian dengan kotak centang
function isiMisiMini() {
  const h = harianHariIni();
  const daftar = [
    { teks: "Tonton 1 video", selesai: h.video },
    { teks: "Coba 1 simulasi", selesai: h.simulasi },
    { teks: "Selesaikan 1 kuis", selesai: h.kuis }
  ];
  const li = daftar.map(function (m) {
    return '<li><span class="centang ' + (m.selesai ? "selesai" : "") + '"></span>' +
      '<span class="misi-teks">' + m.teks + "</span>" +
      '<span class="' + (m.selesai ? "status-selesai" : "status-belum") + '">' + (m.selesai ? "Selesai" : "Belum") + "</span></li>";
  }).join("");
  $("#isi-misi").innerHTML = '<ul class="daftar-misi-mini">' + li + "</ul>" +
    '<p class="teks-kecil teks-biru">Bonus ' + XP.bonusHarian + " XP bila semua misi selesai</p>";
}

// Kartu "Badge Terbaru": empat badge yang terakhir diraih
function isiBadgeMini() {
  const el = $("#isi-badge");
  if (state.badge.length === 0) {
    el.innerHTML = '<p class="teks-redup">Belum ada badge. Selesaikan materi pertamamu untuk meraih badge Langkah Pertama.</p>';
    return;
  }
  const semuaBadge = daftarBadgeLengkap();
  const terbaru = state.badge.slice(-4).reverse();
  el.innerHTML = '<div class="badge-baris">' + terbaru.map(function (b) {
    const info = semuaBadge.find(function (x) { return x.id === b.id; });
    return '<div class="badge-satu"><img src="assets/icons/badge.svg" alt="" width="64" height="64"><span>' + (info ? info.nama : b.id) + "</span></div>";
  }).join("") + "</div>";
}

document.addEventListener("DOMContentLoaded", function () {
  isiTopikPopuler();
  if (state) {
    $("#bagian-personal").hidden = false;
    isiLanjut();
    isiStatistik();
    isiMisiMini();
    isiBadgeMini();
    // Tombol "Mulai Belajar" membawa pengguna ke langkah berikutnya
    const tombol = $("#tombol-mulai");
    if (state.terakhir) {
      tombol.href = urlBelajar(state.terakhir, langkahBerikut(state.terakhir).kunci);
    } else {
      tombol.href = "katalog.html";
    }
  }
});
