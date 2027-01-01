/* ==========================================================
   belajar.js  -  HALAMAN BELAJAR (belajar.html?id=...&tab=...)
   Mengatur empat tab: Materi, Video, Simulasi, dan Kuis,
   serta kolom kiri (langkah) dan kolom kanan (XP sesi, misi).
   Memakai: data.js, app.js, dan topik.js (htmlDaftarLangkah).
   ========================================================== */

const topik = cariTopik(ambilParam("id"));
const NAMA_TAB = { materi: "Materi", video: "Video", simulasi: "Simulasi", kuis: "Kuis" };

let xpSesi = 0;          // XP yang dikumpulkan sejak halaman ini dibuka
let tabSekarang = "materi";

// Catatan progres sementara untuk tamu (tidak disimpan)
let dataTamu = null;
function dt() {
  if (state) return dataTopik(topik.id);
  if (!dataTamu) {
    dataTamu = {
      materi: topik.materi.map(function () { return false; }),
      video: topik.video.map(function () { return false; }),
      simulasi: false, kuis: false, skorTerbaik: 0, percobaan: 0, tuntas: false
    };
  }
  return dataTamu;
}

// Kotak pengingat untuk tamu
function htmlTamu() {
  if (state) return "";
  return '<p class="pesan pesan-info">Kamu belum masuk, jadi XP dan progres tidak tersimpan. ' +
    '<a href="masuk.html">Masuk / Daftar</a> untuk mengumpulkan XP.</p>';
}

function tambahXPSesi(jumlah) {
  xpSesi += jumlah;
}

/* ---------- Kolom kiri dan kanan ---------- */
function gambarKolomKiri() {
  const d = dt();
  // Untuk tamu, hitung langkah dari catatan sementara
  const daftar = state ? htmlDaftarLangkah(topik.id, tabSekarang) : htmlLangkahTamu(d);
  $("#langkah-topik").innerHTML = daftar;
  semua("#langkah-topik a").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      aktifkanTab(a.getAttribute("data-langkah"), saatTabGanti);
    });
  });
  const persen = state ? persenTopik(topik.id) : persenTamu(d);
  $("#bar-topik").innerHTML = htmlBar(persen, "bar-tebal");
  $("#persen-topik").textContent = persen + "%";
}

function persenTamu(d) {
  const m = d.materi.filter(Boolean).length / d.materi.length;
  const v = d.video.filter(Boolean).length / d.video.length;
  return Math.round((m + v + (d.simulasi ? 1 : 0) + (d.kuis ? 1 : 0)) / 4 * 100);
}

function htmlLangkahTamu(d) {
  const daftar = [
    { kunci: "materi", label: "Materi", selesai: semuaTrue(d.materi), info: d.materi.filter(Boolean).length + " dari " + topik.materi.length + " bagian" },
    { kunci: "video", label: "Video", selesai: semuaTrue(d.video), info: d.video.filter(Boolean).length + " dari " + topik.video.length + " video" },
    { kunci: "simulasi", label: "Simulasi", selesai: d.simulasi, info: d.simulasi ? "Selesai" : "Belum dicoba" },
    { kunci: "kuis", label: "Kuis", selesai: d.kuis, info: d.kuis ? "Selesai" : "Belum dikerjakan" }
  ];
  return daftar.map(function (l) {
    const ikon = l.selesai
      ? '<img class="langkah-ikon" src="assets/icons/check.svg" alt="Selesai" width="28" height="28">'
      : '<span class="langkah-ikon lingkaran" aria-hidden="true"></span>';
    return '<li><a href="' + urlBelajar(topik.id, l.kunci) + '" data-langkah="' + l.kunci + '" class="' + (l.kunci === tabSekarang ? "aktif" : "") + '">' +
      ikon + "<span><strong>" + l.label + '</strong><br><small class="teks-redup">' + l.info + "</small></span></a></li>";
  }).join("");
}

