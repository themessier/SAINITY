/* ==========================================================
   data.js  -  Semua DATA SAINITY (bukan logika)
   ----------------------------------------------------------
   File ini berisi daftar topik, soal kuis, level, badge, dan
   data contoh. Untuk menambah topik baru, salin salah satu
   objek topik di bagian TOPIK lalu ubah isinya.
   Dimuat PERTAMA di setiap halaman (sebelum app.js).
   ========================================================== */

/* ---------- Pengaturan XP (sesuai Tabel 9 laporan) ---------- */
const XP = {
  materi: 10,        // menyelesaikan satu materi (semua bagian dibaca)
  video: 15,         // menonton satu video sampai selesai
  simulasi: 20,      // menyelesaikan satu simulasi
  kuisPerSoal: 5,    // jawaban benar pada kuis
  kuisMaks: 50,      // maksimal XP kuis per percobaan
  bonusKuis: 20,     // bonus skor kuis >= 80%
  bonusHarian: 30,   // seluruh misi harian selesai
  mingguan: 100,     // misi mingguan selesai
  streak7: 50,       // streak 7 hari
  tuntas: 120,       // hadiah menuntaskan topik
  ulang: 0.25        // mengulang aktivitas yang sama hanya 25%
};

/* ---------- Tingkatan level (Tabel 10) ---------- */
const LEVEL = [
  { level: 1, gelar: "Penjelajah", xp: 0 },
  { level: 2, gelar: "Pengamat", xp: 100 },
  { level: 3, gelar: "Penyelidik", xp: 300 },
  { level: 4, gelar: "Peneliti", xp: 600 },
  { level: 5, gelar: "Penemu", xp: 1000 },
  { level: 6, gelar: "Ilmuwan", xp: 1500 },
  { level: 7, gelar: "Inovator", xp: 2200 }
];

/* ---------- Badge umum (Tabel 11). Badge "Penakluk Topik"
   dibuat otomatis untuk setiap topik di app.js ---------- */
const BADGE_UMUM = [
  { id: "langkah-pertama", nama: "Langkah Pertama", syarat: "Menyelesaikan materi pertama." },
  { id: "penjelajah-rajin", nama: "Penjelajah Rajin", syarat: "Belajar 7 hari berturut-turut." },
  { id: "ahli-simulasi", nama: "Ahli Simulasi", syarat: "Menyelesaikan 5 simulasi." },
  { id: "bintang-kuis", nama: "Bintang Kuis", syarat: "Meraih skor 90% atau lebih pada 5 kuis." },
  { id: "pemburu-misi", nama: "Pemburu Misi", syarat: "Menyelesaikan 10 misi harian." }
];

/* ---------- Tingkat penguasaan (Tabel 12) ---------- */
const PENGUASAAN = [
  { nama: "Mulai", aturan: "Topik baru dimulai atau skor kuis terbaik di bawah 50%." },
  { nama: "Berkembang", aturan: "Skor kuis terbaik 50-79%." },
  { nama: "Mahir", aturan: "Skor kuis terbaik 80-89%." },
  { nama: "Tuntas", aturan: "Skor kuis terbaik 90% atau lebih dan seluruh langkah topik selesai." }
];

/* ---------- Data contoh peringkat & kelas (tanpa server,
   jadi ini hanya contoh. Isi dengan data nyata bila ada server) ---------- */
const PERINGKAT_MINGGUAN = [
  { nama: "Aisyah", xp: 240 },
  { nama: "Raka", xp: 205 },
  { nama: "Dina", xp: 180 },
  { nama: "Salsa", xp: 150 },
  { nama: "Bima", xp: 120 },
  { nama: "Citra", xp: 95 },
  { nama: "Fajar", xp: 60 }
];

const KELAS_CONTOH = [
  {
    kode: "IPA7A",
    nama: "IPA Kelas VII-A",
    guru: "Bu Rina",
    siswa: [
      { nama: "Raka", xp: 980 },
      { nama: "Dina", xp: 910 },
      { nama: "Salsa", xp: 870 },
      { nama: "Bima", xp: 540 },
      { nama: "Citra", xp: 420 }
    ],
    tugas: [
      { id: "t1", topik: "getaran-gelombang", catatan: "Pelajari materinya, lalu raih skor kuis minimal 80%.", tenggat: "2026-11-20" },
      { id: "t2", topik: "gaya-gerak", catatan: "Raih skor kuis minimal 80%.", tenggat: "2026-11-27" }
    ]
  },
  {
    kode: "FISIKA10",
    nama: "Fisika Kelas X",
    guru: "Pak Dimas",
    siswa: [
      { nama: "Alya", xp: 760 },
      { nama: "Rendi", xp: 640 },
      { nama: "Tiara", xp: 380 }
    ],
    tugas: [
      { id: "t1", topik: "hukum-newton", catatan: "Pelajari materinya, lalu raih skor kuis minimal 80%.", tenggat: "2026-11-25" }
    ]
  }
];

/* ==========================================================
   DAFTAR TOPIK
   Setiap topik punya: materi (4 bagian), video (2), simulasi (1),
   dan kuis. Struktur soal kuis:
   { t: teks soal, o: [4 pilihan], b: nomor jawaban benar (mulai 0),
     p: petunjuk, h: pembahasan, g: gambar (opsional) }
   ========================================================== */
