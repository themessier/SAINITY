/* ==========================================================
   app.js  -  Fungsi UMUM yang dipakai semua halaman SAINITY
   ----------------------------------------------------------
   Isi file ini:
   1. Fungsi bantu kecil (utilitas)
   2. Penyimpanan data pengguna di browser (localStorage)
   3. Akun: daftar, masuk, keluar, akun demo
   4. Progres topik, level, XP, badge, misi, streak
   5. Tampilan bersama: navbar, menu hamburger, tab, notifikasi
   Dimuat KEDUA di setiap halaman (setelah data.js).
   ========================================================== */

/* ---------- 1. Utilitas ---------- */

// Mengambil SATU elemen HTML dengan selektor CSS
function $(selektor, induk) {
  return (induk || document).querySelector(selektor);
}

// Mengambil SEMUA elemen yang cocok, hasilnya berupa array
function semua(selektor, induk) {
  return Array.from((induk || document).querySelectorAll(selektor));
}

// Membaca parameter di alamat halaman, contoh: topik.html?id=wujud-zat
function ambilParam(nama) {
  return new URLSearchParams(window.location.search).get(nama);
}

// 1620 menjadi "1.620"
function formatAngka(n) {
  return Number(n).toLocaleString("id-ID");
}

// Mencegah teks buatan pengguna dibaca sebagai kode HTML
function aman(teks) {
  return String(teks)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Mengubah objek tanggal menjadi teks "2026-11-04" (waktu lokal)
function tgl(d) {
  const bulan = String(d.getMonth() + 1).padStart(2, "0");
  const hari = String(d.getDate()).padStart(2, "0");
  return d.getFullYear() + "-" + bulan + "-" + hari;
}

function tanggalHariIni() {
  return tgl(new Date());
}

// Menggeser tanggal sebanyak n hari (boleh negatif)
function geserHari(d, n) {
  const hasil = new Date(d);
  hasil.setDate(hasil.getDate() + n);
  return hasil;
}

// Tanggal hari Senin pada minggu berjalan
function awalMinggu() {
  const sekarang = new Date();
  const selisih = (sekarang.getDay() + 6) % 7; // Senin = 0
  return tgl(geserHari(sekarang, -selisih));
}

// "2026-11-20" menjadi "20 November 2026"
function formatTanggal(teks) {
  const bagian = teks.split("-");
  const d = new Date(Number(bagian[0]), Number(bagian[1]) - 1, Number(bagian[2]));
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}

function cariTopik(id) {
  return TOPIK.find(function (t) { return t.id === id; });
}

function urlTopik(id) {
  return "topik.html?id=" + id;
}

function urlBelajar(id, tab) {
  return "belajar.html?id=" + id + "&tab=" + (tab || "materi");
}

// Nama class CSS untuk label jenjang: "SD/MI" menjadi "sd"
function kelasJenjang(jenjang) {
  return jenjang.split("/")[0].toLowerCase();
}

function htmlLabelTopik(t) {
  return '<span class="label label-' + kelasJenjang(t.jenjang) + '">' + t.jenjang + "</span>" +
         '<span class="label label-kesulitan">' + t.kesulitan + "</span>";
}

/* ---------- 2. Penyimpanan di browser ---------- */
/* Data disimpan di localStorage browser (tanpa server). Setiap
   pengguna punya satu "kotak data" bernama sainity_user_<nama>. */

const KUNCI_AKTIF = "sainity_aktif";          // nama pengguna yang sedang masuk
const KUNCI_KELAS = "sainity_data_kelas";     // kelas dan tugas buatan guru

function bacaStorage(kunci) {
  try { return localStorage.getItem(kunci); } catch (e) { return null; }
}

function tulisStorage(kunci, nilai) {
  try { localStorage.setItem(kunci, nilai); } catch (e) { /* diabaikan */ }
}

function hapusStorage(kunci) {
  try { localStorage.removeItem(kunci); } catch (e) { /* diabaikan */ }
}

function kunciUser(nama) {
  return "sainity_user_" + nama.trim().toLowerCase();
}

// Membaca data pengguna yang sedang masuk (null jika belum masuk)
function muatState() {
  const nama = bacaStorage(KUNCI_AKTIF);
  if (!nama) return null;
  const mentah = bacaStorage(kunciUser(nama));
  if (!mentah) return null;
  try { return JSON.parse(mentah); } catch (e) { return null; }
}

// "state" berisi seluruh data pengguna aktif; null berarti tamu
let state = muatState();

// Menyimpan state ke browser. Untuk akun online, cloud.js ikut mengirimnya
// ke database (cloudSimpan). Akun demo hanya disimpan di browser.
function simpan() {
  if (!state) return;
  state.diperbarui = Date.now();
  tulisStorage(kunciUser(state.akun.nama), JSON.stringify(state));
  if (state.akun.cloud && typeof cloudSimpan === "function") cloudSimpan();
}

/* ---------- 3. Akun ---------- */

function stateBaru(nama, jenjang, peran) {
  return {
    akun: { nama: nama.trim(), jenjang: jenjang, peran: peran, tampilPeringkat: true },
    xp: 0,
    streak: 0,
    hariTerakhir: null,
    hariBelajar: [],
    topik: {},
    selesai: {},
    badge: [],
    harian: { tanggal: "", video: false, simulasi: false, kuis: false, bonus: false },
    misiHarianSelesai: 0,
    mingguanDiambil: "",
    riwayatKuis: [],
    log: [],
    terakhir: null,
    kelasKode: null,
    hasilTerakhir: null
  };
}

function akunSudahAda(nama) {
  return bacaStorage(kunciUser(nama)) !== null;
}

function daftarAkun(nama, jenjang, peran) {
  if (akunSudahAda(nama)) return false;
  const baru = stateBaru(nama, jenjang, peran);
  tulisStorage(kunciUser(nama), JSON.stringify(baru));
  tulisStorage(KUNCI_AKTIF, nama.trim());
  return true;
}

function masukAkun(nama) {
  if (!akunSudahAda(nama)) return false;
  tulisStorage(KUNCI_AKTIF, nama.trim());
  return true;
}

function keluarAkun() {
  hapusStorage(KUNCI_AKTIF);
}

function hapusAkunAktif() {
  if (!state) return;
  hapusStorage(kunciUser(state.akun.nama));
  hapusStorage(KUNCI_AKTIF);
}

// Akun contoh yang meniru data pada wireframe (Level 4, 620 XP)
function buatAkunDemo() {
  const nama = "Siswa Demo";
  const s = stateBaru(nama, "SMP/MTs", "siswa");
  const hariIni = new Date();

  // Setiap isi: [jumlah materi selesai, jumlah video selesai, simulasi?, skor kuis atau null]
  const contoh = {
    "makhluk-hidup": [4, 2, true, 85],
    "wujud-zat": [3, 1, true, 60],
    "getaran-gelombang": [4, 2, true, null],
    "gaya-gerak": [4, 1, false, null],
    "sistem-organ": [1, 0, true, 30],
    "struktur-atom": [4, 2, true, 95],
    "sel-jaringan": [2, 0, false, 40]
  };
  let urut = 1;
  Object.keys(contoh).forEach(function (id) {
    const t = cariTopik(id);
    const c = contoh[id];
    const adaKuis = c[3] !== null;
    s.topik[id] = {
      materi: t.materi.map(function (_, i) { return i < c[0]; }),
      video: t.video.map(function (_, i) { return i < c[1]; }),
      simulasi: c[2],
      kuis: adaKuis,
      skorTerbaik: adaKuis ? c[3] : 0,
      percobaan: adaKuis ? 1 : 0,
      tuntas: id === "struktur-atom"
    };
    if (c[0] === t.materi.length) s.selesai["materi:" + id] = 1;
    for (let i = 0; i < c[1]; i++) s.selesai["video:" + id + ":" + i] = 1;
    if (c[2]) s.selesai["simulasi:" + id] = 1;
    if (adaKuis) {
      s.selesai["kuis:" + id] = 1;
      s.riwayatKuis.push({
        id: id,
        judul: t.judul,
        skor: c[3],
        benar: Math.round(c[3] / 100 * t.kuis.length),
        total: t.kuis.length,
        xp: 0,
        tgl: tgl(geserHari(hariIni, -urut)),
        detik: 150 + urut * 20
      });
      urut++;
    }
  });

  s.xp = 620;
  s.streak = 5;
  s.hariTerakhir = tgl(hariIni);
  for (let i = 4; i >= 0; i--) s.hariBelajar.push(tgl(geserHari(hariIni, -i)));
  s.harian = { tanggal: tgl(hariIni), video: true, simulasi: true, kuis: false, bonus: false };
  s.misiHarianSelesai = 10;
  s.terakhir = "gaya-gerak";
  s.kelasKode = "IPA7A";
  s.badge = [
    { id: "langkah-pertama", tgl: tgl(geserHari(hariIni, -20)) },
    { id: "penjelajah-rajin", tgl: tgl(geserHari(hariIni, -12)) },
    { id: "pemburu-misi", tgl: tgl(geserHari(hariIni, -9)) },
    { id: "penakluk-struktur-atom", tgl: tgl(geserHari(hariIni, -7)) },
    { id: "bintang-kuis", tgl: tgl(geserHari(hariIni, -4)) },
    { id: "ahli-simulasi", tgl: tgl(geserHari(hariIni, -1)) }
  ];
  s.log = [
    { teks: "Menonton video: Kecepatan, Percepatan, dan Gesekan (contoh)", xp: 15, tgl: tgl(hariIni) },
    { teks: "Menyelesaikan simulasi: Neuron (contoh)", xp: 20, tgl: tgl(hariIni) },
    { teks: "Kuis Struktur Atom (contoh)", xp: 50, tgl: tgl(geserHari(hariIni, -4)) }
  ];

  tulisStorage(kunciUser(nama), JSON.stringify(s));
  tulisStorage(KUNCI_AKTIF, nama);
}

/* ---------- 4. Progres, level, XP, badge, misi ---------- */

// Mengambil (atau membuat) catatan progres satu topik milik pengguna
function dataTopik(id) {
  if (!state) return null;
  if (!state.topik[id]) {
    const t = cariTopik(id);
    state.topik[id] = {
      materi: t.materi.map(function () { return false; }),
      video: t.video.map(function () { return false; }),
      simulasi: false,
      kuis: false,
      skorTerbaik: 0,
      percobaan: 0,
      tuntas: false
    };
  }
  return state.topik[id];
}

// Mengambil catatan topik TANPA membuatnya (null jika belum dimulai)
function lihatTopik(id) {
  return state && state.topik[id] ? state.topik[id] : null;
}

function semuaTrue(daftar) {
  return daftar.every(function (x) { return x === true; });
}

function langkahLengkap(d) {
  return semuaTrue(d.materi) && semuaTrue(d.video) && d.simulasi && d.kuis;
}

// Persen progres topik = rata-rata empat langkah (materi, video, simulasi, kuis)
function persenTopik(id) {
  const d = lihatTopik(id);
  if (!d) return 0;
  const m = d.materi.filter(Boolean).length / d.materi.length;
  const v = d.video.filter(Boolean).length / d.video.length;
  return Math.round((m + v + (d.simulasi ? 1 : 0) + (d.kuis ? 1 : 0)) / 4 * 100);
}

// Tingkat penguasaan sesuai Tabel 12 laporan
function penguasaan(id) {
  const d = lihatTopik(id);
  if (!d) return "Belum dimulai";
  if (d.skorTerbaik >= 90 && langkahLengkap(d)) return "Tuntas";
  if (d.skorTerbaik >= 80) return "Mahir";
  if (d.skorTerbaik >= 50) return "Berkembang";
  return "Mulai";
}

// Status untuk filter katalog: Belum dimulai / Berjalan / Tuntas
function statusTopik(id) {
  const p = penguasaan(id);
  if (p === "Belum dimulai") return "Belum dimulai";
  if (p === "Tuntas") return "Tuntas";
  return "Berjalan";
}

// Daftar empat langkah topik beserta status dan keterangannya
function langkahTopik(id) {
  const t = cariTopik(id);
  const d = lihatTopik(id);
  const m = d ? d.materi.filter(Boolean).length : 0;
  const v = d ? d.video.filter(Boolean).length : 0;
  return [
    { kunci: "materi", label: "Materi", selesai: !!d && semuaTrue(d.materi), info: m + " dari " + t.materi.length + " bagian" },
    { kunci: "video", label: "Video", selesai: !!d && semuaTrue(d.video), info: v + " dari " + t.video.length + " video" },
    { kunci: "simulasi", label: "Simulasi", selesai: !!d && d.simulasi, info: d && d.simulasi ? "Selesai" : "Belum dicoba" },
    { kunci: "kuis", label: "Kuis", selesai: !!d && d.kuis, info: d && d.kuis ? "Skor terbaik " + d.skorTerbaik + "%" : "Belum dikerjakan" }
  ];
}

// Langkah berikutnya yang perlu dikerjakan (untuk "Lanjutkan Belajar")
function langkahBerikut(id) {
  const t = cariTopik(id);
  const d = lihatTopik(id);
  if (!d) return { kunci: "materi", teks: "Materi 1 dari " + t.materi.length };
  if (!semuaTrue(d.materi)) {
    return { kunci: "materi", teks: "Materi " + (d.materi.filter(Boolean).length + 1) + " dari " + t.materi.length };
  }
  if (!semuaTrue(d.video)) {
    return { kunci: "video", teks: "Video " + (d.video.filter(Boolean).length + 1) + " dari " + t.video.length };
  }
  if (!d.simulasi) return { kunci: "simulasi", teks: "Simulasi" };
  return { kunci: "kuis", teks: d.kuis ? "Ulangi kuis" : "Kuis" };
}

// Menghitung level dari jumlah XP. Bar progres = XP / batas level berikutnya (sesuai wireframe)
function infoLevel(xp) {
  let idx = 0;
  for (let i = 0; i < LEVEL.length; i++) {
    if (xp >= LEVEL[i].xp) idx = i;
  }
  const berikut = LEVEL[idx + 1] || null;
  return {
    level: LEVEL[idx].level,
    gelar: LEVEL[idx].gelar,
    berikut: berikut,
    persen: berikut ? Math.min(100, Math.round(xp / berikut.xp * 100)) : 100
  };
}

function tampilkanToast(teks) {
  let wadah = $("#toast-wadah");
  if (!wadah) {
    wadah = document.createElement("div");
    wadah.id = "toast-wadah";
    wadah.setAttribute("aria-live", "polite");
    document.body.appendChild(wadah);
  }
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = teks;
  wadah.appendChild(toast);
  setTimeout(function () { toast.classList.add("hilang"); }, 3200);
  setTimeout(function () { toast.remove(); }, 3700);
}

// Menambah XP, mencatat riwayat, dan memeriksa kenaikan level
function tambahXP(jumlah, alasan, tanpaToast) {
  if (!state || jumlah <= 0) return 0;
  const levelLama = infoLevel(state.xp).level;
  state.xp += jumlah;
  state.log.unshift({ teks: alasan, xp: jumlah, tgl: tanggalHariIni() });
  if (state.log.length > 80) state.log.length = 80;
  const levelBaru = infoLevel(state.xp);
  if (!tanpaToast) tampilkanToast("+" + jumlah + " XP - " + alasan);
  if (levelBaru.level > levelLama) {
    tampilkanToast("Naik level! Sekarang Level " + levelBaru.level + " (" + levelBaru.gelar + ")");
  }
  simpan();
  isiNavbar();
  return jumlah;
}

function xpDengan(dasar, ulang) {
  return ulang ? Math.round(dasar * XP.ulang) : dasar;
}

/* --- Badge --- */
function daftarBadgeLengkap() {
  const penakluk = TOPIK.map(function (t) {
    return { id: "penakluk-" + t.id, nama: "Penakluk Topik: " + t.judul, syarat: "Menuntaskan topik " + t.judul + "." };
  });
  return BADGE_UMUM.concat(penakluk);
}

function punyaBadge(id) {
  return state.badge.some(function (b) { return b.id === id; });
}

function beriBadge(id) {
  if (!state || punyaBadge(id)) return;
  state.badge.push({ id: id, tgl: tanggalHariIni() });
  const b = daftarBadgeLengkap().find(function (x) { return x.id === id; });
  tampilkanToast("Badge baru: " + (b ? b.nama : id));
}

function hitungKunci(awalan) {
  return Object.keys(state.selesai).filter(function (k) { return k.indexOf(awalan) === 0; }).length;
}

function periksaBadge() {
  if (hitungKunci("materi:") >= 1) beriBadge("langkah-pertama");
  if (hitungKunci("simulasi:") >= 5) beriBadge("ahli-simulasi");
  const kuis90 = state.riwayatKuis.filter(function (r) { return r.skor >= 90; }).length;
  if (kuis90 >= 5) beriBadge("bintang-kuis");
  if (state.misiHarianSelesai >= 10) beriBadge("pemburu-misi");
}

/* --- Streak, misi harian, misi mingguan --- */
function catatHariBelajar() {
  const hariIni = tanggalHariIni();
  if (state.hariTerakhir === hariIni) return;
  const kemarin = tgl(geserHari(new Date(), -1));
  state.streak = state.hariTerakhir === kemarin ? state.streak + 1 : 1;
  state.hariTerakhir = hariIni;
  state.hariBelajar.push(hariIni);
  if (state.hariBelajar.length > 120) state.hariBelajar.shift();
  if (state.streak % 7 === 0) {
    tambahXP(XP.streak7, "Streak " + state.streak + " hari");
    beriBadge("penjelajah-rajin");
  }
}

// Misi harian hari ini (otomatis kembali kosong saat ganti hari)
function harianHariIni() {
  const hariIni = tanggalHariIni();
  if (!state) return { video: false, simulasi: false, kuis: false, bonus: false };
  if (!state.harian || state.harian.tanggal !== hariIni) {
    state.harian = { tanggal: hariIni, video: false, simulasi: false, kuis: false, bonus: false };
  }
  return state.harian;
}

function catatMisiHarian(jenis) {
  const h = harianHariIni();
  h[jenis] = true;
  if (h.video && h.simulasi && h.kuis && !h.bonus) {
    h.bonus = true;
    state.misiHarianSelesai += 1;
    tambahXP(XP.bonusHarian, "Bonus misi harian selesai");
  }
}

function infoMingguan() {
  const awal = awalMinggu();
  return {
    hari: state.hariBelajar.filter(function (d) { return d >= awal; }).length,
    kuis: state.riwayatKuis.filter(function (r) { return r.tgl >= awal; }).length,
    selesai: state.mingguanDiambil === awal
  };
}

function periksaMingguan() {
  const m = infoMingguan();
  if (!m.selesai && m.hari >= 4 && m.kuis >= 3) {
    state.mingguanDiambil = awalMinggu();
    tambahXP(XP.mingguan, "Misi mingguan selesai");
  }
}

// Dipanggil setiap kali pengguna menyelesaikan aktivitas belajar
function catatAktivitas(jenis) {
  if (!state) return;
  catatHariBelajar();
  if (jenis === "video" || jenis === "simulasi" || jenis === "kuis") catatMisiHarian(jenis);
  periksaMingguan();
  periksaBadge();
  simpan();
}

// Menyelesaikan satu aktivitas (video, simulasi, materi) dan memberi XP.
// Jika sudah pernah, XP hanya 25%.
function selesaikanAktivitas(kunci, xpDasar, label, jenis) {
  if (!state) return 0;
  const ulang = !!state.selesai[kunci];
  state.selesai[kunci] = (state.selesai[kunci] || 0) + 1;
  const xp = xpDengan(xpDasar, ulang);
  tambahXP(xp, label + (ulang ? " (ulang, 25%)" : ""));
  catatAktivitas(jenis);
  return xp;
}

// Memeriksa apakah topik sudah Tuntas. Jika ya, beri hadiah topik dan badge.
function periksaTuntas(id) {
  const d = lihatTopik(id);
  if (!d || d.tuntas) return false;
  if (d.skorTerbaik >= 90 && langkahLengkap(d)) {
    d.tuntas = true;
    tambahXP(XP.tuntas, "Menuntaskan topik: " + cariTopik(id).judul);
    beriBadge("penakluk-" + id);
    simpan();
    return true;
  }
  return false;
}

// Menandai topik sebagai topik terakhir yang dibuka
function catatTerakhir(id) {
  if (!state) return;
  dataTopik(id);
  state.terakhir = id;
  simpan();
}

/* --- Data kelas (contoh + buatan guru) --- */
function dataKelasTersimpan() {
  const mentah = bacaStorage(KUNCI_KELAS);
  if (!mentah) return { buatan: [], tugasTambahan: {} };
  try { return JSON.parse(mentah); } catch (e) { return { buatan: [], tugasTambahan: {} }; }
}

function simpanDataKelas(data) {
  tulisStorage(KUNCI_KELAS, JSON.stringify(data));
}

function semuaKelas() {
  const data = dataKelasTersimpan();
  return KELAS_CONTOH.concat(data.buatan);
}

function cariKelas(kode) {
  const k = String(kode).trim().toUpperCase();
  return semuaKelas().find(function (x) { return x.kode === k; }) || null;
}

function tugasKelas(kelas) {
  const data = dataKelasTersimpan();
  return kelas.tugas.concat(data.tugasTambahan[kelas.kode] || []);
}


/* --- XP minggu ini dan peringkat kelas --- */
function xpMingguIni() {
  const awal = awalMinggu();
  return state.log.filter(function (l) { return l.tgl >= awal; })
    .reduce(function (jumlah, l) { return jumlah + l.xp; }, 0);
}

// Daftar peringkat kelas yang diikuti pengguna (null bila belum bergabung)
function peringkatKelas() {
  if (!state || !state.kelasKode) return null;
  const kelas = cariKelas(state.kelasKode);
  if (!kelas) return null;
  const daftar = kelas.siswa.map(function (s) { return { nama: s.nama, xp: s.xp, saya: false }; });
  if (state.akun.tampilPeringkat) daftar.push({ nama: "Kamu", xp: state.xp, saya: true });
  daftar.sort(function (a, b) { return b.xp - a.xp; });
  return { kelas: kelas, daftar: daftar };
}

/* ---------- 5. Tampilan bersama ---------- */

// Mengisi bagian kanan navbar: tombol Masuk/Daftar atau indikator level
function isiNavbar() {
  const el = $("#nav-akun");
  if (!el) return;
  if (state) {
    const lv = infoLevel(state.xp);
    el.innerHTML =
      '<a class="indikator-level" href="profil.html" title="Profil ' + aman(state.akun.nama) + '">' +
      '<span class="avatar">' + aman(state.akun.nama.charAt(0).toUpperCase()) + "</span>" +
      "<span>Lv " + lv.level + " &middot; " + formatAngka(state.xp) + " XP</span></a>";
  } else {
    el.innerHTML = '<a class="tombol tombol-cyan tombol-kecil" href="masuk.html">Masuk / Daftar</a>';
  }
}

// Menandai menu yang aktif berdasarkan atribut data-halaman di <body>
function tandaiMenuAktif() {
  const halaman = document.body.getAttribute("data-halaman");
  semua("#menu-utama a").forEach(function (a) {
    if (a.getAttribute("data-menu") === halaman) {
      a.classList.add("aktif");
      a.setAttribute("aria-current", "page");
    }
  });
}

// Tombol hamburger untuk ponsel
function siapkanHamburger() {
  const tombol = $("#tombol-menu");
  const header = $("#header-situs");
  if (!tombol || !header) return;
  tombol.addEventListener("click", function () {
    const terbuka = header.classList.toggle("menu-terbuka");
    tombol.setAttribute("aria-expanded", terbuka ? "true" : "false");
  });
}

// Kotak ajakan masuk untuk halaman yang butuh akun
function htmlPerluMasuk(teks) {
  return '<div class="kartu kotak-info">' +
    "<h2>Masuk dulu, yuk!</h2>" +
    "<p>" + teks + "</p>" +
    '<a class="tombol tombol-cyan" href="masuk.html">Masuk / Daftar</a> ' +
    '<a class="tombol tombol-garis" href="katalog.html">Lihat Katalog</a></div>';
}

/* --- Tab --- */
/* Struktur HTML: tombol .tab[data-tab="nama"] dan panel .tab-panel[data-panel="nama"].
   Tab aktif dibaca dari alamat (?tab=nama) agar bisa ditautkan. */
function aktifkanTab(nama, saatGanti) {
  const tombol = semua(".tab[data-tab]");
  const adaTab = tombol.some(function (t) { return t.getAttribute("data-tab") === nama; });
  if (!adaTab && tombol.length) nama = tombol[0].getAttribute("data-tab");
  tombol.forEach(function (t) {
    const aktif = t.getAttribute("data-tab") === nama;
    t.classList.toggle("aktif", aktif);
    t.setAttribute("aria-selected", aktif ? "true" : "false");
  });
  semua(".tab-panel[data-panel]").forEach(function (p) {
    p.hidden = p.getAttribute("data-panel") !== nama;
  });
  try {
    const url = new URL(window.location.href);
    url.searchParams.set("tab", nama);
    window.history.replaceState(null, "", url.toString());
  } catch (e) { /* di beberapa browser lokal ini tidak diizinkan; abaikan */ }
  if (saatGanti) saatGanti(nama);
}

function siapkanTab(bawaan, saatGanti) {
  semua(".tab[data-tab]").forEach(function (t) {
    t.addEventListener("click", function () {
      aktifkanTab(t.getAttribute("data-tab"), saatGanti);
    });
  });
  aktifkanTab(ambilParam("tab") || bawaan, saatGanti);
}

// Daftar empat langkah topik (dipakai halaman topik dan belajar)
function htmlDaftarLangkah(id, tabAktif) {
  return langkahTopik(id).map(function (l) {
    const ikon = l.selesai
      ? '<img class="langkah-ikon" src="assets/icons/check.svg" alt="Selesai" width="28" height="28">'
      : '<span class="langkah-ikon lingkaran" aria-hidden="true"></span>';
    return '<li><a href="' + urlBelajar(id, l.kunci) + '" data-langkah="' + l.kunci + '" class="' + (l.kunci === tabAktif ? "aktif" : "") + '">' +
      ikon + '<span><strong>' + l.label + '</strong><br><small class="teks-redup">' + l.info + "</small></span></a></li>";
  }).join("");
}

/* --- Bilah progres (HTML kecil yang dipakai berulang) --- */
function htmlBar(persen, kelasTambahan) {
  return '<div class="bar ' + (kelasTambahan || "") + '" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + persen + '">' +
         '<div class="bar-isi" style="width:' + persen + '%"></div></div>';
}

/* --- Jalankan saat halaman selesai dimuat --- */
document.addEventListener("DOMContentLoaded", function () {
  isiNavbar();
  tandaiMenuAktif();
  siapkanHamburger();
});