function gambarKolomKanan() {
  $("#xp-sesi").textContent = "+" + xpSesi + " XP";
  if (state) {
    const lv = infoLevel(state.xp);
    $("#level-sesi").textContent = "Level " + lv.level + " · " + lv.gelar;
    $("#bar-level").innerHTML = htmlBar(lv.persen);
    $("#xp-total").textContent = lv.berikut
      ? formatAngka(state.xp) + " / " + formatAngka(lv.berikut.xp) + " XP"
      : formatAngka(state.xp) + " XP (level tertinggi)";
    const h = harianHariIni();
    const jumlah = [h.video, h.simulasi, h.kuis].filter(Boolean).length;
    $("#misi-sesi").textContent = "Misi hari ini: " + jumlah + " dari 3";
    $("#bar-misi").innerHTML = htmlBar(Math.round(jumlah / 3 * 100));
  } else {
    $("#level-sesi").textContent = "Masuk untuk mengumpulkan XP";
    $("#bar-level").innerHTML = "";
    $("#xp-total").textContent = "";
    $("#misi-sesi").textContent = "Misi hari ini: masuk untuk melihat";
    $("#bar-misi").innerHTML = "";
  }

  // Peringkat kelas (maksimal 5 baris)
  const p = peringkatKelas();
  const el = $("#peringkat-sesi");
  if (p) {
    el.innerHTML = p.daftar.slice(0, 5).map(function (s, i) {
      return '<li class="' + (s.saya ? "saya" : "") + '"><span>' + (i + 1) + ". " + aman(s.nama) + "</span><span>" + formatAngka(s.xp) + " XP</span></li>";
    }).join("");
  } else {
    el.innerHTML = '<li class="kosong">Gabung kelas untuk melihat peringkat. <a href="kelas.html">Buka Kelas</a></li>';
  }
}

function perbaruiSemua() {
  gambarKolomKiri();
  gambarKolomKanan();
}

/* ---------- Tab MATERI ---------- */
function gambarMateri() {
  const d = dt();
  let html = htmlTamu();
  topik.materi.forEach(function (m, i) {
    const sudah = d.materi[i];
    html += '<article class="kartu bagian-materi">' +
      '<h3>Bagian ' + (i + 1) + ": " + m.judul + "</h3>" +
      m.isi.map(function (p) { return "<p>" + p + "</p>"; }).join("") +
      '<button type="button" class="tombol ' + (sudah ? "tombol-garis" : "tombol-cyan") + ' tombol-kecil" data-materi="' + i + '" ' + (sudah ? "disabled" : "") + ">" +
      (sudah ? "Sudah dibaca ✓" : "Tandai selesai dibaca") + "</button></article>";
  });
  html += '<article class="kartu"><h3>Ringkasan</h3><ul class="daftar-biasa">' +
    topik.ringkasanMateri.map(function (r) { return "<li>" + r + "</li>"; }).join("") + "</ul>" +
    "<h3>Glosarium</h3><dl class=\"glosarium\">" +
    topik.glosarium.map(function (g) { return "<dt>" + g.istilah + "</dt><dd>" + g.arti + "</dd>"; }).join("") +
    "</dl></article>";
  $("#panel-materi").innerHTML = html;

  semua("[data-materi]").forEach(function (b) {
    b.addEventListener("click", function () { tandaiMateri(Number(b.getAttribute("data-materi"))); });
  });
}

function tandaiMateri(i) {
  const d = dt();
  d.materi[i] = true;
  if (semuaTrue(d.materi)) {
    if (state) {
      const xp = selesaikanAktivitas("materi:" + topik.id, XP.materi, "Materi: " + topik.judul, "materi");
      tambahXPSesi(xp);
      periksaTuntas(topik.id);
    }
    tampilkanToast("Seluruh materi selesai dibaca!");
  }
  if (state) simpan();
  gambarMateri();
  perbaruiSemua();
}

