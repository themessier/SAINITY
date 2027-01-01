/* ==========================================================
   kelas.js  -  Halaman KELAS (gabung kelas, penugasan, laporan guru)
   Data kelas contoh ada di data.js. Kelas dan tugas buatan guru
   disimpan di browser (localStorage).
   ========================================================== */

function tampilkanPesan(id, teks, benar) {
  const el = $(id);
  el.textContent = teks;
  el.className = "pesan " + (benar ? "pesan-benar" : "pesan-salah");
  el.hidden = false;
}

function kelasSaya() {
  return state && state.kelasKode ? cariKelas(state.kelasKode) : null;
}

function jadiGuru() {
  return state && state.akun.peran === "guru";
}

/* --- Tab Gabung Kelas --- */
function isiStatusKelas() {
  const k = kelasSaya();
  $("#status-kelas").innerHTML = k
    ? '<p class="pesan pesan-benar">Kamu tergabung di <strong>' + aman(k.nama) + "</strong> (kode " + k.kode + "). Guru: " + aman(k.guru) + ".</p>"
    : '<p class="teks-redup">Kamu belum bergabung ke kelas mana pun.</p>';
  $("#kartu-buat-kelas").hidden = !jadiGuru();
}

function buatKode(nama) {
  const huruf = nama.replace(/[^a-zA-Z]/g, "").toUpperCase().slice(0, 4) || "KLS";
  let kode;
  do {
    kode = huruf + Math.floor(100 + Math.random() * 900);
  } while (cariKelas(kode));
  return kode;
}

/* --- Tab Penugasan --- */
function isiPenugasan() {
  const k = kelasSaya();
  const el = $("#isi-penugasan");
  $("#kartu-buat-tugas").hidden = !(jadiGuru() && k);
  if (!k) {
    el.innerHTML = '<p>Gabung ke kelas dahulu untuk melihat penugasan.</p>';
    return;
  }
  const daftar = tugasKelas(k);
  if (daftar.length === 0) {
    el.innerHTML = "<p>Belum ada tugas di " + aman(k.nama) + ".</p>";
    return;
  }
  const hariIni = tanggalHariIni();
  el.innerHTML = '<p class="teks-redup">' + aman(k.nama) + ". Tugas dianggap selesai bila skor kuis terbaikmu 80% atau lebih.</p><ul class=\"daftar-tugas\">" +
    daftar.map(function (tg) {
      const t = cariTopik(tg.topik);
      if (!t) return "";
      const d = lihatTopik(tg.topik);
      const selesai = !!d && d.skorTerbaik >= 80;
      let status = selesai ? "Selesai" : (tg.tenggat < hariIni ? "Terlambat" : "Belum selesai");
      const kelasStatus = selesai ? "status-selesai" : (tg.tenggat < hariIni ? "status-telat" : "status-belum");
      return '<li><div><a href="' + urlTopik(t.id) + '"><strong>' + t.judul + "</strong></a> " +
        '<span class="label label-' + kelasJenjang(t.jenjang) + '">' + t.jenjang + "</span>" +
        "<p>" + aman(tg.catatan) + '</p><small class="teks-redup">Tenggat: ' + formatTanggal(tg.tenggat) + "</small></div>" +
        '<span class="' + kelasStatus + '">' + status + "</span></li>";
    }).join("") + "</ul>";
}

