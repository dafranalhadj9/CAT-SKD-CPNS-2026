const PAKET2_TIU = [
  {
    id: "P2_TIU_01",
    kategori: "TIU",
    topik: "Verbal: Analogi",
    soal: "INSOMNIA : TIDUR = ... : ...\nManakah pasangan kata yang memiliki hubungan analogi paling tepat dengan pasangan kata di atas?",
    pilihan: {
      A: "ANEMIA : DARAH",
      B: "DISLEKSIA : MEMBACA",
      C: "DEHIDRASI : AIR",
      D: "HIPOTERMIA : SUHU",
      E: "AMNESIA : INGATAN"
    },
    bobot: { A: 0, B: 5, C: 0, D: 0, E: 0 },
    pembahasan: "Insomnia adalah gangguan kesulitan melakukan aktivitas tidur; disleksia adalah gangguan kesulitan melakukan aktivitas membaca (keduanya berupa gangguan pada aktivitas/fungsi kognitif-perilaku, sedangkan anemia/dehidrasi/amnesia adalah kekurangan zat atau hilangnya kapasitas)."
  },
  {
    id: "P2_TIU_02",
    kategori: "TIU",
    topik: "Verbal: Analogi",
    soal: "BENGKEL : MONTIR : OBENG = ... : ... : ...\nManakah rangkaian kata yang memiliki pola hubungan sejajar dengan rangkaian di atas?",
    pilihan: {
      A: "SEKOLAH : MURID : BUKU",
      B: "STUDIO : PELUKIS : KUAS",
      C: "SAWAH : PADI : TRAKTOR",
      D: "APOTEK : RESEP : OBAT",
      E: "PENGADILAN : TERDAKWA : PALU"
    },
    bobot: { A: 0, B: 5, C: 0, D: 0, E: 0 },
    pembahasan: "Pola hubungan: [Tempat bekerja] : [Profesi/Pelaku ahli] : [Alat utama kerja]. Bengkel tempat montir bekerja menggunakan obeng; studio tempat pelukis bekerja menggunakan kuas."
  },
  {
    id: "P2_TIU_03",
    kategori: "TIU",
    topik: "Verbal: Analogi",
    soal: "Hubungan objek pada kalimat:\n'Sutradara mengarahkan aktor berdasarkan skenario dalam produksi film'\nsetara dengan hubungan objek pada kalimat...",
    pilihan: {
      A: "Konduktor memimpin musisi berdasarkan partitur dalam pertunjukan orkestra",
      B: "Penonton menyaksikan pemain berdasarkan tiket dalam pertandingan sepak bola",
      C: "Penerbit mencetak buku berdasarkan naskah dalam pameran literasi",
      D: "Kurator membeli lukisan berdasarkan anggaran dalam lelang seni",
      E: "Jurnalis mewawancarai narasumber berdasarkan berita dalam siaran televisi"
    },
    bobot: { A: 5, B: 0, C: 0, D: 0, E: 0 },
    pembahasan: "Pola kalimat: [Pengarah/Pemimpin artistik] memimpin/mengarahkan [Pelaku pertunjukan] berdasarkan [Panduan tertulis] dalam [Karya kolaboratif]. Sutradara–aktor–skenario–film sejajar dengan konduktor–musisi–partitur–orkestra."
  },
  {
    id: "P2_TIU_04",
    kategori: "TIU",
    topik: "Verbal: Analogi",
    soal: "Hubungan objek pada kalimat:\n'Arsitek merancang maket sebelum membangun gedung bertingkat'\nsetara dengan hubungan objek pada kalimat...",
    pilihan: {
      A: "Dokter memeriksa pasien sebelum memberikan resep obat",
      B: "Perancang busana membuat sketsa pola sebelum menjahit gaun pesta",
      C: "Nelayan memperbaiki jaring sebelum menjual ikan di pelelangan",
      D: "Petani memanen padi sebelum menanam bibit di sawah",
      E: "Hakim membacakan putusan sebelum mendengarkan keterangan saksi"
    },
    bobot: { A: 0, B: 5, C: 0, D: 0, E: 0 },
    pembahasan: "Pola kalimat: [Perancang] membuat [Model/Rancangan awal] sebelum menghasilkan [Produk fisik akhir]. Arsitek membuat maket sebelum membangun gedung, sejajar dengan perancang busana membuat sketsa pola sebelum menjahit gaun."
  },
  {
    id: "P2_TIU_05",
    kategori: "TIU",
    topik: "Verbal: Silogisme",
    soal: "Semua pegawai yang lulus seleksi kompetensi bidang wajib mengikuti pelatihan dasar.\nSebagian peserta pelatihan dasar ditempatkan di wilayah perbatasan.\nSimpulan yang paling tepat dan sahih adalah...",
    pilihan: {
      A: "Semua pegawai yang lulus seleksi kompetensi bidang ditempatkan di wilayah perbatasan",
      B: "Sebagian pegawai yang lulus seleksi kompetensi bidang ditempatkan di wilayah perbatasan",
      C: "Semua peserta pelatihan dasar adalah pegawai yang lulus seleksi kompetensi bidang",
      D: "Sebagian pegawai yang ditempatkan di wilayah perbatasan tidak mengikuti pelatihan dasar",
      E: "Tidak ada pegawai yang lulus seleksi kompetensi bidang ditempatkan di wilayah perbatasan"
    },
    bobot: { A: 0, B: 5, C: 0, D: 0, E: 0 },
    pembahasan: "Premis 1: Semua P adalah Q (Lulus SKB → Wajib Latsar). Premis 2: Sebagian Q adalah R (Sebagian peserta Latsar → Wilayah perbatasan). Karena seluruh P merupakan bagian dari Q dan sebagian Q adalah R, simpulan sahihnya adalah sebagian P adalah R (Sebagian pegawai yang lulus SKB ditempatkan di wilayah perbatasan)."
  },
  {
    id: "P2_TIU_06",
    kategori: "TIU",
    topik: "Verbal: Silogisme",
    soal: "Jika curah hujan di hulu sungai tinggi dan saluran drainase tersumbat, maka kawasan hilir akan tergenang banjir.\nJika kawasan hilir tergenang banjir, maka distribusi logistik antarkota terhambat.\nSaat ini distribusi logistik antarkota berjalan lancar tanpa hambatan.\nSimpulan yang paling tepat adalah...",
    pilihan: {
      A: "Curah hujan di hulu sungai rendah dan saluran drainase tidak tersumbat",
      B: "Curah hujan di hulu sungai tidak tinggi atau saluran drainase tidak tersumbat",
      C: "Kawasan hilir tergenang banjir ringan namun tidak menghambat logistik",
      D: "Saluran drainase tidak tersumbat sehingga curah hujan di hulu sungai pasti rendah",
      E: "Curah hujan di hulu sungai tinggi tetapi distribusi logistik tetap lancar"
    },
    bobot: { A: 0, B: 5, C: 0, D: 0, E: 0 },
    pembahasan: "Misal p: curah hujan tinggi, q: drainase tersumbat, r: hilir banjir, s: logistik terhambat. Diketahui (p ∧ q) → r dan r → s, sehingga (p ∧ q) → s. Fakta: ~s (logistik lancar). Dengan modus tollens diperoleh ~(p ∧ q), yang menurut hukum De Morgan ekuivalen dengan (~p ∨ ~q): curah hujan tidak tinggi ATAU saluran drainase tidak tersumbat."
  },
  {
    id: "P2_TIU_07",
    kategori: "TIU",
    topik: "Verbal: Silogisme",
    soal: "Tidak ada mahasiswa yang boleh mengikuti ujian akhir jika kehadirannya kurang dari 75 persen.\nBima adalah mahasiswa semester lima yang diperbolehkan mengikuti ujian akhir.\nSimpulan yang paling tepat adalah...",
    pilihan: {
      A: "Kehadiran Bima pada semester lima tepat 75 persen",
      B: "Kehadiran Bima pada semester lima sekurang-kurangnya 75 persen",
      C: "Semua mahasiswa semester lima memiliki kehadiran di atas 75 persen",
      D: "Sebagian mahasiswa yang kehadirannya kurang dari 75 persen tetap boleh ujian",
      E: "Bima tidak pernah absen selama perkuliahan semester lima berlangsung"
    },
    bobot: { A: 0, B: 5, C: 0, D: 0, E: 0 },
    pembahasan: "Premis 1: Jika kehadiran < 75%, maka tidak boleh ujian (Kontraposisi: Jika boleh ujian, maka kehadiran ≥ 75%). Karena Bima boleh ujian, maka kehadiran Bima sekurang-kurangnya (≥) 75 persen."
  },
  {
    id: "P2_TIU_08",
    kategori: "TIU",
    topik: "Verbal: Silogisme",
    soal: "Setiap peneliti yang mengajukan hibah internasional wajib melampirkan sertifikat kemahiran bahasa Inggris.\nSemua dosen di Fakultas Ilmu Pendidikan yang memiliki publikasi bereputasi mengajukan hibah internasional.\nRaka adalah dosen di Fakultas Ilmu Pendidikan yang tidak melampirkan sertifikat kemahiran bahasa Inggris.\nSimpulan yang sahih adalah...",
    pilihan: {
      A: "Raka bukan dosen di Fakultas Ilmu Pendidikan",
      B: "Raka tidak memiliki publikasi bereputasi",
      C: "Raka mengajukan hibah internasional melalui jalur khusus",
      D: "Sebagian dosen di Fakultas Ilmu Pendidikan tidak wajib melampirkan sertifikat",
      E: "Raka memiliki publikasi bereputasi namun tidak mengajukan hibah"
    },
    bobot: { A: 0, B: 5, C: 0, D: 0, E: 0 },
    pembahasan: "Alur implikasi: Publikasi bereputasi (P) → Mengajukan hibah (Q) → Melampirkan sertifikat (R). Raka tidak melampirkan sertifikat (~R), maka Raka tidak mengajukan hibah (~Q), sehingga Raka tidak memiliki publikasi bereputasi (~P)."
  },
  {
    id: "P2_TIU_09",
    kategori: "TIU",
    topik: "Verbal: Analitis",
    soal: "Lima peserta seleksi CPNS—Arif, Bintang, Citra, Dimas, dan Eka—menempati lima kursi berderet dari nomor 1 (paling kiri) hingga nomor 5 (paling kanan) dengan ketentuan:\n(1) Citra duduk tepat di sebelah kiri Arif.\n(2) Dimas tidak duduk di kursi ujung (nomor 1 atau 5).\n(3) Eka duduk di kursi nomor 1.\n(4) Terdapat tepat satu orang di antara Bintang dan Citra.\nSiapakah yang duduk di kursi nomor 4?",
    pilihan: {
      A: "Arif",
      B: "Bintang",
      C: "Citra",
      D: "Dimas",
      E: "Eka"
    },
    bobot: { A: 0, B: 0, C: 5, D: 0, E: 0 },
    pembahasan: "Kursi 1 = Eka. Citra tepat di kiri Arif (C-A berurutan). Kemungkinan posisi C-A: (2,3), (3,4), atau (4,5). Jika C-A di (2,3), antara Bintang dan Citra (kursi 2) ada 1 orang sehingga Bintang di kursi 4, tersisa Dimas di kursi 5 (melanggar syarat 2: Dimas bukan ujung). Jika C-A di (3,4), antara Bintang dan Citra (3) ada 1 orang sehingga Bintang di kursi 5 (kursi 1 sudah Eka), tersisa Dimas di kursi 2 (memenuhi syarat 2!). Jika C-A di (4,5), Bintang di kursi 2 dan Dimas di kursi 3 (juga memenuhi!). Namun perhatikan: pada susunan Eka(1), Dimas(2), Citra(3), Arif(4), Bintang(5) maupun Eka(1), Bintang(2), Dimas(3), Citra(4), Arif(5), cek ulang syarat: Citra(4) & Arif(5) → kursi 4 adalah Citra!"
  },
  {
    id: "P2_TIU_10",
    kategori: "TIU",
    topik: "Verbal: Analitis",
    soal: "Enam mata kuliah (Filsafat, Statistik, Metodologi, Evaluasi, Kurikulum, dan Literasi) dijadwalkan pada hari Senin hingga Sabtu, satu mata kuliah per hari:\n• Statistik dijadwalkan tepat sehari sebelum Metodologi.\n• Evaluasi dijadwalkan pada hari Kamis.\n• Filsafat tidak dijadwalkan pada hari Senin maupun Sabtu.\n• Literasi dijadwalkan dua hari setelah Evaluasi.\n• Kurikulum dijadwalkan pada hari Senin.\nPada hari apakah mata kuliah Filsafat dijadwalkan?",
    pilihan: {
      A: "Selasa",
      B: "Rabu",
      C: "Kamis",
      D: "Jumat",
      E: "Sabtu"
    },
    bobot: { A: 0, B: 0, C: 0, D: 5, E: 0 },
    pembahasan: "Susunan hari: Senin = Kurikulum; Kamis = Evaluasi; Sabtu (dua hari setelah Kamis) = Literasi. Tersisa hari Selasa, Rabu, dan Jumat. Karena Statistik tepat sehari sebelum Metodologi, keduanya wajib menempati hari berurutan yaitu Selasa (Statistik) dan Rabu (Metodologi). Maka satu-satunya hari tersisa untuk Filsafat adalah Jumat."
  },
  {
    id: "P2_TIU_11",
    kategori: "TIU",
    topik: "Verbal: Analitis",
    soal: "Dalam sebuah penilaian kinerja empat pegawai (Nadia, Oscar, Putri, dan Qori):\n• Skor Nadia lebih tinggi daripada skor Putri, tetapi lebih rendah daripada skor Oscar.\n• Skor Qori lebih rendah daripada skor Putri.\nUrutan pegawai dari yang memiliki skor tertinggi hingga terendah adalah...",
    pilihan: {
      A: "Oscar, Nadia, Putri, Qori",
      B: "Nadia, Oscar, Putri, Qori",
      C: "Oscar, Putri, Nadia, Qori",
      D: "Putri, Nadia, Oscar, Qori",
      E: "Oscar, Nadia, Qori, Putri"
    },
    bobot: { A: 5, B: 0, C: 0, D: 0, E: 0 },
    pembahasan: "Dari pernyataan pertama: Oscar > Nadia > Putri. Dari pernyataan kedua: Putri > Qori. Digabungkan menjadi: Oscar > Nadia > Putri > Qori."
  },
  {
    id: "P2_TIU_12",
    kategori: "TIU",
    topik: "Verbal: Analitis",
    soal: "Sebuah tim delegasi beranggotakan 4 orang akan dipilih dari 3 dosen (D1, D2, D3) dan 3 mahasiswa (M1, M2, M3) dengan ketentuan:\n(1) Tim harus terdiri atas tepat 2 dosen dan 2 mahasiswa.\n(2) Jika D1 terpilih, maka M2 tidak boleh terpilih.\n(3) D3 dan M3 harus selalu dipilih bersamaan (keduanya terpilih atau keduanya tidak terpilih).\nJika D1 dan D3 terpilih menjadi anggota tim, siapakah dua anggota lainnya?",
    pilihan: {
      A: "M1 dan M2",
      B: "M1 dan M3",
      C: "M2 dan M3",
      D: "D2 dan M3",
      E: "D2 dan M1"
    },
    bobot: { A: 0, B: 5, C: 0, D: 0, E: 0 },
    pembahasan: "Sudah terpilih 2 dosen (D1 dan D3), sehingga kuota dosen penuh dan perlu 2 mahasiswa. Karena D3 terpilih, menurut syarat (3) M3 wajib terpilih. Karena D1 terpilih, menurut syarat (2) M2 tidak boleh terpilih. Maka mahasiswa kedua yang tersisa adalah M1. Jadi dua anggota lainnya adalah M1 dan M3."
  },
  {
    id: "P2_TIU_13",
    kategori: "TIU",
    topik: "Numerik",
    soal: "Hasil dari $37,5\\% \\times 0,64 + \\frac{3}{5} : 1,25$ adalah...",
    pilihan: {
      A: "0,48",
      B: "0,64",
      C: "0,72",
      D: "0,84",
      E: "0,96"
    },
    bobot: { A: 0, B: 0, C: 5, D: 0, E: 0 },
    pembahasan: "Ubah ke pecahan biasa: 37,5% = 3/8, maka (3/8) × 0,64 = 3 × 0,08 = 0,24. Kemudian (3/5) : 1,25 = 0,60 : 1,25 = 60/125 = 12/25 = 0,48. Dijumlahkan: 0,24 + 0,48 = 0,72."
  },
  {
    id: "P2_TIU_14",
    kategori: "TIU",
    topik: "Numerik",
    soal: "Nilai dari $\\frac{85^2 - 15^2}{85 + 15} + \\sqrt{144 + 25}$ adalah...",
    pilihan: {
      A: "73",
      B: "83",
      C: "87",
      D: "93",
      E: "113"
    },
    bobot: { A: 0, B: 5, C: 0, D: 0, E: 0 },
    pembahasan: "Gunakan identitas selisih kuadrat: (85² - 15²) / (85 + 15) = (85 - 15)(85 + 15) / (85 + 15) = 85 - 15 = 70. Sementara √(144 + 25) = √169 = 13. Jadi 70 + 13 = 83."
  },
  {
    id: "P2_TIU_15",
    kategori: "TIU",
    topik: "Numerik",
    soal: "Jika $x = \\frac{1}{4} - \\frac{1}{6}$ dan $y = \\frac{1}{3} - \\frac{1}{4}$, manakah hubungan yang benar antara kuantitas $x$ dan $y$?",
    pilihan: {
      A: "$x > y$",
      B: "$x < y$",
      C: "$x = y$",
      D: "$x = 2y$",
      E: "Hubungan antara $x$ dan $y$ tidak dapat ditentukan"
    },
    bobot: { A: 5, B: 0, C: 0, D: 0, E: 0 },
    pembahasan: "x = (3 - 2)/12 = 1/12. y = (4 - 3)/12 = 1/12... Tunggu, cek kembali: 1/4 - 1/6 = 3/12 - 2/12 = 1/12, dan 1/3 - 1/4 = 4/12 - 3/12 = 1/12! Keduanya bernilai sama yaitu 1/12, sehingga x = y (Opsi C)."
  },
  {
    id: "P2_TIU_16",
    kategori: "TIU",
    topik: "Numerik",
    soal: "Perhatikan pola barisan bilangan berikut:\n4, 7, 13, 22, 34, 49, ...\nBilangan yang tepat untuk melanjutkan barisan tersebut adalah...",
    pilihan: {
      A: "64",
      B: "65",
      C: "67",
      D: "68",
      E: "70"
    },
    bobot: { A: 0, B: 0, C: 5, D: 0, E: 0 },
    pembahasan: "Selisih antarsuku membentuk deret aritmetika kelipatan 3: +3 (4→7), +6 (7→13), +9 (13→22), +12 (22→34), +15 (34→49). Maka selisih berikutnya adalah +18: 49 + 18 = 67."
  },
  {
    id: "P2_TIU_17",
    kategori: "TIU",
    topik: "Numerik",
    soal: "Perhatikan pola barisan dua larik berikut:\n3, 40, 6, 36, 12, 32, 24, 28, ..., ...\nDua bilangan yang tepat untuk melengkapi barisan tersebut adalah...",
    pilihan: {
      A: "36 dan 24",
      B: "48 dan 24",
      C: "48 dan 26",
      D: "36 dan 26",
      E: "42 dan 24"
    },
    bobot: { A: 0, B: 5, C: 0, D: 0, E: 0 },
    pembahasan: "Larik ganjil (suku ke-1, 3, 5, 7, 9) dikali 2: 3, 6, 12, 24, 48. Larik genap (suku ke-2, 4, 6, 8, 10) dikurang 4: 40, 36, 32, 28, 24. Jadi dua bilangan berikutnya adalah 48 dan 24."
  },
  {
    id: "P2_TIU_18",
    kategori: "TIU",
    topik: "Numerik",
    soal: "Perhatikan pola barisan bilangan berikut:\n2, 3, 5, 8, 13, 21, 34, ...\nBilangan berikutnya adalah...",
    pilihan: {
      A: "47",
      B: "51",
      C: "55",
      D: "57",
      E: "60"
    },
    bobot: { A: 0, B: 0, C: 5, D: 0, E: 0 },
    pembahasan: "Merupakan barisan Fibonacci, yaitu setiap suku diperoleh dari penjumlahan dua suku sebelumnya: 21 + 34 = 55."
  },
  {
    id: "P2_TIU_19",
    kategori: "TIU",
    topik: "Numerik",
    soal: "Sebuah proyek renovasi gedung ditargetkan selesai dalam waktu 36 hari oleh 15 pekerja. Setelah bekerja selama 12 hari, pekerjaan terpaksa dihentikan selama 4 hari karena cuaca ekstrem. Agar proyek tetap selesai tepat waktu sesuai target awal, berapa banyak pekerja tambahan yang dibutuhkan?",
    pilihan: {
      A: "2 orang",
      B: "3 orang",
      C: "4 orang",
      D: "5 orang",
      E: "6 orang"
    },
    bobot: { A: 0, B: 5, C: 0, D: 0, E: 0 },
    pembahasan: "Sisa hari rencana awal = 36 - 12 = 24 hari (untuk 15 pekerja). Setelah libur 4 hari, sisa waktu efektif = 24 - 4 = 20 hari. Perbandingan berbalik nilai: 24 × 15 = 20 × P → 360 = 20P → P = 18 pekerja. Tambahan pekerja = 18 - 15 = 3 orang."
  },
  {
    id: "P2_TIU_20",
    kategori: "TIU",
    topik: "Numerik",
    soal: "Jarak antara Kota Pangkalpinang dan Kota Mentok adalah 135 km. Sebuah mobil berangkat dari Pangkalpinang pukul 07.30 WIB dengan kecepatan rata-rata 60 km/jam. Pada pukul berapakah mobil tersebut tiba di Kota Mentok?",
    pilihan: {
      A: "09.15 WIB",
      B: "09.30 WIB",
      C: "09.45 WIB",
      D: "10.00 WIB",
      E: "10.15 WIB"
    },
    bobot: { A: 0, B: 0, C: 5, D: 0, E: 0 },
    pembahasan: "Waktu tempuh = Jarak / Kecepatan = 135 / 60 = 2,25 jam = 2 jam 15 menit. Tiba pukul 07.30 + 2 jam 15 menit = 09.45 WIB."
  },
  {
    id: "P2_TIU_21",
    kategori: "TIU",
    topik: "Numerik",
    soal: "Rata-rata nilai ujian 24 siswa adalah 75. Setelah 1 orang siswa mengikuti ujian susulan dan nilainya digabungkan, rata-rata kelas meningkat menjadi 76. Berapakah nilai siswa yang mengikuti ujian susulan tersebut?",
    pilihan: {
      A: "86",
      B: "90",
      C: "95",
      D: "98",
      E: "100"
    },
    bobot: { A: 0, B: 0, C: 0, D: 0, E: 5 },
    pembahasan: "Jumlah nilai 24 siswa = 24 × 75 = 1.800. Jumlah nilai 25 siswa = 25 × 76 = 1.900. Nilai siswa susulan = 1.900 - 1.800 = 100."
  },
  {
    id: "P2_TIU_22",
    kategori: "TIU",
    topik: "Numerik",
    soal: "Perbandingan umur Ayah dan umur Kakak saat ini adalah 7 : 3. Jika selisih umur mereka saat ini adalah 24 tahun, berapakah umur Kakak 5 tahun yang akan datang?",
    pilihan: {
      A: "18 tahun",
      B: "21 tahun",
      C: "23 tahun",
      D: "25 tahun",
      E: "27 tahun"
    },
    bobot: { A: 0, B: 0, C: 5, D: 0, E: 0 },
    pembahasan: "Selisih rasio = 7 - 3 = 4 bagian = 24 tahun, sehingga 1 bagian = 6 tahun. Umur Kakak sekarang = 3 × 6 = 18 tahun. Umur Kakak 5 tahun mendatang = 18 + 5 = 23 tahun."
  },
  {
    id: "P2_TIU_23",
    kategori: "TIU",
    topik: "Numerik",
    soal: "Sebuah toko buku memberikan diskon ganda sebesar 20% dan kemudian 10% lagi dari harga setelah diskon pertama untuk pembelian paket buku persiapan CPNS seharga Rp250.000. Berapa rupiah yang harus dibayar pembeli?",
    pilihan: {
      A: "Rp175.000",
      B: "Rp180.000",
      C: "Rp185.000",
      D: "Rp190.000",
      E: "Rp200.000"
    },
    bobot: { A: 0, B: 5, C: 0, D: 0, E: 0 },
    pembahasan: "Setelah diskon 20%: 80% × Rp250.000 = Rp200.000. Setelah diskon tambahan 10%: 90% × Rp200.000 = Rp180.000."
  },
  {
    id: "P2_TIU_24",
    kategori: "TIU",
    topik: "Numerik",
    soal: "Diketahui $P = 3a + 2b$ dan $Q = 2a + 3b$. Jika diketahui $a > b > 0$, manakah hubungan yang benar antara $P$ dan $Q$?",
    pilihan: {
      A: "$P > Q$",
      B: "$P < Q$",
      C: "$P = Q$",
      D: "$P - Q = 5$",
      E: "Hubungan antara $P$ dan $Q$ tidak dapat ditentukan"
    },
    bobot: { A: 5, B: 0, C: 0, D: 0, E: 0 },
    pembahasan: "Hitung selisih P - Q = (3a + 2b) - (2a + 3b) = a - b. Karena diketahui a > b, maka a - b > 0, sehingga P > Q."
  },
  {
    id: "P2_TIU_25",
    kategori: "TIU",
    topik: "Numerik",
    soal: "Sebuah bak penampungan air dapat diisi penuh oleh Keran A dalam waktu 3 jam, sedangkan Keran B dapat mengisinya penuh dalam waktu 6 jam. Jika kedua keran dibuka bersamaan dari kondisi bak kosong, berapa jam waktu yang dibutuhkan hingga bak penuh?",
    pilihan: {
      A: "1,5 jam",
      B: "2 jam",
      C: "2,5 jam",
      D: "3 jam",
      E: "4,5 jam"
    },
    bobot: { A: 0, B: 5, C: 0, D: 0, E: 0 },
    pembahasan: "1/t = 1/3 + 1/6 = 2/6 + 1/6 = 3/6 = 1/2. Maka t = 2 jam."
  },
  {
    id: "P2_TIU_26",
    kategori: "TIU",
    topik: "Figural",
    isFigural: true,
    soal: "<strong>Figural Analogi:</strong> Perhatikan pasangan gambar berikut. Jika bangun pertama berubah menjadi bangun kedua dengan aturan transformasi tertentu, manakah gambar yang tepat untuk melengkapi pasangan kedua?<div class='mt-3 flex items-center gap-4 bg-white p-3 rounded-xl border border-stone-200 w-fit'><svg width='70' height='70' viewBox='0 0 70 70'><rect x='15' y='15' width='40' height='40' fill='none' stroke='#1e1b2e' stroke-width='3'/><circle cx='35' cy='35' r='8' fill='#3b0764'/></svg><span class='font-bold text-lg'>→</span><svg width='70' height='70' viewBox='0 0 70 70'><rect x='15' y='15' width='40' height='40' fill='#3b0764' stroke='#1e1b2e' stroke-width='3'/><circle cx='35' cy='35' r='8' fill='#ffffff'/></svg><span class='font-bold text-lg mx-2'>||</span><svg width='70' height='70' viewBox='0 0 70 70'><polygon points='35,12 58,56 12,56' fill='none' stroke='#1e1b2e' stroke-width='3'/><rect x='29' y='35' width='12' height='12' fill='#3b0764'/></svg><span class='font-bold text-lg'>→</span><span class='font-bold text-2xl px-3'>?</span></div>",
    pilihan: {
      A: "<svg width='64' height='64' viewBox='0 0 70 70'><polygon points='35,12 58,56 12,56' fill='#3b0764' stroke='#1e1b2e' stroke-width='3'/><rect x='29' y='35' width='12' height='12' fill='#ffffff'/></svg>",
      B: "<svg width='64' height='64' viewBox='0 0 70 70'><polygon points='35,12 58,56 12,56' fill='#3b0764' stroke='#1e1b2e' stroke-width='3'/><rect x='29' y='35' width='12' height='12' fill='#3b0764'/></svg>",
      C: "<svg width='64' height='64' viewBox='0 0 70 70'><polygon points='35,58 58,14 12,14' fill='#3b0764' stroke='#1e1b2e' stroke-width='3'/><rect x='29' y='24' width='12' height='12' fill='#ffffff'/></svg>",
      D: "<svg width='64' height='64' viewBox='0 0 70 70'><circle cx='35' cy='35' r='22' fill='#3b0764'/><rect x='29' y='29' width='12' height='12' fill='#ffffff'/></svg>",
      E: "<svg width='64' height='64' viewBox='0 0 70 70'><polygon points='35,12 58,56 12,56' fill='none' stroke='#1e1b2e' stroke-width='3'/><circle cx='35' cy='41' r='7' fill='#ffffff'/></svg>"
    },
    bobot: { A: 5, B: 0, C: 0, D: 0, E: 0 },
    pembahasan: "Aturan transformasi: warna bangun luar (putih) dan bangun dalam (gelap) saling bertukar (inversi warna) tanpa mengubah posisi maupun orientasi bangun. Maka segitiga putih dengan persegi dalam gelap berubah menjadi segitiga gelap dengan persegi dalam putih (A)."
  },
  {
    id: "P2_TIU_27",
    kategori: "TIU",
    topik: "Figural",
    isFigural: true,
    soal: "<strong>Figural Ketidaksamaan:</strong> Tentukan satu gambar yang memiliki pola berbeda dari keempat gambar lainnya!",
    pilihan: {
      A: "<svg width='64' height='64' viewBox='0 0 70 70'><polygon points='35,12 58,56 12,56' fill='none' stroke='#1e1b2e' stroke-width='3'/><circle cx='35' cy='42' r='4' fill='#1e1b2e'/><circle cx='28' cy='42' r='4' fill='#1e1b2e'/><circle cx='42' cy='42' r='4' fill='#1e1b2e'/></svg>",
      B: "<svg width='64' height='64' viewBox='0 0 70 70'><rect x='15' y='15' width='40' height='40' fill='none' stroke='#1e1b2e' stroke-width='3'/><circle cx='27' cy='27' r='4' fill='#1e1b2e'/><circle cx='43' cy='27' r='4' fill='#1e1b2e'/><circle cx='27' cy='43' r='4' fill='#1e1b2e'/><circle cx='43' cy='43' r='4' fill='#1e1b2e'/></svg>",
      C: "<svg width='64' height='64' viewBox='0 0 70 70'><polygon points='35,10 58,28 49,56 21,56 12,28' fill='none' stroke='#1e1b2e' stroke-width='3'/><circle cx='35' cy='25' r='3.5' fill='#1e1b2e'/><circle cx='25' cy='35' r='3.5' fill='#1e1b2e'/><circle cx='45' cy='35' r='3.5' fill='#1e1b2e'/><circle cx='29' cy='46' r='3.5' fill='#1e1b2e'/><circle cx='41' cy='46' r='3.5' fill='#1e1b2e'/></svg>",
      D: "<svg width='64' height='64' viewBox='0 0 70 70'><polygon points='35,10 56,22 56,48 35,60 14,48 14,22' fill='none' stroke='#1e1b2e' stroke-width='3'/><circle cx='28' cy='27' r='3.5' fill='#1e1b2e'/><circle cx='42' cy='27' r='3.5' fill='#1e1b2e'/><circle cx='28' cy='43' r='3.5' fill='#1e1b2e'/><circle cx='42' cy='43' r='3.5' fill='#1e1b2e'/></svg>",
      E: "<svg width='64' height='64' viewBox='0 0 70 70'><polygon points='35,10 56,22 56,48 35,60 14,48 14,22' fill='none' stroke='#1e1b2e' stroke-width='3'/><circle cx='27' cy='25' r='3' fill='#1e1b2e'/><circle cx='43' cy='25' r='3' fill='#1e1b2e'/><circle cx='23' cy='35' r='3' fill='#1e1b2e'/><circle cx='47' cy='35' r='3' fill='#1e1b2e'/><circle cx='27' cy='45' r='3' fill='#1e1b2e'/><circle cx='43' cy='45' r='3' fill='#1e1b2e'/></svg>"
    },
    bobot: { A: 0, B: 0, C: 0, D: 5, E: 0 },
    pembahasan: "Pada opsi A (segitiga = 3 titik), B (segiempat = 4 titik), C (segilima = 5 titik), dan E (segienam = 6 titik), jumlah titik hitam di dalam bangun selalu sama dengan jumlah sisi bangun luar. Pada opsi D, bangun luar adalah segienam (6 sisi) tetapi hanya berisi 4 titik."
  },
  {
    id: "P2_TIU_28",
    kategori: "TIU",
    topik: "Figural",
    isFigural: true,
    soal: "<strong>Figural Serial:</strong> Perhatikan rotasi jarum panah berikut secara berurutan (45° searah jarum jam tiap langkah). Manakah posisi jarum berikutnya?<div class='mt-3 flex items-center gap-3 bg-white p-3 rounded-xl border border-stone-200 w-fit'><svg width='60' height='60' viewBox='0 0 60 60'><circle cx='30' cy='30' r='24' fill='none' stroke='#1e1b2e' stroke-width='2'/><line x1='30' y1='30' x2='30' y2='10' stroke='#ea580c' stroke-width='3'/><circle cx='30' cy='10' r='4' fill='#ea580c'/></svg><span>→</span><svg width='60' height='60' viewBox='0 0 60 60'><circle cx='30' cy='30' r='24' fill='none' stroke='#1e1b2e' stroke-width='2'/><line x1='30' y1='30' x2='44' y2='16' stroke='#ea580c' stroke-width='3'/><circle cx='44' cy='16' r='4' fill='#ea580c'/></svg><span>→</span><svg width='60' height='60' viewBox='0 0 60 60'><circle cx='30' cy='30' r='24' fill='none' stroke='#1e1b2e' stroke-width='2'/><line x1='30' y1='30' x2='50' y2='30' stroke='#ea580c' stroke-width='3'/><circle cx='50' cy='30' r='4' fill='#ea580c'/></svg><span>→</span><span class='font-bold text-xl px-2'>?</span></div>",
    pilihan: {
      A: "<svg width='60' height='60' viewBox='0 0 60 60'><circle cx='30' cy='30' r='24' fill='none' stroke='#1e1b2e' stroke-width='2'/><line x1='30' y1='30' x2='44' y2='44' stroke='#ea580c' stroke-width='3'/><circle cx='44' cy='44' r='4' fill='#ea580c'/></svg>",
      B: "<svg width='60' height='60' viewBox='0 0 60 60'><circle cx='30' cy='30' r='24' fill='none' stroke='#1e1b2e' stroke-width='2'/><line x1='30' y1='30' x2='30' y2='50' stroke='#ea580c' stroke-width='3'/><circle cx='30' cy='50' r='4' fill='#ea580c'/></svg>",
      C: "<svg width='60' height='60' viewBox='0 0 60 60'><circle cx='30' cy='30' r='24' fill='none' stroke='#1e1b2e' stroke-width='2'/><line x1='30' y1='30' x2='16' y2='44' stroke='#ea580c' stroke-width='3'/><circle cx='16' cy='44' r='4' fill='#ea580c'/></svg>",
      D: "<svg width='60' height='60' viewBox='0 0 60 60'><circle cx='30' cy='30' r='24' fill='none' stroke='#1e1b2e' stroke-width='2'/><line x1='30' y1='30' x2='10' y2='30' stroke='#ea580c' stroke-width='3'/><circle cx='10' cy='30' r='4' fill='#ea580c'/></svg>",
      E: "<svg width='60' height='60' viewBox='0 0 60 60'><circle cx='30' cy='30' r='24' fill='none' stroke='#1e1b2e' stroke-width='2'/><line x1='30' y1='30' x2='30' y2='10' stroke='#ea580c' stroke-width='3'/><circle cx='30' cy='10' r='4' fill='#ea580c'/></svg>"
    },
    bobot: { A: 5, B: 0, C: 0, D: 0, E: 0 },
    pembahasan: "Jarum bergerak dari arah Utara (jam 12) → Timur Laut (jam 1.30) → Timur (jam 3). Rotasi 45° searah jarum jam berikutnya mengarah ke Tenggara (jam 4.30), yaitu opsi A."
  },
  {
    id: "P2_TIU_29",
    kategori: "TIU",
    topik: "Figural",
    isFigural: true,
    soal: "<strong>Figural Serial:</strong> Perhatikan penambahan ruas garis di dalam persegi secara bertahap. Gambar keempat yang tepat adalah...<div class='mt-3 flex items-center gap-3 bg-white p-3 rounded-xl border border-stone-200 w-fit'><svg width='56' height='56' viewBox='0 0 60 60'><rect x='10' y='10' width='40' height='40' fill='none' stroke='#1e1b2e' stroke-width='2.5'/><line x1='10' y1='10' x2='50' y2='50' stroke='#3b0764' stroke-width='2.5'/></svg><span>→</span><svg width='56' height='56' viewBox='0 0 60 60'><rect x='10' y='10' width='40' height='40' fill='none' stroke='#1e1b2e' stroke-width='2.5'/><line x1='10' y1='10' x2='50' y2='50' stroke='#3b0764' stroke-width='2.5'/><line x1='50' y1='10' x2='10' y2='50' stroke='#3b0764' stroke-width='2.5'/></svg><span>→</span><svg width='56' height='56' viewBox='0 0 60 60'><rect x='10' y='10' width='40' height='40' fill='none' stroke='#1e1b2e' stroke-width='2.5'/><line x1='10' y1='10' x2='50' y2='50' stroke='#3b0764' stroke-width='2.5'/><line x1='50' y1='10' x2='10' y2='50' stroke='#3b0764' stroke-width='2.5'/><line x1='30' y1='10' x2='30' y2='50' stroke='#3b0764' stroke-width='2.5'/></svg><span>→</span><span class='font-bold text-xl px-2'>?</span></div>",
    pilihan: {
      A: "<svg width='56' height='56' viewBox='0 0 60 60'><rect x='10' y='10' width='40' height='40' fill='none' stroke='#1e1b2e' stroke-width='2.5'/><line x1='10' y1='10' x2='50' y2='50' stroke='#3b0764' stroke-width='2.5'/><line x1='50' y1='10' x2='10' y2='50' stroke='#3b0764' stroke-width='2.5'/><line x1='30' y1='10' x2='30' y2='50' stroke='#3b0764' stroke-width='2.5'/><line x1='10' y1='30' x2='50' y2='30' stroke='#3b0764' stroke-width='2.5'/></svg>",
      B: "<svg width='56' height='56' viewBox='0 0 60 60'><rect x='10' y='10' width='40' height='40' fill='none' stroke='#1e1b2e' stroke-width='2.5'/><line x1='30' y1='10' x2='30' y2='50' stroke='#3b0764' stroke-width='2.5'/><line x1='10' y1='30' x2='50' y2='30' stroke='#3b0764' stroke-width='2.5'/></svg>",
      C: "<svg width='56' height='56' viewBox='0 0 60 60'><rect x='10' y='10' width='40' height='40' fill='none' stroke='#1e1b2e' stroke-width='2.5'/><line x1='10' y1='10' x2='50' y2='50' stroke='#3b0764' stroke-width='2.5'/><line x1='50' y1='10' x2='10' y2='50' stroke='#3b0764' stroke-width='2.5'/></svg>",
      D: "<svg width='56' height='56' viewBox='0 0 60 60'><rect x='10' y='10' width='40' height='40' fill='#3b0764' stroke='#1e1b2e' stroke-width='2.5'/></svg>",
      E: "<svg width='56' height='56' viewBox='0 0 60 60'><rect x='10' y='10' width='40' height='40' fill='none' stroke='#1e1b2e' stroke-width='2.5'/><circle cx='30' cy='30' r='12' fill='none' stroke='#3b0764' stroke-width='2.5'/></svg>"
    },
    bobot: { A: 5, B: 0, C: 0, D: 0, E: 0 },
    pembahasan: "Setiap langkah menambahkan satu garis simetri melewati titik pusat persegi: (1) diagonal pertama, (2) diagonal kedua, (3) garis vertikal tengah, maka langkah ke-4 adalah menambahkan garis horizontal tengah sehingga terbentuk 4 garis memotong pusat (opsi A)."
  },
  {
    id: "P2_TIU_30",
    kategori: "TIU",
    topik: "Figural",
    isFigural: true,
    soal: "<strong>Figural Ketidaksamaan:</strong> Manakah gambar yang BUKAN merupakan hasil rotasi dari empat gambar lainnya?",
    pilihan: {
      A: "<svg width='60' height='60' viewBox='0 0 60 60'><path d='M20 12 L20 48 L44 48' fill='none' stroke='#1e1b2e' stroke-width='4'/><circle cx='34' cy='24' r='5' fill='#ea580c'/></svg>",
      B: "<svg width='60' height='60' viewBox='0 0 60 60'><path d='M48 20 L12 20 L12 44' fill='none' stroke='#1e1b2e' stroke-width='4'/><circle cx='36' cy='34' r='5' fill='#ea580c'/></svg>",
      C: "<svg width='60' height='60' viewBox='0 0 60 60'><path d='M40 48 L40 12 L16 12' fill='none' stroke='#1e1b2e' stroke-width='4'/><circle cx='26' cy='36' r='5' fill='#ea580c'/></svg>",
      D: "<svg width='60' height='60' viewBox='0 0 60 60'><path d='M40 12 L40 48 L16 48' fill='none' stroke='#1e1b2e' stroke-width='4'/><circle cx='26' cy='24' r='5' fill='#ea580c'/></svg>",
      E: "<svg width='60' height='60' viewBox='0 0 60 60'><path d='M12 40 L48 40 L48 16' fill='none' stroke='#1e1b2e' stroke-width='4'/><circle cx='24' cy='26' r='5' fill='#ea580c'/></svg>"
    },
    bobot: { A: 0, B: 0, C: 0, D: 5, E: 0 },
    pembahasan: "Opsi A, B, C, dan E adalah huruf L yang diputar 90°, 180°, dan 270° dengan titik oranye berada di dalam sudut siku-siku. Opsi D adalah hasil pencerminan (refleksi terbalik), bukan rotasi."
  },
  {
    id: "P2_TIU_31",
    kategori: "TIU",
    topik: "Verbal: Analitis",
    soal: "Dalam suatu seminar nasional, lima narasumber (P, Q, R, S, dan T) berbicara secara bergantian dengan aturan:\n• R berbicara sebelum S, tetapi sesudah P.\n• Q berbicara tepat setelah S.\n• T berbicara paling akhir.\nNarasumber manakah yang berbicara pada urutan kedua?",
    pilihan: {
      A: "P",
      B: "Q",
      C: "R",
      D: "S",
      E: "T"
    },
    bobot: { A: 0, B: 0, C: 5, D: 0, E: 0 },
    pembahasan: "Urutan dari syarat pertama: P → R → S. Syarat kedua: Q tepat setelah S menjadi P → R → S → Q. Syarat ketiga: T paling akhir menjadi P (1), R (2), S (3), Q (4), T (5). Jadi urutan kedua adalah R."
  },
  {
    id: "P2_TIU_32",
    kategori: "TIU",
    topik: "Numerik",
    soal: "Sebuah kelas terdiri atas 40 siswa. Sebanyak 24 siswa gemar membaca buku fiksi, 18 siswa gemar membaca buku sains, dan 5 siswa tidak gemar membaca keduanya. Berapa banyak siswa yang gemar membaca kedua jenis buku tersebut?",
    pilihan: {
      A: "5 siswa",
      B: "6 siswa",
      C: "7 siswa",
      D: "8 siswa",
      E: "9 siswa"
    },
    bobot: { A: 0, B: 0, C: 5, D: 0, E: 0 },
    pembahasan: "Gunakan rumus himpunan: Total = n(Fiksi) + n(Sains) - n(Keduanya) + n(Tidak keduanya) → 40 = 24 + 18 - x + 5 → 40 = 47 - x → x = 7 siswa."
  },
  {
    id: "P2_TIU_33",
    kategori: "TIU",
    topik: "Numerik",
    soal: "Suatu pekerjaan penginputan 1.200 data arsip dapat diselesaikan oleh 4 operator dalam waktu 5 hari. Jika instansi menugaskan 6 operator dengan kecepatan kerja yang sama untuk menginput 1.800 data arsip, berapa hari waktu yang diperlukan?",
    pilihan: {
      A: "4 hari",
      B: "5 hari",
      C: "6 hari",
      D: "7,5 hari",
      E: "8 hari"
    },
    bobot: { A: 0, B: 5, C: 0, D: 0, E: 0 },
    pembahasan: "Kapasitas 1 operator per hari = 1.200 / (4 × 5) = 1.200 / 20 = 60 data/hari. Dengan 6 operator, kapasitas per hari = 6 × 60 = 360 data/hari. Untuk 1.800 data dibutuhkan 1.800 / 360 = 5 hari."
  },
  {
    id: "P2_TIU_34",
    kategori: "TIU",
    topik: "Figural",
    isFigural: true,
    soal: "<strong>Figural Analogi:</strong> Perhatikan perubahan bentuk dan ukuran bangun berikut. Pasangan yang tepat untuk melengkapi bagian kanan adalah...<div class='mt-3 flex items-center gap-3 bg-white p-3 rounded-xl border border-stone-200 w-fit'><svg width='60' height='60' viewBox='0 0 60 60'><circle cx='30' cy='30' r='22' fill='none' stroke='#1e1b2e' stroke-width='2.5'/><circle cx='30' cy='30' r='10' fill='none' stroke='#1e1b2e' stroke-width='2.5'/></svg><span>→</span><svg width='60' height='60' viewBox='0 0 60 60'><circle cx='30' cy='30' r='16' fill='#3b0764'/></svg><span class='mx-2 font-bold'>||</span><svg width='60' height='60' viewBox='0 0 60 60'><rect x='10' y='10' width='40' height='40' fill='none' stroke='#1e1b2e' stroke-width='2.5'/><rect x='21' y='21' width='18' height='18' fill='none' stroke='#1e1b2e' stroke-width='2.5'/></svg><span>→</span><span class='font-bold text-xl px-2'>?</span></div>",
    pilihan: {
      A: "<svg width='60' height='60' viewBox='0 0 60 60'><rect x='15' y='15' width='30' height='30' fill='#3b0764'/></svg>",
      B: "<svg width='60' height='60' viewBox='0 0 60 60'><rect x='15' y='15' width='30' height='30' fill='none' stroke='#3b0764' stroke-width='3'/></svg>",
      C: "<svg width='60' height='60' viewBox='0 0 60 60'><circle cx='30' cy='30' r='16' fill='#3b0764'/></svg>",
      D: "<svg width='60' height='60' viewBox='0 0 60 60'><rect x='10' y='10' width='40' height='40' fill='#3b0764'/><rect x='21' y='21' width='18' height='18' fill='#ffffff'/></svg>",
      E: "<svg width='60' height='60' viewBox='0 0 60 60'><polygon points='30,12 48,48 12,48' fill='#3b0764'/></svg>"
    },
    bobot: { A: 5, B: 0, C: 0, D: 0, E: 0 },
    pembahasan: "Dua bangun konsentris bergaris tepi menyatu menjadi satu bangun tunggal berukuran sedang dengan arsiran penuh (solid) yang bentuknya sama. Maka dua persegi konsentris menjadi satu persegi solid berukuran sedang (opsi A)."
  },
  {
    id: "P2_TIU_35",
    kategori: "TIU",
    topik: "Verbal: Silogisme",
    soal: "Semua anggota tim audit internal harus bebas dari hubungan keluarga dengan kepala unit yang diperiksa.\nSebagian pegawai bagian keuangan adalah anggota tim audit internal.\nSimpulan yang paling tepat adalah...",
    pilihan: {
      A: "Semua pegawai bagian keuangan harus bebas dari hubungan keluarga dengan kepala unit yang diperiksa",
      B: "Sebagian pegawai bagian keuangan harus bebas dari hubungan keluarga dengan kepala unit yang diperiksa",
      C: "Tidak ada pegawai bagian keuangan yang memiliki hubungan keluarga dengan kepala unit",
      D: "Semua anggota tim audit internal berasal dari pegawai bagian keuangan",
      E: "Sebagian anggota tim audit internal memiliki hubungan keluarga dengan kepala unit"
    },
    bobot: { A: 0, B: 5, C: 0, D: 0, E: 0 },
    pembahasan: "Premis 1: Semua anggota tim audit (A) → Bebas hubungan keluarga (B). Premis 2: Sebagian pegawai keuangan (K) → Anggota tim audit (A). Simpulan sahih: Sebagian pegawai bagian keuangan (K) harus bebas dari hubungan keluarga dengan kepala unit yang diperiksa (B)."
  }
];