/* ---------- Tab VIDEO ---------- */
function gambarVideo() {
  const d = dt();
  let html = htmlTamu();
  topik.video.forEach(function (v, i) {
    const sudah = d.video[i];
    html += '<article class="kartu">' +
      "<h3>Video " + (i + 1) + ": " + v.judul + ' <span class="teks-redup">(' + v.durasi + " menit)</span></h3>" +
      '<div class="video-kotak">' +
      '<video controls preload="metadata" data-video="' + i + '"><source src="assets/video/' + v.berkas + '" type="video/mp4"></video>' +
      '<div class="video-kosong" hidden><strong>Berkas video belum tersedia</strong>' +
      "<span>Letakkan berkas <code>" + v.berkas + "</code> di folder <code>assets/video</code> agar video dapat diputar.</span></div>" +
      "</div>" +
      '<p class="teks-kecil"><strong>Isi video:</strong></p><ul class="daftar-biasa">' +
      v.poin.map(function (p) { return "<li>" + p + "</li>"; }).join("") + "</ul>" +
      '<button type="button" class="tombol ' + (sudah ? "tombol-garis" : "tombol-cyan") + ' tombol-kecil" data-tonton="' + i + '" ' + (sudah ? "disabled" : "") + ">" +
      (sudah ? "Sudah ditonton ✓" : "Tandai sudah ditonton (+" + XP.video + " XP)") + "</button></article>";
  });
  $("#panel-video").innerHTML = html;

  semua("[data-tonton]").forEach(function (b) {
    b.addEventListener("click", function () { tandaiVideo(Number(b.getAttribute("data-tonton"))); });
  });
  semua("video[data-video]").forEach(function (v) {
    // Bila berkas tidak ada, tampilkan pesan pengganti
    const sumber = v.querySelector("source");
    sumber.addEventListener("error", function () {
      v.hidden = true;
      v.parentNode.querySelector(".video-kosong").hidden = false;
    });
    // Video yang diputar sampai habis otomatis ditandai selesai
    v.addEventListener("ended", function () {
      const i = Number(v.getAttribute("data-video"));
      if (!dt().video[i]) tandaiVideo(i);
    });
  });
}

function tandaiVideo(i) {
  const d = dt();
  d.video[i] = true;
  if (state) {
    const xp = selesaikanAktivitas("video:" + topik.id + ":" + i, XP.video, "Video: " + topik.video[i].judul, "video");
    tambahXPSesi(xp);
    periksaTuntas(topik.id);
    simpan();
  }
  // Ubah tombolnya saja agar video yang sedang diputar tidak terhenti
  const tombol = $('[data-tonton="' + i + '"]');
  if (tombol) {
    tombol.textContent = "Sudah ditonton ✓";
    tombol.disabled = true;
    tombol.className = "tombol tombol-garis tombol-kecil";
  }
  perbaruiSemua();
}

/* ---------- Tab SIMULASI ---------- */
function gambarSimulasi() {
  const d = dt();
  const s = topik.simulasi;
  const tersimpan = state ? (state.catatanSim && state.catatanSim[topik.id]) || [] : [];
  let html = htmlTamu();
  html += '<article class="kartu">' +
    "<h3>" + s.judul + "</h3>" +
    '<p class="teks-redup">Sumber: ' + s.sumber + ". Simulasi dibuka di tab baru dan membutuhkan koneksi internet.</p>" +
    '<p><a class="tombol tombol-gelap" href="' + s.url + '" target="_blank" rel="noopener">Buka Simulasi &#8599;</a></p>' +
    "</article>";
  html += '<article class="kartu"><h3>Lembar Eksplorasi</h3>' +
    '<p class="teks-redup">Setelah mencoba simulasi, jawab pertanyaan pemandu berikut dengan kata-katamu sendiri.</p>' +
    '<form id="form-simulasi">' +
    s.pertanyaan.map(function (q, i) {
      return '<div class="baris-form"><label for="sim-' + i + '">' + (i + 1) + ". " + q + "</label>" +
        '<textarea id="sim-' + i + '" data-sim="' + i + '">' + aman(tersimpan[i] || "") + "</textarea></div>";
    }).join("") +
    '<button type="submit" class="tombol ' + (d.simulasi ? "tombol-garis" : "tombol-cyan") + '" ' + (d.simulasi ? "disabled" : "") + ">" +
    (d.simulasi ? "Simulasi selesai ✓" : "Selesai simulasi (+" + XP.simulasi + " XP)") + "</button>" +
    "</form>" +
    '<p id="pesan-sim" class="pesan pesan-salah" hidden></p></article>';
  $("#panel-simulasi").innerHTML = html;

  $("#form-simulasi").addEventListener("submit", function (e) {
    e.preventDefault();
    const jawaban = semua("[data-sim]").map(function (el) { return el.value.trim(); });
    const terisi = jawaban.filter(function (j) { return j.length >= 10; }).length;
    const pesan = $("#pesan-sim");
    if (terisi === 0) {
      pesan.textContent = "Isi minimal satu jawaban pada lembar eksplorasi (sedikitnya 10 huruf) sebelum menyelesaikan simulasi.";
      pesan.hidden = false;
      return;
    }
    pesan.hidden = true;
    selesaiSimulasi(jawaban);
  });
}

