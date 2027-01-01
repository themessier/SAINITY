/* ==========================================================
   progres.js  -  Halaman PROGRES SAYA
   Tab: Ringkasan Progres, XP dan Level, Koleksi Badge, Riwayat Kuis
   ========================================================== */

function isiRingkasan() {
  const lv = infoLevel(state.xp);
  let html = '<div class="grid-4 ringkas-angka">' +
    '<div class="kartu"><span class="teks-redup">Level</span><strong>' + lv.level + " &middot; " + lv.gelar + "</strong></div>" +
    '<div class="kartu"><span class="teks-redup">Total XP</span><strong>' + formatAngka(state.xp) + "</strong></div>" +
    '<div class="kartu"><span class="teks-redup">Streak</span><strong>' + state.streak + " hari</strong></div>" +
    '<div class="kartu"><span class="teks-redup">Badge</span><strong>' + state.badge.length + "</strong></div></div>";
  html += '<div class="kartu"><h2>Progres per Topik</h2><ul class="daftar-progres">' +
    TOPIK.map(function (t) {
      const p = persenTopik(t.id);
      return '<li><img src="' + t.gambar + '" alt="" width="96" height="54">' +
        '<div class="progres-info"><a href="' + urlTopik(t.id) + '"><strong>' + t.judul + "</strong></a>" +
        ' <span class="label label-' + kelasJenjang(t.jenjang) + '">' + t.jenjang + "</span>" +
        htmlBar(p) + '<small class="teks-redup">' + p + "% selesai &middot; Penguasaan: " + penguasaan(t.id) + "</small></div></li>";
    }).join("") + "</ul></div>";
  $("#isi-ringkasan").innerHTML = html;
}

function isiXP() {
  const lv = infoLevel(state.xp);
  const keterangan = lv.berikut
    ? formatAngka(state.xp) + " / " + formatAngka(lv.berikut.xp) + " XP menuju Level " + lv.berikut.level
    : formatAngka(state.xp) + " XP (level tertinggi)";
  let html = '<div class="kartu"><h2>Level ' + lv.level + " &middot; " + lv.gelar + "</h2>" +
    htmlBar(lv.persen, "bar-tebal") + '<p class="teks-redup">' + keterangan + "</p></div>";

  html += '<div class="grid-2"><div class="kartu"><h2>Tingkatan Level</h2><div class="tabel-bungkus"><table class="tabel"><thead><tr><th>Level</th><th>Gelar</th><th>XP kumulatif</th></tr></thead><tbody>' +
    LEVEL.map(function (l) {
      return '<tr class="' + (l.level === lv.level ? "baris-saya" : "") + '"><td>' + l.level + "</td><td>" + l.gelar + "</td><td>" + formatAngka(l.xp) + "</td></tr>";
    }).join("") + "</tbody></table></div></div>";

  const aturan = [
    ["Menyelesaikan satu materi", XP.materi], ["Menonton satu video", XP.video], ["Menyelesaikan satu simulasi", XP.simulasi],
    ["Jawaban benar pada kuis (maks. " + XP.kuisMaks + ")", XP.kuisPerSoal + " per soal"], ["Bonus skor kuis 80% atau lebih", XP.bonusKuis],
    ["Seluruh misi harian", XP.bonusHarian], ["Misi mingguan", XP.mingguan], ["Streak 7 hari", XP.streak7], ["Menuntaskan topik", XP.tuntas]
  ];
  html += '<div class="kartu"><h2>Aturan XP</h2><div class="tabel-bungkus"><table class="tabel"><thead><tr><th>Aktivitas</th><th>XP</th></tr></thead><tbody>' +
    aturan.map(function (a) { return "<tr><td>" + a[0] + "</td><td>" + a[1] + "</td></tr>"; }).join("") +
    '</tbody></table></div><p class="teks-kecil teks-redup">Mengulang aktivitas yang sama hanya memberi 25% XP.</p></div></div>';

  html += '<div class="kartu"><h2>Riwayat XP Terbaru</h2>';
  if (state.log.length === 0) {
    html += '<p class="teks-redup">Belum ada XP. Selesaikan materi, video, simulasi, atau kuis untuk memulai.</p>';
  } else {
    html += '<ul class="daftar-log">' + state.log.slice(0, 15).map(function (l) {
      return "<li><span>" + aman(l.teks) + ' <small class="teks-redup">' + formatTanggal(l.tgl) + '</small></span><strong class="teks-biru">+' + l.xp + " XP</strong></li>";
    }).join("") + "</ul>";
  }
  html += "</div>";
  $("#isi-xp").innerHTML = html;
}

function isiBadge() {
  const semuaBadge = daftarBadgeLengkap();
  const dimiliki = state.badge.length;
  $("#isi-badge-koleksi").innerHTML = '<p class="teks-redup">' + dimiliki + " dari " + semuaBadge.length + " badge terkumpul.</p>" +
    '<div class="grid-4 koleksi-badge">' + semuaBadge.map(function (b) {
      const punya = state.badge.find(function (x) { return x.id === b.id; });
      return '<div class="kartu badge-kartu ' + (punya ? "" : "terkunci") + '">' +
        '<img src="assets/icons/' + (punya ? "badge.svg" : "badge-terkunci.svg") + '" alt="" width="64" height="64">' +
        "<strong>" + b.nama + "</strong><small>" + b.syarat + "</small>" +
        '<small class="' + (punya ? "status-selesai" : "status-belum") + '">' + (punya ? "Diraih " + formatTanggal(punya.tgl) : "Belum diraih") + "</small></div>";
    }).join("") + "</div>";
}

function isiRiwayat() {
  const el = $("#isi-riwayat");
  if (state.riwayatKuis.length === 0) {
    el.innerHTML = '<p class="teks-redup">Belum ada kuis yang dikerjakan.</p>';
    return;
  }
  el.innerHTML = '<table class="tabel"><thead><tr><th>Tanggal</th><th>Topik</th><th>Skor</th><th>Benar</th><th>Waktu</th></tr></thead><tbody>' +
    state.riwayatKuis.slice().reverse().map(function (r) {
      const menit = Math.floor(r.detik / 60);
      const detik = String(r.detik % 60).padStart(2, "0");
      return "<tr><td>" + formatTanggal(r.tgl) + '</td><td><a href="' + urlTopik(r.id) + '">' + r.judul + "</a></td><td><strong>" + r.skor + "%</strong></td><td>" + r.benar + "/" + r.total + "</td><td>" + menit + ":" + detik + "</td></tr>";
    }).join("") + "</tbody></table>";
}

document.addEventListener("DOMContentLoaded", function () {
  if (!state) {
    $("#progres-isi").hidden = true;
    $("#progres-tamu").innerHTML = htmlPerluMasuk("Progres, XP, level, dan badge tersimpan di akunmu. Masuk untuk melihatnya.");
    return;
  }
  isiRingkasan();
  isiXP();
  isiBadge();
  isiRiwayat();
  siapkanTab("ringkasan");
});
