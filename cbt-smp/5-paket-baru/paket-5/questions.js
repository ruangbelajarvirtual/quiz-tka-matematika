
window.questions = [
  // ==========================================
  // PAKET 5 - TKA MATEMATIKA SMP
  // PG 1-15 | CATEGORY 16-22 | MCMA 23-30
  // ==========================================

  // BAGIAN A - PILIHAN GANDA (1-15)

  {
    type: "PG",
    category: "Bilangan",
    question: "1. Sebuah tangki berisi air sebanyak 2 1/4 liter. Air tersebut akan dituangkan ke dalam beberapa botol yang masing-masing berkapasitas 3/8 liter. Banyak botol yang dapat diisi penuh adalah ....",
    options: ["4 botol", "5 botol", "6 botol", "7 botol"],
    answer: 2,
    explanation: "Ubah 2 1/4 menjadi 9/4. Banyak botol = 9/4 ÷ 3/8 = 9/4 × 8/3 = 6. Jadi, ada 6 botol."
  },
  {
    type: "PG",
    category: "Bilangan",
    question: "2. Sebuah kendaraan menempuh jarak 150 km dengan menggunakan 10 liter bensin. Jika penggunaan bensin tetap, jarak yang dapat ditempuh dengan 16 liter bensin adalah ....",
    options: ["200 km", "220 km", "240 km", "260 km"],
    answer: 2,
    explanation: "Setiap liter bensin dapat menempuh 150 ÷ 10 = 15 km. Dengan 16 liter, jaraknya 16 × 15 = 240 km."
  },
  {
    type: "PG",
    category: "Bilangan",
    question: "3. Harga sebuah sepatu Rp400.000,00. Toko memberikan diskon 20%, kemudian memberikan diskon tambahan 10% dari harga setelah diskon pertama. Harga akhir sepatu tersebut adalah ....",
    options: ["Rp280.000,00", "Rp288.000,00", "Rp300.000,00", "Rp320.000,00"],
    answer: 1,
    explanation: "Setelah diskon 20%, harga menjadi 80% × Rp400.000 = Rp320.000. Diskon berikutnya 10% × Rp320.000 = Rp32.000. Harga akhir = Rp320.000 − Rp32.000 = Rp288.000."
  },
  {
    type: "PG",
    category: "Bilangan",
    question: "4. Hasil dari 5⁻² + 2⁻¹ adalah ....",
    options: ["1/25", "1/10", "27/50", "3/5"],
    answer: 2,
    explanation: "5⁻² = 1/25 dan 2⁻¹ = 1/2. Jumlahnya = 1/25 + 1/2 = 2/50 + 25/50 = 27/50."
  },
  {
    type: "PG",
    category: "Geometri",
    question: "5. Sebuah denah dibuat dengan skala 1 : 250. Jika panjang sebuah ruangan pada denah adalah 8 cm, panjang sebenarnya ruangan tersebut adalah ....",
    options: ["10 m", "15 m", "20 m", "25 m"],
    answer: 2,
    explanation: "Panjang sebenarnya = 8 × 250 = 2.000 cm = 20 m."
  },
  {
    type: "PG",
    category: "Aljabar",
    question: "6. Sebuah persegi panjang memiliki panjang (3x + 2) cm dan lebar (x − 1) cm. Bentuk aljabar yang menyatakan keliling persegi panjang tersebut adalah ....",
    options: ["8x + 2", "8x + 4", "6x + 2", "6x + 4"],
    answer: 0,
    explanation: "Keliling = 2(p + l) = 2[(3x + 2) + (x − 1)] = 2(4x + 1) = 8x + 2. Jadi jawabannya pilihan A."
  },
  {
    type: "PG",
    category: "Aljabar",
    question: "7. Di sebuah pertunjukan terjual 40 tiket yang terdiri atas tiket dewasa dan anak-anak. Harga tiket dewasa Rp25.000,00 dan tiket anak-anak Rp15.000,00. Jika total pendapatan Rp760.000,00, banyak tiket dewasa yang terjual adalah ....",
    options: ["16 tiket", "18 tiket", "20 tiket", "22 tiket"],
    answer: 0,
    explanation: "Misalkan tiket dewasa = x dan anak-anak = y. Diperoleh x + y = 40 dan 25.000x + 15.000y = 760.000. Substitusi y = 40 − x: 25x + 15(40 − x) = 760, sehingga 10x = 160 dan x = 16. Jadi 16 tiket dewasa."
  },
  {
    type: "PG",
    category: "Aljabar",
    question: "8. Diketahui fungsi f(x) = 3x − 5. Jika f(a) = 16, nilai a adalah ....",
    options: ["5", "6", "7", "8"],
    answer: 2,
    explanation: "3a − 5 = 16, sehingga 3a = 21 dan a = 7."
  },
  {
    type: "PG",
    category: "Aljabar",
    question: "9. Perhatikan pola bilangan berikut: 2, 6, 12, 20, 30, .... Suku berikutnya adalah ....",
    options: ["36", "40", "42", "44"],
    answer: 2,
    explanation: "Selisih antarsuku adalah 4, 6, 8, dan 10. Selisih berikutnya 12, sehingga suku selanjutnya = 30 + 12 = 42."
  },
  {
    type: "PG",
    category: "Aljabar",
    question: "10. Himpunan penyelesaian dari pertidaksamaan 3(2x − 1) ≤ 15 adalah ....",
    options: ["x ≤ 2", "x ≤ 3", "x ≥ 2", "x ≥ 3"],
    answer: 1,
    explanation: "3(2x − 1) ≤ 15. Maka 6x − 3 ≤ 15, 6x ≤ 18, sehingga x ≤ 3."
  },
  {
    type: "PG",
    category: "Geometri",
    question: "11. Sebuah tangga panjangnya 10 m disandarkan pada dinding. Ujung atas tangga mencapai ketinggian 8 m dari tanah. Jarak kaki tangga ke dinding adalah ....",
    options: ["4 m", "5 m", "6 m", "7 m"],
    answer: 2,
    explanation: "Dengan Teorema Pythagoras, jarak kaki tangga = √(10² − 8²) = √(100 − 64) = √36 = 6 m."
  },
  {
    type: "PG",
    category: "Geometri",
    question: "12. Sebuah taman berbentuk lingkaran memiliki diameter 28 m. Jika π = 22/7, panjang pagar yang diperlukan untuk mengelilingi taman adalah ....",
    options: ["44 m", "66 m", "88 m", "96 m"],
    answer: 2,
    explanation: "Keliling lingkaran = π × d = 22/7 × 28 = 88 m."
  },
  {
    type: "PG",
    category: "Geometri",
    question: "13. Sebuah kubus memiliki panjang rusuk 6 cm. Luas seluruh permukaan kubus tersebut adalah ....",
    options: ["144 cm²", "180 cm²", "216 cm²", "256 cm²"],
    answer: 2,
    explanation: "Luas permukaan kubus = 6 × s² = 6 × 6² = 6 × 36 = 216 cm²."
  },
  {
    type: "PG",
    category: "Geometri",
    question: "14. Titik A(−2, 3) ditranslasikan oleh T = (4, −5). Koordinat bayangan titik A adalah ....",
    options: ["(2, −2)", "(2, 8)", "(−6, −2)", "(−6, 8)"],
    answer: 0,
    explanation: "Koordinat bayangan = (−2 + 4, 3 − 5) = (2, −2)."
  },
  {
    type: "PG",
    category: "Statistika",
    question: "15. Nilai ulangan lima siswa adalah 70, 75, 80, 85, dan 90. Jika nilai seorang siswa ditambahkan sehingga rata-rata keenam siswa menjadi 82, nilai siswa yang ditambahkan adalah ....",
    options: ["88", "90", "92", "95"],
    answer: 2,
    explanation: "Jumlah lima nilai = 400. Jumlah enam nilai yang diperlukan = 6 × 82 = 492. Nilai tambahan = 492 − 400 = 92."
  },

  // BAGIAN B - KATEGORI BENAR/SALAH (16-22)

  {
    type: "CATEGORY",
    category: "Bilangan",
    question: "16. Sebuah toko menjual barang dengan harga awal Rp200.000,00. Perhatikan pernyataan berikut mengenai perubahan harga.",
    statements: [
      { text: "Jika harga naik 15%, harga menjadi Rp230.000,00.", answer: true },
      { text: "Jika harga turun 25%, harga menjadi Rp150.000,00.", answer: true },
      { text: "Kenaikan 10% kemudian penurunan 10% menghasilkan harga kembali seperti semula.", answer: false }
    ],
    explanation: "Kenaikan 15% menghasilkan Rp230.000. Penurunan 25% menghasilkan Rp150.000. Kenaikan 10% lalu penurunan 10% menghasilkan Rp198.000, bukan Rp200.000."
  },
  {
    type: "CATEGORY",
    category: "Bilangan",
    question: "17. Perhatikan beberapa pernyataan tentang bentuk akar.",
    statements: [
      { text: "√49 = 7.", answer: true },
      { text: "√12 dapat disederhanakan menjadi 2√3.", answer: true },
      { text: "√5 + √5 = √10.", answer: false },
      { text: "3√2 × 2√2 = 12.", answer: true }
    ],
    explanation: "√49 = 7. √12 = √(4 × 3) = 2√3. √5 + √5 = 2√5, bukan √10. Sementara 3√2 × 2√2 = 6 × 2 = 12."
  },
  {
    type: "CATEGORY",
    category: "Aljabar",
    question: "18. Diketahui persamaan garis y = 2x − 4. Tentukan benar atau salah pernyataan berikut.",
    statements: [
      { text: "Gradien garis tersebut adalah 2.", answer: true },
      { text: "Garis memotong sumbu-Y di titik (0, −4).", answer: true },
      { text: "Titik (3, 2) terletak pada garis tersebut.", answer: true },
      { text: "Garis tersebut sejajar dengan garis y = 2x + 5.", answer: true }
    ],
    explanation: "Gradien adalah koefisien x, yaitu 2. Titik potong sumbu-Y adalah (0, −4). Untuk x = 3, y = 6 − 4 = 2. Kedua garis memiliki gradien sama, yaitu 2, sehingga sejajar."
  },
  {
    type: "CATEGORY",
    category: "Aljabar",
    question: "19. Perhatikan pernyataan tentang persamaan kuadrat x² − 5x + 6 = 0.",
    statements: [
      { text: "Persamaan tersebut memiliki akar 2 dan 3.", answer: true },
      { text: "Jumlah kedua akar adalah 5.", answer: true },
      { text: "Hasil kali kedua akar adalah 6.", answer: true },
      { text: "Grafik fungsi y = x² − 5x + 6 terbuka ke bawah.", answer: false }
    ],
    explanation: "Faktorisasi persamaan adalah (x − 2)(x − 3) = 0, sehingga akarnya 2 dan 3. Jumlah akar 5 dan hasil kali 6. Karena koefisien x² positif, parabola terbuka ke atas."
  },
  {
    type: "CATEGORY",
    category: "Geometri",
    question: "20. Sebuah bangun datar memiliki dua pasang sisi berhadapan sejajar dan sama panjang. Perhatikan pernyataan berikut tentang sifat jajar genjang.",
    statements: [
      { text: "Sudut-sudut yang berhadapan sama besar.", answer: true },
      { text: "Diagonalnya selalu sama panjang.", answer: false },
      { text: "Diagonalnya saling membagi dua sama panjang.", answer: true },
      { text: "Jumlah dua sudut yang berdekatan adalah 180°.", answer: true }
    ],
    explanation: "Pada jajar genjang, sudut berhadapan sama besar, diagonal saling membagi dua, dan sudut berdekatan berjumlah 180°. Diagonal tidak selalu sama panjang."
  },
  {
    type: "CATEGORY",
    category: "Statistika",
    question: "21. Data banyak buku yang dibaca oleh enam siswa selama satu bulan adalah 2, 3, 3, 4, 5, dan 7. Tentukan benar atau salah pernyataan berikut.",
    statements: [
      { text: "Median data adalah 3,5.", answer: true },
      { text: "Modus data adalah 3.", answer: true },
      { text: "Rata-rata data adalah 4.", answer: true },
      { text: "Jangkauan data adalah 6.", answer: false }
    ],
    explanation: "Median = (3 + 4)/2 = 3,5. Modus = 3. Rata-rata = 24/6 = 4. Jangkauan = 7 − 2 = 5, bukan 6."
  },
  {
    type: "CATEGORY",
    category: "Peluang",
    question: "22. Sebuah kantong berisi 4 bola merah, 3 bola hijau, dan 5 bola putih. Satu bola diambil secara acak. Tentukan benar atau salah pernyataan berikut.",
    statements: [
      { text: "Peluang mengambil bola merah adalah 1/3.", answer: true },
      { text: "Peluang mengambil bola hijau adalah 1/4.", answer: true },
      { text: "Peluang mengambil bola putih adalah 5/12.", answer: true },
      { text: "Peluang mengambil bola selain putih adalah 7/12.", answer: true }
    ],
    explanation: "Jumlah bola = 12. Peluang merah = 4/12 = 1/3, hijau = 3/12 = 1/4, putih = 5/12, dan selain putih = 7/12."
  },

  // BAGIAN C - PILIHAN GANDA KOMPLEKS (23-30)

  {
    type: "MCMA",
    category: "Bilangan",
    question: "23. Sebuah toko mencatat jumlah penjualan selama empat hari. Senin terjual 24 barang, Selasa 30 barang, Rabu 36 barang, dan Kamis 42 barang. Pilih semua pernyataan yang benar.",
    options: [
      "Jumlah penjualan selama empat hari adalah 132 barang.",
      "Rata-rata penjualan per hari adalah 33 barang.",
      "Penjualan hari Kamis 75% lebih banyak daripada hari Senin.",
      "Jika pola kenaikan tetap, penjualan hari Jumat adalah 48 barang."
    ],
    answer: [0, 1, 2, 3],
    explanation: "Jumlah = 24 + 30 + 36 + 42 = 132. Rata-rata = 132/4 = 33. Kenaikan dari 24 ke 42 adalah 18/24 × 100% = 75%. Pola bertambah 6, sehingga Jumat diperkirakan 48 barang."
  },
  {
    type: "MCMA",
    category: "Aljabar",
    question: "24. Diketahui sistem persamaan 2x + y = 11 dan x − y = 1. Pilih semua pernyataan yang benar.",
    options: [
      "Nilai x adalah 4.",
      "Nilai y adalah 3.",
      "Jumlah x dan y adalah 7.",
      "Nilai 2x − y adalah 5."
    ],
    answer: [0, 1, 2, 3],
    explanation: "Dari x − y = 1 diperoleh y = x − 1. Substitusi ke persamaan pertama: 2x + x − 1 = 11, sehingga x = 4 dan y = 3. Jumlahnya 7. Nilai 2x − y = 8 − 3 = 5. Semua pernyataan benar."
  },
  {
    type: "MCMA",
    category: "Aljabar",
    question: "25. Sebuah fungsi dinyatakan dengan f(x) = x² − 4x + 3. Pilih semua pernyataan yang benar.",
    options: [
      "f(0) = 3.",
      "f(1) = 0.",
      "Grafik memotong sumbu-X di x = 1 dan x = 3.",
      "Nilai minimum fungsi adalah −1."
    ],
    answer: [0, 1, 2, 3],
    explanation: "f(0) = 3 dan f(1) = 0. Faktorisasi x² − 4x + 3 = (x − 1)(x − 3), sehingga titik potong sumbu-X pada x = 1 dan x = 3. Titik puncak berada di x = 2 dan f(2) = 4 − 8 + 3 = −1."
  },
  {
    type: "MCMA",
    category: "Geometri",
    question: "26. Sebuah segitiga memiliki panjang sisi 9 cm, 12 cm, dan 15 cm. Pilih semua pernyataan yang benar.",
    options: [
      "Segitiga tersebut merupakan segitiga siku-siku.",
      "Luas segitiga tersebut adalah 54 cm².",
      "Keliling segitiga tersebut adalah 36 cm.",
      "Jari-jari lingkaran luar segitiga tersebut adalah 7,5 cm."
    ],
    answer: [0, 1, 2, 3],
    explanation: "Karena 9² + 12² = 81 + 144 = 225 = 15², segitiga siku-siku. Luas = 1/2 × 9 × 12 = 54 cm². Keliling = 9 + 12 + 15 = 36 cm. Jari-jari lingkaran luar segitiga siku-siku adalah setengah hipotenusa, yaitu 7,5 cm."
  },
  {
    type: "MCMA",
    category: "Geometri",
    question: "27. Sebuah tabung memiliki jari-jari 7 cm dan tinggi 10 cm. Gunakan π = 22/7. Pilih semua pernyataan yang benar.",
    options: [
      "Diameter tabung adalah 14 cm.",
      "Luas alas tabung adalah 154 cm².",
      "Volume tabung adalah 1.540 cm³.",
      "Luas selimut tabung adalah 440 cm²."
    ],
    answer: [0, 1, 2, 3],
    explanation: "Diameter = 2 × 7 = 14 cm. Luas alas = 22/7 × 7² = 154 cm². Volume = 154 × 10 = 1.540 cm³. Luas selimut = 2 × 22/7 × 7 × 10 = 440 cm²."
  },
  {
    type: "MCMA",
    category: "Geometri",
    question: "28. Titik P(3, −2) dicerminkan terhadap beberapa garis atau sumbu. Pilih semua pernyataan yang benar.",
    options: [
      "Bayangan terhadap sumbu-X adalah (3, 2).",
      "Bayangan terhadap sumbu-Y adalah (−3, −2).",
      "Bayangan terhadap titik asal adalah (−3, 2).",
      "Bayangan terhadap garis y = x adalah (−2, 3)."
    ],
    answer: [0, 1, 2, 3],
    explanation: "Pencerminan terhadap sumbu-X mengubah tanda y. Terhadap sumbu-Y mengubah tanda x. Terhadap titik asal mengubah kedua tanda. Terhadap garis y = x, koordinat ditukar menjadi (−2, 3). Semua pernyataan benar."
  },
  {
    type: "MCMA",
    category: "Statistika",
    question: "29. Data waktu belajar (dalam jam) tujuh siswa adalah 1, 2, 2, 3, 3, 3, dan 7. Pilih semua pernyataan yang benar.",
    options: [
      "Median data adalah 3 jam.",
      "Modus data adalah 3 jam.",
      "Rata-rata data adalah 3 jam.",
      "Jangkauan data adalah 6 jam."
    ],
    answer: [0, 1, 2, 3],
    explanation: "Data sudah urut. Nilai tengah adalah data keempat, yaitu 3. Nilai yang paling sering muncul adalah 3. Jumlah data = 21, sehingga rata-rata = 21/7 = 3. Jangkauan = 7 − 1 = 6. Semua pernyataan benar."
  },
  {
    type: "MCMA",
    category: "Peluang",
    question: "30. Dua buah dadu bersisi enam dilempar bersamaan satu kali. Pilih semua pernyataan yang benar.",
    options: [
      "Banyak seluruh anggota ruang sampel adalah 36.",
      "Peluang jumlah kedua mata dadu sama dengan 8 adalah 5/36.",
      "Peluang muncul dua angka yang sama adalah 1/6.",
      "Peluang jumlah kedua mata dadu kurang dari 4 adalah 1/12."
    ],
    answer: [0, 1, 2, 3],
    explanation: "Ruang sampel = 6 × 6 = 36. Jumlah 8 memiliki lima pasangan, sehingga peluangnya 5/36. Pasangan angka sama ada 6, sehingga peluangnya 6/36 = 1/6. Jumlah kurang dari 4 adalah 2 atau 3, dengan tiga pasangan, sehingga peluangnya 3/36 = 1/12. Semua pernyataan benar."
  }
];