function selesaiSimulasi(jawaban) {
  const d = dt();
  d.simulasi = true;
  if (state) {
    if (!state.catatanSim) state.catatanSim = {};
    state.catatanSim[topik.id] = jawaban;
    const xp = selesaikanAktivitas("simulasi:" + topik.id, XP.simulasi, "Simulasi: " + topik.simulasi.judul, "simulasi");
    tambahXPSesi(xp);
    periksaTuntas(topik.id);
    simpan();
  } else {
    tampilkanToast("Simulasi selesai. Masuk untuk mendapatkan XP.");
  }
  gambarSimulasi();
  perbaruiSemua();
}

/* ---------- Tab KUIS ---------- */
let kz = null;          // data kuis yang sedang dikerjakan
let pewaktu = null;     // pengatur waktu (stopwatch)
const HURUF = ["A", "B", "C", "D"];

function formatWaktu(detik) {
  const m = String(Math.floor(detik / 60)).padStart(2, "0");
  const s = String(detik % 60).padStart(2, "0");
  return m + ":" + s;
}

function hentikanPewaktu() {
  if (pewaktu) { clearInterval(pewaktu); pewaktu = null; }
}

function gambarKuisAwal() {
  hentikanPewaktu();
  kz = null;
  const d = dt();
  const ulang = !!(state && state.selesai["kuis:" + topik.id]);
  $("#panel-kuis").innerHTML = htmlTamu() +
    '<article class="kartu kuis-awal"><h3>Kuis: ' + topik.judul + "</h3>" +
    "<p>" + topik.kuis.length + " soal pilihan ganda. Jawab satu per satu, tekan <strong>Periksa Jawaban</strong>, lalu baca pembahasannya.</p>" +
    '<ul class="daftar-biasa"><li>' + XP.kuisPerSoal + " XP untuk setiap jawaban benar (maksimal " + XP.kuisMaks + " XP).</li>" +
    "<li>Bonus " + XP.bonusKuis + " XP bila skor 80% atau lebih.</li>" +
    "<li>Mengulang kuis hanya memberi 25% XP.</li></ul>" +
    (d.kuis ? '<p class="teks-biru">Skor terbaikmu: ' + d.skorTerbaik + "% &middot; Penguasaan: " + (state ? penguasaan(topik.id) : "-") + "</p>" : "") +
    '<button type="button" id="btn-mulai-kuis" class="tombol tombol-cyan">' + (ulang ? "Ulangi Kuis" : "Mulai Kuis") + "</button></article>";
  $("#btn-mulai-kuis").addEventListener("click", mulaiKuis);
}

function mulaiKuis() {
  const total = topik.kuis.length;
  kz = {
    urut: 0,
    jawab: topik.kuis.map(function () { return null; }),
    diperiksa: topik.kuis.map(function () { return false; }),
    benar: topik.kuis.map(function () { return false; }),
    mulai: Date.now(),
    xpKuis: 0,
    ulang: !!(state && state.selesai["kuis:" + topik.id])
  };
  hentikanPewaktu();
  pewaktu = setInterval(function () {
    const el = $("#waktu-kuis");
    if (el && kz) el.textContent = "Waktu " + formatWaktu(Math.floor((Date.now() - kz.mulai) / 1000));
  }, 1000);
  gambarSoal();
}

