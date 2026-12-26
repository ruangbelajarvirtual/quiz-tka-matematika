
window.questions = [
  // ==========================================
  // PAKET 3 RBV - MATEMATIKA SMP
  // BAGIAN A - PILIHAN GANDA (1-15)
  // ==========================================

  {
    type: "PG",
    question: "1. Sebuah bus dari Terminal A berangkat setiap 12 menit, sedangkan bus dari Terminal B berangkat setiap 18 menit. Kedua bus berangkat bersamaan pukul 06.15. Jika pola keberangkatan tetap, pukul berapa kedua bus akan berangkat bersamaan lagi?",
    options: ["06.39", "06.51", "07.03", "07.15"],
    answer: 1,
    explanation: "KPK dari 12 dan 18 adalah 36. Jadi kedua bus berangkat bersamaan lagi 36 menit setelah pukul 06.15, yaitu pukul 06.51."
  },
  {
    type: "PG",
    question: "2. Ibu memiliki pita merah sepanjang 84 cm dan pita biru sepanjang 126 cm. Kedua pita akan dipotong menjadi beberapa bagian sama panjang dengan ukuran paling panjang tanpa sisa. Panjang setiap potongan adalah ....",
    options: ["21 cm", "28 cm", "42 cm", "63 cm"],
    answer: 2,
    explanation: "Panjang potongan terbesar diperoleh dengan mencari FPB dari 84 dan 126. FPB(84,126) = 42. Jadi setiap potongan panjangnya 42 cm."
  },
  {
    type: "PG",
    question: "3. Untuk membuat 4 loyang kue diperlukan 2/3 kg tepung. Jika seorang pembuat kue ingin membuat 10 loyang dengan ukuran yang sama, tepung yang diperlukan adalah ....",
    options: ["1 kg", "1 1/3 kg", "1 2/3 kg", "2 kg"],
    answer: 2,
    explanation: "Kebutuhan tepung berbanding lurus dengan jumlah loyang. Tepung untuk 10 loyang = 10/4 × 2/3 = 20/12 = 5/3 = 1 2/3 kg."
  },
  {
    type: "PG",
    question: "4. Sebuah jalur sepeda memiliki panjang 2,4 km. Panjang jalur tersebut jika dinyatakan dalam meter adalah ....",
    options: ["240 m", "2.040 m", "2.400 m", "24.000 m"],
    answer: 2,
    explanation: "Karena 1 km = 1.000 m, maka 2,4 km = 2,4 × 1.000 = 2.400 m."
  },
  {
    type: "PG",
    question: "5. Perbandingan jumlah siswa laki-laki dan perempuan di sebuah kelas adalah 3 : 5. Jika jumlah seluruh siswa 64 orang, banyak siswa perempuan adalah ....",
    options: ["24 orang", "32 orang", "40 orang", "48 orang"],
    answer: 2,
    explanation: "Jumlah bagian = 3 + 5 = 8. Satu bagian = 64 ÷ 8 = 8. Jumlah siswa perempuan = 5 × 8 = 40 orang."
  },
  {
    type: "PG",
    question: "6. Empat tahun yang lalu, usia seorang ayah tiga kali usia anaknya. Jika selisih usia mereka sekarang 24 tahun, usia anak tersebut sekarang adalah ....",
    options: ["12 tahun", "14 tahun", "16 tahun", "18 tahun"],
    answer: 2,
    explanation: "Misalkan usia anak sekarang x tahun. Usia ayah sekarang x + 24. Empat tahun lalu: x + 24 - 4 = 3(x - 4). Diperoleh x + 20 = 3x - 12, sehingga 32 = 2x dan x = 16 tahun."
  },
  {
    type: "PG",
    question: "7. Sebuah gedung pertunjukan memiliki susunan kursi. Baris pertama berisi 8 kursi. Setiap baris berikutnya memiliki 3 kursi lebih banyak daripada baris sebelumnya. Banyak kursi pada baris ke-10 adalah ....",
    options: ["32 kursi", "35 kursi", "38 kursi", "41 kursi"],
    answer: 1,
    explanation: "Ini barisan aritmetika dengan suku pertama 8 dan beda 3. Suku ke-10 = 8 + (10 - 1) × 3 = 8 + 27 = 35 kursi."
  },
  {
    type: "PG",
    question: "8. Suatu fungsi dinyatakan dengan f(x) = 2x - 5. Nilai f(7) adalah ....",
    options: ["7", "9", "12", "14"],
    answer: 1,
    explanation: "Substitusikan x = 7. f(7) = 2(7) - 5 = 14 - 5 = 9."
  },
  {
    type: "PG",
    question: "9. Rina membeli 5 buku tulis dan 1 pulpen dengan harga seluruhnya Rp28.000,00. Jika harga satu buku tulis Rp4.000,00, harga satu pulpen adalah ....",
    options: ["Rp6.000,00", "Rp7.000,00", "Rp8.000,00", "Rp9.000,00"],
    answer: 2,
    explanation: "Harga 5 buku = 5 × Rp4.000,00 = Rp20.000,00. Harga pulpen = Rp28.000,00 - Rp20.000,00 = Rp8.000,00."
  },
  {
    type: "PG",
    question: "10. Di sebuah pertunjukan, harga 2 tiket dewasa dan 3 tiket anak-anak adalah Rp39.000,00. Harga 1 tiket dewasa dan 2 tiket anak-anak adalah Rp23.000,00. Harga satu tiket dewasa adalah ....",
    options: ["Rp7.000,00", "Rp8.000,00", "Rp9.000,00", "Rp10.000,00"],
    answer: 2,
    explanation: "Misalkan harga tiket dewasa a dan anak-anak b, dalam ribuan rupiah. Diperoleh 2a + 3b = 39 dan a + 2b = 23. Kalikan persamaan kedua dengan 2: 2a + 4b = 46. Selisih kedua persamaan menghasilkan b = 7. Maka a + 14 = 23, sehingga a = 9."
  },
  {
    type: "PG",
    question: "11. Besar tiga sudut sebuah segitiga berturut-turut adalah 2x, 3x, dan 4x. Besar sudut yang terbesar adalah ....",
    options: ["40°", "60°", "80°", "100°"],
    answer: 2,
    explanation: "Jumlah sudut segitiga 180°. Jadi 2x + 3x + 4x = 180°, sehingga 9x = 180° dan x = 20°. Sudut terbesar = 4 × 20° = 80°."
  },
  {
    type: "PG",
    question: "12. Sebuah foto berukuran lebar 6 cm dan tinggi 8 cm diperbesar sehingga lebarnya menjadi 9 cm. Jika bentuk foto tetap sebangun, tinggi foto setelah diperbesar adalah ....",
    options: ["10 cm", "11 cm", "12 cm", "14 cm"],
    answer: 2,
    explanation: "Faktor skala pembesaran = 9 ÷ 6 = 1,5. Tinggi baru = 8 × 1,5 = 12 cm."
  },
  {
    type: "PG",
    question: "13. Sebuah taman berbentuk persegi panjang memiliki keliling 54 m. Jika panjang taman 16 m, luas taman tersebut adalah ....",
    options: ["160 m²", "168 m²", "176 m²", "184 m²"],
    answer: 2,
    explanation: "Keliling = 2(p + l) = 54, sehingga p + l = 27. Lebar = 27 - 16 = 11 m. Luas = 16 × 11 = 176 m²."
  },
  {
    type: "PG",
    question: "14. Sebuah tangki air berbentuk tabung memiliki jari-jari alas 7 cm dan tinggi 10 cm. Jika π = 22/7, volume tangki tersebut adalah ....",
    options: ["1.320 cm³", "1.440 cm³", "1.540 cm³", "1.760 cm³"],
    answer: 2,
    explanation: "Volume tabung = πr²t = 22/7 × 7 × 7 × 10 = 1.540 cm³."
  },
  {
    type: "PG",
    question: "15. Pada sebuah peta dengan skala 1 : 25.000, jarak antara dua tempat adalah 4 cm. Jarak sebenarnya kedua tempat tersebut adalah ....",
    options: ["250 m", "500 m", "1 km", "2,5 km"],
    answer: 2,
    explanation: "Jarak sebenarnya = 4 × 25.000 cm = 100.000 cm. Karena 100.000 cm = 1.000 m = 1 km, maka jarak sebenarnya adalah 1 km."
  },

  // ==========================================
  // BAGIAN B - KATEGORI BENAR / SALAH (16-22)
  // ==========================================

  {
    type: "CATEGORY",
    question: "16. Sebuah toko memiliki 72 botol minuman yang akan disusun dalam beberapa kelompok sama banyak. Perhatikan pernyataan berikut tentang bilangan 72.",
    statements: [
      { text: "72 habis dibagi 8.", answer: true },
      { text: "72 merupakan kelipatan 9.", answer: true },
      { text: "Faktor prima terbesar dari 72 adalah 3.", answer: true },
      { text: "72 memiliki tepat 8 faktor positif.", answer: false }
    ],
    explanation: "72 = 2³ × 3². Bilangan 72 habis dibagi 8 dan 9. Faktor primanya adalah 2 dan 3, sehingga faktor prima terbesar adalah 3. Banyak faktor positifnya = (3 + 1)(2 + 1) = 12, bukan 8."
  },
  {
    type: "CATEGORY",
    question: "17. Seorang siswa menghitung hasil operasi pecahan. Tentukan benar atau salah setiap pernyataan berikut.",
    statements: [
      { text: "1/2 + 1/3 = 5/6.", answer: true },
      { text: "3/4 - 1/2 = 1/4.", answer: true },
      { text: "2/5 × 3/4 = 6/20.", answer: true },
      { text: "1/2 ÷ 1/4 = 1/2.", answer: false }
    ],
    explanation: "1/2 + 1/3 = 5/6. 3/4 - 1/2 = 1/4. 2/5 × 3/4 = 6/20. Pembagian 1/2 ÷ 1/4 = 1/2 × 4/1 = 2."
  },
  {
    type: "CATEGORY",
    question: "18. Perhatikan pola bilangan berikut: 5, 9, 13, 17, .... Tentukan benar atau salah pernyataan berikut.",
    statements: [
      { text: "Pola tersebut merupakan barisan aritmetika.", answer: true },
      { text: "Beda antar suku adalah 4.", answer: true },
      { text: "Suku ke-8 adalah 33.", answer: true },
      { text: "Suku ke-10 adalah 45.", answer: false }
    ],
    explanation: "Barisan memiliki beda tetap 4. Suku ke-8 = 5 + 7 × 4 = 33. Suku ke-10 = 5 + 9 × 4 = 41, bukan 45."
  },
  {
    type: "CATEGORY",
    question: "19. Diketahui persamaan 3(2x - 1) = 15. Tentukan benar atau salah pernyataan berikut.",
    statements: [
      { text: "Nilai x adalah 3.", answer: true },
      { text: "Jika x = 3, nilai 2x - 1 adalah 5.", answer: true },
      { text: "Persamaan tersebut memiliki penyelesaian x = 4.", answer: false },
      { text: "Nilai 5x - 2 untuk x = 3 adalah 13.", answer: true }
    ],
    explanation: "3(2x - 1) = 15, maka 2x - 1 = 5, sehingga 2x = 6 dan x = 3. Untuk x = 3, 2x - 1 = 5 dan 5x - 2 = 13."
  },
  {
    type: "CATEGORY",
    question: "20. Dua garis sejajar dipotong oleh sebuah garis transversal. Jika salah satu sudut sehadap besarnya 65°, tentukan benar atau salah pernyataan berikut.",
    statements: [
      { text: "Sudut sehadap pasangannya juga 65°.", answer: true },
      { text: "Sudut dalam sepihak pasangannya 115°.", answer: true },
      { text: "Sudut bertolak belakang dengan sudut 65° besarnya 65°.", answer: true },
      { text: "Sudut berpelurus dengan sudut 65° besarnya 65°.", answer: false }
    ],
    explanation: "Pada dua garis sejajar, sudut sehadap sama besar. Sudut dalam sepihak berjumlah 180°, sehingga 115°. Sudut bertolak belakang sama besar. Sudut berpelurus dengan 65° adalah 115°."
  },
  {
    type: "CATEGORY",
    question: "21. Sebuah prisma segitiga memiliki alas berbentuk segitiga dengan panjang alas 6 cm dan tinggi segitiga 4 cm. Panjang prisma 10 cm. Tentukan benar atau salah pernyataan berikut.",
    statements: [
      { text: "Luas alas prisma adalah 12 cm².", answer: true },
      { text: "Volume prisma adalah 120 cm³.", answer: true },
      { text: "Jika panjang prisma menjadi 20 cm, volumenya menjadi 240 cm³.", answer: true },
      { text: "Volume prisma tidak dipengaruhi oleh luas alasnya.", answer: false }
    ],
    explanation: "Luas alas segitiga = 1/2 × 6 × 4 = 12 cm². Volume = 12 × 10 = 120 cm³. Jika panjang menjadi 20 cm, volume = 12 × 20 = 240 cm³. Volume prisma bergantung pada luas alas dan panjang prisma."
  },
  {
    type: "CATEGORY",
    question: "22. Sebuah roda putar dibagi menjadi 8 bagian sama besar. Tiga bagian berwarna biru, dua bagian merah, dan tiga bagian kuning. Tentukan benar atau salah pernyataan berikut.",
    statements: [
      { text: "Peluang jarum berhenti pada warna biru adalah 3/8.", answer: true },
      { text: "Peluang jarum berhenti pada warna merah adalah 1/4.", answer: true },
      { text: "Peluang jarum berhenti pada warna kuning adalah 3/8.", answer: true },
      { text: "Peluang jarum berhenti pada warna biru atau merah adalah 5/8.", answer: true }
    ],
    explanation: "Peluang biru = 3/8, merah = 2/8 = 1/4, dan kuning = 3/8. Peluang biru atau merah = (3 + 2)/8 = 5/8."
  },

  // ==========================================
  // BAGIAN C - PILIHAN GANDA KOMPLEKS (23-30)
  // ==========================================

  {
    type: "MCMA",
    question: "23. Sebuah sekolah menerima 120 buku tulis dan 180 pensil untuk dibagikan kepada beberapa kelas. Semua barang akan dibagi ke dalam paket dengan isi setiap paket sama banyak dan tidak bersisa. Pilih semua pernyataan yang benar.",
    options: [
      "Jumlah paket terbanyak yang dapat dibuat adalah 60.",
      "Setiap paket berisi 2 buku tulis.",
      "Setiap paket berisi 3 pensil.",
      "Jika dibuat 30 paket, setiap paket berisi 6 buku tulis."
    ],
    answer: [0, 1, 2],
    explanation: "Jumlah paket terbanyak adalah FPB(120,180) = 60. Setiap paket berisi 120/60 = 2 buku dan 180/60 = 3 pensil. Jika dibuat 30 paket, setiap paket berisi 4 buku, bukan 6."
  },
  {
    type: "MCMA",
    question: "24. Sebuah pekerjaan dapat diselesaikan oleh 4 pekerja dalam 6 hari. Jika kemampuan setiap pekerja sama dan waktu kerja setiap hari tetap, pilih semua pernyataan yang benar.",
    options: [
      "Jumlah seluruh beban kerja setara dengan 24 hari-orang.",
      "Jika pekerjanya menjadi 8 orang, pekerjaan selesai dalam 3 hari.",
      "Jika pekerjanya menjadi 12 orang, pekerjaan selesai dalam 2 hari.",
      "Jika pekerjanya menjadi 2 orang, pekerjaan selesai dalam 8 hari."
    ],
    answer: [0, 1, 2],
    explanation: "Beban kerja = 4 × 6 = 24 hari-orang. Dengan 8 pekerja, waktu = 24/8 = 3 hari. Dengan 12 pekerja, waktu = 24/12 = 2 hari. Dengan 2 pekerja, waktu = 24/2 = 12 hari, bukan 8 hari."
  },
  {
    type: "MCMA",
    question: "25. Diketahui fungsi f(x) = 3x + 2. Pilih semua pernyataan yang benar.",
    options: [
      "f(0) = 2.",
      "f(2) = 8.",
      "Jika f(x) = 17, maka x = 5.",
      "Grafik fungsi tersebut merupakan garis lurus yang menurun."
    ],
    answer: [0, 1, 2],
    explanation: "f(0) = 2, f(2) = 3(2) + 2 = 8. Jika 3x + 2 = 17, maka x = 5. Karena koefisien x positif, grafik fungsi merupakan garis lurus yang naik, bukan menurun."
  },
  {
    type: "MCMA",
    question: "26. Sebuah segitiga memiliki panjang sisi 5 cm, 12 cm, dan 13 cm. Pilih semua pernyataan yang benar.",
    options: [
      "Segitiga tersebut merupakan segitiga siku-siku.",
      "Luas segitiga tersebut adalah 30 cm².",
      "Keliling segitiga tersebut adalah 30 cm.",
      "Sisi terpanjangnya adalah sisi yang berhadapan dengan sudut siku-siku."
    ],
    answer: [0, 1, 2, 3],
    explanation: "Karena 5² + 12² = 25 + 144 = 169 = 13², segitiga tersebut siku-siku. Luas = 1/2 × 5 × 12 = 30 cm². Keliling = 5 + 12 + 13 = 30 cm. Sisi terpanjang 13 cm merupakan sisi miring."
  },
  {
    type: "MCMA",
    question: "27. Sebuah lingkaran memiliki jari-jari 14 cm. Gunakan π = 22/7. Pilih semua pernyataan yang benar.",
    options: [
      "Diameter lingkaran adalah 28 cm.",
      "Keliling lingkaran adalah 88 cm.",
      "Luas lingkaran adalah 616 cm².",
      "Jika jari-jari menjadi dua kali lipat, keliling menjadi empat kali lipat."
    ],
    answer: [0, 1, 2],
    explanation: "Diameter = 2 × 14 = 28 cm. Keliling = 2 × 22/7 × 14 = 88 cm. Luas = 22/7 × 14² = 616 cm². Jika jari-jari menjadi dua kali, keliling juga menjadi dua kali, bukan empat kali."
  },
  {
    type: "MCMA",
    question: "28. Sebuah titik A(2, 3) digeser 4 satuan ke kanan dan 2 satuan ke bawah. Pilih semua pernyataan yang benar tentang hasil pergeseran tersebut.",
    options: [
      "Koordinat bayangan titik A adalah (6, 1).",
      "Absis bayangan bertambah 4.",
      "Ordinat bayangan berkurang 2.",
      "Jarak perpindahan titik adalah 6 satuan."
    ],
    answer: [0, 1, 2],
    explanation: "Pergeseran 4 ke kanan dan 2 ke bawah menghasilkan A'(2 + 4, 3 - 2) = (6,1). Absis bertambah 4 dan ordinat berkurang 2. Jarak perpindahan = √(4² + 2²) = √20, bukan 6."
  },
  {
    type: "MCMA",
    question: "29. Nilai ulangan matematika tujuh siswa adalah 60, 70, 70, 80, 80, 90, dan 110. Pilih semua pernyataan yang benar.",
    options: [
      "Median data adalah 80.",
      "Modus data adalah 70 dan 80.",
      "Rata-rata data adalah 80.",
      "Jangkauan data adalah 40."
    ],
    answer: [0, 1, 2],
    explanation: "Data sudah urut. Median adalah data ke-4 yaitu 80. Nilai 70 dan 80 masing-masing muncul dua kali sehingga keduanya merupakan modus. Jumlah data = 560, rata-rata = 560/7 = 80. Jangkauan = 110 - 60 = 50, bukan 40."
  },
  {
    type: "MCMA",
    question: "30. Dua buah dadu bersisi enam dilempar secara bersamaan satu kali. Pilih semua pernyataan yang benar.",
    options: [
      "Banyak seluruh kemungkinan hasil adalah 36.",
      "Peluang jumlah kedua mata dadu sama dengan 7 adalah 1/6.",
      "Peluang kedua dadu menunjukkan angka yang sama adalah 1/6.",
      "Peluang jumlah kedua mata dadu lebih dari 10 adalah 1/12."
    ],
    answer: [0, 1, 2, 3],
    explanation: "Banyak hasil yang mungkin = 6 × 6 = 36. Jumlah 7 memiliki 6 pasangan, sehingga peluangnya 6/36 = 1/6. Angka sama memiliki 6 pasangan, peluangnya 6/36 = 1/6. Jumlah lebih dari 10 terdiri dari pasangan (5,6), (6,5), dan (6,6), sehingga peluangnya 3/36 = 1/12."
  }
];