/* --- Tab Laporan Kelas (guru) --- */
function isiLaporan() {
  const el = $("#isi-laporan");
  const k = kelasSaya();
  if (!jadiGuru()) {
    el.innerHTML = '<p>Laporan kelas hanya tersedia untuk akun dengan peran <strong>Guru</strong>. Ubah peran di <a href="profil.html">Pengaturan Profil</a> bila diperlukan.</p>';
    return;
  }
  if (!k) {
    el.innerHTML = "<p>Gabung atau buat kelas terlebih dahulu.</p>";
    return;
  }
  if (k.siswa.length === 0) {
    el.innerHTML = "<p>Kelas " + aman(k.nama) + " belum memiliki siswa. Bagikan kode <strong>" + k.kode + "</strong> kepada siswa.</p>";
    return;
  }
  const urut = k.siswa.slice().sort(function (a, b) { return b.xp - a.xp; });
  const rata = Math.round(urut.reduce(function (j, s) { return j + s.xp; }, 0) / urut.length);
  el.innerHTML = '<p class="teks-redup">' + aman(k.nama) + " &middot; " + urut.length + " siswa &middot; rata-rata " + formatAngka(rata) + " XP</p>" +
    '<table class="tabel"><thead><tr><th>Nama</th><th>Total XP</th><th>Level</th><th>Kemajuan menuju level tertinggi</th></tr></thead><tbody>' +
    urut.map(function (s) {
      const lv = infoLevel(s.xp);
      const persen = Math.min(100, Math.round(s.xp / LEVEL[LEVEL.length - 1].xp * 100));
      return "<tr><td>" + aman(s.nama) + "</td><td>" + formatAngka(s.xp) + "</td><td>" + lv.level + " &middot; " + lv.gelar + "</td><td>" + htmlBar(persen) + "</td></tr>";
    }).join("") + '</tbody></table><p class="teks-kecil teks-redup">Data siswa adalah contoh. Laporan nyata memerlukan server agar progres setiap siswa dapat dikumpulkan.</p>';
}

function segarkanSemua() {
  isiStatusKelas();
  isiPenugasan();
  isiLaporan();
}

document.addEventListener("DOMContentLoaded", function () {
  if (!state) {
    $("#kelas-isi").hidden = true;
    $("#kelas-tamu").innerHTML = htmlPerluMasuk("Masuk untuk bergabung ke kelas dan melihat penugasan.");
    return;
  }

  // Pilihan topik untuk form tugas guru
  $("#tugas-topik").innerHTML = TOPIK.map(function (t) { return '<option value="' + t.id + '">' + t.judul + " (" + t.jenjang + ")</option>"; }).join("");

  // Gabung kelas
  $("#form-gabung").addEventListener("submit", function (e) {
    e.preventDefault();
    const k = cariKelas($("#kode-kelas").value);
    if (!k) {
      tampilkanPesan("#pesan-gabung", "Kode kelas tidak ditemukan. Periksa kembali kode dari gurumu.", false);
      return;
    }
    state.kelasKode = k.kode;
    simpan();
    tampilkanPesan("#pesan-gabung", "Berhasil bergabung ke " + k.nama + ".", true);
    $("#kode-kelas").value = "";
    segarkanSemua();
  });

  // Guru membuat kelas
  $("#form-buat-kelas").addEventListener("submit", function (e) {
    e.preventDefault();
    const nama = $("#nama-kelas").value.trim();
    if (!nama) {
      tampilkanPesan("#pesan-buat", "Isi nama kelas terlebih dahulu.", false);
      return;
    }
    const kode = buatKode(nama);
    const data = dataKelasTersimpan();
    data.buatan.push({ kode: kode, nama: nama, guru: state.akun.nama, siswa: [], tugas: [] });
    simpanDataKelas(data);
    state.kelasKode = kode;
    simpan();
    tampilkanPesan("#pesan-buat", "Kelas dibuat. Kode kelas: " + kode, true);
    $("#nama-kelas").value = "";
    segarkanSemua();
  });

  // Guru memberi tugas
  $("#form-tugas").addEventListener("submit", function (e) {
    e.preventDefault();
    const k = kelasSaya();
    const tenggat = $("#tugas-tenggat").value;
    if (!k || !tenggat) {
      tampilkanPesan("#pesan-tugas", "Pilih tenggat tugas terlebih dahulu.", false);
      return;
    }
    const data = dataKelasTersimpan();
    if (!data.tugasTambahan[k.kode]) data.tugasTambahan[k.kode] = [];
    data.tugasTambahan[k.kode].push({
      id: "tb" + Date.now(),
      topik: $("#tugas-topik").value,
      catatan: $("#tugas-catatan").value.trim() || "Raih skor kuis minimal 80%.",
      tenggat: tenggat
    });
    simpanDataKelas(data);
    tampilkanPesan("#pesan-tugas", "Tugas disimpan.", true);
    $("#tugas-catatan").value = "";
    segarkanSemua();
  });

  segarkanSemua();
  siapkanTab("gabung");
});
