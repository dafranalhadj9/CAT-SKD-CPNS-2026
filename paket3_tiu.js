const PAKET3_TIU = [
  {
    kategori: "TIU",
    topik: "Silogisme",
    soal: "Semua pegawai yang lulus uji kompetensi digital mendapatkan sertifikat keahlian. Sebagian pegawai yang mendapatkan sertifikat keahlian ditugaskan menjadi mentor transformasi digital. Tidak ada mentor transformasi digital yang bekerja di unit arsip lama. Simpulan yang paling tepat adalah...",
    pilihan: {
      A: "Semua pegawai yang lulus uji kompetensi digital tidak bekerja di unit arsip lama",
      B: "Sebagian pegawai yang lulus uji kompetensi digital tidak bekerja di unit arsip lama",
      C: "Semua pegawai di unit arsip lama tidak lulus uji kompetensi digital",
      D: "Sebagian mentor transformasi digital tidak lulus uji kompetensi digital",
      E: "Tidak ada pegawai yang lulus uji kompetensi digital menjadi mentor transformasi digital"
    },
    bobot: { A: 0, B: 5, C: 0, D: 0, E: 0 },
    pembahasan: "Sebagian pemegang sertifikat adalah mentor (yang otomatis merupakan bagian dari pegawai lulus uji kompetensi digital). Karena tidak ada mentor di unit arsip lama, maka sebagian pegawai lulus uji kompetensi digital tidak bekerja di unit arsip lama."
  },
  {
    kategori: "TIU",
    topik: "Silogisme",
    soal: "Jika anggaran riset daerah meningkat dan kolaborasi perguruan tinggi berjalan efektif, maka indeks inovasi daerah naik. Pada tahun ini, indeks inovasi daerah tidak naik, padahal kolaborasi perguruan tinggi berjalan efektif. Simpulan yang sah adalah...",
    pilihan: {
      A: "Anggaran riset daerah tidak meningkat",
      B: "Anggaran riset daerah meningkat namun tidak terserap",
      C: "Kolaborasi perguruan tinggi tidak berjalan efektif",
      D: "Indeks inovasi daerah akan naik pada tahun berikutnya",
      E: "Anggaran riset daerah dan kolaborasi perguruan tinggi keduanya menurun"
    },
    bobot: { A: 5, B: 0, C: 0, D: 0, E: 0 },
    pembahasan: "Modus Tollens: (P ∧ Q) → R. Diketahui ~R dan Q benar, maka ~(P ∧ Q) bernilai benar sehingga P pasti salah (~P: anggaran riset daerah tidak meningkat)."
  },
  {
    kategori: "TIU",
    topik: "Silogisme",
    soal: "Ingkaran (negasi) dari pernyataan: \"Semua peserta seleksi CPNS wajib membawa kartu ujian dan seluruh pengawas ruang hadir tepat waktu\" adalah...",
    pilihan: {
      A: "Semua peserta seleksi CPNS tidak wajib membawa kartu ujian dan tidak ada pengawas ruang yang hadir tepat waktu",
      B: "Ada peserta seleksi CPNS yang tidak wajib membawa kartu ujian atau ada pengawas ruang yang tidak hadir tepat waktu",
      C: "Ada peserta seleksi CPNS yang tidak wajib membawa kartu ujian dan semua pengawas ruang tidak hadir tepat waktu",
      D: "Sebagian peserta seleksi CPNS membawa kartu ujian tetapi pengawas ruang terlambat hadir",
      E: "Tidak ada peserta seleksi CPNS yang membawa kartu ujian atau seluruh pengawas ruang hadir tepat waktu"
    },
    bobot: { A: 0, B: 5, C: 0, D: 0, E: 0 },
    pembahasan: "Hukum De Morgan: ~(P ∧ Q) ≡ ~P ∨ ~Q. Negasi 'Semua A wajib B' adalah 'Ada A tidak wajib B', dan penghubung 'dan' berubah menjadi 'atau'."
  },
  {
    kategori: "TIU",
    topik: "Silogisme",
    soal: "Setiap dokumen kontrak bernilai di atas Rp500 juta harus melalui reviu bagian hukum. Sebagian dokumen pengadaan alat laboratorium bernilai di atas Rp500 juta. Semua dokumen yang melalui reviu bagian hukum dicatat dalam register elektronik. Simpulan yang pasti benar adalah...",
    pilihan: {
      A: "Semua dokumen pengadaan alat laboratorium dicatat dalam register elektronik",
      B: "Sebagian dokumen pengadaan alat laboratorium dicatat dalam register elektronik",
      C: "Semua dokumen dalam register elektronik bernilai di atas Rp500 juta",
      D: "Sebagian dokumen yang tidak melalui reviu bagian hukum bernilai di atas Rp500 juta",
      E: "Tidak ada dokumen pengadaan alat laboratorium yang dicatat dalam register elektronik"
    },
    bobot: { A: 0, B: 5, C: 0, D: 0, E: 0 },
    pembahasan: "Sebagian dokumen lab > Rp500 juta → wajib reviu hukum → tercatat dalam register elektronik. Jadi sebagian dokumen pengadaan alat laboratorium dicatat dalam register elektronik."
  },
  {
    kategori: "TIU",
    topik: "Penalaran Induktif",
    soal: "Data pemantauan kualitas udara di lima kawasan industri menunjukkan bahwa setiap kawasan yang menerapkan filter emisi elektrostatis mengalami penurunan kadar partikulat PM2.5 sebesar 42% hingga 55% dalam enam bulan. Sementara itu, kawasan yang hanya menambah ruang terbuka hijau tanpa filter emisi hanya mengalami penurunan PM2.5 sebesar 6% hingga 9%. Generalisasi induktif yang paling kuat dari data tersebut adalah...",
    pilihan: {
      A: "Ruang terbuka hijau sama sekali tidak memiliki manfaat bagi kualitas lingkungan kawasan industri",
      B: "Penerapan teknologi filter emisi pada sumber polutan jauh lebih efektif menurunkan kadar PM2.5 secara cepat dibandingkan hanya mengandalkan penghijauan",
      C: "Seluruh kawasan industri di Indonesia telah bebas dari pencemaran partikulat PM2.5",
      D: "Penurunan kadar PM2.5 hingga 55% hanya dapat terjadi pada bulan keenam operasional pabrik",
      E: "Pembangunan ruang terbuka hijau sebaiknya dihentikan di seluruh wilayah perkotaan"
    },
    bobot: { A: 0, B: 5, C: 0, D: 0, E: 0 },
    pembahasan: "Penalaran induktif menarik pola umum langsung dari bukti empiris: intervensi pada sumber emisi (42–55%) terbukti jauh lebih signifikan dibanding penghijauan saja (6–9%)."
  },
  {
    kategori: "TIU",
    topik: "Penalaran Induktif",
    soal: "Dalam empat kali penyelenggaraan pelatihan literasi digital: Angkatan I (rasio mentor 1:10) memiliki tingkat kelulusan 94%; Angkatan II (rasio 1:15) lulus 88%; Angkatan III (rasio 1:25) lulus 74%; Angkatan IV (rasio 1:40) lulus 58%. Berdasarkan pola data tersebut, prediksi induktif yang paling logis jika Angkatan V diselenggarakan dengan rasio mentor 1:12 adalah...",
    pilihan: {
      A: "Tingkat kelulusan peserta diperkirakan berada pada kisaran 90% hingga 93%",
      B: "Tingkat kelulusan peserta pasti mencapai tepat 100% tanpa ada yang mengulang",
      C: "Tingkat kelulusan peserta akan turun di bawah 55% karena jumlah mentor terlalu banyak",
      D: "Rasio mentor tidak memiliki hubungan apa pun dengan tingkat kelulusan peserta",
      E: "Tingkat kelulusan akan sama persis dengan Angkatan IV yaitu 58%"
    },
    bobot: { A: 5, B: 0, C: 0, D: 0, E: 0 },
    pembahasan: "Terdapat tren korelasi negatif antara kepadatan rasio peserta per mentor dengan kelulusan; rasio 1:12 berada di antara 1:10 (94%) dan 1:15 (88%), sehingga estimasi paling wajar adalah 90%–93%."
  },
  {
    kategori: "TIU",
    topik: "Penalaran Induktif",
    soal: "Pengamatan terhadap enam desa wisata pesisir memperlihatkan bahwa desa A, C, dan E memiliki kelompok sadar wisata aktif serta sistem pengelolaan sampah mandiri, dan ketiganya mencatat peningkatan kunjungan wisatawan di atas 35%. Desa B, D, dan F memiliki pantai yang indah namun tidak memiliki pengelolaan sampah terpadu, sehingga kunjungan wisatawannya stagnan di bawah 5%. Kesimpulan induktif yang paling tepat adalah...",
    pilihan: {
      A: "Keindahan alam pantai merupakan satu-satunya faktor penentu peningkatan kunjungan wisatawan",
      B: "Kesiapan kelembagaan lokal dan tata kelola kebersihan lingkungan berkontribusi kuat terhadap pertumbuhan kunjungan desa wisata pesisir",
      C: "Desa B, D, dan F tidak memiliki potensi wisata alam yang layak dikembangkan",
      D: "Kelompok sadar wisata hanya dapat dibentuk di desa yang memiliki pantai berpasir putih",
      E: "Setiap desa yang mengelola sampah otomatis akan dikunjungi wisatawan mancanegara"
    },
    bobot: { A: 0, B: 5, C: 0, D: 0, E: 0 },
    pembahasan: "Metode persamaan dan perbedaan menunjukkan variabel pembeda utama antara kelompok desa yang tumbuh >35% dan <5% adalah kelembagaan sadar wisata dan pengelolaan sampah."
  },
  {
    kategori: "TIU",
    topik: "Penalaran Induktif",
    soal: "Hasil evaluasi layanan pengaduan publik di empat kementerian menunjukkan bahwa kanal pengaduan yang dilengkapi fitur pelacakan status tiket secara real-time memperoleh tingkat kepuasan pengguna rata-rata 4,6 dari 5,0, sedangkan kanal tanpa pelacakan status hanya memperoleh rata-rata 3,1 dari 5,0. Pernyataan induktif yang didukung oleh temuan tersebut adalah...",
    pilihan: {
      A: "Transparansi progres tindak lanjut pengaduan cenderung meningkatkan kepuasan masyarakat terhadap layanan publik",
      B: "Masyarakat tidak peduli apakah pengaduannya diselesaikan selama mereka mendapatkan nomor tiket",
      C: "Seluruh kementerian wajib menghapus layanan pengaduan tatap muka di kantor",
      D: "Kepuasan pengguna layanan publik semata-mata ditentukan oleh kecepatan jaringan internet",
      E: "Kanal tanpa pelacakan status memiliki jumlah pengaduan yang jauh lebih sedikit"
    },
    bobot: { A: 5, B: 0, C: 0, D: 0, E: 0 },
    pembahasan: "Perbedaan skor kepuasan yang konsisten (4,6 vs 3,1) mengindikasikan bahwa kepastian informasi/transparansi progres berpengaruh positif terhadap kepuasan publik."
  },
  {
    kategori: "TIU",
    topik: "Penalaran Analitis",
    soal: "Lima narasumber seminar nasional—Arif, Bella, Candra, Dina, dan Eko—akan menyampaikan paparan secara berurutan dari sesi 1 hingga sesi 5 dengan ketentuan:\n(1) Bella tampil tepat sebelum Dina.\n(2) Arif tidak tampil pada sesi 1 maupun sesi 5.\n(3) Candra tampil pada sesi 1 jika dan hanya jika Eko tampil pada sesi 5.\n(4) Dina tampil pada sesi 4.\nUrutan tampil dari sesi 1 hingga sesi 5 yang memenuhi seluruh syarat adalah...",
    pilihan: {
      A: "Candra – Arif – Bella – Dina – Eko",
      B: "Eko – Arif – Bella – Dina – Candra",
      C: "Candra – Bella – Dina – Arif – Eko",
      D: "Arif – Candra – Bella – Dina – Eko",
      E: "Candra – Eko – Bella – Dina – Arif"
    },
    bobot: { A: 5, B: 0, C: 0, D: 0, E: 0 },
    pembahasan: "Dina = 4, maka Bella = 3 (tepat sebelum Dina). Sisa sesi: 1, 2, 5. Arif bukan 1 dan bukan 5, maka Arif = 2. Syarat biimplikasi (3): Candra = 1 dan Eko = 5. Urutan: Candra – Arif – Bella – Dina – Eko."
  },
  {
    kategori: "TIU",
    topik: "Penalaran Analitis",
    soal: "Dalam rapat koordinasi meja bundar berkapasitas 6 kursi bernomor 1 sampai 6 searah jarum jam, duduk enam kepala biro: P, Q, R, S, T, dan U.\n• P duduk di kursi nomor 1 dan berhadapan langsung dengan S (kursi nomor 4).\n• Q duduk tepat di sebelah kanan P (kursi nomor 2).\n• R tidak mau duduk bersebelahan dengan S maupun P.\n• T duduk di sebelah kiri S.\nSiapakah yang duduk pada kursi nomor 6?",
    pilihan: {
      A: "R",
      B: "T",
      C: "U",
      D: "Q",
      E: "S"
    },
    bobot: { A: 0, B: 0, C: 5, D: 0, E: 0 },
    pembahasan: "P=1, S=4, Q=2. Kursi tersisa: 3, 5, 6. Sebelah kiri S (menghadap pusat meja dari kursi 4, kiri adalah kursi 5) = T. R tidak boleh di sebelah S (3 dan 5) maupun P (2 dan 6), maka R = 3. Tersisa kursi 6 ditempati oleh U."
  },
  {
    kategori: "TIU",
    topik: "Penalaran Analitis",
    soal: "Empat tim audit (K, L, M, N) memeriksa empat provinsi berbeda (Aceh, Bali, Riau, Papua) dengan aturan:\n• Tim K memeriksa Aceh atau Riau.\n• Jika Tim L memeriksa Bali, maka Tim M memeriksa Papua.\n• Tim N tidak memeriksa Riau maupun Papua.\n• Tim L ternyata ditugaskan memeriksa Bali.\nProvinsi manakah yang diperiksa oleh Tim K dan Tim N secara berturut-turut?",
    pilihan: {
      A: "Riau dan Aceh",
      B: "Aceh dan Riau",
      C: "Riau dan Bali",
      D: "Aceh dan Papua",
      E: "Papua dan Aceh"
    },
    bobot: { A: 5, B: 0, C: 0, D: 0, E: 0 },
    pembahasan: "L = Bali → M = Papua. Tersisa Aceh dan Riau untuk K dan N. Karena N tidak memeriksa Riau, maka N = Aceh dan K = Riau."
  },
  {
    kategori: "TIU",
    topik: "Penalaran Analitis",
    soal: "Tujuh berkas perkara (1 sampai 7) disusun dalam rak vertikal dari atas (posisi 1) ke bawah (posisi 7). Berkas 4 berada tepat di tengah rak. Berkas 2 berada dua tingkat di atas Berkas 4. Berkas 6 berada tepat di bawah Berkas 4. Berkas 1 berada di posisi paling bawah. Jika Berkas 5 berada di atas Berkas 2, manakah berkas yang menempati posisi 3?",
    pilihan: {
      A: "Berkas 3 atau Berkas 7",
      B: "Berkas 5",
      C: "Berkas 2",
      D: "Berkas 6",
      E: "Berkas 1"
    },
    bobot: { A: 5, B: 0, C: 0, D: 0, E: 0 },
    pembahasan: "Posisi 4 = Berkas 4; Posisi 2 = Berkas 2; Posisi 5 = Berkas 6; Posisi 7 = Berkas 1. Karena Berkas 5 di atas Berkas 2, maka Posisi 1 = Berkas 5. Tersisa Posisi 3 dan 6 untuk Berkas 3 dan Berkas 7."
  },
  {
    kategori: "TIU",
    topik: "Berhitung Cepat",
    soal: "Nilai dari $\\frac{37,5\\% \\times 240 + \\sqrt{1.296}}{1,5^2 + 3,75}$ adalah...",
    pilihan: {
      A: "18",
      B: "21",
      C: "24",
      D: "27",
      E: "30"
    },
    bobot: { A: 0, B: 5, C: 0, D: 0, E: 0 },
    pembahasan: "$37,5\\% = \\frac{3}{8}$, sehingga $\\frac{3}{8} \\times 240 = 90$. $\\sqrt{1.296} = 36$. Pembilang = $90 + 36 = 126$. Penyebut = $2,25 + 3,75 = 6$. Hasil = $126 / 6 = 21$."
  },
  {
    kategori: "TIU",
    topik: "Berhitung Cepat",
    soal: "Hasil operasi $\\left(2\\frac{3}{4} - 1\\frac{5}{6}\\right) \\div \\frac{11}{24} + 0,625 \\times 16$ adalah...",
    pilihan: {
      A: "10",
      B: "12",
      C: "14",
      D: "16",
      E: "18"
    },
    bobot: { A: 0, B: 5, C: 0, D: 0, E: 0 },
    pembahasan: "$2\\frac{3}{4} - 1\\frac{5}{6} = \\frac{11}{4} - \\frac{11}{6} = \\frac{33 - 22}{12} = \\frac{11}{12}$. Lalu $\\frac{11}{12} \\times \\frac{24}{11} = 2$. Kemudian $0,625 \\times 16 = \\frac{5}{8} \\times 16 = 10$. Total = $2 + 10 = 12$."
  },
  {
    kategori: "TIU",
    topik: "Berhitung Cepat",
    soal: "Jika $a = 2026^2 - 2024^2$ dan $b = 4050 \\times 4$, maka nilai dari $\\frac{a}{b}$ adalah...",
    pilihan: {
      A: "0,25",
      B: "0,50",
      C: "1,00",
      D: "1,50",
      E: "2,00"
    },
    bobot: { A: 0, B: 5, C: 0, D: 0, E: 0 },
    pembahasan: "Gunakan identitas selisih kuadrat: $a = (2026 + 2024)(2026 - 2024) = 4050 \\times 2$. Maka $\\frac{a}{b} = \\frac{4050 \\times 2}{4050 \\times 4} = \\frac{2}{4} = 0,50$."
  },
  {
    kategori: "TIU",
    topik: "Berhitung Cepat",
    soal: "Sebuah anggaran pelatihan sebesar Rp48.000.000 dialokasikan $35\\%$ untuk konsumsi, $\\frac{3}{8}$ bagian untuk honor narasumber, dan sisanya untuk modul serta perlengkapan. Selisih anggaran honor narasumber dan perlengkapan adalah...",
    pilihan: {
      A: "Rp3.600.000",
      B: "Rp4.800.000",
      C: "Rp5.400.000",
      D: "Rp6.000.000",
      E: "Rp7.200.000"
    },
    bobot: { A: 0, B: 5, C: 0, D: 0, E: 0 },
    pembahasan: "Konsumsi = $35\\%$. Honor = $\\frac{3}{8} = 37,5\\%$. Sisa perlengkapan = $100\\% - (35\\% + 37,5\\%) = 27,5\\%$. Selisih persentase = $37,5\\% - 27,5\\% = 10\\%$. Jadi $10\\% \\times 48.000.000 = \\text{Rp}4.800.000$."
  },
  {
    kategori: "TIU",
    topik: "Deret Angka",
    soal: "Tentukan dua bilangan berikutnya pada deret berikut:\n4, 7, 13, 22, 34, 49, ..., ...",
    pilihan: {
      A: "64, 82",
      B: "67, 88",
      C: "66, 85",
      D: "68, 90",
      E: "65, 84"
    },
    bobot: { A: 0, B: 5, C: 0, D: 0, E: 0 },
    pembahasan: "Pola selisih bertingkat kelipatan 3: +3, +6, +9, +12, +15. Suku berikutnya: $49 + 18 = 67$, lalu $67 + 21 = 88$."
  },
  {
    kategori: "TIU",
    topik: "Deret Angka",
    soal: "Tentukan bilangan yang tepat untuk melengkapi deret berikut:\n120, 118, 59, 55, 11, 5, ...",
    pilihan: {
      A: "1",
      B: "2",
      C: "3",
      D: "4",
      E: "0"
    },
    bobot: { A: 5, B: 0, C: 0, D: 0, E: 0 },
    pembahasan: "Pola operasi bergantian: $120 - 2 = 118$, $118 \\div 2 = 59$, $59 - 4 = 55$, $55 \\div 5 = 11$, $11 - 6 = 5$, dan langkah pembagian berikutnya $5 \\div 5 = 1$."
  },
  {
    kategori: "TIU",
    topik: "Deret Angka",
    soal: "Perhatikan deret larik ganda berikut:\n3, 80, 6, 75, 12, 65, 24, 50, ..., ...",
    pilihan: {
      A: "36, 35",
      B: "48, 30",
      C: "48, 35",
      D: "36, 30",
      E: "42, 30"
    },
    bobot: { A: 0, B: 5, C: 0, D: 0, E: 0 },
    pembahasan: "Larik ganjil ($\\times 2$): 3, 6, 12, 24, 48. Larik genap ($-5, -10, -15, -20$): 80, 75, 65, 50, 30."
  },
  {
    kategori: "TIU",
    topik: "Deret Angka",
    soal: "Angka yang tepat untuk menggantikan tanda tanya pada barisan Fibonacci termodifikasi berikut adalah:\n2, 3, 6, 10, 17, 28, ?",
    pilihan: {
      A: "44",
      B: "45",
      C: "46",
      D: "47",
      E: "48"
    },
    bobot: { A: 0, B: 0, C: 5, D: 0, E: 0 },
    pembahasan: "Pola: $U_n = U_{n-1} + U_{n-2} + 1$. Cek: $2+3+1=6$; $3+6+1=10$; $6+10+1=17$; $10+17+1=28$; maka $17+28+1=46$."
  },
  {
    kategori: "TIU",
    topik: "Perbandingan Kuantitatif",
    soal: "Diketahui $x > 0$ dan $y > 0$. Tiga besaran kuantitatif didefinisikan sebagai berikut:\n$P = \\frac{3x + 6y}{x + 2y}$\n$Q = \\sqrt{12,25}$\n$R = \\frac{14}{4}$\nHubungan antara $P$, $Q$, dan $R$ yang benar adalah...",
    pilihan: {
      A: "$P < Q = R$",
      B: "$P = Q < R$",
      C: "$Q < P < R$",
      D: "$P > Q > R$",
      E: "$P = Q = R$"
    },
    bobot: { A: 5, B: 0, C: 0, D: 0, E: 0 },
    pembahasan: "$P = \\frac{3(x + 2y)}{x + 2y} = 3$. $Q = \\sqrt{12,25} = 3,5$. $R = \\frac{14}{4} = 3,5$. Jadi $P < Q = R$."
  },
  {
    kategori: "TIU",
    topik: "Perbandingan Kuantitatif",
    soal: "Sebuah proyek digitalisasi arsip dapat diselesaikan oleh 12 petugas dalam 20 hari. Didefinisikan:\n$P =$ Jumlah hari yang dibutuhkan jika ditambah 4 petugas baru.\n$Q =$ Jumlah petugas total yang dibutuhkan agar proyek selesai dalam 16 hari.\n$R = 15$\nManakah pernyataan perbandingan yang paling tepat?",
    pilihan: {
      A: "$P = Q = R$",
      B: "$P = R < Q$",
      C: "$Q < P = R$",
      D: "$P < Q < R$",
      E: "$R < P < Q$"
    },
    bobot: { A: 5, B: 0, C: 0, D: 0, E: 0 },
    pembahasan: "Beban kerja = $12 \\times 20 = 240$ hari-orang. Jika ditambah 4 petugas (menjadi 16 orang), $P = 240 / 16 = 15$ hari. Agar selesai 16 hari, $Q = 240 / 16 = 15$ orang. $R = 15$. Maka $P = Q = R$."
  },
  {
    kategori: "TIU",
    topik: "Perbandingan Kuantitatif",
    soal: "Jika $0 < m < 1$, bandingkan tiga nilai berikut:\n$P = m^2$\n$Q = m$\n$R = \\sqrt{m}$\nUrutan dari nilai yang terkecil hingga terbesar adalah...",
    pilihan: {
      A: "$P < Q < R$",
      B: "$R < Q < P$",
      C: "$Q < P < R$",
      D: "$P < R < Q$",
      E: "$Q < R < P$"
    },
    bobot: { A: 5, B: 0, C: 0, D: 0, E: 0 },
    pembahasan: "Misalkan $m = 0,25$: maka $P = 0,0625$, $Q = 0,25$, dan $R = 0,5$. Jadi $P < Q < R$."
  },
  {
    kategori: "TIU",
    topik: "Perbandingan Kuantitatif",
    soal: "Harga awal sebuah perangkat pemindai adalah Rp2.000.000.\n$P =$ Harga setelah diskon tunggal $30\\%$.\n$Q =$ Harga setelah diskon bertingkat $20\\%$ lalu $10\\%$.\n$R = \\text{Rp}1.420.000$.\nHubungan yang benar antara $P$, $Q$, dan $R$ adalah...",
    pilihan: {
      A: "$P < R < Q$",
      B: "$Q < P < R$",
      C: "$P = Q < R$",
      D: "$R < P < Q$",
      E: "$P < Q < R$"
    },
    bobot: { A: 5, B: 0, C: 0, D: 0, E: 0 },
    pembahasan: "$P = 70\\% \\times 2.000.000 = 1.400.000$. $Q = 90\\% \\times (80\\% \\times 2.000.000) = 0,9 \\times 1.600.000 = 1.440.000$. $R = 1.420.000$. Jadi $P < R < Q$."
  },
  {
    kategori: "TIU",
    topik: "Soal Cerita Numerik",
    soal: "Sebuah kendaraan dinas berangkat dari Kota A menuju Kota B yang berjarak 240 km pada pukul 07.00 dengan kecepatan rata-rata 60 km/jam. Tiga puluh menit kemudian, kendaraan kedua berangkat dari Kota B menuju Kota A melalui rute yang sama dengan kecepatan rata-rata 80 km/jam. Pada pukul berapa kedua kendaraan tersebut berpapasan?",
    pilihan: {
      A: "08.30",
      B: "09.00",
      C: "09.15",
      D: "09.30",
      E: "10.00"
    },
    bobot: { A: 0, B: 5, C: 0, D: 0, E: 0 },
    pembahasan: "Dalam 30 menit (0,5 jam) pertama (07.00–07.30), kendaraan pertama menempuh $60 \\times 0,5 = 30$ km. Sisa jarak pada pukul 07.30 = $240 - 30 = 210$ km. Waktu papasan sejak pukul 07.30 = $\\frac{210}{60 + 80} = \\frac{210}{140} = 1,5$ jam. Pukul papasan = $07.30 + 01.30 = 09.00$."
  },
  {
    kategori: "TIU",
    topik: "Soal Cerita Numerik",
    soal: "Perbandingan jumlah pelamar formasi Pranata Komputer dan Analis Kebijakan di sebuah instansi adalah $5 : 7$. Setelah 40 pelamar Analis Kebijakan mengundurkan diri saat verifikasi berkas, perbandingannya berubah menjadi $5 : 6$. Total pelamar kedua formasi tersebut mula-mula adalah...",
    pilihan: {
      A: "360 orang",
      B: "420 orang",
      C: "480 orang",
      D: "540 orang",
      E: "600 orang"
    },
    bobot: { A: 0, B: 0, C: 5, D: 0, E: 0 },
    pembahasan: "Misalkan mula-mula $5x$ dan $7x$. Karena bagian Pranata Komputer tetap $5x$, perubahan rasio $7x \\rightarrow 6x$ berarti selisih $1x = 40$ orang. Total mula-mula = $5x + 7x = 12(40) = 480$ orang."
  },
  {
    kategori: "TIU",
    topik: "Soal Cerita Numerik",
    soal: "Nilai rata-rata ujian 24 peserta pelatihan adalah 78. Setelah nilai 4 peserta susulan digabungkan, rata-rata kelas meningkat menjadi 80. Nilai rata-rata dari 4 peserta susulan tersebut adalah...",
    pilihan: {
      A: "88",
      B: "90",
      C: "92",
      D: "94",
      E: "96"
    },
    bobot: { A: 0, B: 0, C: 5, D: 0, E: 0 },
    pembahasan: "Total nilai 24 peserta = $24 \\times 78 = 1.872$. Total nilai 28 peserta = $28 \\times 80 = 2.240$. Jumlah nilai 4 peserta susulan = $2.240 - 1.872 = 368$. Rata-rata = $368 / 4 = 92$."
  },
  {
    kategori: "TIU",
    topik: "Soal Cerita Numerik",
    soal: "Sebuah tangki air berkapasitas 3.900 liter diisi melalui Pipa A yang berdebit 40 liter/menit. Setelah 30 menit, Pipa B dibuka untuk membantu mengisi tangki dengan debit 50 liter/menit. Total waktu yang diperlukan sejak Pipa A dibuka hingga tangki terisi penuh adalah...",
    pilihan: {
      A: "45 menit",
      B: "50 menit",
      C: "55 menit",
      D: "60 menit",
      E: "65 menit"
    },
    bobot: { A: 0, B: 0, C: 0, D: 5, E: 0 },
    pembahasan: "Volume 30 menit pertama = $30 \\times 40 = 1.200$ liter. Sisa volume = $3.900 - 1.200 = 2.700$ liter. Debit gabungan = $40 + 50 = 90$ liter/menit. Waktu sisa = $2.700 / 90 = 30$ menit. Total waktu = $30 + 30 = 60$ menit."
  },
  {
    kategori: "TIU",
    topik: "Soal Cerita Numerik",
    soal: "Dari 10 kandidat ASN berprestasi, akan dipilih 3 orang untuk menjadi Ketua, Sekretaris, dan Bendahara panitia upacara hari kemerdekaan. Banyaknya susunan pengurus inti yang mungkin dibentuk adalah...",
    pilihan: {
      A: "120 susunan",
      B: "240 susunan",
      C: "360 susunan",
      D: "720 susunan",
      E: "1.000 susunan"
    },
    bobot: { A: 0, B: 0, C: 0, D: 5, E: 0 },
    pembahasan: "Karena jabatan berbeda (memperhatikan urutan), gunakan permutasi: $P(10,3) = 10 \\times 9 \\times 8 = 720$ susunan."
  },
  {
    kategori: "TIU",
    topik: "Figural Serial",
    soal: "Perhatikan urutan perubahan posisi jarum penunjuk dan titik pada serial gambar berikut:\n<svg width='320' height='84' viewBox='0 0 320 84' class='my-2 border rounded-xl bg-white p-1'><rect x='10' y='10' width='64' height='64' fill='none' stroke='#1e1b2e' stroke-width='2'/><line x1='42' y1='42' x2='42' y2='16' stroke='#3b0764' stroke-width='3'/><circle cx='22' cy='22' r='4' fill='#ea580c'/><rect x='90' y='10' width='64' height='64' fill='none' stroke='#1e1b2e' stroke-width='2'/><line x1='122' y1='42' x2='148' y2='42' stroke='#3b0764' stroke-width='3'/><circle cx='142' cy='22' r='4' fill='#ea580c'/><rect x='170' y='10' width='64' height='64' fill='none' stroke='#1e1b2e' stroke-width='2'/><line x1='202' y1='42' x2='202' y2='68' stroke='#3b0764' stroke-width='3'/><circle cx='222' cy='62' r='4' fill='#ea580c'/><rect x='250' y='10' width='64' height='64' fill='none' stroke='#ea580c' stroke-width='2' stroke-dasharray='4'/><text x='277' y='48' font-size='18' font-weight='bold' fill='#3b0764'>?</text></svg>\nPosisi jarum dan titik oranye pada kotak ke-4 adalah...",
    pilihan: {
      A: "Jarum menunjuk ke kiri (arah pukul 9) dan titik berada di sudut kiri bawah",
      B: "Jarum menunjuk ke atas (arah pukul 12) dan titik berada di sudut kiri atas",
      C: "Jarum menunjuk ke kanan (arah pukul 3) dan titik berada di sudut kanan bawah",
      D: "Jarum menunjuk ke kiri (arah pukul 9) dan titik berada di sudut kanan atas",
      E: "Jarum menunjuk ke bawah (arah pukul 6) dan titik berada di sudut kiri bawah"
    },
    bobot: { A: 5, B: 0, C: 0, D: 0, E: 0 },
    pembahasan: "Jarum berputar 90° searah jarum jam tiap langkah (atas → kanan → bawah → kiri). Titik oranye berpindah sudut searah jarum jam (kiri atas → kanan atas → kanan bawah → kiri bawah)."
  },
  {
    kategori: "TIU",
    topik: "Figural Serial",
    soal: "Amati pertambahan sisi poligon pada serial bangun datar berikut:\n<svg width='320' height='84' viewBox='0 0 320 84' class='my-2 border rounded-xl bg-white p-1'><rect x='10' y='10' width='64' height='64' fill='none' stroke='#1e1b2e' stroke-width='2'/><polygon points='42,20 22,58 62,58' fill='none' stroke='#3b0764' stroke-width='2.5'/><rect x='90' y='10' width='64' height='64' fill='none' stroke='#1e1b2e' stroke-width='2'/><rect x='104' y='24' width='36' height='36' fill='none' stroke='#3b0764' stroke-width='2.5'/><rect x='170' y='10' width='64' height='64' fill='none' stroke='#1e1b2e' stroke-width='2'/><polygon points='202,20 222,35 214,60 190,60 182,35' fill='none' stroke='#3b0764' stroke-width='2.5'/><rect x='250' y='10' width='64' height='64' fill='none' stroke='#ea580c' stroke-width='2' stroke-dasharray='4'/><text x='277' y='48' font-size='18' font-weight='bold' fill='#3b0764'>?</text></svg>\nBangun yang tepat mengisi kotak ke-4 adalah...",
    pilihan: {
      A: "Segi enam (heksagon) beraturan",
      B: "Lingkaran penuh tanpa sudut",
      C: "Segitiga sama sisi terbalik",
      D: "Segi delapan (oktagon) beraturan",
      E: "Persegi dengan dua garis diagonal"
    },
    bobot: { A: 5, B: 0, C: 0, D: 0, E: 0 },
    pembahasan: "Jumlah sisi bertambah +1 pada setiap langkah: segitiga (3 sisi) → persegi (4 sisi) → segilima (5 sisi) → segi enam (6 sisi)."
  },
  {
    kategori: "TIU",
    topik: "Figural Analogi",
    soal: "Perhatikan analogi transformasi gambar pasangan pertama berikut:\n<svg width='330' height='84' viewBox='0 0 330 84' class='my-2 border rounded-xl bg-white p-1'><rect x='8' y='10' width='60' height='64' fill='none' stroke='#1e1b2e' stroke-width='2'/><circle cx='38' cy='42' r='16' fill='#3b0764'/><rect x='76' y='10' width='60' height='64' fill='none' stroke='#1e1b2e' stroke-width='2'/><circle cx='106' cy='42' r='18' fill='none' stroke='#3b0764' stroke-width='2.5'/><circle cx='106' cy='42' r='8' fill='#ea580c'/><text x='146' y='48' font-size='18' font-weight='bold' fill='#1e1b2e'>::</text><rect x='172' y='10' width='60' height='64' fill='none' stroke='#1e1b2e' stroke-width='2'/><rect x='186' y='26' width='32' height='32' fill='#3b0764'/><rect x='240' y='10' width='60' height='64' fill='none' stroke='#ea580c' stroke-width='2' stroke-dasharray='4'/><text x='265' y='48' font-size='18' font-weight='bold' fill='#3b0764'>?</text></svg>\nBerdasarkan pola perubahan pasangan pertama, gambar yang tepat untuk pasangan kedua adalah...",
    pilihan: {
      A: "Persegi luar tanpa arsiran dengan persegi kecil berwarna oranye di bagian tengah",
      B: "Lingkaran luar berwarna ungu dengan persegi kecil putih di bagian tengah",
      C: "Dua persegi berwarna ungu solid yang saling berimpit",
      D: "Segitiga luar tanpa arsiran dengan lingkaran ungu di bagian tengah",
      E: "Persegi berwarna oranye penuh tanpa garis tepi"
    },
    bobot: { A: 5, B: 0, C: 0, D: 0, E: 0 },
    pembahasan: "Bangun solid ungu berubah menjadi bangun luar berongga (outline ungu) yang di dalamnya terdapat bangun sebangun berukuran lebih kecil berwarna oranye."
  },
  {
    kategori: "TIU",
    topik: "Figural Analogi",
    soal: "Perhatikan hubungan pencerminan dan pembalikan warna berikut:\n<svg width='330' height='84' viewBox='0 0 330 84' class='my-2 border rounded-xl bg-white p-1'><rect x='8' y='10' width='60' height='64' fill='none' stroke='#1e1b2e' stroke-width='2'/><polygon points='22,22 22,62 54,62' fill='#3b0764'/><rect x='76' y='10' width='60' height='64' fill='none' stroke='#1e1b2e' stroke-width='2'/><polygon points='122,22 122,62 90,62' fill='none' stroke='#3b0764' stroke-width='2.5'/><text x='146' y='48' font-size='18' font-weight='bold' fill='#1e1b2e'>::</text><rect x='172' y='10' width='60' height='64' fill='none' stroke='#1e1b2e' stroke-width='2'/><polygon points='186,22 218,22 186,62' fill='none' stroke='#ea580c' stroke-width='2.5'/><rect x='240' y='10' width='60' height='64' fill='none' stroke='#ea580c' stroke-width='2' stroke-dasharray='4'/><text x='265' y='48' font-size='18' font-weight='bold' fill='#3b0764'>?</text></svg>\nHasil transformasi analogi pada kotak keempat adalah...",
    pilihan: {
      A: "Segitiga siku-siku menghadap kiri atas (sisi tegak di kanan atas) dengan warna isi penuh oranye",
      B: "Segitiga siku-siku menghadap kanan bawah tanpa warna isi",
      C: "Segitiga sama kaki menghadap atas berwarna ungu penuh",
      D: "Persegi panjang vertikal di sisi kiri berwarna oranye",
      E: "Segitiga siku-siku menghadap kiri bawah dengan garis putus-putus"
    },
    bobot: { A: 5, B: 0, C: 0, D: 0, E: 0 },
    pembahasan: "Operasi analogi melakukan pencerminan horizontal (kiri ↔ kanan) sekaligus membalik status arsiran (isi penuh ↔ garis tepi kosong)."
  },
  {
    kategori: "TIU",
    topik: "Penalaran Matriks Figural",
    soal: "Perhatikan matriks visual $3 \\times 3$ berikut. Setiap baris dan kolom memuat kombinasi bentuk luar (persegi, lingkaran, segitiga) dan simbol dalam (titik, garis, silang):\n<svg width='210' height='210' viewBox='0 0 210 210' class='my-2 border rounded-xl bg-white p-1'><rect x='10' y='10' width='56' height='56' fill='none' stroke='#1e1b2e' stroke-width='1.5'/><rect x='22' y='22' width='32' height='32' fill='none' stroke='#3b0764' stroke-width='2'/><circle cx='38' cy='38' r='4' fill='#ea580c'/><rect x='76' y='10' width='56' height='56' fill='none' stroke='#1e1b2e' stroke-width='1.5'/><circle cx='104' cy='38' r='16' fill='none' stroke='#3b0764' stroke-width='2'/><line x1='96' y1='38' x2='112' y2='38' stroke='#ea580c' stroke-width='2.5'/><rect x='142' y='10' width='56' height='56' fill='none' stroke='#1e1b2e' stroke-width='1.5'/><polygon points='170,20 152,52 188,52' fill='none' stroke='#3b0764' stroke-width='2'/><text x='165' y='46' font-size='14' font-weight='bold' fill='#ea580c'>×</text><rect x='10' y='76' width='56' height='56' fill='none' stroke='#1e1b2e' stroke-width='1.5'/><circle cx='38' cy='104' r='16' fill='none' stroke='#3b0764' stroke-width='2'/><text x='33' y='110' font-size='14' font-weight='bold' fill='#ea580c'>×</text><rect x='76' y='76' width='56' height='56' fill='none' stroke='#1e1b2e' stroke-width='1.5'/><polygon points='104,86 86,118 122,118' fill='none' stroke='#3b0764' stroke-width='2'/><circle cx='104' cy='107' r='4' fill='#ea580c'/><rect x='142' y='76' width='56' height='56' fill='none' stroke='#1e1b2e' stroke-width='1.5'/><rect x='154' y='88' width='32' height='32' fill='none' stroke='#3b0764' stroke-width='2'/><line x1='162' y1='104' x2='178' y2='104' stroke='#ea580c' stroke-width='2.5'/><rect x='10' y='142' width='56' height='56' fill='none' stroke='#1e1b2e' stroke-width='1.5'/><polygon points='38,152 20,184 56,184' fill='none' stroke='#3b0764' stroke-width='2'/><line x1='30' y1='174' x2='46' y2='174' stroke='#ea580c' stroke-width='2.5'/><rect x='76' y='142' width='56' height='56' fill='none' stroke='#1e1b2e' stroke-width='1.5'/><rect x='88' y='154' width='32' height='32' fill='none' stroke='#3b0764' stroke-width='2'/><text x='99' y='176' font-size='14' font-weight='bold' fill='#ea580c'>×</text><rect x='142' y='142' width='56' height='56' fill='none' stroke='#ea580c' stroke-width='2' stroke-dasharray='4'/><text x='165' y='176' font-size='18' font-weight='bold' fill='#3b0764'>?</text></svg>\nElemen yang tepat untuk melengkapi sel kanan bawah matriks (baris 3, kolom 3) adalah...",
    pilihan: {
      A: "Lingkaran luar dengan titik oranye di bagian tengah",
      B: "Persegi luar dengan garis horizontal di bagian tengah",
      C: "Segitiga luar dengan tanda silang di bagian tengah",
      D: "Lingkaran luar dengan tanda silang di bagian tengah",
      E: "Persegi luar dengan titik oranye di bagian tengah"
    },
    bobot: { A: 5, B: 0, C: 0, D: 0, E: 0 },
    pembahasan: "Pada baris ke-3 sudah terdapat segitiga (kolom 1) dan persegi (kolom 2), maka bentuk luar yang belum muncul adalah lingkaran. Simbol dalam baris ke-3 sudah ada garis (kolom 1) dan silang (kolom 2), maka simbol dalam yang belum muncul adalah titik oranye."
  },
  {
    kategori: "TIU",
    topik: "Penalaran Matriks Figural",
    soal: "Perhatikan matriks penjumlahan garis $3 \\times 3$ berikut. Pada setiap baris, sel kolom ke-3 merupakan gabungan garis dari kolom ke-1 dan kolom ke-2:\n<svg width='210' height='210' viewBox='0 0 210 210' class='my-2 border rounded-xl bg-white p-1'><rect x='10' y='10' width='56' height='56' fill='none' stroke='#1e1b2e' stroke-width='1.5'/><line x1='38' y1='18' x2='38' y2='58' stroke='#3b0764' stroke-width='2.5'/><rect x='76' y='10' width='56' height='56' fill='none' stroke='#1e1b2e' stroke-width='1.5'/><line x1='84' y1='38' x2='124' y2='38' stroke='#3b0764' stroke-width='2.5'/><rect x='142' y='10' width='56' height='56' fill='none' stroke='#1e1b2e' stroke-width='1.5'/><line x1='170' y1='18' x2='170' y2='58' stroke='#3b0764' stroke-width='2.5'/><line x1='150' y1='38' x2='190' y2='38' stroke='#3b0764' stroke-width='2.5'/><rect x='10' y='76' width='56' height='56' fill='none' stroke='#1e1b2e' stroke-width='1.5'/><line x1='20' y1='86' x2='56' y2='122' stroke='#3b0764' stroke-width='2.5'/><rect x='76' y='76' width='56' height='56' fill='none' stroke='#1e1b2e' stroke-width='1.5'/><line x1='122' y1='86' x2='86' y2='122' stroke='#3b0764' stroke-width='2.5'/><rect x='142' y='76' width='56' height='56' fill='none' stroke='#1e1b2e' stroke-width='1.5'/><line x1='152' y1='86' x2='188' y2='122' stroke='#3b0764' stroke-width='2.5'/><line x1='188' y1='86' x2='152' y2='122' stroke='#3b0764' stroke-width='2.5'/><rect x='10' y='142' width='56' height='56' fill='none' stroke='#1e1b2e' stroke-width='1.5'/><line x1='38' y1='150' x2='38' y2='190' stroke='#3b0764' stroke-width='2.5'/><line x1='18' y1='170' x2='58' y2='170' stroke='#3b0764' stroke-width='2.5'/><rect x='76' y='142' width='56' height='56' fill='none' stroke='#1e1b2e' stroke-width='1.5'/><circle cx='104' cy='170' r='14' fill='none' stroke='#ea580c' stroke-width='2.5'/><rect x='142' y='142' width='56' height='56' fill='none' stroke='#ea580c' stroke-width='2' stroke-dasharray='4'/><text x='165' y='176' font-size='18' font-weight='bold' fill='#3b0764'>?</text></svg>\nGambar yang tepat mengisi tanda tanya pada matriks tersebut adalah...",
    pilihan: {
      A: "Tanda tambah (+) ungu yang di tengahnya terdapat lingkaran oranye",
      B: "Tanda silang (×) ungu tanpa lingkaran di bagian tengah",
      C: "Lingkaran oranye saja tanpa garis vertikal maupun horizontal",
      D: "Persegi ungu yang mengelilingi tanda tambah (+)",
      E: "Garis vertikal tunggal berwarna oranye"
    },
    bobot: { A: 5, B: 0, C: 0, D: 0, E: 0 },
    pembahasan: "Prinsip superposisi matriks: Kolom 3 = Kolom 1 + Kolom 2. Pada baris ke-3, tanda tambah (+) ungu digabungkan dengan lingkaran oranye menghasilkan tanda tambah (+) ungu dengan lingkaran oranye di tengahnya."
  }
];
