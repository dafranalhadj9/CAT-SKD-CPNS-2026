// Fungsi Pembuat Kotak Gambar SVG Tajam & Besar
function boxSVG(innerSvg, size = 76) {
  return `<div class="inline-flex items-center justify-center bg-white border-2 border-slate-300 rounded-xl p-2 shadow-sm">
    <svg width="${size}" height="${size}" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">${innerSvg}</svg>
  </div>`;
}

function tanyaSVG(size = 76) {
  return `<div class="inline-flex items-center justify-center bg-amber-300 border-2 border-amber-400 rounded-xl p-2 shadow-sm font-extrabold text-slate-900 text-2xl" style="width:${size+20}px;height:${size+20}px;">?</div>`;
}

function panahSVG() {
  return `<span class="text-slate-400 font-extrabold text-xl mx-1">➔</span>`;
}

const SOAL_TIU = [
  {
    id: 31,
    kategori: "TIU",
    soal: "Semua pegawai yang lolos seleksi administrasi wajib mengikuti tes kompetensi dasar. Sebagian peserta yang mengikuti tes kompetensi dasar tidak membawa kartu ujian asli. Simpulan yang paling tepat adalah...",
    pilihan: {
      A: "Semua pegawai yang lolos seleksi administrasi tidak membawa kartu ujian asli",
      B: "Sebagian pegawai yang lolos seleksi administrasi tidak membawa kartu ujian asli",
      C: "Sebagian peserta yang mengikuti tes kompetensi dasar adalah pegawai yang lolos seleksi administrasi",
      D: "Tidak ada pegawai yang lolos seleksi administrasi membawa kartu ujian asli",
      E: "Semua peserta yang membawa kartu ujian asli adalah pegawai yang lolos seleksi administrasi"
    },
    bobot: { A: 0, B: 0, C: 5, D: 0, E: 0 },
    pembahasan: "Premis 1: Semua A adalah B. Konversi sah dari 'Semua A adalah B' adalah 'Sebagian B adalah A' (Sebagian peserta TKD adalah pegawai yang lolos seleksi administrasi)."
  },
  {
    id: 32,
    kategori: "TIU",
    soal: "Jika curah hujan di wilayah hulu tinggi, maka debit air sungai meningkat. Jika debit air sungai meningkat, maka pintu air bendungan dibuka. Hari ini pintu air bendungan tidak dibuka. Simpulan yang sah adalah...",
    pilihan: {
      A: "Curah hujan di wilayah hulu tinggi",
      B: "Debit air sungai meningkat tetapi pintu air rusak",
      C: "Curah hujan di wilayah hulu tidak tinggi",
      D: "Debit air sungai tetap meningkat",
      E: "Pintu air bendungan akan dibuka esok hari"
    },
    bobot: { A: 0, B: 0, C: 5, D: 0, E: 0 },
    pembahasan: "Silogisme hipotetis: p → q, q → r, maka p → r. Dengan modus tollens (~r), diperoleh kesimpulan ~p (curah hujan di wilayah hulu tidak tinggi)."
  },
  {
    id: 33,
    kategori: "TIU",
    soal: "Tidak ada aparatur yang melanggar kode etik mendapat predikat teladan. Beberapa staf di bagian perencanaan mendapat predikat teladan. Simpulan yang paling tepat adalah...",
    pilihan: {
      A: "Semua staf di bagian perencanaan tidak melanggar kode etik",
      B: "Beberapa staf di bagian perencanaan tidak melanggar kode etik",
      C: "Beberapa staf di bagian perencanaan melanggar kode etik",
      D: "Semua yang tidak melanggar kode etik adalah staf bagian perencanaan",
      E: "Tidak ada staf bagian perencanaan yang mendapat predikat teladan"
    },
    bobot: { A: 0, B: 5, C: 0, D: 0, E: 0 },
    pembahasan: "Premis 1: Tidak ada A yang B. Premis 2: Beberapa C adalah B. Simpulan: Beberapa C bukan A (Beberapa staf bagian perencanaan tidak melanggar kode etik)."
  },
  {
    id: 34,
    kategori: "TIU",
    soal: "Penalaran Induktif:\nDalam lima tahun terakhir, setiap kali instansi X menyelenggarakan bimbingan teknis penyusunan anggaran berbasis kinerja sebelum bulan Oktober, serapan anggaran akhir tahun selalu melampaui 95%. Pada bulan Agustus tahun ini, instansi X kembali menyelenggarakan bimbingan teknis tersebut secara menyeluruh. Prediksi yang paling logis dan didukung fakta di atas adalah...",
    pilihan: {
      A: "Serapan anggaran instansi X tahun ini pasti mencapai 100%",
      B: "Serapan anggaran akhir tahun instansi X berpeluang besar melampaui 95%",
      C: "Instansi lain yang mengadakan bimbingan teknis pasti memiliki serapan di atas 95%",
      D: "Bimbingan teknis merupakan satu-satunya faktor penentu serapan anggaran pemerintah",
      E: "Serapan anggaran instansi X tahun depan tidak akan mencapai 95%"
    },
    bobot: { A: 0, B: 5, C: 0, D: 0, E: 0 },
    pembahasan: "Dalam penalaran induktif berbasis pola historis, simpulan yang paling akurat bersifat probabilistik kuat ('berpeluang besar melampaui 95%'), bukan kepastian mutlak 100%."
  },
  {
    id: 35,
    kategori: "TIU",
    soal: "Penalaran Induktif:\nSurvei pada empat unit layanan publik menunjukkan bahwa unit yang menerapkan sistem antrean daring mengalami penurunan waktu tunggu sebesar 40%, peningkatan indeks kepuasan masyarakat sebesar 18 poin, dan penurunan keluhan tatap muka sebesar 55%. Generalisasi induktif yang paling tepat adalah...",
    pilihan: {
      A: "Penerapan sistem antrean daring cenderung meningkatkan efisiensi dan kepuasan layanan publik",
      B: "Semua keluhan masyarakat di instansi pemerintah disebabkan oleh ketiadaan antrean daring",
      C: "Unit layanan yang tidak memakai antrean daring dipastikan memiliki indeks kepuasan rendah",
      D: "Sistem antrean daring menghilangkan seluruh kebutuhan petugas layanan tatap muka",
      E: "Indeks kepuasan masyarakat di seluruh Indonesia naik 18 poin setiap tahun"
    },
    bobot: { A: 5, B: 0, C: 0, D: 0, E: 0 },
    pembahasan: "Generalisasi induktif merangkum kecenderungan umum dari sampel empat unit layanan tanpa melampaui cakupan data atau menggunakan klaim mutlak yang tidak didukung bukti."
  },
  {
    id: 36,
    kategori: "TIU",
    soal: "Penalaran Induktif:\nData kepegawaian menunjukkan bahwa pegawai yang rutin mengikuti pelatihan literasi data mampu menyelesaikan laporan evaluasi dua kali lebih cepat dibandingkan pegawai yang tidak mengikuti pelatihan. Sementara itu, Rina adalah pegawai yang tidak pernah absen mengikuti seluruh seri pelatihan literasi data tahun ini. Simpulan induktif yang paling relevan adalah...",
    pilihan: {
      A: "Rina adalah pegawai tercepat di seluruh instansi",
      B: "Rina kemungkinan besar mampu menyelesaikan laporan evaluasi lebih cepat daripada rekan yang tidak terlatih",
      C: "Pegawai yang tidak mengikuti pelatihan tidak mampu menyusun laporan evaluasi sama sekali",
      D: "Semua laporan evaluasi di instansi tersebut dikerjakan oleh Rina",
      E: "Pelatihan literasi data hanya bermanfaat untuk menyusun laporan evaluasi"
    },
    bobot: { A: 0, B: 5, C: 0, D: 0, E: 0 },
    pembahasan: "Berdasarkan pola korelasi pelatihan dan kecepatan kerja, individu yang memenuhi syarat (Rina) cenderung memiliki performa kecepatan penyusunan laporan yang lebih baik."
  },
  {
    id: 37,
    kategori: "TIU",
    soal: "Penalaran Analitis:\nLima peserta seleksi CPNS (Andi, Bella, Candra, Dedi, dan Eka) duduk berderet pada lima kursi bernomor 1 hingga 5 dari kiri ke kanan.\n- Bella duduk di sebelah kanan Andi, tetapi bukan di kursi nomor 5.\n- Dedi duduk di kursi nomor 1.\n- Candra duduk tepat di antara Bella dan Eka.\nSiapakah yang duduk di kursi nomor 4?",
    pilihan: {
      A: "Andi",
      B: "Bella",
      C: "Candra",
      D: "Dedi",
      E: "Eka"
    },
    bobot: { A: 0, B: 0, C: 5, D: 0, E: 0 },
    pembahasan: "Urutan dari kiri ke kanan: Dedi (1), Andi (2), Bella (3), Candra (4), Eka (5). Jadi kursi nomor 4 ditempati oleh Candra."
  },
  {
    id: 38,
    kategori: "TIU",
    soal: "Penalaran Analitis:\nDalam jadwal piket mingguan (Senin sampai Jumat), lima analis (P, Q, R, S, T) masing-masing bertugas satu hari.\n- Q bertugas sebelum R, tetapi setelah P.\n- S tidak bertugas pada hari Senin maupun Jumat.\n- T bertugas tepat sehari setelah R.\nJika P bertugas pada hari Senin, siapa yang bertugas pada hari Rabu?",
    pilihan: {
      A: "P",
      B: "Q",
      C: "R",
      D: "S",
      E: "T"
    },
    bobot: { A: 0, B: 5, C: 0, D: 0, E: 0 },
    pembahasan: "Senin = P, urutan P < Q < R, dan T tepat setelah R (R lalu T). Karena S bukan Jumat, blok Q–R–T menempati Rabu–Kamis–Jumat dan S di Selasa. Urutan lengkap: P, S, Q, R, T. Jadi hari Rabu adalah Q."
  },
  {
    id: 39,
    kategori: "TIU",
    soal: "Penalaran Analitis:\nEmpat pelamar (Fajar, Gita, Hadi, Indah) memiliki skor akhir berbeda. Skor Gita lebih tinggi daripada Fajar, tetapi lebih rendah daripada Indah. Skor Hadi lebih tinggi daripada Indah. Urutan pelamar dari skor tertinggi ke terendah adalah...",
    pilihan: {
      A: "Indah, Hadi, Gita, Fajar",
      B: "Hadi, Indah, Gita, Fajar",
      C: "Hadi, Gita, Indah, Fajar",
      D: "Indah, Gita, Hadi, Fajar",
      E: "Hadi, Indah, Fajar, Gita"
    },
    bobot: { A: 0, B: 5, C: 0, D: 0, E: 0 },
    pembahasan: "Dari keterangan: Fajar < Gita < Indah, dan Indah < Hadi. Jadi urutan dari skor tertinggi ke terendah adalah Hadi > Indah > Gita > Fajar."
  },
  {
    id: 40,
    kategori: "TIU",
    soal: "Penalaran Analitis:\nSebuah tim audit terdiri dari 4 orang yang dipilih dari 3 auditor senior (A, B, C) dan 3 auditor junior (D, E, F). Tim harus beranggotakan tepat 2 senior dan 2 junior. Jika A dipilih, maka D tidak boleh dipilih. Jika B dipilih, maka E harus dipilih. Apabila C tidak dipilih dalam tim, susunan tim yang mungkin adalah...",
    pilihan: {
      A: "A, B, D, E",
      B: "A, B, E, F",
      C: "A, B, D, F",
      D: "B, C, E, F",
      E: "A, C, E, F"
    },
    bobot: { A: 0, B: 5, C: 0, D: 0, E: 0 },
    pembahasan: "Karena C tidak dipilih dan harus ada 2 senior, maka A dan B wajib dipilih. A dipilih → D tidak dipilih. B dipilih → E wajib dipilih. Satu junior tersisa adalah F. Susunan tim: A, B, E, F."
  },
  {
    id: 41,
    kategori: "TIU",
    soal: "Nilai dari 37,5% × 480 + 0,25 × 320 − 1/3 × 270 adalah...",
    pilihan: {
      A: "150",
      B: "170",
      C: "180",
      D: "190",
      E: "210"
    },
    bobot: { A: 0, B: 5, C: 0, D: 0, E: 0 },
    pembahasan: "3/8 × 480 = 180; 1/4 × 320 = 80; 1/3 × 270 = 90. Total = 180 + 80 − 90 = 170."
  },
  {
    id: 42,
    kategori: "TIU",
    soal: "Hasil dari (125² − 75²) / (125 + 75) + 15 × 4 adalah...",
    pilihan: {
      A: "90",
      B: "100",
      C: "110",
      D: "120",
      E: "130"
    },
    bobot: { A: 0, B: 0, C: 5, D: 0, E: 0 },
    pembahasan: "(125² − 75²)/(125 + 75) = 125 − 75 = 50. Ditambah 15 × 4 (60) = 110."
  },
  {
    id: 43,
    kategori: "TIU",
    soal: "Jika x = 3/4 + 2/5 dan y = 1,25 − 0,15, maka nilai x + y adalah...",
    pilihan: {
      A: "2,15",
      B: "2,25",
      C: "2,35",
      D: "2,45",
      E: "2,55"
    },
    bobot: { A: 0, B: 5, C: 0, D: 0, E: 0 },
    pembahasan: "x = 0,75 + 0,40 = 1,15. y = 1,25 − 0,15 = 1,10. Maka x + y = 2,25."
  },
  {
    id: 44,
    kategori: "TIU",
    soal: "Nilai dari √(2,56) + √(0,09) × 10 − 1,6 adalah...",
    pilihan: {
      A: "2,0",
      B: "2,5",
      C: "3,0",
      D: "3,5",
      E: "4,0"
    },
    bobot: { A: 0, B: 0, C: 5, D: 0, E: 0 },
    pembahasan: "√(2,56) = 1,6 dan √(0,09) = 0,3. Maka 1,6 + (0,3 × 10) − 1,6 = 3,0."
  },
  {
    id: 45,
    kategori: "TIU",
    soal: "Deret Angka:\n4, 7, 13, 25, 49, ..., ...",
    pilihan: {
      A: "95, 189",
      B: "97, 193",
      C: "98, 196",
      D: "96, 191",
      E: "99, 197"
    },
    bobot: { A: 0, B: 5, C: 0, D: 0, E: 0 },
    pembahasan: "Pola selisih bertingkat +3, +6, +12, +24, +48, +96. Suku berikutnya: 49 + 48 = 97, lalu 97 + 96 = 193."
  },
  {
    id: 46,
    kategori: "TIU",
    soal: "Deret Angka:\n80, 40, 44, 22, 26, 13, ..., ...",
    pilihan: {
      A: "17 dan 8,5",
      B: "15 dan 7,5",
      C: "17 dan 21",
      D: "16 dan 8",
      E: "18 dan 9"
    },
    bobot: { A: 5, B: 0, C: 0, D: 0, E: 0 },
    pembahasan: "Pola: ÷2, +4, ÷2, +4, ÷2, +4, ÷2. Setelah 13 adalah 13 + 4 = 17, lalu 17 ÷ 2 = 8,5."
  },
  {
    id: 47,
    kategori: "TIU",
    soal: "Deret Angka:\n3, 5, 8, 13, 21, 34, ..., ...",
    pilihan: {
      A: "53, 87",
      B: "55, 89",
      C: "54, 88",
      D: "56, 90",
      E: "52, 86"
    },
    bobot: { A: 0, B: 5, C: 0, D: 0, E: 0 },
    pembahasan: "Deret Fibonacci (jumlah dua suku sebelumnya): 21 + 34 = 55, dan 34 + 55 = 89."
  },
  {
    id: 48,
    kategori: "TIU",
    soal: "Deret Angka:\n120, 118, 114, 108, 100, ..., ...",
    pilihan: {
      A: "92, 82",
      B: "90, 78",
      C: "90, 80",
      D: "88, 74",
      E: "92, 80"
    },
    bobot: { A: 0, B: 5, C: 0, D: 0, E: 0 },
    pembahasan: "Pola pengurangan bilangan genap berurutan: −2, −4, −6, −8, −10, −12. Maka 100 − 10 = 90, dan 90 − 12 = 78."
  },
  {
    id: 49,
    kategori: "TIU",
    soal: "Perbandingan Kuantitatif:\nDiketahui P = waktu yang dibutuhkan untuk menempuh jarak 180 km dengan kecepatan rata-rata 60 km/jam, dan Q = 210 menit. Hubungan yang tepat antara P dan Q adalah...",
    pilihan: {
      A: "P > Q",
      B: "P < Q",
      C: "P = Q",
      D: "2P = Q",
      E: "Informasi tidak cukup untuk menentukan hubungan P dan Q"
    },
    bobot: { A: 0, B: 5, C: 0, D: 0, E: 0 },
    pembahasan: "P = 180 / 60 = 3 jam = 180 menit. Q = 210 menit. Maka P < Q."
  },
  {
    id: 50,
    kategori: "TIU",
    soal: "Perbandingan Kuantitatif:\nDiketahui x > 0 dan y < 0. Jika P = x − y dan Q = y − x, manakah pernyataan yang selalu benar?",
    pilihan: {
      A: "P < Q",
      B: "P = Q",
      C: "P > Q",
      D: "P + Q > 0",
      E: "P × Q > 0"
    },
    bobot: { A: 0, B: 0, C: 5, D: 0, E: 0 },
    pembahasan: "P = x − y bernilai positif, sedangkan Q = y − x bernilai negatif. Maka P > Q."
  },
  {
    id: 51,
    kategori: "TIU",
    soal: "Perbandingan Kuantitatif (3 Variabel):\nDiketahui:\nX = 1/3 dari 240\nY = 25% dari 360\nZ = 0,4 × 200\nHubungan yang tepat antara X, Y, dan Z adalah...",
    pilihan: {
      A: "X = Z < Y",
      B: "X < Y < Z",
      C: "Y < X = Z",
      D: "X = Y = Z",
      E: "Z < X < Y"
    },
    bobot: { A: 5, B: 0, C: 0, D: 0, E: 0 },
    pembahasan: "X = 80, Y = 90, Z = 80. Jadi X = Z < Y."
  },
  {
    id: 52,
    kategori: "TIU",
    soal: "Perbandingan Kuantitatif:\nSebuah persegi memiliki keliling 48 cm. Jika P = luas persegi tersebut dalam cm² dan Q = luas persegi panjang berukuran 16 cm × 9 cm, maka...",
    pilihan: {
      A: "P > Q",
      B: "P < Q",
      C: "P = Q",
      D: "P − Q = 12",
      E: "Q − P = 12"
    },
    bobot: { A: 0, B: 0, C: 5, D: 0, E: 0 },
    pembahasan: "Sisi persegi = 48 / 4 = 12 cm → P = 144 cm². Luas persegi panjang Q = 16 × 9 = 144 cm². Maka P = Q."
  },
  {
    id: 53,
    kategori: "TIU",
    soal: "Soal Cerita:\nSebuah proyek digitalisasi arsip direncanakan selesai dalam 24 hari oleh 15 orang petugas. Setelah berjalan 8 hari, pekerjaan dihentikan selama 4 hari karena pemeliharaan server. Agar proyek tetap selesai tepat waktu sesuai rencana awal, berapa banyak petugas tambahan yang diperlukan?",
    pilihan: {
      A: "3 orang",
      B: "4 orang",
      C: "5 orang",
      D: "6 orang",
      E: "8 orang"
    },
    bobot: { A: 0, B: 0, C: 5, D: 0, E: 0 },
    pembahasan: "Sisa hari rencana = 16 hari (15 orang). Sisa hari efektif = 16 − 4 = 12 hari. 16 × 15 = 12 × N → N = 20 orang. Tambahan = 20 − 15 = 5 orang."
  },
  {
    id: 54,
    kategori: "TIU",
    soal: "Soal Cerita:\nHarga sebuah buku referensi setelah mendapat diskon 20% adalah Rp96.000,00. Jika toko memberikan diskon tambahan sebesar 10% dari harga setelah diskon pertama untuk pembayaran nontunai, berapa rupiah yang harus dibayar pembeli?",
    pilihan: {
      A: "Rp84.000,00",
      B: "Rp85.400,00",
      C: "Rp86.400,00",
      D: "Rp88.000,00",
      E: "Rp90.000,00"
    },
    bobot: { A: 0, B: 0, C: 5, D: 0, E: 0 },
    pembahasan: "Diskon tambahan 10% × Rp96.000 = Rp9.600. Harga akhir = Rp96.000 − Rp9.600 = Rp86.400,00."
  },
  {
    id: 55,
    kategori: "TIU",
    soal: "Soal Cerita:\nRata-rata nilai tryout 18 peserta adalah 340. Jika nilai dua peserta baru digabungkan, rata-rata nilai seluruh peserta naik menjadi 344. Berapa rata-rata nilai kedua peserta baru tersebut?",
    pilihan: {
      A: "360",
      B: "370",
      C: "380",
      D: "390",
      E: "400"
    },
    bobot: { A: 0, B: 0, C: 5, D: 0, E: 0 },
    pembahasan: "Total awal = 18 × 340 = 6.120. Total akhir = 20 × 344 = 6.880. Selisih = 760. Rata-rata 2 peserta baru = 760 / 2 = 380."
  },
  {
    id: 56,
    kategori: "TIU",
    soal: "Soal Cerita:\nPerbandingan jumlah pelamar formasi A, B, dan C adalah 3 : 4 : 5. Jika selisih jumlah pelamar formasi C dan A adalah 140 orang, berapa jumlah seluruh pelamar ketiga formasi tersebut?",
    pilihan: {
      A: "720 orang",
      B: "780 orang",
      C: "840 orang",
      D: "900 orang",
      E: "960 orang"
    },
    bobot: { A: 0, B: 0, C: 5, D: 0, E: 0 },
    pembahasan: "Selisih rasio C dan A = 5 − 3 = 2 bagian = 140 → 1 bagian = 70. Total = (3 + 4 + 5) × 70 = 12 × 70 = 840 orang."
  },

  // ==================== FIGURAL GRAFIS SVG BESAR (NO. 57 - 65) ====================
  {
    id: 57,
    kategori: "TIU",
    isFigural: true,
    soal: `<p class="mb-3 font-semibold">Figural (Serial Rotasi Bentuk L):<br>Tentukan gambar berikutnya dalam serial berikut ini:</p>
    <div class="flex flex-wrap items-center gap-2 my-3">
      ${boxSVG('<path d="M25,20 H75 V36 H41 V80 H25 Z" fill="none" stroke="#0f172a" stroke-width="5"/>')}
      ${panahSVG()}
      ${boxSVG('<g transform="rotate(90 50 50)"><path d="M25,20 H75 V36 H41 V80 H25 Z" fill="none" stroke="#0f172a" stroke-width="5"/></g>')}
      ${panahSVG()}
      ${boxSVG('<g transform="rotate(180 50 50)"><path d="M25,20 H75 V36 H41 V80 H25 Z" fill="none" stroke="#0f172a" stroke-width="5"/></g>')}
      ${panahSVG()}
      ${tanyaSVG()}
    </div>`,
    pilihan: {
      A: boxSVG('<g transform="rotate(270 50 50)"><path d="M25,20 H75 V36 H41 V80 H25 Z" fill="none" stroke="#0f172a" stroke-width="5"/></g>', 90),
      B: boxSVG('<path d="M25,20 H75 V36 H41 V80 H25 Z" fill="none" stroke="#0f172a" stroke-width="5"/>', 90),
      C: boxSVG('<g transform="rotate(90 50 50)"><path d="M25,20 H75 V36 H41 V80 H25 Z" fill="none" stroke="#0f172a" stroke-width="5"/></g>', 90),
      D: boxSVG('<g transform="rotate(180 50 50)"><path d="M25,20 H75 V36 H41 V80 H25 Z" fill="none" stroke="#0f172a" stroke-width="5"/></g>', 90),
      E: boxSVG('<g transform="rotate(270 50 50)"><path d="M25,20 H75 V36 H41 V80 H25 Z" fill="#0f172a" stroke="#0f172a" stroke-width="5"/></g>', 90)
    },
    bobot: { A: 5, B: 0, C: 0, D: 0, E: 0 },
    pembahasan: "Bangun siku L berputar 90° searah jarum jam pada setiap langkah (0° → 90° → 180° → 270°). Maka gambar keempat adalah posisi rotasi 270° (Opsi A)."
  },
  {
    id: 58,
    kategori: "TIU",
    isFigural: true,
    soal: `<p class="mb-3 font-semibold">Figural (Serial Jarum & Jumlah Titik):<br>Perhatikan perubahan arah jarum dan penambahan titik pada serial berikut:</p>
    <div class="flex flex-wrap items-center gap-2 my-3">
      ${boxSVG('<circle cx="50" cy="50" r="36" fill="none" stroke="#1e293b" stroke-width="4"/><line x1="50" y1="50" x2="50" y2="20" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="70" r="4" fill="#1e293b"/>')}
      ${panahSVG()}
      ${boxSVG('<circle cx="50" cy="50" r="36" fill="none" stroke="#1e293b" stroke-width="4"/><line x1="50" y1="50" x2="80" y2="50" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="70" r="4" fill="#1e293b"/><circle cx="44" cy="70" r="4" fill="#1e293b"/>')}
      ${panahSVG()}
      ${boxSVG('<circle cx="50" cy="50" r="36" fill="none" stroke="#1e293b" stroke-width="4"/><line x1="50" y1="50" x2="50" y2="80" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="70" r="4" fill="#1e293b"/><circle cx="44" cy="70" r="4" fill="#1e293b"/><circle cx="56" cy="70" r="4" fill="#1e293b"/>')}
      ${panahSVG()}
      ${tanyaSVG()}
    </div>`,
    pilihan: {
      A: boxSVG('<circle cx="50" cy="50" r="36" fill="none" stroke="#1e293b" stroke-width="4"/><line x1="50" y1="50" x2="20" y2="50" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="70" r="4" fill="#1e293b"/><circle cx="44" cy="70" r="4" fill="#1e293b"/><circle cx="56" cy="70" r="4" fill="#1e293b"/><circle cx="68" cy="70" r="4" fill="#1e293b"/>', 90),
      B: boxSVG('<circle cx="50" cy="50" r="36" fill="none" stroke="#1e293b" stroke-width="4"/><line x1="50" y1="50" x2="50" y2="20" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="70" r="4" fill="#1e293b"/><circle cx="44" cy="70" r="4" fill="#1e293b"/><circle cx="56" cy="70" r="4" fill="#1e293b"/><circle cx="68" cy="70" r="4" fill="#1e293b"/>', 90),
      C: boxSVG('<circle cx="50" cy="50" r="36" fill="none" stroke="#1e293b" stroke-width="4"/><line x1="50" y1="50" x2="20" y2="50" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="70" r="4" fill="#1e293b"/><circle cx="44" cy="70" r="4" fill="#1e293b"/><circle cx="56" cy="70" r="4" fill="#1e293b"/>', 90),
      D: boxSVG('<circle cx="50" cy="50" r="36" fill="none" stroke="#1e293b" stroke-width="4"/><line x1="50" y1="50" x2="80" y2="50" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="70" r="4" fill="#1e293b"/><circle cx="44" cy="70" r="4" fill="#1e293b"/><circle cx="56" cy="70" r="4" fill="#1e293b"/><circle cx="68" cy="70" r="4" fill="#1e293b"/>', 90),
      E: boxSVG('<circle cx="50" cy="50" r="36" fill="none" stroke="#1e293b" stroke-width="4"/><line x1="50" y1="50" x2="20" y2="50" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/><circle cx="44" cy="70" r="4" fill="#1e293b"/><circle cx="56" cy="70" r="4" fill="#1e293b"/>', 90)
    },
    bobot: { A: 5, B: 0, C: 0, D: 0, E: 0 },
    pembahasan: "Jarum merah berputar 90° searah jarum jam (atas → kanan → bawah → kiri) dan titik hitam di bawah bertambah 1 setiap langkah menjadi 4 titik (Opsi A)."
  },
  {
    id: 59,
    kategori: "TIU",
    isFigural: true,
    soal: `<p class="mb-3 font-semibold">Figural (Serial Arsiran Kuadran):<br>Tentukan kelanjutan pola pergeseran arsiran biru berikut:</p>
    <div class="flex flex-wrap items-center gap-2 my-3">
      ${boxSVG('<rect x="15" y="15" width="35" height="35" fill="#1d4ed8"/><rect x="15" y="15" width="70" height="70" fill="none" stroke="#0f172a" stroke-width="4"/><line x1="50" y1="15" x2="50" y2="85" stroke="#0f172a" stroke-width="3"/><line x1="15" y1="50" x2="85" y2="50" stroke="#0f172a" stroke-width="3"/>')}
      ${panahSVG()}
      ${boxSVG('<rect x="50" y="15" width="35" height="35" fill="#1d4ed8"/><rect x="15" y="15" width="70" height="70" fill="none" stroke="#0f172a" stroke-width="4"/><line x1="50" y1="15" x2="50" y2="85" stroke="#0f172a" stroke-width="3"/><line x1="15" y1="50" x2="85" y2="50" stroke="#0f172a" stroke-width="3"/>')}
      ${panahSVG()}
      ${boxSVG('<rect x="50" y="50" width="35" height="35" fill="#1d4ed8"/><rect x="15" y="15" width="70" height="70" fill="none" stroke="#0f172a" stroke-width="4"/><line x1="50" y1="15" x2="50" y2="85" stroke="#0f172a" stroke-width="3"/><line x1="15" y1="50" x2="85" y2="50" stroke="#0f172a" stroke-width="3"/>')}
      ${panahSVG()}
      ${tanyaSVG()}
    </div>`,
    pilihan: {
      A: boxSVG('<rect x="15" y="50" width="35" height="35" fill="#1d4ed8"/><rect x="15" y="15" width="70" height="70" fill="none" stroke="#0f172a" stroke-width="4"/><line x1="50" y1="15" x2="50" y2="85" stroke="#0f172a" stroke-width="3"/><line x1="15" y1="50" x2="85" y2="50" stroke="#0f172a" stroke-width="3"/>', 90),
      B: boxSVG('<rect x="15" y="15" width="35" height="35" fill="#1d4ed8"/><rect x="15" y="15" width="70" height="70" fill="none" stroke="#0f172a" stroke-width="4"/><line x1="50" y1="15" x2="50" y2="85" stroke="#0f172a" stroke-width="3"/><line x1="15" y1="50" x2="85" y2="50" stroke="#0f172a" stroke-width="3"/>', 90),
      C: boxSVG('<rect x="50" y="15" width="35" height="35" fill="#1d4ed8"/><rect x="15" y="15" width="70" height="70" fill="none" stroke="#0f172a" stroke-width="4"/><line x1="50" y1="15" x2="50" y2="85" stroke="#0f172a" stroke-width="3"/><line x1="15" y1="50" x2="85" y2="50" stroke="#0f172a" stroke-width="3"/>', 90),
      D: boxSVG('<rect x="15" y="15" width="35" height="70" fill="#1d4ed8"/><rect x="15" y="15" width="70" height="70" fill="none" stroke="#0f172a" stroke-width="4"/><line x1="50" y1="15" x2="50" y2="85" stroke="#0f172a" stroke-width="3"/><line x1="15" y1="50" x2="85" y2="50" stroke="#0f172a" stroke-width="3"/>', 90),
      E: boxSVG('<rect x="50" y="50" width="35" height="35" fill="#1d4ed8"/><rect x="15" y="15" width="70" height="70" fill="none" stroke="#0f172a" stroke-width="4"/><line x1="50" y1="15" x2="50" y2="85" stroke="#0f172a" stroke-width="3"/><line x1="15" y1="50" x2="85" y2="50" stroke="#0f172a" stroke-width="3"/>', 90)
    },
    bobot: { A: 5, B: 0, C: 0, D: 0, E: 0 },
    pembahasan: "Kotak biru berpindah searah jarum jam: kiri atas → kanan atas → kanan bawah → kiri bawah (Opsi A)."
  },
  {
    id: 60,
    kategori: "TIU",
    isFigural: true,
    soal: `<p class="mb-3 font-semibold">Figural (Analogi Transformasi Bangun Dalam-Luar):<br>Perhatikan hubungan pasangan gambar pertama, lalu tentukan pasangan gambar kedua:</p>
    <div class="flex flex-wrap items-center gap-2 my-3">
      ${boxSVG('<circle cx="50" cy="50" r="38" fill="none" stroke="#0f172a" stroke-width="4"/><polygon points="50,28 70,64 30,64" fill="#0f172a"/>')}
      ${panahSVG()}
      ${boxSVG('<polygon points="50,14 88,80 12,80" fill="none" stroke="#0f172a" stroke-width="4"/><circle cx="50" cy="58" r="15" fill="#0f172a"/>')}
      <span class="mx-3 font-extrabold text-2xl text-blue-800">::</span>
      ${boxSVG('<rect x="14" y="14" width="72" height="72" fill="none" stroke="#0f172a" stroke-width="4"/><polygon points="50,28 72,50 50,72 28,50" fill="#0f172a"/>')}
      ${panahSVG()}
      ${tanyaSVG()}
    </div>`,
    pilihan: {
      A: boxSVG('<polygon points="50,12 88,50 50,88 12,50" fill="none" stroke="#0f172a" stroke-width="4"/><rect x="36" y="36" width="28" height="28" fill="#0f172a"/>', 90),
      B: boxSVG('<rect x="14" y="14" width="72" height="72" fill="none" stroke="#0f172a" stroke-width="4"/><polygon points="50,28 72,50 50,72 28,50" fill="none" stroke="#0f172a" stroke-width="4"/>', 90),
      C: boxSVG('<polygon points="50,12 88,50 50,88 12,50" fill="#0f172a"/><rect x="36" y="36" width="28" height="28" fill="#ffffff"/>', 90),
      D: boxSVG('<circle cx="50" cy="50" r="38" fill="none" stroke="#0f172a" stroke-width="4"/><rect x="35" y="35" width="30" height="30" fill="#0f172a"/>', 90),
      E: boxSVG('<polygon points="50,12 88,50 50,88 12,50" fill="none" stroke="#0f172a" stroke-width="4"/><circle cx="50" cy="50" r="15" fill="#0f172a"/>', 90)
    },
    bobot: { A: 5, B: 0, C: 0, D: 0, E: 0 },
    pembahasan: "Aturan analogi: bangun hitam di dalam berpindah menjadi bangun putih besar di luar, sedangkan bangun putih di luar berpindah menjadi bangun hitam kecil di dalam (belah ketupat putih di luar, persegi hitam di dalam — Opsi A)."
  },
  {
    id: 61,
    kategori: "TIU",
    isFigural: true,
    soal: `<p class="mb-3 font-semibold">Figural (Analogi Pencerminan Vertikal):<br>Tentukan gambar yang memiliki hubungan analogi yang sama seperti pasangan pertama:</p>
    <div class="flex flex-wrap items-center gap-2 my-3">
      ${boxSVG('<polygon points="50,15 75,45 25,45" fill="#1d4ed8"/><rect x="32" y="55" width="36" height="25" fill="#0f172a"/>')}
      ${panahSVG()}
      ${boxSVG('<rect x="32" y="18" width="36" height="25" fill="#0f172a"/><polygon points="50,85 75,55 25,55" fill="#1d4ed8"/>')}
      <span class="mx-3 font-extrabold text-2xl text-blue-800">::</span>
      ${boxSVG('<circle cx="50" cy="30" r="15" fill="#dc2626"/><polygon points="25,55 75,55 50,85" fill="#0f172a"/>')}
      ${panahSVG()}
      ${tanyaSVG()}
    </div>`,
    pilihan: {
      A: boxSVG('<polygon points="25,45 75,45 50,15" fill="#0f172a"/><circle cx="50" cy="70" r="15" fill="#dc2626"/>', 90),
      B: boxSVG('<polygon points="25,15 75,15 50,45" fill="#0f172a"/><circle cx="50" cy="70" r="15" fill="#dc2626"/>', 90),
      C: boxSVG('<circle cx="50" cy="30" r="15" fill="#dc2626"/><polygon points="50,55 75,85 25,85" fill="#0f172a"/>', 90),
      D: boxSVG('<polygon points="25,45 75,45 50,15" fill="#dc2626"/><circle cx="50" cy="70" r="15" fill="#0f172a"/>', 90),
      E: boxSVG('<rect x="32" y="18" width="36" height="25" fill="#0f172a"/><circle cx="50" cy="70" r="15" fill="#dc2626"/>', 90)
    },
    bobot: { A: 5, B: 0, C: 0, D: 0, E: 0 },
    pembahasan: "Pasangan pertama dicerminkan secara vertikal (atas-bawah dibalik). Maka segitiga hitam di bawah berbalik ke atas (puncak ke atas) dan lingkaran merah berpindah ke bawah (Opsi A)."
  },
  {
    id: 62,
    kategori: "TIU",
    isFigural: true,
    soal: `<p class="mb-3 font-semibold">Figural (Analogi Jumlah Sisi & Titik):<br>Perhatikan pola hubungan jumlah sisi dan titik di dalamnya:</p>
    <div class="flex flex-wrap items-center gap-2 my-3">
      ${boxSVG('<polygon points="50,15 85,80 15,80" fill="none" stroke="#0f172a" stroke-width="4"/><circle cx="50" cy="48" r="4" fill="#dc2626"/><circle cx="40" cy="66" r="4" fill="#dc2626"/><circle cx="60" cy="66" r="4" fill="#dc2626"/>')}
      ${panahSVG()}
      ${boxSVG('<rect x="20" y="20" width="60" height="60" fill="none" stroke="#0f172a" stroke-width="4"/><circle cx="38" cy="38" r="4" fill="#dc2626"/><circle cx="62" cy="38" r="4" fill="#dc2626"/><circle cx="38" cy="62" r="4" fill="#dc2626"/><circle cx="62" cy="62" r="4" fill="#dc2626"/>')}
      <span class="mx-3 font-extrabold text-2xl text-blue-800">::</span>
      ${boxSVG('<polygon points="50,12 86,38 72,82 28,82 14,38" fill="none" stroke="#0f172a" stroke-width="4"/><circle cx="50" cy="34" r="4" fill="#dc2626"/><circle cx="35" cy="48" r="4" fill="#dc2626"/><circle cx="65" cy="48" r="4" fill="#dc2626"/><circle cx="40" cy="66" r="4" fill="#dc2626"/><circle cx="60" cy="66" r="4" fill="#dc2626"/>')}
      ${panahSVG()}
      ${tanyaSVG()}
    </div>`,
    pilihan: {
      A: boxSVG('<polygon points="50,12 84,31 84,69 50,88 16,69 16,31" fill="none" stroke="#0f172a" stroke-width="4"/><circle cx="40" cy="36" r="4" fill="#dc2626"/><circle cx="60" cy="36" r="4" fill="#dc2626"/><circle cx="34" cy="50" r="4" fill="#dc2626"/><circle cx="66" cy="50" r="4" fill="#dc2626"/><circle cx="40" cy="64" r="4" fill="#dc2626"/><circle cx="60" cy="64" r="4" fill="#dc2626"/>', 90),
      B: boxSVG('<polygon points="50,12 84,31 84,69 50,88 16,69 16,31" fill="none" stroke="#0f172a" stroke-width="4"/><circle cx="40" cy="40" r="4" fill="#dc2626"/><circle cx="60" cy="40" r="4" fill="#dc2626"/><circle cx="40" cy="60" r="4" fill="#dc2626"/><circle cx="60" cy="60" r="4" fill="#dc2626"/>', 90),
      C: boxSVG('<circle cx="50" cy="50" r="36" fill="none" stroke="#0f172a" stroke-width="4"/><circle cx="40" cy="40" r="4" fill="#dc2626"/><circle cx="60" cy="40" r="4" fill="#dc2626"/><circle cx="40" cy="60" r="4" fill="#dc2626"/><circle cx="60" cy="60" r="4" fill="#dc2626"/><circle cx="50" cy="50" r="4" fill="#dc2626"/><circle cx="50" cy="30" r="4" fill="#dc2626"/>', 90),
      D: boxSVG('<polygon points="50,15 85,80 15,80" fill="none" stroke="#0f172a" stroke-width="4"/><circle cx="50" cy="55" r="4" fill="#dc2626"/>', 90),
      E: boxSVG('<polygon points="50,12 84,31 84,69 50,88 16,69 16,31" fill="none" stroke="#0f172a" stroke-width="4"/><circle cx="50" cy="34" r="4" fill="#dc2626"/><circle cx="35" cy="48" r="4" fill="#dc2626"/><circle cx="65" cy="48" r="4" fill="#dc2626"/><circle cx="40" cy="66" r="4" fill="#dc2626"/><circle cx="60" cy="66" r="4" fill="#dc2626"/>', 90)
    },
    bobot: { A: 5, B: 0, C: 0, D: 0, E: 0 },
    pembahasan: "Jumlah sisi bangun bertambah 1 dan jumlah titik merah di dalamnya selalu sama dengan jumlah sisi bangun luar (dari segi-5 dengan 5 titik menjadi segi-6 dengan 6 titik — Opsi A)."
  },
  {
    id: 63,
    kategori: "TIU",
    isFigural: true,
    soal: `<p class="mb-3 font-semibold">Figural (Matriks 3×3 — Penambahan Elemen):<br>Perhatikan pola matriks 3×3 berikut dan tentukan gambar untuk kotak tanda tanya (?):</p>
    <div class="inline-grid grid-cols-3 gap-2.5 bg-slate-200 p-3 rounded-2xl my-2">
      ${boxSVG('<circle cx="50" cy="50" r="14" fill="none" stroke="#0f172a" stroke-width="4"/>', 68)}
      ${boxSVG('<circle cx="34" cy="50" r="13" fill="none" stroke="#0f172a" stroke-width="4"/><circle cx="66" cy="50" r="13" fill="none" stroke="#0f172a" stroke-width="4"/>', 68)}
      ${boxSVG('<circle cx="24" cy="50" r="11" fill="none" stroke="#0f172a" stroke-width="4"/><circle cx="50" cy="50" r="11" fill="none" stroke="#0f172a" stroke-width="4"/><circle cx="76" cy="50" r="11" fill="none" stroke="#0f172a" stroke-width="4"/>', 68)}

      ${boxSVG('<polygon points="50,32 68,66 32,66" fill="none" stroke="#1d4ed8" stroke-width="4"/>', 68)}
      ${boxSVG('<polygon points="34,34 48,64 20,64" fill="none" stroke="#1d4ed8" stroke-width="4"/><polygon points="66,34 80,64 52,64" fill="none" stroke="#1d4ed8" stroke-width="4"/>', 68)}
      ${boxSVG('<polygon points="24,36 36,64 12,64" fill="none" stroke="#1d4ed8" stroke-width="4"/><polygon points="50,36 62,64 38,64" fill="none" stroke="#1d4ed8" stroke-width="4"/><polygon points="76,36 88,64 64,64" fill="none" stroke="#1d4ed8" stroke-width="4"/>', 68)}

      ${boxSVG('<rect x="36" y="36" width="28" height="28" fill="none" stroke="#dc2626" stroke-width="4"/>', 68)}
      ${boxSVG('<rect x="22" y="38" width="24" height="24" fill="none" stroke="#dc2626" stroke-width="4"/><rect x="54" y="38" width="24" height="24" fill="none" stroke="#dc2626" stroke-width="4"/>', 68)}
      ${tanyaSVG(68)}
    </div>`,
    pilihan: {
      A: boxSVG('<rect x="14" y="40" width="20" height="20" fill="none" stroke="#dc2626" stroke-width="4"/><rect x="40" y="40" width="20" height="20" fill="none" stroke="#dc2626" stroke-width="4"/><rect x="66" y="40" width="20" height="20" fill="none" stroke="#dc2626" stroke-width="4"/>', 90),
      B: boxSVG('<rect x="22" y="38" width="24" height="24" fill="none" stroke="#dc2626" stroke-width="4"/><rect x="54" y="38" width="24" height="24" fill="none" stroke="#dc2626" stroke-width="4"/>', 90),
      C: boxSVG('<rect x="36" y="36" width="28" height="28" fill="none" stroke="#dc2626" stroke-width="4"/>', 90),
      D: boxSVG('<rect x="14" y="40" width="20" height="20" fill="#dc2626"/><rect x="40" y="40" width="20" height="20" fill="#dc2626"/><rect x="66" y="40" width="20" height="20" fill="#dc2626"/>', 90),
      E: boxSVG('<circle cx="24" cy="50" r="11" fill="none" stroke="#dc2626" stroke-width="4"/><circle cx="50" cy="50" r="11" fill="none" stroke="#dc2626" stroke-width="4"/><circle cx="76" cy="50" r="11" fill="none" stroke="#dc2626" stroke-width="4"/>', 90)
    },
    bobot: { A: 5, B: 0, C: 0, D: 0, E: 0 },
    pembahasan: "Setiap baris mempertahankan jenis dan warna bangun (lingkaran hitam, segitiga biru, persegi merah) dengan jumlah bertambah dari 1 → 2 → 3. Baris 3 kolom 3 berisi tiga persegi merah berongga (Opsi A)."
  },
  {
    id: 64,
    kategori: "TIU",
    isFigural: true,
    soal: `<p class="mb-3 font-semibold">Figural (Matriks 3×3 — Penggabungan / Superposisi):<br>Kolom ketiga merupakan hasil penggabungan kolom pertama dan kedua. Tentukan isi kotak (?):</p>
    <div class="inline-grid grid-cols-3 gap-2.5 bg-slate-200 p-3 rounded-2xl my-2">
      ${boxSVG('<line x1="50" y1="20" x2="50" y2="80" stroke="#0f172a" stroke-width="5"/>', 68)}
      ${boxSVG('<line x1="20" y1="50" x2="80" y2="50" stroke="#0f172a" stroke-width="5"/>', 68)}
      ${boxSVG('<line x1="50" y1="20" x2="50" y2="80" stroke="#0f172a" stroke-width="5"/><line x1="20" y1="50" x2="80" y2="50" stroke="#0f172a" stroke-width="5"/>', 68)}

      ${boxSVG('<line x1="25" y1="25" x2="75" y2="75" stroke="#0f172a" stroke-width="5"/>', 68)}
      ${boxSVG('<line x1="75" y1="25" x2="25" y2="75" stroke="#0f172a" stroke-width="5"/>', 68)}
      ${boxSVG('<line x1="25" y1="25" x2="75" y2="75" stroke="#0f172a" stroke-width="5"/><line x1="75" y1="25" x2="25" y2="75" stroke="#0f172a" stroke-width="5"/>', 68)}

      ${boxSVG('<circle cx="50" cy="50" r="32" fill="none" stroke="#0f172a" stroke-width="5"/>', 68)}
      ${boxSVG('<circle cx="50" cy="50" r="10" fill="#dc2626"/>', 68)}
      ${tanyaSVG(68)}
    </div>`,
    pilihan: {
      A: boxSVG('<circle cx="50" cy="50" r="32" fill="none" stroke="#0f172a" stroke-width="5"/><circle cx="50" cy="50" r="10" fill="#dc2626"/>', 90),
      B: boxSVG('<circle cx="50" cy="50" r="32" fill="#dc2626"/>', 90),
      C: boxSVG('<circle cx="50" cy="50" r="32" fill="none" stroke="#0f172a" stroke-width="5"/>', 90),
      D: boxSVG('<rect x="20" y="20" width="60" height="60" fill="none" stroke="#0f172a" stroke-width="5"/><circle cx="50" cy="50" r="10" fill="#dc2626"/>', 90),
      E: boxSVG('<circle cx="50" cy="50" r="32" fill="none" stroke="#0f172a" stroke-width="5"/><line x1="20" y1="50" x2="80" y2="50" stroke="#0f172a" stroke-width="5"/>', 90)
    },
    bobot: { A: 5, B: 0, C: 0, D: 0, E: 0 },
    pembahasan: "Menumpuk elemen kolom 1 (lingkaran besar) dan kolom 2 (titik merah di tengah) menghasilkan lingkaran besar dengan titik merah di pusatnya (Opsi A)."
  },
  {
    id: 65,
    kategori: "TIU",
    isFigural: true,
    soal: `<p class="mb-3 font-semibold">Figural (Matriks 3×3 — Distribusi Bentuk & Warna):<br>Setiap baris dan kolom memuat tiga bentuk berbeda. Tentukan gambar untuk kotak (?):</p>
    <div class="inline-grid grid-cols-3 gap-2.5 bg-slate-200 p-3 rounded-2xl my-2">
      ${boxSVG('<polygon points="50,18 82,78 18,78" fill="#1d4ed8"/>', 68)}
      ${boxSVG('<rect x="22" y="22" width="56" height="56" fill="#dc2626"/>', 68)}
      ${boxSVG('<circle cx="50" cy="50" r="30" fill="#059669"/>', 68)}

      ${boxSVG('<rect x="22" y="22" width="56" height="56" fill="#dc2626"/>', 68)}
      ${boxSVG('<circle cx="50" cy="50" r="30" fill="#059669"/>', 68)}
      ${boxSVG('<polygon points="50,18 82,78 18,78" fill="#1d4ed8"/>', 68)}

      ${boxSVG('<circle cx="50" cy="50" r="30" fill="#059669"/>', 68)}
      ${boxSVG('<polygon points="50,18 82,78 18,78" fill="#1d4ed8"/>', 68)}
      ${tanyaSVG(68)}
    </div>`,
    pilihan: {
      A: boxSVG('<rect x="22" y="22" width="56" height="56" fill="#dc2626"/>', 90),
      B: boxSVG('<circle cx="50" cy="50" r="30" fill="#059669"/>', 90),
      C: boxSVG('<polygon points="50,18 82,78 18,78" fill="#1d4ed8"/>', 90),
      D: boxSVG('<rect x="22" y="22" width="56" height="56" fill="#1d4ed8"/>', 90),
      E: boxSVG('<polygon points="50,15 85,50 50,85 15,50" fill="#dc2626"/>', 90)
    },
    bobot: { A: 5, B: 0, C: 0, D: 0, E: 0 },
    pembahasan: "Setiap baris dan kolom harus memuat segitiga biru, persegi merah, dan lingkaran hijau masing-masing tepat satu kali. Pada baris 3 dan kolom 3, elemen yang belum muncul adalah persegi merah (Opsi A)."
  }
];