const TOPIK = [

  /* ------------------------- SD/MI ------------------------- */
  {
    id: "makhluk-hidup",
    judul: "Makhluk Hidup dan Lingkungannya",
    jenjang: "SD/MI",
    bidang: "IPAS",
    kesulitan: "Mudah",
    populer: false,
    urutan: 1,
    gambar: "assets/img/topik/makhluk-hidup.svg",
    ringkasan: "Mengenal ciri makhluk hidup, tempat hidupnya, rantai makanan, dan cara menjaga lingkungan.",
    materi: [
      {
        judul: "Ciri-ciri Makhluk Hidup",
        isi: [
          "Makhluk hidup memiliki ciri yang membedakannya dari benda mati. Makhluk hidup membutuhkan makanan, bernapas, tumbuh, berkembang biak, bergerak, peka terhadap rangsang, dan mengeluarkan sisa zat dari tubuhnya.",
          "Contohnya, kucing bernapas dan makan, sedangkan batu tidak. Pohon mangga tumbuh makin besar dan menghasilkan buah untuk berkembang biak."
        ]
      },
      {
        judul: "Habitat dan Adaptasi",
        isi: [
          "Habitat adalah tempat hidup makhluk hidup, misalnya sungai untuk ikan dan hutan untuk harimau. Habitat menyediakan makanan, air, dan tempat berlindung.",
          "Adaptasi adalah penyesuaian makhluk hidup terhadap lingkungannya. Kaktus berdaun duri agar tidak banyak kehilangan air di gurun. Bebek berselaput di kakinya agar mudah berenang."
        ]
      },
      {
        judul: "Rantai Makanan",
        isi: [
          "Rantai makanan menunjukkan siapa memakan siapa. Tumbuhan hijau disebut produsen karena membuat makanannya sendiri. Hewan yang memakan tumbuhan atau hewan lain disebut konsumen.",
          "Pengurai, seperti jamur dan bakteri, mengurai sisa makhluk hidup menjadi zat yang menyuburkan tanah. Contoh rantai makanan: padi, tikus, ular, elang. Tanda panah menunjukkan arah perpindahan makanan dan energi."
        ]
      },
      {
        judul: "Menjaga Lingkungan",
        isi: [
          "Semua makhluk hidup saling bergantung. Jika satu bagian rantai makanan rusak, bagian lain ikut terganggu. Karena itu lingkungan harus dijaga.",
          "Kita dapat membuang sampah pada tempatnya, menanam pohon, menghemat air dan listrik, serta tidak menangkap hewan liar secara berlebihan."
        ]
      }
    ],
    ringkasanMateri: [
      "Makhluk hidup makan, bernapas, tumbuh, berkembang biak, bergerak, peka rangsang, dan mengeluarkan sisa.",
      "Adaptasi membantu makhluk hidup bertahan di habitatnya.",
      "Produsen, konsumen, dan pengurai saling terhubung dalam rantai makanan."
    ],
    glosarium: [
      { istilah: "Habitat", arti: "Tempat hidup makhluk hidup." },
      { istilah: "Adaptasi", arti: "Penyesuaian makhluk hidup terhadap lingkungannya." },
      { istilah: "Produsen", arti: "Makhluk hidup yang membuat makanannya sendiri, yaitu tumbuhan hijau." },
      { istilah: "Pengurai", arti: "Makhluk hidup yang menguraikan sisa makhluk hidup lain, seperti jamur." }
    ],
    video: [
      { judul: "Mengenal Ciri-Ciri Makhluk Hidup", durasi: "4:30", berkas: "makhluk-hidup-1.mp4", poin: ["Tujuh ciri makhluk hidup", "Perbedaan makhluk hidup dan benda mati", "Contoh di sekitar rumah"] },
      { judul: "Rantai Makanan di Sekitar Kita", durasi: "5:00", berkas: "makhluk-hidup-2.mp4", poin: ["Produsen, konsumen, pengurai", "Membaca arah panah", "Menyusun rantai makanan sawah"] }
    ],
    simulasi: {
      judul: "Seleksi Alam (Natural Selection)",
      sumber: "PhET Interactive Simulations, University of Colorado Boulder",
      url: "https://phet.colorado.edu/id/simulations/natural-selection",
      pertanyaan: [
        "Pilih lingkungan Khatulistiwa lalu Arktik. Warna bulu kelinci apa yang makin banyak bertahan di masing-masing lingkungan?",
        "Mengapa kelinci yang warnanya mirip lingkungan lebih sulit ditemukan pemangsa?",
        "Hubungkan hasil percobaanmu dengan arti adaptasi. Tuliskan dengan kata-katamu sendiri."
      ]
    },
    kuis: [
      { t: "Berikut ini yang termasuk ciri makhluk hidup adalah ...", o: ["Tidak membutuhkan makanan", "Tumbuh dan berkembang biak", "Tidak peka terhadap rangsang", "Tidak bernapas"], b: 1, p: "Pikirkan hewan peliharaanmu. Apa yang ia lakukan?", h: "Makhluk hidup tumbuh dan berkembang biak. Ciri lainnya adalah makan, bernapas, bergerak, peka rangsang, dan mengeluarkan sisa." },
      { t: "Tempat hidup suatu makhluk hidup disebut ...", o: ["Adaptasi", "Populasi", "Habitat", "Konsumen"], b: 2, p: "Ikan hidup di sungai. Sungai adalah apanya ikan?", h: "Habitat adalah tempat hidup makhluk hidup yang menyediakan makanan, air, dan tempat berlindung." },
      { t: "Dalam rantai makanan, tumbuhan hijau berperan sebagai ...", o: ["Produsen", "Konsumen", "Pengurai", "Pemangsa"], b: 0, p: "Tumbuhan hijau membuat makanannya sendiri.", h: "Tumbuhan hijau membuat makanan sendiri melalui fotosintesis sehingga disebut produsen." },
      { t: "Perhatikan rantai makanan: padi, tikus, ular, elang. Konsumen tingkat pertama adalah ...", o: ["Padi", "Tikus", "Ular", "Elang"], b: 1, p: "Konsumen tingkat pertama memakan produsen.", h: "Tikus memakan padi (produsen), sehingga tikus adalah konsumen tingkat pertama." },
      { t: "Kaktus berdaun duri. Hal ini membantu kaktus untuk ...", o: ["Mudah dimakan hewan", "Menyerap banyak air hujan", "Tidak banyak kehilangan air di gurun", "Berpindah tempat"], b: 2, p: "Gurun itu sangat kering.", h: "Daun berbentuk duri mengurangi penguapan sehingga kaktus hemat air. Ini contoh adaptasi bentuk tubuh." },
      { t: "Tindakan yang membantu menjaga kelestarian lingkungan adalah ...", o: ["Membuang sampah ke sungai", "Menebang pohon sembarangan", "Membakar sampah di hutan", "Menanam pohon di halaman"], b: 3, p: "Pilih tindakan yang menambah, bukan merusak.", h: "Menanam pohon menjaga udara tetap bersih, mencegah banjir, dan menyediakan habitat." }
    ]
  },

  {
    id: "wujud-zat",
    judul: "Wujud Zat dan Perubahannya",
    jenjang: "SD/MI",
    bidang: "IPAS",
    kesulitan: "Mudah",
    populer: true,
    urutan: 2,
    gambar: "assets/img/topik/wujud-zat.svg",
    ringkasan: "Mengenal tiga wujud zat, susunan partikelnya, dan peristiwa perubahan wujud sehari-hari.",
    materi: [
      {
        judul: "Tiga Wujud Zat",
        isi: [
          "Zat di sekitar kita ada tiga wujud utama, yaitu padat, cair, dan gas. Zat padat memiliki bentuk dan volume tetap, seperti batu dan buku.",
          "Zat cair memiliki volume tetap tetapi bentuknya mengikuti wadah, seperti air dan minyak. Gas tidak punya bentuk dan volume tetap sehingga mengisi seluruh ruang, seperti udara di dalam balon."
        ]
      },
      {
        judul: "Partikel Penyusun Zat",
        isi: [
          "Semua zat tersusun dari partikel yang sangat kecil. Pada zat padat, partikel tersusun rapat dan teratur serta hanya bergetar di tempatnya.",
          "Pada zat cair, partikel berdekatan tetapi dapat bergeser. Pada gas, partikel berjauhan dan bergerak bebas ke segala arah."
        ]
      },
      {
        judul: "Perubahan Wujud Zat",
        isi: [
          "Zat dapat berubah wujud ketika dipanaskan atau didinginkan. Padat menjadi cair disebut mencair, cair menjadi padat disebut membeku, cair menjadi gas disebut menguap, dan gas menjadi cair disebut mengembun.",
          "Ada juga perubahan langsung dari padat menjadi gas yang disebut menyublim, misalnya kapur barus. Kebalikannya, gas menjadi padat, disebut mengkristal."
        ]
      },
      {
        judul: "Perubahan Sementara dan Perubahan Tetap",
        isi: [
          "Perubahan wujud seperti es mencair dapat kembali ke bentuk semula karena zatnya tidak berubah menjadi zat baru. Kertas yang disobek juga hanya berubah bentuk.",
          "Sebaliknya, kayu yang terbakar menjadi arang dan abu tidak dapat kembali menjadi kayu karena terbentuk zat baru."
        ]
      }
    ],
    ringkasanMateri: [
      "Wujud zat ada tiga: padat, cair, dan gas.",
      "Perubahan wujud meliputi mencair, membeku, menguap, mengembun, menyublim, dan mengkristal.",
      "Es mencair dapat kembali, tetapi kayu terbakar tidak dapat kembali."
    ],
    glosarium: [
      { istilah: "Partikel", arti: "Bagian zat yang sangat kecil." },
      { istilah: "Menguap", arti: "Perubahan wujud cair menjadi gas." },
      { istilah: "Mengembun", arti: "Perubahan wujud gas menjadi cair." },
      { istilah: "Menyublim", arti: "Perubahan wujud padat langsung menjadi gas." }
    ],
    video: [
      { judul: "Tiga Wujud Zat", durasi: "4:00", berkas: "wujud-zat-1.mp4", poin: ["Ciri zat padat, cair, dan gas", "Susunan partikel", "Contoh di dapur"] },
      { judul: "Percobaan Es Mencair dan Air Menguap", durasi: "5:30", berkas: "wujud-zat-2.mp4", poin: ["Memanaskan es batu", "Mengamati uap air", "Menyimpulkan perubahan wujud"] }
    ],
    simulasi: {
      judul: "Wujud Zat: Dasar (States of Matter: Basics)",
      sumber: "PhET Interactive Simulations, University of Colorado Boulder",
      url: "https://phet.colorado.edu/id/simulations/states-of-matter-basics",
      pertanyaan: [
        "Pilih air. Ubah dari padat ke cair lalu ke gas. Bagaimana gerak partikelnya pada tiap wujud?",
        "Apa yang terjadi pada partikel ketika zat didinginkan?",
        "Gambarkan atau jelaskan susunan partikel pada zat padat, cair, dan gas."
      ]
    },
    kuis: [
      { t: "Zat yang bentuk dan volumenya tetap adalah zat ...", o: ["Gas", "Cair", "Padat", "Uap"], b: 2, p: "Bayangkan sebuah batu. Apakah bentuknya berubah?", h: "Zat padat memiliki bentuk dan volume tetap." },
      { t: "Air selalu mengikuti bentuk wadahnya. Air termasuk zat ...", o: ["Padat", "Cair", "Gas", "Beku"], b: 1, p: "Air dalam gelas dan air dalam botol bentuknya berbeda.", h: "Zat cair bentuknya berubah mengikuti wadah, tetapi volumenya tetap." },
      { t: "Es batu berubah menjadi air. Peristiwa ini disebut ...", o: ["Membeku", "Menguap", "Mencair", "Mengembun"], b: 2, p: "Padat berubah menjadi cair.", h: "Perubahan wujud padat menjadi cair disebut mencair." },
      { t: "Butir-butir air muncul di luar gelas berisi es. Hal ini terjadi karena uap air di udara ...", o: ["Menguap", "Mengembun", "Membeku", "Menyublim"], b: 1, p: "Uap air bertemu permukaan gelas yang dingin.", h: "Uap air (gas) yang bersentuhan dengan permukaan dingin berubah menjadi air. Peristiwa ini disebut mengembun." },
      { t: "Kapur barus di lemari lama-lama mengecil dan habis tanpa menjadi cair. Peristiwa ini disebut ...", o: ["Menguap", "Menyublim", "Mengembun", "Membeku"], b: 1, p: "Padat langsung menjadi gas.", h: "Kapur barus berubah dari padat langsung menjadi gas. Perubahan ini disebut menyublim." },
      { t: "Perubahan berikut yang tidak dapat kembali ke bentuk semula adalah ...", o: ["Es mencair", "Air menguap", "Kayu terbakar menjadi arang", "Air membeku"], b: 2, p: "Cari perubahan yang menghasilkan zat baru.", h: "Kayu yang terbakar menjadi arang dan abu, yaitu zat baru, sehingga tidak dapat kembali menjadi kayu." }
    ]
  },

  {
    id: "bunyi-cahaya",
    judul: "Bunyi dan Cahaya",
    jenjang: "SD/MI",
    bidang: "IPAS",
    kesulitan: "Sedang",
    populer: false,
    urutan: 3,
    gambar: "assets/img/topik/bunyi-cahaya.svg",
    ringkasan: "Menyelidiki asal bunyi, perambatannya, serta sifat-sifat cahaya dan bayangan.",
    materi: [
      {
        judul: "Bunyi Berasal dari Getaran",
        isi: [
          "Bunyi dihasilkan oleh benda yang bergetar. Senar gitar yang dipetik bergetar sehingga menghasilkan bunyi. Jika getarannya berhenti, bunyi pun berhenti.",
          "Bunyi merambat melalui zat padat, cair, dan gas. Bunyi tidak dapat merambat di ruang hampa karena tidak ada zat yang dapat bergetar."
        ]
      },
      {
        judul: "Sifat-sifat Bunyi",
        isi: [
          "Bunyi dapat nyaring atau lemah, dan dapat tinggi atau rendah. Bunyi juga dapat dipantulkan oleh dinding yang keras dan luas.",
          "Bunyi pantul yang terdengar setelah bunyi asli disebut gema. Gema sering terdengar di gua atau gedung besar yang kosong."
        ]
      },
      {
        judul: "Cahaya dan Bayangan",
        isi: [
          "Cahaya bersumber dari benda yang memancarkan cahaya, seperti matahari dan lampu. Cahaya merambat lurus sehingga dapat membentuk bayangan.",
          "Bayangan terbentuk ketika cahaya terhalang benda yang tidak dapat ditembus cahaya (benda buram). Benda bening meneruskan cahaya sehingga bayangannya samar."
        ]
      },
      {
        judul: "Pemantulan dan Pembiasan Cahaya",
        isi: [
          "Cahaya yang mengenai cermin dipantulkan sehingga kita dapat melihat bayangan diri. Permukaan yang halus memantulkan cahaya dengan teratur.",
          "Ketika cahaya berpindah dari udara ke air, arahnya membelok. Peristiwa ini disebut pembiasan, dan membuat pensil di dalam gelas berisi air tampak bengkok."
        ]
      }
    ],
    ringkasanMateri: [
      "Bunyi berasal dari benda bergetar dan membutuhkan zat untuk merambat.",
      "Bunyi dapat dipantulkan sehingga menimbulkan gema.",
      "Cahaya merambat lurus, dapat dipantulkan, dan dapat dibiaskan."
    ],
    glosarium: [
      { istilah: "Getaran", arti: "Gerak bolak-balik suatu benda." },
      { istilah: "Gema", arti: "Bunyi pantul yang terdengar setelah bunyi asli." },
      { istilah: "Pemantulan", arti: "Cahaya atau bunyi yang memantul ketika mengenai suatu permukaan." },
      { istilah: "Pembiasan", arti: "Pembelokan arah cahaya saat berpindah dari satu zat ke zat lain." }
    ],
    video: [
      { judul: "Dari Mana Bunyi Berasal?", durasi: "4:00", berkas: "bunyi-cahaya-1.mp4", poin: ["Getaran senar dan selaput drum", "Bunyi merambat lewat apa saja", "Gema di gua"] },
      { judul: "Cahaya dan Bayangan", durasi: "5:00", berkas: "bunyi-cahaya-2.mp4", poin: ["Cahaya merambat lurus", "Membuat bayangan dengan senter", "Pensil bengkok dalam air"] }
    ],
    simulasi: {
      judul: "Pengantar Gelombang (Waves Intro)",
      sumber: "PhET Interactive Simulations, University of Colorado Boulder",
      url: "https://phet.colorado.edu/id/simulations/waves-intro",
      pertanyaan: [
        "Buka layar Bunyi (Sound). Apa yang terlihat ketika pembicara menghasilkan bunyi?",
        "Apa yang terjadi pada bunyi ketika kamu mengubah amplitudo? Apa kaitannya dengan bunyi nyaring dan lemah?",
        "Buka layar Cahaya (Light). Apakah cahaya juga merambat? Tuliskan pengamatanmu."
      ]
    },
    kuis: [
      { t: "Bunyi dihasilkan oleh benda yang ...", o: ["Diam", "Bergetar", "Panas", "Terang"], b: 1, p: "Sentuh leher saat kamu bernyanyi. Apa yang terasa?", h: "Setiap bunyi berasal dari benda yang bergetar." },
      { t: "Bunyi tidak dapat merambat melalui ...", o: ["Udara", "Air", "Besi", "Ruang hampa"], b: 3, p: "Bunyi membutuhkan zat untuk merambat.", h: "Di ruang hampa tidak ada zat yang dapat bergetar, sehingga bunyi tidak dapat merambat." },
      { t: "Gema terjadi karena bunyi ...", o: ["Dipantulkan", "Dibiaskan", "Tidak merambat", "Berubah menjadi cahaya"], b: 0, p: "Bunyi mengenai dinding yang luas dan keras.", h: "Gema adalah bunyi pantul yang terdengar setelah bunyi aslinya." },
      { t: "Cahaya merambat dalam garis ...", o: ["Melengkung", "Lurus", "Berputar", "Zig-zag"], b: 1, p: "Ingat bagaimana cahaya senter terlihat saat berkabut.", h: "Cahaya merambat lurus. Itulah sebabnya bayangan terbentuk bila ada benda yang menghalanginya." },
      { t: "Pensil di dalam gelas berisi air tampak bengkok. Peristiwa ini disebabkan oleh ...", o: ["Pemantulan cahaya", "Pembiasan cahaya", "Penyerapan cahaya", "Bunyi pantul"], b: 1, p: "Cahaya berpindah dari air ke udara.", h: "Cahaya membelok ketika berpindah dari air ke udara. Peristiwa ini disebut pembiasan." },
      { t: "Benda yang menghasilkan bayangan paling gelap ketika disinari senter adalah ...", o: ["Kaca bening", "Plastik bening", "Karton tebal", "Air jernih"], b: 2, p: "Pilih benda yang tidak meneruskan cahaya.", h: "Karton tebal tidak dapat ditembus cahaya sehingga bayangannya paling gelap." }
    ]
  },

  /* ------------------------- SMP/MTs ------------------------- */
  {
    id: "getaran-gelombang",
    judul: "Getaran dan Gelombang",
    jenjang: "SMP/MTs",
    bidang: "IPA",
    kesulitan: "Sedang",
    populer: false,
    urutan: 4,
    gambar: "assets/img/topik/getaran-gelombang.svg",
    ringkasan: "Memahami getaran, besaran gelombang, jenis gelombang, dan bunyi sebagai gelombang.",
    materi: [
      {
        judul: "Getaran",
        isi: [
          "Getaran adalah gerak bolak-balik suatu benda melalui titik setimbang. Satu getaran penuh adalah gerak dari titik awal, ke satu simpangan terjauh, ke simpangan terjauh lainnya, lalu kembali ke titik awal.",
          "Periode (T) adalah waktu untuk satu getaran penuh, dengan satuan sekon. Frekuensi (f) adalah banyak getaran per sekon, dengan satuan hertz (Hz). Hubungannya f = 1/T. Amplitudo adalah simpangan terjauh dari titik setimbang."
        ]
      },
      {
        judul: "Gelombang dan Jenisnya",
        isi: [
          "Gelombang adalah getaran yang merambat. Gelombang memindahkan energi tanpa memindahkan materi mediumnya.",
          "Pada gelombang transversal, arah getaran tegak lurus arah rambat, misalnya gelombang pada tali. Pada gelombang longitudinal, arah getaran sejajar arah rambat, misalnya gelombang bunyi dan gelombang pada pegas yang didorong-tarik."
        ]
      },
      {
        judul: "Cepat Rambat Gelombang",
        isi: [
          "Panjang gelombang (lambda) adalah jarak satu gelombang penuh, misalnya jarak dua puncak berurutan. Cepat rambat gelombang dihitung dengan v = lambda x f, atau v = lambda / T.",
          "Contoh: gelombang berfrekuensi 5 Hz dengan panjang gelombang 2 m memiliki cepat rambat v = 2 m x 5 Hz = 10 m/s."
        ]
      },
      {
        judul: "Bunyi sebagai Gelombang",
        isi: [
          "Bunyi adalah gelombang longitudinal yang membutuhkan medium. Telinga manusia normal dapat mendengar bunyi berfrekuensi 20 Hz sampai 20.000 Hz, disebut audiosonik.",
          "Frekuensi di bawah 20 Hz disebut infrasonik dan di atas 20.000 Hz disebut ultrasonik. Pemantulan bunyi dimanfaatkan pada sonar dan pemeriksaan USG."
        ]
      }
    ],
    ringkasanMateri: [
      "Frekuensi f = 1/T. Periode diukur dalam sekon dan frekuensi dalam hertz.",
      "Cepat rambat gelombang v = lambda x f.",
      "Bunyi adalah gelombang longitudinal yang terdengar pada 20 Hz sampai 20.000 Hz."
    ],
    glosarium: [
      { istilah: "Amplitudo", arti: "Simpangan terjauh dari titik setimbang." },
      { istilah: "Frekuensi", arti: "Banyak getaran atau gelombang tiap sekon (Hz)." },
      { istilah: "Periode", arti: "Waktu untuk satu getaran atau satu gelombang penuh (s)." },
      { istilah: "Panjang gelombang", arti: "Jarak yang ditempuh gelombang dalam satu periode (m)." }
    ],
    video: [
      { judul: "Getaran, Periode, dan Frekuensi", durasi: "5:30", berkas: "getaran-gelombang-1.mp4", poin: ["Percobaan bandul sederhana", "Menghitung T dan f", "Satuan hertz"] },
      { judul: "Gelombang Transversal dan Longitudinal", durasi: "6:00", berkas: "getaran-gelombang-2.mp4", poin: ["Gelombang pada tali dan pegas", "Panjang gelombang", "v = lambda x f"] }
    ],
    simulasi: {
      judul: "Gelombang pada Tali (Wave on a String)",
      sumber: "PhET Interactive Simulations, University of Colorado Boulder",
      url: "https://phet.colorado.edu/id/simulations/wave-on-a-string",
      pertanyaan: [
        "Naikkan frekuensi. Bagaimana perubahan panjang gelombang? Apa hubungan keduanya jika cepat rambat tetap?",
        "Ubah amplitudo. Apakah panjang gelombang ikut berubah?",
        "Gunakan penggaris dan pengatur waktu pada simulasi untuk menghitung v = lambda x f. Berapa nilai yang kamu peroleh?"
      ]
    },
    kuis: [
      { t: "Waktu yang diperlukan untuk satu kali getaran penuh disebut ...", o: ["Frekuensi", "Periode", "Amplitudo", "Panjang gelombang"], b: 1, p: "Satuannya sekon.", h: "Periode (T) adalah waktu untuk satu getaran penuh dengan satuan sekon." },
      { t: "Sebuah bandul bergetar 20 kali dalam 10 sekon. Frekuensinya adalah ...", o: ["0,5 Hz", "2 Hz", "10 Hz", "200 Hz"], b: 1, p: "f = jumlah getaran / waktu.", h: "f = 20 / 10 = 2 Hz." },
      { t: "Sebuah gelombang memiliki frekuensi 5 Hz dan panjang gelombang 2 m (lihat gambar). Berapa cepat rambat gelombang tersebut?", o: ["2,5 m/s", "7 m/s", "10 m/s", "0,4 m/s"], b: 2, p: "Gunakan v = lambda x f.", h: "Cepat rambat gelombang v = f x lambda = 5 Hz x 2 m = 10 m/s.", g: "assets/img/soal/gelombang.svg" },
      { t: "Contoh gelombang transversal adalah ...", o: ["Gelombang bunyi di udara", "Gelombang pada tali yang digetarkan naik-turun", "Gelombang pada pegas yang didorong dan ditarik searah", "Gelombang ultrasonik"], b: 1, p: "Arah getaran tegak lurus arah rambat.", h: "Pada tali yang digetarkan naik-turun, arah getaran tegak lurus arah rambat gelombang, sehingga disebut gelombang transversal." },
      { t: "Periode suatu getaran adalah 0,25 sekon. Frekuensinya adalah ...", o: ["4 Hz", "0,25 Hz", "25 Hz", "2 Hz"], b: 0, p: "f = 1/T.", h: "f = 1 / 0,25 = 4 Hz." },
      { t: "Gelombang bunyi merupakan gelombang ...", o: ["Transversal", "Longitudinal", "Elektromagnetik", "Permukaan"], b: 1, p: "Bunyi merambat sebagai rapatan dan renggangan.", h: "Bunyi merambat sebagai rapatan dan renggangan medium, sehingga arah getaran sejajar arah rambat. Ini adalah gelombang longitudinal." },
      { t: "Rentang frekuensi bunyi yang dapat didengar manusia normal adalah ...", o: ["Kurang dari 20 Hz", "Lebih dari 20.000 Hz", "0 Hz sampai 20 Hz", "20 Hz sampai 20.000 Hz"], b: 3, p: "Disebut audiosonik.", h: "Telinga manusia normal dapat mendengar 20 Hz sampai 20.000 Hz." },
      { t: "Sebuah gelombang memiliki panjang gelombang 0,5 m dan periode 0,1 s. Cepat rambatnya adalah ...", o: ["0,05 m/s", "5 m/s", "50 m/s", "0,2 m/s"], b: 1, p: "Gunakan v = lambda / T.", h: "v = lambda / T = 0,5 m / 0,1 s = 5 m/s." }
    ]
  },

  {
    id: "gaya-gerak",
    judul: "Gaya dan Gerak",
    jenjang: "SMP/MTs",
    bidang: "IPA",
    kesulitan: "Sedang",
    populer: true,
    urutan: 5,
    gambar: "assets/img/topik/gaya-gerak.svg",
    ringkasan: "Mempelajari gaya, resultan gaya, gerak lurus, serta hubungan massa, berat, dan gesekan.",
    materi: [
      {
        judul: "Pengertian Gaya",
        isi: [
          "Gaya adalah tarikan atau dorongan yang dapat mengubah bentuk, arah gerak, atau kecepatan suatu benda. Satuan gaya dalam SI adalah newton (N).",
          "Gaya memiliki besar dan arah sehingga digambarkan dengan anak panah. Panjang anak panah menunjukkan besar gaya."
        ]
      },
      {
        judul: "Resultan Gaya",
        isi: [
          "Resultan gaya adalah gabungan beberapa gaya yang bekerja pada satu benda. Gaya yang searah dijumlahkan, sedangkan gaya yang berlawanan arah dikurangkan, dan arah resultannya mengikuti gaya yang lebih besar.",
          "Jika resultan gaya sama dengan nol, gayanya seimbang. Benda yang diam tetap diam, dan benda yang bergerak lurus tetap bergerak dengan kecepatan tetap."
        ]
      },
      {
        judul: "Gerak Lurus",
        isi: [
          "Kecepatan adalah jarak yang ditempuh tiap satuan waktu: v = s / t. Pada gerak lurus beraturan (GLB), kecepatan benda tetap.",
          "Pada gerak lurus berubah beraturan (GLBB), kecepatan berubah secara teratur. Percepatan dihitung dengan a = perubahan kecepatan / waktu, dengan satuan m/s2."
        ]
      },
      {
        judul: "Massa, Berat, dan Gaya Gesek",
        isi: [
          "Massa adalah banyaknya zat dalam benda (kg) dan tidak berubah di mana pun. Berat adalah gaya gravitasi pada benda: w = m x g, dengan g di Bumi sekitar 10 m/s2.",
          "Gaya gesek muncul ketika dua permukaan bersentuhan dan selalu berlawanan arah dengan gerak benda. Gesekan dapat menguntungkan, seperti pada ban dan sepatu, tetapi juga dapat merugikan karena menghasilkan panas dan aus."
        ]
      }
    ],
    ringkasanMateri: [
      "Gaya diukur dalam newton dan merupakan besaran yang memiliki arah.",
      "Resultan gaya searah dijumlah, berlawanan arah dikurang.",
      "v = s / t, a = perubahan kecepatan / t, dan w = m x g."
    ],
    glosarium: [
      { istilah: "Newton (N)", arti: "Satuan gaya dalam SI." },
      { istilah: "Resultan", arti: "Gabungan seluruh gaya yang bekerja pada benda." },
      { istilah: "Percepatan", arti: "Perubahan kecepatan tiap satuan waktu." },
      { istilah: "Gaya gesek", arti: "Gaya yang melawan gerak dua permukaan yang bersentuhan." }
    ],
    video: [
      { judul: "Gaya dan Resultan Gaya", durasi: "5:00", berkas: "gaya-gerak-1.mp4", poin: ["Menggambar gaya dengan anak panah", "Menjumlah gaya searah dan berlawanan", "Gaya seimbang"] },
      { judul: "Kecepatan, Percepatan, dan Gesekan", durasi: "6:30", berkas: "gaya-gerak-2.mp4", poin: ["v = s/t", "Mobil yang dipercepat", "Gesekan menguntungkan dan merugikan"] }
    ],
    simulasi: {
      judul: "Gaya dan Gerak: Dasar (Forces and Motion: Basics)",
      sumber: "PhET Interactive Simulations, University of Colorado Boulder",
      url: "https://phet.colorado.edu/id/simulations/forces-and-motion-basics",
      pertanyaan: [
        "Pada layar Net Force, letakkan orang di kedua sisi dengan gaya tidak sama. Ke arah mana benda bergerak?",
        "Buat gaya yang seimbang. Apa yang terjadi pada gerak benda dan berapa resultan gayanya?",
        "Pada layar Friction, bandingkan gerak benda saat gesekan diperbesar dan dikurangi. Apa kesimpulanmu?"
      ]
    },
    kuis: [
      { t: "Satuan gaya dalam Sistem Internasional adalah ...", o: ["Kilogram", "Newton", "Joule", "Watt"], b: 1, p: "Satuan ini diambil dari nama seorang ilmuwan.", h: "Satuan SI untuk gaya adalah newton (N)." },
      { t: "Gaya dapat menyebabkan hal berikut, kecuali ...", o: ["Mengubah bentuk benda", "Mengubah arah gerak benda", "Mengubah warna benda", "Mengubah kelajuan benda"], b: 2, p: "Cari akibat yang bukan efek gaya.", h: "Gaya dapat mengubah bentuk, arah, dan kelajuan benda, tetapi tidak mengubah warna." },
      { t: "Perhatikan gambar. Besar dan arah resultan gaya pada balok adalah ...", o: ["14 N ke kanan", "6 N ke kiri", "6 N ke kanan", "0 N"], b: 2, p: "Gaya berlawanan arah dikurangkan.", h: "Resultan = 10 N - 4 N = 6 N, searah dengan gaya yang lebih besar, yaitu ke kanan.", g: "assets/img/soal/gaya.svg" },
      { t: "Resultan gaya pada sebuah benda yang semula diam adalah nol. Benda tersebut akan ...", o: ["Bergerak makin cepat", "Tetap diam", "Bergerak mundur", "Berputar"], b: 1, p: "Resultan nol berarti gaya seimbang.", h: "Jika resultan gaya nol, keadaan gerak benda tidak berubah sehingga benda yang diam tetap diam." },
      { t: "Sebuah motor menempuh 120 m dalam 8 sekon dengan kecepatan tetap. Kecepatannya adalah ...", o: ["0,07 m/s", "12 m/s", "15 m/s", "960 m/s"], b: 2, p: "v = s / t.", h: "v = 120 m / 8 s = 15 m/s." },
      { t: "Massa sebuah benda 5 kg. Jika g = 10 m/s2, beratnya adalah ...", o: ["5 N", "50 N", "0,5 N", "500 N"], b: 1, p: "w = m x g.", h: "w = 5 kg x 10 m/s2 = 50 N." },
      { t: "Gaya gesek yang bekerja pada benda yang bergerak selalu ...", o: ["Searah dengan gerak benda", "Berlawanan arah dengan gerak benda", "Tegak lurus gerak benda", "Bernilai nol"], b: 1, p: "Gesekan menghambat gerak.", h: "Gaya gesek selalu berlawanan arah dengan arah gerak benda sehingga menghambat gerak." },
      { t: "Kecepatan sebuah mobil naik dari 0 menjadi 20 m/s dalam 5 sekon. Percepatannya adalah ...", o: ["0,25 m/s2", "4 m/s2", "15 m/s2", "100 m/s2"], b: 1, p: "a = perubahan kecepatan / waktu.", h: "a = (20 - 0) / 5 = 4 m/s2." }
    ]
  },

  {
    id: "sistem-organ",
    judul: "Sistem Organ Manusia",
    jenjang: "SMP/MTs",
    bidang: "IPA",
    kesulitan: "Menantang",
    populer: false,
    urutan: 6,
    gambar: "assets/img/topik/sistem-organ.svg",
    ringkasan: "Mengenal sistem pencernaan, pernapasan, peredaran darah, ekskresi, dan saraf serta keterkaitannya.",
    materi: [
      {
        judul: "Sistem Pencernaan",
        isi: [
          "Sistem pencernaan mengubah makanan menjadi zat yang dapat diserap tubuh. Jalurnya: mulut, kerongkongan, lambung, usus halus, usus besar, dan anus.",
          "Pencernaan dibantu enzim. Penyerapan sari makanan terjadi terutama di usus halus, sedangkan usus besar menyerap air dan membentuk feses."
        ]
      },
      {
        judul: "Sistem Pernapasan",
        isi: [
          "Udara masuk melalui hidung, faring, laring, trakea, bronkus, lalu ke paru-paru. Di ujung bronkiolus terdapat alveolus, tempat pertukaran gas.",
          "Di alveolus, oksigen masuk ke darah dan karbon dioksida keluar dari darah. Saat menarik napas, diafragma berkontraksi dan mendatar sehingga rongga dada membesar."
        ]
      },
      {
        judul: "Sistem Peredaran Darah",
        isi: [
          "Jantung memompa darah ke seluruh tubuh melalui pembuluh darah: arteri membawa darah keluar dari jantung, vena membawa darah kembali ke jantung, dan kapiler menghubungkan keduanya sebagai tempat pertukaran zat.",
          "Darah terdiri dari plasma, sel darah merah (mengangkut oksigen dengan hemoglobin), sel darah putih (melawan penyakit), dan trombosit (membantu pembekuan darah)."
        ]
      },
      {
        judul: "Sistem Ekskresi dan Sistem Saraf",
        isi: [
          "Ekskresi adalah pengeluaran zat sisa metabolisme. Ginjal menyaring darah dan menghasilkan urin, kulit mengeluarkan keringat, dan paru-paru mengeluarkan karbon dioksida.",
          "Sistem saraf, terdiri atas otak, sumsum tulang belakang, dan saraf, menerima rangsang lalu mengoordinasikan tanggapan tubuh. Semua sistem organ bekerja saling terkait agar tubuh sehat."
        ]
      }
    ],
    ringkasanMateri: [
      "Penyerapan sari makanan terjadi di usus halus dan pertukaran gas terjadi di alveolus.",
      "Jantung, pembuluh darah, dan darah mengangkut oksigen dan zat makanan.",
      "Ginjal membentuk urin dan sistem saraf mengoordinasikan tanggapan terhadap rangsang."
    ],
    glosarium: [
      { istilah: "Enzim", arti: "Zat yang mempercepat pencernaan makanan." },
      { istilah: "Alveolus", arti: "Gelembung kecil di paru-paru tempat pertukaran gas." },
      { istilah: "Hemoglobin", arti: "Zat dalam sel darah merah yang mengikat oksigen." },
      { istilah: "Ekskresi", arti: "Pengeluaran zat sisa dari tubuh." }
    ],
    video: [
      { judul: "Perjalanan Makanan dan Udara dalam Tubuh", durasi: "6:00", berkas: "sistem-organ-1.mp4", poin: ["Jalur pencernaan", "Jalur pernapasan", "Pertukaran gas di alveolus"] },
      { judul: "Jantung, Darah, dan Ginjal", durasi: "6:30", berkas: "sistem-organ-2.mp4", poin: ["Siklus peredaran darah", "Komponen darah", "Cara ginjal membentuk urin"] }
    ],
    simulasi: {
      judul: "Neuron (Neuron)",
      sumber: "PhET Interactive Simulations, University of Colorado Boulder",
      url: "https://phet.colorado.edu/id/simulations/neuron",
      pertanyaan: [
        "Berikan rangsang pada neuron. Apa yang terjadi di sepanjang akson?",
        "Bagaimana kaitan hasil pengamatanmu dengan peran sistem saraf dalam menerima rangsang dan mengirim tanggapan?",
        "Jelaskan satu contoh kerja sama sistem saraf dengan sistem organ lain, misalnya saat berlari."
      ]
    },
    kuis: [
      { t: "Penyerapan sari makanan terutama terjadi di ...", o: ["Lambung", "Usus halus", "Usus besar", "Kerongkongan"], b: 1, p: "Dindingnya memiliki banyak vili.", h: "Usus halus memiliki vili yang memperluas permukaan untuk menyerap sari makanan." },
      { t: "Pertukaran oksigen dan karbon dioksida terjadi di ...", o: ["Trakea", "Bronkus", "Alveolus", "Faring"], b: 2, p: "Gelembung kecil di paru-paru.", h: "Alveolus berdinding tipis dan dikelilingi kapiler sehingga gas mudah berpindah." },
      { t: "Saat kita menarik napas, diafragma ...", o: ["Melengkung ke atas", "Berkontraksi dan mendatar", "Berelaksasi penuh", "Tidak bergerak"], b: 1, p: "Rongga dada harus membesar.", h: "Diafragma berkontraksi dan mendatar sehingga rongga dada membesar dan udara masuk." },
      { t: "Pembuluh darah yang membawa darah keluar dari jantung adalah ...", o: ["Vena", "Kapiler", "Arteri", "Pembuluh limfe"], b: 2, p: "Ingat: arteri = menjauhi jantung.", h: "Arteri membawa darah keluar dari jantung menuju seluruh tubuh." },
      { t: "Bagian darah yang berfungsi mengangkut oksigen adalah ...", o: ["Trombosit", "Sel darah merah", "Sel darah putih", "Plasma darah"], b: 1, p: "Mengandung hemoglobin.", h: "Hemoglobin pada sel darah merah mengikat oksigen dan mengangkutnya ke seluruh tubuh." },
      { t: "Organ yang menyaring darah dan menghasilkan urin adalah ...", o: ["Hati", "Paru-paru", "Usus besar", "Ginjal"], b: 3, p: "Organ berbentuk seperti kacang.", h: "Ginjal menyaring darah, membuang zat sisa, dan membentuk urin." },
      { t: "Urutan jalur makanan yang benar adalah ...", o: ["Mulut, kerongkongan, lambung, usus halus, usus besar, anus", "Mulut, lambung, kerongkongan, usus besar, usus halus, anus", "Mulut, kerongkongan, usus halus, lambung, usus besar, anus", "Mulut, usus halus, lambung, kerongkongan, anus, usus besar"], b: 0, p: "Ikuti perjalanan makanan dari mulut.", h: "Makanan melewati mulut, kerongkongan, lambung, usus halus, usus besar, lalu anus." },
      { t: "Sistem organ yang menerima rangsang dan mengoordinasikan tanggapan tubuh adalah ...", o: ["Sistem peredaran darah", "Sistem ekskresi", "Sistem pencernaan", "Sistem saraf"], b: 3, p: "Otak termasuk dalam sistem ini.", h: "Sistem saraf menerima rangsang melalui saraf sensorik dan mengoordinasikan tanggapan melalui otak dan sumsum tulang belakang." }
    ]
  },

  /* ------------------------- SMA/MA ------------------------- */
  {
    id: "hukum-newton",
    judul: "Hukum Newton",
    jenjang: "SMA/MA",
    bidang: "Fisika",
    kesulitan: "Menantang",
    populer: false,
    urutan: 7,
    gambar: "assets/img/topik/hukum-newton.svg",
    ringkasan: "Menganalisis gerak benda dengan Hukum I, II, dan III Newton serta penerapan gaya berat, normal, dan gesek.",
    materi: [
      {
        judul: "Hukum I Newton (Kelembaman)",
        isi: [
          "Hukum I Newton menyatakan bahwa jika resultan gaya pada suatu benda sama dengan nol (sigma F = 0), benda yang diam akan tetap diam dan benda yang bergerak akan tetap bergerak lurus beraturan.",
          "Sifat mempertahankan keadaan ini disebut kelembaman (inersia). Penumpang terdorong ke depan saat bus mengerem mendadak adalah contohnya, karena tubuh cenderung mempertahankan geraknya."
        ]
      },
      {
        judul: "Hukum II Newton",
        isi: [
          "Percepatan benda berbanding lurus dengan resultan gaya dan berbanding terbalik dengan massanya: a = sigma F / m, atau sigma F = m x a. Satuan 1 N = 1 kg m/s2.",
          "Contoh: benda 2 kg diberi gaya resultan 10 N pada lantai licin akan mengalami percepatan a = 10 / 2 = 5 m/s2 searah gaya."
        ]
      },
      {
        judul: "Hukum III Newton (Aksi-Reaksi)",
        isi: [
          "Jika benda A memberi gaya pada benda B (aksi), maka benda B memberi gaya pada benda A yang sama besar dan berlawanan arah (reaksi): F aksi = - F reaksi.",
          "Pasangan aksi-reaksi bekerja pada dua benda yang berbeda sehingga tidak saling meniadakan. Contohnya dorongan roket oleh gas buang dan kaki yang mendorong tanah ke belakang saat berjalan."
        ]
      },
      {
        judul: "Penerapan: Berat, Gaya Normal, dan Gaya Gesek",
        isi: [
          "Berat adalah gaya gravitasi pada benda: w = m x g. Gaya normal (N) adalah gaya dari permukaan yang menahan benda dan tegak lurus permukaan. Pada bidang datar tanpa gaya vertikal lain, N = w.",
          "Gaya gesek kinetis dihitung dengan f = mu x N, dengan mu koefisien gesek. Pada bidang datar kasar: sigma F = F - f = m x a. Massa benda tetap di mana pun, sedangkan beratnya bergantung pada percepatan gravitasi."
        ]
      }
    ],
    ringkasanMateri: [
      "Hukum I: sigma F = 0 berarti keadaan gerak benda tidak berubah.",
      "Hukum II: sigma F = m x a.",
      "Hukum III: gaya aksi-reaksi sama besar, berlawanan arah, dan bekerja pada dua benda berbeda."
    ],
    glosarium: [
      { istilah: "Inersia", arti: "Kecenderungan benda mempertahankan keadaan geraknya." },
      { istilah: "Gaya normal", arti: "Gaya dari permukaan yang tegak lurus permukaan." },
      { istilah: "Koefisien gesek", arti: "Bilangan yang menyatakan kekasaran dua permukaan." },
      { istilah: "Aksi-reaksi", arti: "Pasangan gaya yang sama besar dan berlawanan arah pada dua benda." }
    ],
    video: [
      { judul: "Hukum I dan II Newton", durasi: "6:30", berkas: "hukum-newton-1.mp4", poin: ["Kelembaman dalam kehidupan", "sigma F = m x a", "Contoh soal"] },
      { judul: "Hukum III Newton dan Gaya Gesek", durasi: "7:00", berkas: "hukum-newton-2.mp4", poin: ["Pasangan aksi-reaksi", "Gaya normal dan gaya berat", "Soal gaya gesek"] }
    ],
    simulasi: {
      judul: "Rampa: Gaya dan Gerak (Ramp: Forces and Motion)",
      sumber: "PhET Interactive Simulations, University of Colorado Boulder",
      url: "https://phet.colorado.edu/id/simulations/ramp-forces-and-motion",
      pertanyaan: [
        "Dorong benda dengan gaya yang bervariasi dan catat percepatannya. Apakah percepatan sebanding dengan gaya? Sajikan dalam tabel atau grafik.",
        "Ubah massa benda dengan gaya yang sama. Bagaimana percepatannya berubah?",
        "Tentukan besar gaya gesek saat benda bergerak dengan kecepatan tetap. Jelaskan dengan Hukum I Newton."
      ]
    },
    kuis: [
      { t: "Penumpang terdorong ke depan ketika bus mengerem mendadak. Peristiwa ini dijelaskan oleh ...", o: ["Hukum I Newton", "Hukum II Newton", "Hukum III Newton", "Hukum Gravitasi Newton"], b: 0, p: "Tubuh cenderung mempertahankan geraknya.", h: "Penumpang cenderung mempertahankan gerak lurusnya meskipun bus berhenti. Ini adalah kelembaman (Hukum I Newton)." },
      { t: "Benda bermassa 2 kg diberi gaya resultan 10 N pada lantai licin. Percepatannya adalah ...", o: ["20 m/s2", "0,2 m/s2", "5 m/s2", "12 m/s2"], b: 2, p: "a = F / m.", h: "a = 10 N / 2 kg = 5 m/s2." },
      { t: "Benda bermassa 4 kg bergerak dengan percepatan 3 m/s2. Resultan gaya yang bekerja adalah ...", o: ["7 N", "12 N", "0,75 N", "1,33 N"], b: 1, p: "F = m x a.", h: "F = 4 kg x 3 m/s2 = 12 N." },
      { t: "Pernyataan yang benar tentang pasangan gaya aksi-reaksi adalah ...", o: ["Sama besar, searah, pada benda yang sama", "Sama besar, berlawanan arah, pada dua benda berbeda", "Berbeda besar, berlawanan arah, pada dua benda berbeda", "Sama besar, berlawanan arah, pada benda yang sama"], b: 1, p: "Gaya aksi-reaksi tidak saling meniadakan.", h: "Gaya aksi-reaksi sama besar, berlawanan arah, dan bekerja pada dua benda berbeda sehingga tidak saling meniadakan." },
      { t: "Sebuah benda bermassa 10 kg diam di lantai datar (g = 10 m/s2). Besar gaya normal pada benda adalah ...", o: ["0 N", "10 N", "100 N", "1.000 N"], b: 2, p: "Benda diam berarti gaya vertikal seimbang.", h: "N = w = m x g = 10 x 10 = 100 N." },
      { t: "Balok 5 kg ditarik gaya 30 N pada bidang datar. Gaya gesek kinetisnya 10 N. Percepatan balok adalah ...", o: ["6 m/s2", "8 m/s2", "2 m/s2", "4 m/s2"], b: 3, p: "Resultan = F - f.", h: "sigma F = 30 - 10 = 20 N. a = 20 / 5 = 4 m/s2." },
      { t: "Roket dapat naik karena menyemburkan gas ke bawah. Peristiwa ini sesuai dengan ...", o: ["Hukum III Newton", "Hukum II Newton", "Hukum I Newton", "Hukum Kepler"], b: 0, p: "Gas didorong ke bawah, roket terdorong ke atas.", h: "Roket mendorong gas ke bawah (aksi) dan gas mendorong roket ke atas (reaksi). Ini Hukum III Newton." },
      { t: "Resultan gaya yang sama dikerjakan pada benda yang massanya dua kali lebih besar. Percepatannya menjadi ...", o: ["Dua kali semula", "Setengah kali semula", "Empat kali semula", "Tetap"], b: 1, p: "a berbanding terbalik dengan m.", h: "a = F / m. Jika m menjadi dua kali, a menjadi setengahnya." },
      { t: "Seorang astronot bermassa 60 kg (di Bumi beratnya 600 N). Di Bulan (g = 1,6 m/s2), massa dan beratnya adalah ...", o: ["Massa 10 kg, berat 96 N", "Massa 60 kg, berat 96 N", "Massa 60 kg, berat 600 N", "Massa 96 kg, berat 60 N"], b: 1, p: "Massa tetap, berat bergantung pada g.", h: "Massa tidak berubah (60 kg). Berat di Bulan w = 60 x 1,6 = 96 N." },
      { t: "Benda 2 kg di bidang datar licin ditarik 20 N ke kanan dan 8 N ke kiri. Percepatan benda adalah ...", o: ["6 m/s2 ke kanan", "14 m/s2 ke kanan", "6 m/s2 ke kiri", "10 m/s2 ke kanan"], b: 0, p: "Cari resultan terlebih dahulu.", h: "Resultan = 20 - 8 = 12 N ke kanan. a = 12 / 2 = 6 m/s2 ke kanan." }
    ]
  },

  {
    id: "struktur-atom",
    judul: "Struktur Atom",
    jenjang: "SMA/MA",
    bidang: "Kimia",
    kesulitan: "Menantang",
    populer: true,
    urutan: 8,
    gambar: "assets/img/topik/struktur-atom.svg",
    ringkasan: "Mempelajari partikel penyusun atom, nomor atom dan massa, isotop, dan konfigurasi elektron.",
    materi: [
      {
        judul: "Partikel Penyusun Atom dan Model Atom",
        isi: [
          "Atom tersusun atas proton (muatan positif) dan neutron (tidak bermuatan) di dalam inti, serta elektron (muatan negatif) yang bergerak mengelilingi inti.",
          "Model atom berkembang: Dalton (bola pejal), Thomson (elektron tersebar dalam bola positif), Rutherford (inti kecil bermuatan positif dikelilingi elektron), Bohr (elektron pada kulit dengan tingkat energi tertentu), lalu model mekanika kuantum."
        ]
      },
      {
        judul: "Nomor Atom dan Nomor Massa",
        isi: [
          "Nomor atom (Z) adalah jumlah proton. Pada atom netral, jumlah elektron sama dengan jumlah proton. Nomor massa (A) adalah jumlah proton ditambah neutron.",
          "Atom ditulis dengan notasi A di kiri atas dan Z di kiri bawah lambang unsur. Jumlah neutron = A - Z. Contoh: natrium dengan A = 23 dan Z = 11 memiliki 12 neutron."
        ]
      },
      {
        judul: "Isotop, Isobar, Isoton, dan Ion",
        isi: [
          "Isotop adalah atom unsur sama (Z sama) dengan nomor massa berbeda, misalnya karbon-12 dan karbon-14. Isobar memiliki A sama tetapi Z berbeda, dan isoton memiliki jumlah neutron sama.",
          "Ion terbentuk ketika atom melepas atau menerima elektron. Atom yang melepas elektron menjadi kation (bermuatan positif), dan atom yang menerima elektron menjadi anion (bermuatan negatif)."
        ]
      },
      {
        judul: "Konfigurasi Elektron",
        isi: [
          "Menurut model Bohr, elektron menempati kulit-kulit atom dengan kapasitas maksimum 2, 8, 18, dan seterusnya. Elektron mengisi kulit dari yang terdekat dengan inti.",
          "Elektron pada kulit terluar disebut elektron valensi. Natrium (Z = 11) memiliki konfigurasi 2, 8, 1 sehingga elektron valensinya 1. Klorin (Z = 17) memiliki 2, 8, 7 sehingga elektron valensinya 7."
        ]
      }
    ],
    ringkasanMateri: [
      "Proton dan neutron berada di inti, elektron mengelilingi inti.",
      "Neutron = A - Z. Atom netral memiliki elektron = proton = Z.",
      "Elektron valensi adalah elektron pada kulit terluar."
    ],
    glosarium: [
      { istilah: "Nomor atom (Z)", arti: "Jumlah proton dalam inti atom." },
      { istilah: "Nomor massa (A)", arti: "Jumlah proton dan neutron dalam inti." },
      { istilah: "Isotop", arti: "Atom unsur sama dengan jumlah neutron berbeda." },
      { istilah: "Elektron valensi", arti: "Elektron pada kulit terluar atom." }
    ],
    video: [
      { judul: "Dari Dalton sampai Bohr", durasi: "6:30", berkas: "struktur-atom-1.mp4", poin: ["Perkembangan model atom", "Percobaan Rutherford", "Kelebihan dan kekurangan tiap model"] },
      { judul: "Nomor Atom, Isotop, dan Konfigurasi Elektron", durasi: "7:00", berkas: "struktur-atom-2.mp4", poin: ["Menghitung p, n, e", "Isotop, isobar, isoton", "Menulis konfigurasi elektron"] }
    ],
    simulasi: {
      judul: "Membangun Atom (Build an Atom)",
      sumber: "PhET Interactive Simulations, University of Colorado Boulder",
      url: "https://phet.colorado.edu/id/simulations/build-an-atom",
      pertanyaan: [
        "Bangun atom dengan 6 proton, 6 neutron, dan 6 elektron. Unsur apa yang terbentuk dan berapa nomor massanya?",
        "Tambahkan neutron tanpa mengubah jumlah proton. Apa yang berubah dan apa yang tetap? Istilah apa untuk atom tersebut?",
        "Tambahkan atau kurangi elektron. Bagaimana muatan atom berubah dan apa namanya?"
      ]
    },
    kuis: [
      { t: "Partikel penyusun atom yang bermuatan positif dan berada di dalam inti adalah ...", o: ["Elektron", "Neutron", "Proton", "Foton"], b: 2, p: "Namanya berawalan huruf P.", h: "Proton bermuatan positif dan berada di inti atom bersama neutron." },
      { t: "Jumlah neutron pada atom dengan nomor massa 23 dan nomor atom 11 adalah ...", o: ["11", "23", "12", "34"], b: 2, p: "Neutron = A - Z.", h: "Neutron = 23 - 11 = 12." },
      { t: "Sebuah atom netral memiliki 17 proton. Jumlah elektronnya adalah ...", o: ["8", "17", "18", "35"], b: 1, p: "Atom netral: muatan positif sama dengan muatan negatif.", h: "Pada atom netral jumlah elektron sama dengan jumlah proton, yaitu 17." },
      { t: "Isotop adalah atom-atom yang memiliki ...", o: ["Nomor massa sama", "Jumlah neutron sama", "Nomor atom sama tetapi nomor massa berbeda", "Jumlah elektron berbeda dan nomor atom berbeda"], b: 2, p: "Unsurnya sama.", h: "Isotop memiliki nomor atom sama (unsur sama), tetapi jumlah neutron dan nomor massa berbeda." },
      { t: "Konfigurasi elektron atom natrium (Z = 11) adalah ...", o: ["2, 8, 1", "2, 9", "2, 8, 2", "8, 3"], b: 0, p: "Kapasitas kulit: 2, 8, 18.", h: "11 elektron diisikan: kulit K = 2, kulit L = 8, kulit M = 1, sehingga konfigurasinya 2, 8, 1." },
      { t: "Jumlah elektron valensi atom klorin (Z = 17, konfigurasi 2, 8, 7) adalah ...", o: ["8", "7", "5", "17"], b: 1, p: "Lihat angka pada kulit terluar.", h: "Kulit terluar klorin berisi 7 elektron sehingga elektron valensinya 7." },
      { t: "Perhatikan model atom unsur X pada gambar. Jumlah elektron valensi atom X adalah ...", o: ["1", "2", "8", "11"], b: 0, p: "Hitung elektron pada kulit terluar.", h: "Atom X memiliki 11 elektron dengan konfigurasi 2, 8, 1. Kulit terluar berisi 1 elektron, sehingga elektron valensinya 1 (unsur natrium).", g: "assets/img/soal/atom.svg" },
      { t: "Ion Mg2+ berasal dari atom magnesium (Z = 12). Jumlah elektron pada ion tersebut adalah ...", o: ["14", "12", "2", "10"], b: 3, p: "Muatan 2+ berarti melepas 2 elektron.", h: "Atom Mg memiliki 12 elektron. Ion Mg2+ melepas 2 elektron sehingga tinggal 10 elektron." },
      { t: "Model atom yang menyatakan elektron mengorbit inti pada kulit dengan tingkat energi tertentu dikemukakan oleh ...", o: ["Dalton", "Thomson", "Rutherford", "Bohr"], b: 3, p: "Model ini memperkenalkan kulit atom.", h: "Niels Bohr mengemukakan bahwa elektron beredar pada kulit-kulit dengan tingkat energi tertentu." },
      { t: "Percobaan hamburan sinar alfa pada lempeng emas oleh Rutherford menyimpulkan bahwa ...", o: ["Atom adalah bola pejal tak terbagi", "Elektron tersebar merata dalam bola bermuatan positif", "Atom memiliki inti kecil, padat, dan bermuatan positif", "Elektron mengorbit pada kulit dengan energi tertentu"], b: 2, p: "Sebagian kecil sinar alfa dipantulkan kembali.", h: "Sebagian kecil sinar alfa dibelokkan atau dipantulkan, menunjukkan adanya inti atom yang kecil, padat, dan bermuatan positif." }
    ]
  },

  {
    id: "sel-jaringan",
    judul: "Sel dan Jaringan",
    jenjang: "SMA/MA",
    bidang: "Biologi",
    kesulitan: "Sedang",
    populer: true,
    urutan: 9,
    gambar: "assets/img/topik/sel-jaringan.svg",
    ringkasan: "Mengenal struktur sel, organel, transpor membran, dan jaringan pada hewan dan tumbuhan.",
    materi: [
      {
        judul: "Sel sebagai Unit Kehidupan",
        isi: [
          "Sel adalah unit struktural dan fungsional terkecil makhluk hidup. Sel prokariotik, seperti bakteri, tidak memiliki membran inti, sedangkan sel eukariotik memiliki inti sel sejati yang dibungkus membran.",
          "Sel tumbuhan memiliki dinding sel, kloroplas, dan vakuola besar. Sel hewan tidak memiliki ketiganya dan umumnya memiliki bentuk yang lebih tidak tetap."
        ]
      },
      {
        judul: "Organel Sel dan Fungsinya",
        isi: [
          "Nukleus (inti sel) menyimpan DNA dan mengendalikan kegiatan sel. Mitokondria menghasilkan energi (ATP) melalui respirasi sel. Ribosom membuat protein.",
          "Retikulum endoplasma dan badan Golgi mengolah dan mengemas protein. Lisosom mencerna zat yang tidak diperlukan, dan kloroplas pada sel tumbuhan melakukan fotosintesis."
        ]
      },
      {
        judul: "Membran Sel dan Transpor Zat",
        isi: [
          "Membran sel bersifat selektif permeabel, yaitu hanya mengizinkan zat tertentu melintas. Struktur membran dijelaskan oleh model mosaik cair yang tersusun dari lapisan lipid ganda dan protein.",
          "Difusi adalah perpindahan zat dari konsentrasi tinggi ke rendah. Osmosis adalah difusi air melalui membran selektif permeabel. Transpor aktif memindahkan zat melawan gradien konsentrasi dan memerlukan energi."
        ]
      },
      {
        judul: "Jaringan dan Tingkat Organisasi Kehidupan",
        isi: [
          "Jaringan hewan terdiri dari jaringan epitel (melapisi permukaan), ikat, otot, dan saraf. Jaringan tumbuhan meliputi jaringan meristem, epidermis, parenkim, penyokong, dan pengangkut (xilem mengangkut air dan mineral, floem mengangkut hasil fotosintesis).",
          "Tingkat organisasi kehidupan berurutan dari sel, jaringan, organ, sistem organ, hingga organisme."
        ]
      }
    ],
    ringkasanMateri: [
      "Sel adalah unit terkecil kehidupan, dan eukariotik memiliki inti sel sejati.",
      "Nukleus mengendalikan sel, mitokondria menghasilkan ATP, ribosom membuat protein.",
      "Sel membentuk jaringan, organ, sistem organ, dan organisme."
    ],
    glosarium: [
      { istilah: "Organel", arti: "Bagian-bagian di dalam sel yang memiliki fungsi tertentu." },
      { istilah: "ATP", arti: "Molekul pembawa energi di dalam sel." },
      { istilah: "Osmosis", arti: "Perpindahan air melalui membran selektif permeabel." },
      { istilah: "Jaringan", arti: "Kumpulan sel sejenis dengan fungsi yang sama." }
    ],
    video: [
      { judul: "Mengenal Sel dan Organelnya", durasi: "6:00", berkas: "sel-jaringan-1.mp4", poin: ["Prokariotik dan eukariotik", "Sel hewan dan sel tumbuhan", "Fungsi organel"] },
      { judul: "Transpor Zat dan Jaringan", durasi: "6:30", berkas: "sel-jaringan-2.mp4", poin: ["Difusi, osmosis, transpor aktif", "Jaringan hewan", "Jaringan tumbuhan"] }
    ],
    simulasi: {
      judul: "Saluran Membran (Membrane Channels)",
      sumber: "PhET Interactive Simulations, University of Colorado Boulder",
      url: "https://phet.colorado.edu/id/simulations/membrane-channels",
      pertanyaan: [
        "Buka saluran membran. Zat apa saja yang dapat melintas dan mana yang tidak? Apa yang menyebabkannya?",
        "Ubah konsentrasi zat di kedua sisi membran. Ke arah mana zat berpindah dan mengapa?",
        "Hubungkan pengamatanmu dengan konsep membran selektif permeabel dan difusi."
      ]
    },
    kuis: [
      { t: "Unit struktural dan fungsional terkecil makhluk hidup adalah ...", o: ["Atom", "Sel", "Jaringan", "Organ"], b: 1, p: "Dari situlah seluruh tubuh makhluk hidup tersusun.", h: "Sel adalah unit terkecil yang menyusun dan menjalankan fungsi kehidupan." },
      { t: "Organel yang berperan sebagai tempat respirasi sel dan penghasil ATP adalah ...", o: ["Ribosom", "Mitokondria", "Lisosom", "Badan Golgi"], b: 1, p: "Sering disebut pembangkit energi sel.", h: "Mitokondria menghasilkan ATP melalui respirasi sel." },
      { t: "Pada gambar sel, bagian bernomor 1 yang menyimpan DNA dan mengendalikan kegiatan sel adalah ...", o: ["Nukleus", "Mitokondria", "Ribosom", "Membran sel"], b: 0, p: "Bagian berwarna ungu di tengah sel.", h: "Nukleus (inti sel) menyimpan DNA dan mengendalikan seluruh aktivitas sel.", g: "assets/img/soal/sel.svg" },
      { t: "Pada gambar sel yang sama, bagian bernomor 2 (berwarna oranye) berfungsi untuk ...", o: ["Membuat protein", "Menghasilkan energi melalui respirasi sel", "Menyimpan materi genetik", "Melakukan fotosintesis"], b: 1, p: "Organel berbentuk lonjong berlipat-lipat.", h: "Bagian 2 adalah mitokondria yang menghasilkan energi (ATP) dalam respirasi sel.", g: "assets/img/soal/sel.svg" },
      { t: "Organel yang hanya terdapat pada sel tumbuhan adalah ...", o: ["Mitokondria", "Ribosom", "Kloroplas", "Nukleus"], b: 2, p: "Berkaitan dengan fotosintesis.", h: "Kloroplas hanya ada pada sel tumbuhan (dan alga) dan menjadi tempat fotosintesis." },
      { t: "Perpindahan molekul air melalui membran selektif permeabel dari larutan yang zat terlarutnya rendah ke yang tinggi disebut ...", o: ["Difusi sederhana", "Osmosis", "Transpor aktif", "Endositosis"], b: 1, p: "Yang berpindah adalah air.", h: "Osmosis adalah difusi air melalui membran selektif permeabel." },
      { t: "Jaringan hewan yang melapisi permukaan tubuh dan rongga organ adalah ...", o: ["Jaringan otot", "Jaringan epitel", "Jaringan saraf", "Jaringan ikat"], b: 1, p: "Seperti lapisan kulit luar.", h: "Jaringan epitel melapisi permukaan tubuh dan rongga organ, misalnya epidermis kulit." },
      { t: "Jaringan pada tumbuhan yang mengangkut air dan mineral dari akar ke daun adalah ...", o: ["Floem", "Xilem", "Epidermis", "Parenkim"], b: 1, p: "Bukan floem, yang mengangkut hasil fotosintesis.", h: "Xilem mengangkut air dan mineral dari akar ke bagian atas tumbuhan." },
      { t: "Urutan tingkat organisasi kehidupan yang benar adalah ...", o: ["Sel, organ, jaringan, sistem organ, organisme", "Jaringan, sel, organ, sistem organ, organisme", "Sel, jaringan, organ, sistem organ, organisme", "Organisme, sistem organ, organ, jaringan, sel"], b: 2, p: "Mulai dari unit paling kecil.", h: "Sel membentuk jaringan, jaringan membentuk organ, organ membentuk sistem organ, dan sistem organ membentuk organisme." },
      { t: "Perbedaan utama sel prokariotik dan eukariotik adalah ...", o: ["Prokariotik memiliki membran inti, eukariotik tidak", "Prokariotik tidak memiliki membran inti, eukariotik memiliki", "Prokariotik selalu lebih besar", "Eukariotik tidak memiliki DNA"], b: 1, p: "Perhatikan keberadaan inti sel sejati.", h: "Sel prokariotik tidak memiliki membran inti (DNA bebas di sitoplasma), sedangkan sel eukariotik memiliki inti sejati." }
    ]
  }
];
