/* ==========================================================
   misi.js  -  Halaman MISI BELAJAR (harian, mingguan, tantangan topik)
   ========================================================== */

function baris(selesai, teks, status) {
  return '<li><span class="centang ' + (selesai ? "selesai" : "") + '"></span>' +
    '<span class="misi-teks">' + teks + "</span>" +
    '<span class="' + (selesai ? "status-selesai" : "status-belum") + '">' + status + "</span></li>";
}

function isiHarian() {
  const h = harianHariIni();
  $("#daftar-harian").innerHTML =
    baris(h.video, 'Tonton 1 video <a href="katalog.html">(cari di katalog)</a>', h.video ? "Selesai" : "Belum") +
    baris(h.simulasi, "Coba 1 simulasi", h.simulasi ? "Selesai" : "Belum") +
    baris(h.kuis, "Selesaikan 1 kuis", h.kuis ? "Selesai" : "Belum");
  $("#status-harian").textContent = h.bonus
    ? "Bonus " + XP.bonusHarian + " XP sudah kamu dapatkan hari ini. Sampai jumpa besok!"
    : "Bonus " + XP.bonusHarian + " XP bila ketiganya selesai.";
}

function isiMingguan() {
  const m = infoMingguan();
  const hari = Math.min(m.hari, 4);
  const kuis = Math.min(m.kuis, 3);
  $("#isi-mingguan").innerHTML =
    '<p><strong>Hari belajar:</strong> ' + hari + " dari 4</p>" + htmlBar(Math.round(hari / 4 * 100), "bar-tebal") +
    '<p class="jarak-atas"><strong>Kuis selesai:</strong> ' + kuis + " dari 3</p>" + htmlBar(Math.round(kuis / 3 * 100), "bar-tebal") +
    '<p class="jarak-atas ' + (m.selesai ? "status-selesai" : "teks-biru") + '">' +
    (m.selesai ? "Misi mingguan selesai. Hadiah " + XP.mingguan + " XP sudah diterima." : "Hadiah " + XP.mingguan + " XP setelah kedua target tercapai.") + "</p>";
}

function isiTantangan() {
  $("#daftar-tantangan").innerHTML = TOPIK.map(function (t) {
    const tuntas = penguasaan(t.id) === "Tuntas";
    return '<li><span class="centang ' + (tuntas ? "selesai" : "") + '"></span>' +
      '<span class="misi-teks"><a href="' + urlTopik(t.id) + '">' + t.judul + '</a> <span class="teks-redup">(' + t.jenjang + ", " + persenTopik(t.id) + "% selesai)</span></span>" +
      '<span class="' + (tuntas ? "status-selesai" : "status-belum") + '">' + (tuntas ? "Tuntas +" + XP.tuntas + " XP" : penguasaan(t.id)) + "</span></li>";
  }).join("");
}

document.addEventListener("DOMContentLoaded", function () {
  if (!state) {
    $("#misi-isi").hidden = true;
    $("#misi-tamu").innerHTML = htmlPerluMasuk("Misi harian, mingguan, dan tantangan topik tersimpan di akunmu. Masuk untuk memulai.");
    return;
  }
  isiHarian();
  isiMingguan();
  isiTantangan();
  siapkanTab("harian");
});