function gambarSoal() {
  const i = kz.urut;
  const soal = topik.kuis[i];
  const total = topik.kuis.length;
  const sudah = kz.diperiksa[i];
  const pilihan = kz.jawab[i];
  const persen = Math.round((i + (sudah ? 1 : 0)) / total * 100);

  let opsi = "";
  soal.o.forEach(function (teks, k) {
    let kelas = "opsi";
    if (sudah) {
      if (k === soal.b) kelas += " benar";
      else if (k === pilihan) kelas += " salah";
    } else if (k === pilihan) {
      kelas += " dipilih";
    }
    opsi += '<button type="button" class="' + kelas + '" data-opsi="' + k + '" ' + (sudah ? "disabled" : "") + ' aria-pressed="' + (k === pilihan) + '">' +
      '<span class="opsi-huruf">' + HURUF[k] + "</span><span>" + teks + "</span></button>";
  });

  let umpan = "";
  if (sudah) {
    const benar = kz.benar[i];
    const xpSoal = kz.xpPerSoal && kz.xpPerSoal[i] ? kz.xpPerSoal[i] : 0;
    umpan = '<div class="umpan ' + (benar ? "benar" : "salah") + '" role="status">' +
      "<h4>" + (benar ? "Benar!" : "Kurang tepat.") + (benar && state ? " +" + xpSoal + " XP" : "") + "</h4>" +
      "<p>" + (benar ? "" : "Jawaban yang benar: <strong>" + HURUF[soal.b] + "</strong>. ") + soal.h + "</p>" +
      '<div class="umpan-tombol">' +
      '<button type="button" class="tombol tombol-kecil" id="btn-sebelumnya" ' + (i === 0 ? "disabled" : "") + ">&lsaquo; Sebelumnya</button>" +
      '<button type="button" class="tombol tombol-cyan tombol-kecil" id="btn-berikutnya">' + (i === total - 1 ? "Lihat Hasil" : "Soal Berikutnya &rsaquo;") + "</button>" +
      "</div></div>";
  }

  $("#panel-kuis").innerHTML = htmlTamu() +
    '<div class="kuis-kepala"><strong>Soal ' + (i + 1) + " dari " + total + '</strong><span id="waktu-kuis" class="teks-redup">Waktu ' + formatWaktu(Math.floor((Date.now() - kz.mulai) / 1000)) + "</span></div>" +
    htmlBar(persen) +
    '<article class="kartu kuis-kartu">' +
    '<p class="soal-teks">' + soal.t + "</p>" +
    (soal.g ? '<img class="soal-gambar" src="' + soal.g + '" alt="Gambar pendukung soal" width="600" height="240">' : "") +
    '<div class="opsi-daftar">' + opsi + "</div>" +
    '<p id="petunjuk" class="petunjuk" hidden><strong>Petunjuk:</strong> ' + soal.p + "</p>" +
    (sudah ? "" : '<div class="kuis-aksi"><button type="button" class="tombol" id="btn-petunjuk">Petunjuk</button>' +
      '<button type="button" class="tombol tombol-cyan" id="btn-periksa" disabled>Periksa Jawaban</button></div>') +
    "</article>" + umpan;

  if (!sudah) {
    semua("[data-opsi]").forEach(function (b) {
      b.addEventListener("click", function () {
        kz.jawab[i] = Number(b.getAttribute("data-opsi"));
        gambarSoal();
      });
    });
    $("#btn-petunjuk").addEventListener("click", function () { $("#petunjuk").hidden = false; });
    const periksa = $("#btn-periksa");
    periksa.disabled = pilihan === null;
    periksa.addEventListener("click", periksaJawaban);
  } else {
    $("#btn-sebelumnya").addEventListener("click", function () { kz.urut--; gambarSoal(); });
    $("#btn-berikutnya").addEventListener("click", function () {
      if (i === total - 1) selesaiKuis();
      else { kz.urut++; gambarSoal(); }
    });
  }
}

