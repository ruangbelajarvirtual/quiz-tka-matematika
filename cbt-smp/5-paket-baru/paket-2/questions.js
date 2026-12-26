
window.questions = [
  // ==========================================
  // PAKET 2 RBV — MATEMATIKA SMP
  // BAGIAN A — PILIHAN GANDA (1–15)
  // ==========================================

  {
    type: "PG",
    question: "1. Hasil dari 2^3 × 3^2 − 5^2 adalah ....",
    options: ["37", "47", "57", "67"],
    answer: 1,
    explanation: "2³ = 8 dan 3² = 9. Jadi 8 × 9 − 25 = 72 − 25 = 47."
  },
  {
    type: "PG",
    question: "2. Bentuk baku dari 0,0000725 adalah ....",
    options: ["7,25 × 10⁻⁴", "7,25 × 10⁻⁵", "72,5 × 10⁻⁵", "0,725 × 10⁻⁴"],
    answer: 1,
    explanation: "Koma digeser 5 tempat ke kanan sehingga diperoleh 7,25. Karena bilangan awal kurang dari 1, pangkatnya −5. Jadi 7,25 × 10⁻⁵."
  },
  {
    type: "PG",
    question: "3. Sebuah toko memberikan diskon 25% untuk sebuah jaket seharga Rp320.000. Harga yang harus dibayar setelah diskon adalah ....",
    options: ["Rp220.000", "Rp230.000", "Rp240.000", "Rp250.000"],
    answer: 2,
    explanation: "Diskon = 25% × Rp320.000 = Rp80.000. Harga setelah diskon = Rp320.000 − Rp80.000 = Rp240.000."
  },
  {
    type: "PG",
    question: "4. Perbandingan jumlah siswa laki-laki dan perempuan di sebuah sekolah adalah 4 : 5. Jika jumlah seluruh siswa 360 orang, banyak siswa perempuan adalah ....",
    options: ["160 orang", "180 orang", "200 orang", "220 orang"],
    answer: 2,
    explanation: "Jumlah bagian = 4 + 5 = 9. Banyak siswa perempuan = 5/9 × 360 = 200 orang."
  },
  {
    type: "PG",
    question: "5. Sebuah pekerjaan dapat diselesaikan 12 pekerja dalam 15 hari. Jika pekerjaan tersebut dikerjakan oleh 20 pekerja dengan kemampuan sama, waktu yang diperlukan adalah ....",
    options: ["8 hari", "9 hari", "10 hari", "12 hari"],
    answer: 1,
    explanation: "Perbandingan pekerja dan waktu berbalik nilai. Waktu = (12 × 15) ÷ 20 = 180 ÷ 20 = 9 hari."
  },
  {
    type: "PG",
    question: "6. Nilai x yang memenuhi 4(2x − 3) = 3x + 13 adalah ....",
    options: ["4", "5", "6", "7"],
    answer: 1,
    explanation: "8x − 12 = 3x + 13. Maka 5x = 25 sehingga x = 5."
  },
  {
    type: "PG",
    question: "7. Diketahui 3x + 2y = 19 dan x + 2y = 9. Nilai x + y adalah ....",
    options: ["7", "8", "9", "10"],
    answer: 0,
    explanation: "Kurangkan persamaan pertama dengan kedua: 2x = 10 sehingga x = 5. Substitusi ke x + 2y = 9 diperoleh 2y = 4, sehingga y = 2. Jadi x + y = 7."
  },
  {
    type: "PG",
    question: "8. Sebuah barisan aritmetika memiliki suku pertama 7 dan beda 4. Suku ke-15 adalah ....",
    options: ["59", "61", "63", "65"],
    answer: 2,
    explanation: "Un = a + (n − 1)b. U15 = 7 + 14 × 4 = 63."
  },
  {
    type: "PG",
    question: "9. Diketahui fungsi f(x) = 3x − 4. Jika f(a) = 17, nilai a adalah ....",
    options: ["5", "6", "7", "8"],
    answer: 2,
    explanation: "3a − 4 = 17, sehingga 3a = 21 dan a = 7."
  },
  {
    type: "PG",
    question: "10. Sebuah persegi panjang memiliki panjang (3x + 2) cm dan lebar (x + 4) cm. Jika kelilingnya 44 cm, luas persegi panjang tersebut adalah ....",
    options: ["96 cm²", "108 cm²", "112 cm²", "132 cm²"],
    answer: 2,
    explanation: "2[(3x + 2) + (x + 4)] = 44. Maka 8x + 12 = 44, sehingga x = 4. Panjang = 14 cm dan lebar = 8 cm. Luas = 14 × 8 = 112 cm²."
  },
  {
    type: "PG",
    question: "11. Sebuah tangga panjangnya 10 m disandarkan pada dinding. Jarak kaki tangga ke dinding 6 m. Tinggi ujung tangga pada dinding adalah ....",
    options: ["6 m", "7 m", "8 m", "9 m"],
    answer: 2,
    explanation: "Dengan Pythagoras, tinggi² = 10² − 6² = 100 − 36 = 64. Tinggi = 8 m."
  },
  {
    type: "PG",
    question: "12. Sebuah lingkaran memiliki diameter 28 cm. Jika π = 22/7, keliling lingkaran adalah ....",
    options: ["44 cm", "66 cm", "88 cm", "154 cm"],
    answer: 2,
    explanation: "Keliling = π × diameter = 22/7 × 28 = 88 cm."
  },
  {
    type: "PG",
    question: "13. Sebuah prisma segitiga memiliki luas alas 24 cm² dan tinggi prisma 15 cm. Volume prisma tersebut adalah ....",
    options: ["180 cm³", "240 cm³", "300 cm³", "360 cm³"],
    answer: 3,
    explanation: "Volume prisma = luas alas × tinggi prisma = 24 × 15 = 360 cm³."
  },
  {
    type: "PG",
    question: "14. Rata-rata dari data 6, 8, 7, 9, 10, 8, 8 adalah ....",
    options: ["7", "7,5", "8", "8,5"],
    answer: 2,
    explanation: "Jumlah data = 6 + 8 + 7 + 9 + 10 + 8 + 8 = 56. Banyak data = 7. Rata-rata = 56 ÷ 7 = 8."
  },
  {
    type: "PG",
    question: "15. Sebuah dadu dilempar satu kali. Peluang muncul mata dadu bilangan prima adalah ....",
    options: ["1/6", "1/3", "1/2", "2/3"],
    answer: 2,
    explanation: "Bilangan prima pada dadu adalah 2, 3, dan 5. Peluang = 3/6 = 1/2."
  },

  // ==========================================
  // BAGIAN B — KATEGORI BENAR / SALAH (16–22)
  // ==========================================

  {
    type: "CATEGORY",
    question: "16. Perhatikan pernyataan tentang bilangan berpangkat berikut.",
    statements: [
      { text: "2³ × 2⁴ = 2⁷.", answer: true },
      { text: "5⁶ ÷ 5² = 5³.", answer: false },
      { text: "(3²)³ = 3⁶.", answer: true }
    ],
    explanation: "Perkalian dengan basis sama menjumlahkan pangkat: 2³ × 2⁴ = 2⁷. Pembagian mengurangkan pangkat: 5⁶ ÷ 5² = 5⁴, bukan 5³. Pangkat dari pangkat dikalikan: (3²)³ = 3⁶."
  },
  {
    type: "CATEGORY",
    question: "17. Diketahui perbandingan uang Rani dan Sinta adalah 3 : 4. Jumlah uang mereka Rp140.000. Tentukan benar atau salah pernyataan berikut.",
    statements: [
      { text: "Jumlah seluruh bagian perbandingan adalah 7.", answer: true },
      { text: "Uang Rani adalah Rp60.000.", answer: true },
      { text: "Selisih uang mereka adalah Rp30.000.", answer: false }
    ],
    explanation: "Satu bagian = 140.000 ÷ 7 = Rp20.000. Uang Rani = 3 × 20.000 = Rp60.000. Uang Sinta = Rp80.000. Selisihnya Rp20.000, bukan Rp30.000."
  },
  {
    type: "CATEGORY",
    question: "18. Diketahui persamaan 2x + 3y = 18. Tentukan benar atau salah pernyataan berikut.",
    statements: [
      { text: "Pasangan (0, 6) memenuhi persamaan.", answer: true },
      { text: "Pasangan (3, 4) memenuhi persamaan.", answer: true },
      { text: "Pasangan (6, 3) memenuhi persamaan.", answer: false }
    ],
    explanation: "(0,6): 0 + 18 = 18. (3,4): 6 + 12 = 18. (6,3): 12 + 9 = 21, bukan 18."
  },
  {
    type: "CATEGORY",
    question: "19. Diketahui barisan geometri 3, 6, 12, 24, .... Tentukan benar atau salah pernyataan berikut.",
    statements: [
      { text: "Rasio barisan adalah 2.", answer: true },
      { text: "Suku kelima adalah 48.", answer: true },
      { text: "Suku keenam adalah 96.", answer: true }
    ],
    explanation: "Rasio = 6 ÷ 3 = 2. Suku kelima = 3 × 2⁴ = 48. Suku keenam = 3 × 2⁵ = 96."
  },
  {
    type: "CATEGORY",
    question: "20. Sebuah persegi memiliki panjang sisi 12 cm. Tentukan benar atau salah pernyataan berikut.",
    statements: [
      { text: "Keliling persegi adalah 48 cm.", answer: true },
      { text: "Luas persegi adalah 144 cm².", answer: true },
      { text: "Diagonal persegi adalah 24 cm.", answer: false }
    ],
    explanation: "Keliling = 4 × 12 = 48 cm. Luas = 12² = 144 cm². Diagonal = 12√2 cm, bukan 24 cm."
  },
  {
    type: "CATEGORY",
    question: "21. Sebuah tabung memiliki jari-jari 7 cm dan tinggi 10 cm. Gunakan π = 22/7. Tentukan benar atau salah pernyataan berikut.",
    statements: [
      { text: "Luas alas tabung adalah 154 cm².", answer: true },
      { text: "Volume tabung adalah 1.540 cm³.", answer: true },
      { text: "Luas selimut tabung adalah 220 cm².", answer: false }
    ],
    explanation: "Luas alas = 22/7 × 7² = 154 cm². Volume = 154 × 10 = 1.540 cm³. Luas selimut = 2 × 22/7 × 7 × 10 = 440 cm², bukan 220 cm²."
  },
  {
    type: "CATEGORY",
    question: "22. Data jumlah buku yang dibaca lima siswa adalah 2, 3, 3, 4, dan 8 buku. Tentukan benar atau salah pernyataan berikut.",
    statements: [
      { text: "Modus data adalah 3.", answer: true },
      { text: "Median data adalah 3.", answer: true },
      { text: "Rata-rata data adalah 5.", answer: false }
    ],
    explanation: "Modus = 3. Median = 3. Rata-rata = (2 + 3 + 3 + 4 + 8) ÷ 5 = 20 ÷ 5 = 4, bukan 5."
  },

  // ==========================================
  // BAGIAN C — PILIHAN GANDA KOMPLEKS (23–30)
  // ==========================================

  {
    type: "MCMA",
    question: "23. Sebuah barang seharga Rp250.000 mendapat diskon 20%. Pilih semua pernyataan yang benar.",
    options: [
      "Besar diskon adalah Rp50.000.",
      "Harga setelah diskon adalah Rp200.000.",
      "Pembeli membayar 80% dari harga awal.",
      "Jika diskon 30%, harga akhirnya Rp175.000."
    ],
    answer: [0, 1, 2, 3],
    explanation: "20% × 250.000 = Rp50.000. Harga akhir Rp200.000 atau 80% dari harga awal. Jika diskon 30%, harga akhir = 70% × 250.000 = Rp175.000. Semua benar."
  },
  {
    type: "MCMA",
    question: "24. Diketahui bentuk aljabar 3(2x − 4) + 2(x + 5). Pilih semua pernyataan yang benar.",
    options: [
      "Bentuk sederhananya adalah 8x − 2.",
      "Koefisien x adalah 8.",
      "Konstanta bentuk tersebut adalah −2.",
      "Jika x = 2, nilainya adalah 14."
    ],
    answer: [0, 1, 2, 3],
    explanation: "3(2x − 4) + 2(x + 5) = 6x − 12 + 2x + 10 = 8x − 2. Koefisien x adalah 8 dan konstantanya −2. Jika x = 2, nilainya 16 − 2 = 14. Semua benar."
  },
  {
    type: "MCMA",
    question: "25. Diketahui persamaan 2x + y = 11. Pilih semua pasangan yang memenuhi persamaan tersebut.",
    options: [
      "(1, 9)",
      "(2, 7)",
      "(3, 5)",
      "(4, 4)"
    ],
    answer: [0, 1, 2],
    explanation: "(1,9): 2 + 9 = 11. (2,7): 4 + 7 = 11. (3,5): 6 + 5 = 11. (4,4): 8 + 4 = 12, sehingga pasangan terakhir tidak memenuhi."
  },
  {
    type: "MCMA",
    question: "26. Sebuah segitiga siku-siku memiliki sisi tegak 8 cm dan 15 cm. Pilih semua pernyataan yang benar.",
    options: [
      "Sisi miringnya 17 cm.",
      "Luas segitiga 60 cm².",
      "Keliling segitiga 40 cm.",
      "Sisi miringnya 18 cm."
    ],
    answer: [0, 1, 2],
    explanation: "Sisi miring = √(8² + 15²) = √289 = 17 cm. Luas = 1/2 × 8 × 15 = 60 cm². Keliling = 8 + 15 + 17 = 40 cm."
  },
  {
    type: "MCMA",
    question: "27. Sebuah kubus memiliki rusuk 6 cm. Pilih semua pernyataan yang benar.",
    options: [
      "Volume kubus 216 cm³.",
      "Luas permukaan kubus 216 cm².",
      "Jumlah panjang seluruh rusuk 72 cm.",
      "Diagonal sisi kubus adalah 6√2 cm."
    ],
    answer: [0, 1, 2, 3],
    explanation: "Volume = 6³ = 216 cm³. Luas permukaan = 6 × 6² = 216 cm². Jumlah rusuk = 12 × 6 = 72 cm. Diagonal sisi = 6√2 cm. Semua benar."
  },
  {
    type: "MCMA",
    question: "28. Sebuah lingkaran memiliki jari-jari 14 cm. Gunakan π = 22/7. Pilih semua pernyataan yang benar.",
    options: [
      "Diameter lingkaran 28 cm.",
      "Keliling lingkaran 88 cm.",
      "Luas lingkaran 616 cm².",
      "Jika jari-jari menjadi dua kali semula, luas menjadi dua kali semula."
    ],
    answer: [0, 1, 2],
    explanation: "Diameter = 28 cm. Keliling = 2 × 22/7 × 14 = 88 cm. Luas = 22/7 × 14² = 616 cm². Jika jari-jari menjadi dua kali, luas menjadi empat kali, bukan dua kali."
  },
  {
    type: "MCMA",
    question: "29. Data nilai siswa adalah 60, 70, 70, 80, 90, 90, 90. Pilih semua pernyataan yang benar.",
    options: [
      "Modus data adalah 90.",
      "Median data adalah 80.",
      "Rata-rata data adalah 78,57 (dibulatkan dua angka desimal).",
      "Jangkauan data adalah 30."
    ],
    answer: [0, 1, 2, 3],
    explanation: "Modus = 90. Median = 80. Jumlah data = 550, sehingga rata-rata = 550/7 ≈ 78,57. Jangkauan = 90 − 60 = 30. Semua benar."
  },
  {
    type: "MCMA",
    question: "30. Dua buah uang logam dilempar bersamaan satu kali. Pilih semua pernyataan yang benar.",
    options: [
      "Ruang sampel terdiri atas 4 kemungkinan.",
      "Peluang muncul dua sisi gambar adalah 1/4.",
      "Peluang muncul tepat satu sisi gambar adalah 1/2.",
      "Peluang tidak muncul sisi gambar adalah 1/4."
    ],
    answer: [0, 1, 2, 3],
    explanation: "Ruang sampel: GG, GA, AG, AA. Dua gambar = 1/4. Tepat satu gambar = 2/4 = 1/2. Tidak muncul gambar (AA) = 1/4. Semua benar."
  }
];
