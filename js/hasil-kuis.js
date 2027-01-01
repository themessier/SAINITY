/* ==========================================================
   hasil-kuis.js  -  Halaman HASIL KUIS (hasil-kuis.html)
   Membaca hasil kuis terakhir yang disimpan oleh belajar.js.
   ========================================================== */

const HURUF_OPSI = ["A", "B", "C", "D"];

function ambilHasil() {
  if (state && state.hasilTerakhir) return state.hasilTerakhir;
  try {
    const mentah = sessionStorage.getItem("sainity_hasil_tamu");
    if (mentah) return JSON.parse(mentah);
  } catch (e) { /* diabaikan */ }
  return null;
}

function pesanSkor(skor) {
  if (skor >= 90) return "Luar biasa! Kamu menguasai topik ini.";
  if (skor >= 80) return "Bagus sekali! Sedikit lagi menuju Tuntas.";
  if (skor >= 50) return "Cukup baik. Pelajari pembahasannya lalu coba lagi.";
  return "Jangan menyerah. Baca ulang materinya, lalu ulangi kuis.";
}

function labelPenguasaanDariSkor(skor) {
  if (skor >= 80) return "Mahir";
  if (skor >= 50) return "Berkembang";
  return "Mulai";
}

document.addEventListener("DOMContentLoaded", function () {
  const hasil = ambilHasil();
  const wadah = $("#isi-hasil");
  const t = hasil ? cariTopik(hasil.id) : null;

  if (!hasil || !t) {
    wadah.innerHTML = '<div class="kartu kotak-info"><h1>Belum ada hasil kuis</h1>' +
      "<p>Kerjakan kuis pada salah satu topik untuk melihat hasilnya di sini.</p>" +
      '<a class="tombol tombol-cyan" href="katalog.html">Buka Katalog Materi</a></div>';
    return;
  }

  document.title = "Hasil Kuis " + t.judul + " - SAINITY";
  $("#remah-hasil").innerHTML =
    '<a href="katalog.html">Katalog Materi</a><span class="pemisah">&rsaquo;</span>' +
    '<a href="katalog.html?jenjang=' + t.jenjang + '">' + t.jenjang + "</a>" +
    '<span class="pemisah">&rsaquo;</span><a href="' + urlTopik(t.id) + '">' + t.judul + "</a>" +
    '<span class="pemisah">&rsaquo;</span><a href="' + urlBelajar(t.id, "kuis") + '">Kuis</a>' +
    '<span class="pemisah">&rsaquo;</span><span>Hasil Kuis</span>';

  const tingkat = state ? penguasaan(t.id) : labelPenguasaanDariSkor(hasil.skor);
  const lulus = hasil.skor >= 80;

  let html = '<h1 class="judul-belajar">Hasil Kuis: ' + t.judul + "</h1>";
  if (hasil.tuntasBaru) {
    html += '<p class="pesan pesan-benar">Selamat! Topik ini berstatus <strong>Tuntas</strong>. Kamu mendapat hadiah topik +' + XP.tuntas + " XP dan badge Penakluk Topik.</p>";
  }
  html += '<div class="grid-3 hasil-ringkas">' +
    '<div class="kartu hasil-kotak ' + (lulus ? "lulus" : "") + '"><span class="teks-redup">Skor</span><strong class="angka-besar">' + hasil.skor + "%</strong><span>" + hasil.benar + " benar dari " + hasil.total + " soal</span></div>" +
    '<div class="kartu hasil-kotak"><span class="teks-redup">XP diperoleh</span><strong class="angka-besar">+' + hasil.xp + '</strong><span>' + (state ? "Tersimpan di akunmu" : "Masuk untuk menyimpan XP") + "</span></div>" +
    '<div class="kartu hasil-kotak"><span class="teks-redup">Penguasaan topik</span><strong class="angka-besar kecil">' + tingkat + "</strong><span>Waktu " + formatWaktuHasil(hasil.detik) + "</span></div>" +
    "</div>";
  html += '<p class="teks-biru">' + pesanSkor(hasil.skor) + "</p>";
  html += '<div class="hasil-aksi">' +
    '<a class="tombol tombol-cyan" href="' + urlBelajar(t.id, "kuis") + '&mulai=1">Ulangi Kuis</a>' +
    '<a class="tombol tombol-garis" href="' + urlTopik(t.id) + '">Kembali ke Topik</a>' +
    '<a class="tombol tombol-garis" href="katalog.html">Katalog Materi</a></div>';

  // Pembahasan setiap soal
  html += "<h2>Pembahasan</h2>";
  t.kuis.forEach(function (soal, i) {
    const pilih = hasil.jawab[i];
    const benar = pilih === soal.b;
    html += '<article class="kartu tinjau ' + (benar ? "benar" : "salah") + '">' +
      "<h3>Soal " + (i + 1) + ' <span class="label ' + (benar ? "label-benar" : "label-salah") + '">' + (benar ? "Benar" : "Salah") + "</span></h3>" +
      "<p>" + soal.t + "</p>" +
      (soal.g ? '<img class="soal-gambar" src="' + soal.g + '" alt="Gambar pendukung soal" width="600" height="240">' : "") +
      "<p><strong>Jawabanmu:</strong> " + (pilih === null || pilih === undefined ? "(tidak dijawab)" : HURUF_OPSI[pilih] + ". " + soal.o[pilih]) + "</p>" +
      "<p><strong>Jawaban benar:</strong> " + HURUF_OPSI[soal.b] + ". " + soal.o[soal.b] + "</p>" +
      '<p class="teks-redup">' + soal.h + "</p></article>";
  });
  wadah.innerHTML = html;
});

function formatWaktuHasil(detik) {
  const m = String(Math.floor(detik / 60)).padStart(2, "0");
  const s = String(detik % 60).padStart(2, "0");
  return m + ":" + s;
}