function periksaJawaban() {
  const i = kz.urut;
  const soal = topik.kuis[i];
  kz.diperiksa[i] = true;
  kz.benar[i] = kz.jawab[i] === soal.b;
  if (!kz.xpPerSoal) kz.xpPerSoal = [];
  kz.xpPerSoal[i] = 0;
  if (kz.benar[i] && state) {
    const dasar = xpDengan(XP.kuisPerSoal, kz.ulang);
    const gain = Math.min(dasar, XP.kuisMaks - kz.xpKuis);
    if (gain > 0) {
      tambahXP(gain, "Kuis " + topik.judul + ": jawaban benar", true);
      kz.xpKuis += gain;
      kz.xpPerSoal[i] = gain;
      tambahXPSesi(gain);
    }
  }
  gambarSoal();
  gambarKolomKanan();
}

function selesaiKuis() {
  hentikanPewaktu();
  const total = topik.kuis.length;
  const benar = kz.benar.filter(Boolean).length;
  const skor = Math.round(benar / total * 100);
  const detik = Math.floor((Date.now() - kz.mulai) / 1000);
  let xpTotal = kz.xpKuis;
  let tuntasBaru = false;

  if (state) {
    const d = dataTopik(topik.id);
    d.kuis = true;
    d.percobaan += 1;
    d.skorTerbaik = Math.max(d.skorTerbaik, skor);
    state.selesai["kuis:" + topik.id] = (state.selesai["kuis:" + topik.id] || 0) + 1;
    if (skor >= 80) {
      const bonus = xpDengan(XP.bonusKuis, kz.ulang);
      tambahXP(bonus, "Bonus skor kuis 80% atau lebih");
      xpTotal += bonus;
    }
    state.riwayatKuis.push({
      id: topik.id, judul: topik.judul, skor: skor, benar: benar, total: total,
      xp: xpTotal, tgl: tanggalHariIni(), detik: detik
    });
    state.terakhir = topik.id;
    catatAktivitas("kuis");          // streak, misi harian/mingguan, badge
    tuntasBaru = periksaTuntas(topik.id);
    if (tuntasBaru) xpTotal += XP.tuntas;
  }

  const hasil = {
    id: topik.id, judul: topik.judul, skor: skor, benar: benar, total: total,
    xp: xpTotal, detik: detik, tuntasBaru: tuntasBaru, jawab: kz.jawab, tgl: tanggalHariIni()
  };
  if (state) {
    state.hasilTerakhir = hasil;
    simpan();
  } else {
    try { sessionStorage.setItem("sainity_hasil_tamu", JSON.stringify(hasil)); } catch (e) { /* diabaikan */ }
  }
  window.location.href = "hasil-kuis.html?id=" + topik.id;
}

/* ---------- Tab berganti ---------- */
function saatTabGanti(nama) {
  tabSekarang = nama;
  $("#remah-belajar").innerHTML =
    '<a href="katalog.html">Katalog Materi</a><span class="pemisah">&rsaquo;</span>' +
    '<a href="katalog.html?jenjang=' + topik.jenjang + '">' + topik.jenjang + "</a>" +
    '<span class="pemisah">&rsaquo;</span><a href="' + urlTopik(topik.id) + '">' + topik.judul + "</a>" +
    '<span class="pemisah">&rsaquo;</span><span>' + NAMA_TAB[nama] + "</span>";
  if (nama === "kuis" && !kz) gambarKuisAwal();
  gambarKolomKiri();
}

/* ---------- Mulai ---------- */
document.addEventListener("DOMContentLoaded", function () {
  if (!topik) {
    $("#judul-belajar").textContent = "Topik tidak ditemukan";
    $("#panel-materi").innerHTML = '<div class="kartu"><p>Pilih topik dari <a href="katalog.html">Katalog Materi</a>.</p></div>';
    semua(".tab").forEach(function (t) { t.disabled = true; });
    return;
  }
  document.title = topik.judul + " - SAINITY";
  $("#judul-belajar").textContent = topik.judul;
  catatTerakhir(topik.id);

  gambarMateri();
  gambarVideo();
  gambarSimulasi();
  gambarKuisAwal();
  gambarKolomKanan();
  siapkanTab("materi", saatTabGanti);

  // Dari halaman hasil: ?tab=kuis&mulai=1 langsung memulai ulang kuis
  if (ambilParam("mulai") === "1" && ambilParam("tab") === "kuis") mulaiKuis();
});
