/* ==========================================================
   katalog.js  -  Pencarian, filter, pengurutan, dan paginasi
   Memakai: data.js dan app.js (harus dimuat lebih dulu).
   ========================================================== */

// Jumlah kartu per halaman. Wireframe memakai 9; ubah angka ini bila topik sudah banyak.
const PER_HALAMAN = 6;

let halamanAktif = 1;

// Satu kartu topik pada katalog
function kartuKatalog(t) {
  const persen = persenTopik(t.id);
  return '<a class="kartu kartu-topik" href="' + urlTopik(t.id) + '">' +
    '<img src="' + t.gambar + '" alt="" width="400" height="225" loading="lazy">' +
    '<div class="baris-label">' + htmlLabelTopik(t) + "</div>" +
    "<h3>" + t.judul + "</h3>" +
    '<p class="meta">' + t.materi.length + " materi &middot; " + t.video.length + " video<br>1 simulasi &middot; 1 kuis</p>" +
    htmlBar(persen) +
    '<div class="kartu-topik-bawah"><span class="teks-redup">' + penguasaan(t.id) + '</span><span class="xp">+' + XP.tuntas + " XP</span></div>" +
    "</a>";
}

// Membaca semua kotak centang yang dicentang pada satu kelompok filter
function nilaiFilter(nama) {
  return semua('#form-filter input[name="' + nama + '"]:checked').map(function (c) { return c.value; });
}

// Apakah topik cocok dengan kata kunci dan filter?
function topikCocok(t, kata, f) {
  if (kata) {
    const gudang = (t.judul + " " + t.ringkasan + " " + t.bidang + " " + t.jenjang).toLowerCase();
    if (gudang.indexOf(kata) === -1) return false;
  }
  if (f.jenjang.length && f.jenjang.indexOf(t.jenjang) === -1) return false;
  if (f.bidang.length && f.bidang.indexOf(t.bidang) === -1) return false;
  if (f.kesulitan.length && f.kesulitan.indexOf(t.kesulitan) === -1) return false;
  if (f.status.length && f.status.indexOf(statusTopik(t.id)) === -1) return false;
  if (f.konten.length) {
    const punya = { Video: t.video.length > 0, Simulasi: !!t.simulasi, Kuis: t.kuis.length > 0 };
    const semuaAda = f.konten.every(function (k) { return punya[k]; });
    if (!semuaAda) return false;
  }
  return true;
}

function urutkan(daftar, cara) {
  const bobot = { Mudah: 1, Sedang: 2, Menantang: 3 };
  const hasil = daftar.slice();
  if (cara === "judul") hasil.sort(function (a, b) { return a.judul.localeCompare(b.judul, "id"); });
  else if (cara === "progres") hasil.sort(function (a, b) { return persenTopik(b.id) - persenTopik(a.id); });
  else if (cara === "kesulitan") hasil.sort(function (a, b) { return bobot[a.kesulitan] - bobot[b.kesulitan]; });
  else hasil.sort(function (a, b) { return b.urutan - a.urutan; }); // terbaru
  return hasil;
}

function gambarPaginasi(jumlahHalaman) {
  const el = $("#paginasi");
  if (jumlahHalaman <= 1) {
    el.innerHTML = '<button type="button" disabled aria-label="Sebelumnya">&lsaquo;</button>' +
      '<button type="button" class="aktif" aria-current="page">1</button>' +
      '<button type="button" disabled aria-label="Berikutnya">&rsaquo;</button>';
    return;
  }
  let html = '<button type="button" data-hal="' + (halamanAktif - 1) + '" ' + (halamanAktif === 1 ? "disabled" : "") + ' aria-label="Sebelumnya">&lsaquo;</button>';
  for (let i = 1; i <= jumlahHalaman; i++) {
    html += '<button type="button" data-hal="' + i + '" class="' + (i === halamanAktif ? "aktif" : "") + '">' + i + "</button>";
  }
  html += '<button type="button" data-hal="' + (halamanAktif + 1) + '" ' + (halamanAktif === jumlahHalaman ? "disabled" : "") + ' aria-label="Berikutnya">&rsaquo;</button>';
  el.innerHTML = html;
}

// Menyaring, mengurutkan, lalu menggambar kartu
function tampilkanKatalog() {
  const kata = $("#input-cari").value.trim().toLowerCase();
  const f = {
    jenjang: nilaiFilter("jenjang"),
    bidang: nilaiFilter("bidang"),
    kesulitan: nilaiFilter("kesulitan"),
    konten: nilaiFilter("konten"),
    status: nilaiFilter("status")
  };
  const hasil = urutkan(TOPIK.filter(function (t) { return topikCocok(t, kata, f); }), $("#urutan").value);
  const jumlahHalaman = Math.max(1, Math.ceil(hasil.length / PER_HALAMAN));
  if (halamanAktif > jumlahHalaman) halamanAktif = jumlahHalaman;
  const mulai = (halamanAktif - 1) * PER_HALAMAN;
  const tampil = hasil.slice(mulai, mulai + PER_HALAMAN);

  $("#info-hasil").textContent = "Menampilkan " + tampil.length + " dari " + hasil.length + " topik";
  if (tampil.length === 0) {
    $("#daftar-topik").innerHTML = '<div class="kartu tidak-ada"><h3>Topik tidak ditemukan</h3><p class="teks-redup">Coba kata kunci lain atau klik Reset pada panel filter.</p></div>';
  } else {
    $("#daftar-topik").innerHTML = tampil.map(kartuKatalog).join("");
  }
  gambarPaginasi(jumlahHalaman);
}

document.addEventListener("DOMContentLoaded", function () {
  // Isi awal dari alamat halaman, mis. katalog.html?jenjang=SD/MI atau ?q=atom
  const jenjangUrl = ambilParam("jenjang");
  if (jenjangUrl) {
    semua('#form-filter input[name="jenjang"]').forEach(function (c) {
      if (c.value === jenjangUrl) c.checked = true;
    });
  }
  if (ambilParam("q")) $("#input-cari").value = ambilParam("q");

  // Tombol Cari
  $("#form-cari").addEventListener("submit", function (e) {
    e.preventDefault();
    halamanAktif = 1;
    tampilkanKatalog();
  });

  // Tombol Terapkan Filter
  $("#form-filter").addEventListener("submit", function (e) {
    e.preventDefault();
    halamanAktif = 1;
    tampilkanKatalog();
  });

  // Tombol Reset
  $("#tombol-reset").addEventListener("click", function () {
    semua('#form-filter input[type="checkbox"]').forEach(function (c) { c.checked = false; });
    $("#input-cari").value = "";
    $("#urutan").value = "terbaru";
    halamanAktif = 1;
    tampilkanKatalog();
  });

  // Pilihan urutan
  $("#urutan").addEventListener("change", function () {
    halamanAktif = 1;
    tampilkanKatalog();
  });

  // Klik tombol paginasi
  $("#paginasi").addEventListener("click", function (e) {
    const tombol = e.target.closest("button[data-hal]");
    if (!tombol || tombol.disabled) return;
    halamanAktif = Number(tombol.getAttribute("data-hal"));
    tampilkanKatalog();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  tampilkanKatalog();
});
