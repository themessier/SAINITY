/* ==========================================================
   topik.js  -  Halaman DETAIL TOPIK (topik.html?id=...)
   Memakai: data.js dan app.js (harus dimuat lebih dulu).
   ========================================================== */

document.addEventListener("DOMContentLoaded", function () {
  const t = cariTopik(ambilParam("id"));
  if (!t) {
    $("#topik-judul").textContent = "Topik tidak ditemukan";
    $("#topik-ringkasan").innerHTML = 'Periksa kembali alamat halaman, atau pilih topik dari <a href="katalog.html">Katalog Materi</a>.';
    $("#topik-mulai").hidden = true;
    return;
  }

  document.title = t.judul + " - SAINITY";

  // Remah roti: Beranda > Katalog Materi > jenjang > topik
  $("#remah-topik").innerHTML +=
    '<span class="pemisah">&rsaquo;</span><a href="katalog.html?jenjang=' + t.jenjang + '">' + t.jenjang + "</a>" +
    '<span class="pemisah">&rsaquo;</span><span>' + t.judul + "</span>";

  // Kepala topik
  $("#topik-gambar").src = t.gambar;
  $("#topik-label").innerHTML = htmlLabelTopik(t);
  $("#topik-judul").textContent = t.judul;
  $("#topik-ringkasan").textContent = t.ringkasan;
  $("#topik-fakta").innerHTML =
    "<li>Bidang: <strong>" + t.bidang + "</strong></li>" +
    "<li><strong>" + t.materi.length + "</strong> bagian materi</li>" +
    "<li><strong>" + t.video.length + "</strong> video</li>" +
    "<li><strong>1</strong> simulasi</li>" +
    "<li>Kuis <strong>" + t.kuis.length + "</strong> soal</li>";

  const mulai = lihatTopik(t.id) ? "Lanjutkan Belajar" : "Mulai Belajar";
  $("#topik-mulai").textContent = mulai;
  $("#topik-mulai").href = urlBelajar(t.id, langkahBerikut(t.id).kunci);

  // Langkah topik dan progres
  $("#topik-langkah").innerHTML = htmlDaftarLangkah(t.id, "");
  $("#topik-bar").innerHTML = htmlBar(persenTopik(t.id), "bar-tebal");
  $("#topik-persen").textContent = persenTopik(t.id) + "%";
  $("#topik-penguasaan").textContent = "Penguasaan: " + penguasaan(t.id);
  if (!state) {
    $("#topik-penguasaan").innerHTML = '&middot; <a href="masuk.html">Masuk</a> untuk menyimpan progres';
  }

  // Yang akan dipelajari
  $("#topik-materi").innerHTML = t.materi.map(function (m) { return "<li>" + m.judul + "</li>"; }).join("");
  $("#topik-video").innerHTML = t.video.map(function (v) { return "<li>" + v.judul + " (" + v.durasi + " menit)</li>"; }).join("");
  $("#topik-simulasi").textContent = t.simulasi.judul + " - " + t.simulasi.sumber;
});
