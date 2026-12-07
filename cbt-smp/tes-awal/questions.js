

window.questions = [
  // ==========================================
  // BAGIAN A — PILIHAN GANDA (1–15)
  // ==========================================
  {
    type: "PG",
    question: "1. Sebuah toko menjual tas dengan harga Rp450.000. Pada bulan promosi, toko memberikan diskon 20%. Setelah diskon, pembeli dikenai pajak 11% dari harga setelah diskon. Berapa jumlah yang harus dibayar pembeli?",
    options: [
      "Rp360.000",
      "Rp385.000",
      "Rp399.600",
      "Rp405.000"
    ],
    answer: 2,
    explanation: "Diskon = 20% × Rp450.000 = Rp90.000. Harga setelah diskon = Rp360.000. Pajak = 11% × Rp360.000 = Rp39.600. Total pembayaran = Rp399.600."
  },
  {
    type: "PG",
    question: "2. Suatu bilangan bulat positif lebih dari 20. Jika dibagi 5 bersisa 2 dan dibagi 3 bersisa 1, bilangan terkecil yang memenuhi kedua kondisi tersebut adalah ....",
    options: ["22", "26", "32", "37"],
    answer: 0,
    explanation: "Bilangan yang bersisa 2 ketika dibagi 5 adalah 22, 27, 32, 37, dan seterusnya. Dari bilangan tersebut, 22 jika dibagi 3 bersisa 1. Jadi jawabannya 22."
  },
  {
    type: "PG",
    question: "3. Perbandingan uang Andi dan Budi mula-mula adalah 3 : 5. Setelah Andi menerima tambahan uang Rp20.000 dan Budi menggunakan Rp10.000, jumlah uang mereka menjadi sama. Jumlah uang mereka mula-mula adalah ....",
    options: [
      "Rp70.000",
      "Rp80.000",
      "Rp90.000",
      "Rp120.000"
    ],
    answer: 3,
    explanation: "Misalkan uang Andi = 3x dan Budi = 5x. Setelah perubahan: 3x + 20.000 = 5x − 10.000. Maka 2x = 30.000, sehingga x = 15.000. Jumlah awal = 8x = Rp120.000."
  },
  {
    type: "PG",
    question: "4. Di sebuah toko, harga 2 buku dan 3 pensil adalah Rp19.000. Sementara itu, harga 3 buku dan 2 pensil adalah Rp21.000. Jika harga satu buku dan satu pensil dijumlahkan, hasilnya adalah ....",
    options: [
      "Rp7.000",
      "Rp8.000",
      "Rp9.000",
      "Rp10.000"
    ],
    answer: 1,
    explanation: "Misalkan harga buku b dan pensil p. Diketahui 2b + 3p = 19.000 dan 3b + 2p = 21.000. Jumlah kedua persamaan menghasilkan 5b + 5p = 40.000. Jadi b + p = Rp8.000."
  },
  {
    type: "PG",
    question: "5. Sebuah taman berbentuk persegi panjang memiliki keliling 54 meter. Panjang taman 3 meter lebih dari dua kali lebarnya. Luas taman tersebut adalah ....",
    options: [
      "144 m²",
      "152 m²",
      "160 m²",
      "168 m²"
    ],
    answer: 1,
    explanation: "Misalkan lebar = x dan panjang = 2x + 3. Karena keliling 54, maka panjang + lebar = 27. Jadi 2x + 3 + x = 27, sehingga x = 8 dan panjang = 19. Luas = 8 × 19 = 152 m²."
  },
  {
    type: "PG",
    question: "6. Perhatikan barisan bilangan berikut: 3, 7, 15, 31, 63, .... Pola bilangan tersebut adalah setiap suku dikalikan 2 kemudian ditambah 1. Suku berikutnya adalah ....",
    options: ["95", "111", "127", "129"],
    answer: 2,
    explanation: "Setiap suku dikalikan 2 lalu ditambah 1. Jadi 63 × 2 + 1 = 127."
  },
  {
    type: "PG",
    question: "7. Sebuah taksi menetapkan tarif awal Rp8.000 dan tarif perjalanan Rp4.500 untuk setiap kilometer. Jika total biaya perjalanan Rp53.000, jarak yang ditempuh taksi adalah ....",
    options: ["8 km", "9 km", "10 km", "11 km"],
    answer: 2,
    explanation: "Biaya perjalanan = Rp53.000 − Rp8.000 = Rp45.000. Jarak = Rp45.000 ÷ Rp4.500 = 10 km."
  },
  {
    type: "PG",
    question: "8. Pada sebuah peta, jarak dua kota adalah 8 cm. Jarak sebenarnya kedua kota tersebut adalah 24 km. Jika jarak pada peta antara kota A dan kota B adalah 5 cm, jarak sebenarnya kedua kota tersebut adalah ....",
    image: "q08_skala.svg",
    options: ["12 km", "15 km", "18 km", "20 km"],
    answer: 1,
    explanation: "Skala peta menunjukkan 8 cm mewakili 24 km. Jadi 1 cm mewakili 3 km. Untuk jarak 5 cm, jarak sebenarnya = 5 × 3 = 15 km."
  },
 
{
  type: "PG",
  question: "9. Sebuah tangga sepanjang 13 meter disandarkan pada dinding. Kaki tangga berada 5 meter dari dinding. Tinggi ujung tangga dari permukaan tanah adalah ....",
  image: "q09_tangga.svg",
  options: [
    "8 meter",
    "9 meter",
    "10 meter",
    "12 meter"
  ],
  answer: 3,
  explanation: "Dengan Teorema Pythagoras, tinggi² = 13² − 5² = 169 − 25 = 144. Tinggi = √144 = 12 meter."
},
  
  {
    type: "PG",
    question: "10. Sebuah tabung memiliki jari-jari 7 cm dan tinggi 20 cm. Tabung tersebut terisi air sebanyak 75% dari kapasitas penuh. Jika π = 22/7, volume air di dalam tabung adalah ....",
    image: "q10_tabung.svg",
    options: [
      "1.540 cm³",
      "2.310 cm³",
      "2.640 cm³",
      "3.080 cm³"
    ],
    answer: 1,
    explanation: "Volume tabung = π × r² × t = 22/7 × 7 × 7 × 20 = 3.080 cm³. Volume air = 75% × 3.080 = 2.310 cm³."
  },
  {
    type: "PG",
    question: "11. Titik P memiliki koordinat (−3, 5). Titik tersebut dicerminkan terhadap sumbu Y, kemudian ditranslasikan oleh (2, −4). Koordinat bayangan akhirnya adalah ....",
    image: "q11_transformasi.svg",
    options: ["(−5, 1)", "(−1, 1)", "(5, 1)", "(5, −1)"],
    answer: 2,
    explanation: "Pencerminan terhadap sumbu Y mengubah (−3, 5) menjadi (3, 5). Kemudian ditranslasikan (2, −4): (3 + 2, 5 − 4) = (5, 1)."
  },
  {
    type: "PG",
    question: "12. Rata-rata nilai matematika 8 siswa adalah 76. Setelah nilai seorang siswa ditambahkan, rata-rata 9 siswa menjadi 78. Nilai siswa yang baru ditambahkan adalah ....",
    options: ["88", "90", "92", "94"],
    answer: 3,
    explanation: "Jumlah nilai 8 siswa = 8 × 76 = 608. Jumlah nilai 9 siswa = 9 × 78 = 702. Nilai siswa baru = 702 − 608 = 94."
  },
  {
    type: "PG",
    question: "13. Dua keping uang logam dilempar secara bersamaan satu kali. Peluang muncul tepat satu sisi gambar adalah ....",
    options: ["1/4", "1/3", "1/2", "3/4"],
    answer: 2,
    explanation: "Ruang sampel: GG, GA, AG, AA. Kejadian tepat satu gambar adalah GA dan AG. Peluang = 2/4 = 1/2."
  },
  {
    type: "PG",
    question: "14. Sebuah pekerjaan dapat diselesaikan oleh 15 pekerja dalam 24 hari. Setelah bekerja selama 8 hari, sebanyak 5 pekerja berhenti. Jika kemampuan setiap pekerja sama dan tidak ada perubahan produktivitas, total waktu yang dibutuhkan untuk menyelesaikan pekerjaan adalah ....",
    options: ["28 hari", "30 hari", "32 hari", "34 hari"],
    answer: 2,
    explanation: "Total pekerjaan = 15 × 24 = 360 hari-orang. Pekerjaan 8 hari pertama = 15 × 8 = 120 hari-orang. Sisa pekerjaan = 240 hari-orang. Dengan 10 pekerja, waktu tambahan = 240 ÷ 10 = 24 hari. Total waktu = 8 + 24 = 32 hari."
  },
  {
    type: "PG",
    question: "15. Sebuah lahan berbentuk persegi panjang memiliki keliling 48 meter. Agar luas lahan maksimum, ukuran panjang dan lebarnya harus ....",
    image: "q15_taman.svg",
    options: [
      "14 m dan 10 m",
      "15 m dan 9 m",
      "12 m dan 12 m",
      "16 m dan 8 m"
    ],
    answer: 2,
    explanation: "Untuk keliling tetap, luas persegi panjang maksimum terjadi ketika panjang sama dengan lebar. Keliling 48 m berarti sisi = 48 ÷ 4 = 12 m. Luas maksimum = 12 × 12 = 144 m²."
  },

  // ==========================================
  // BAGIAN B — KATEGORI BENAR / SALAH (16–22)
  // ==========================================
  {
    type: "CATEGORY",
    question: "16. Perhatikan pernyataan berikut tentang bilangan dan persentase.",
    statements: [
      { text: "Nilai 3/5 sama dengan 0,6.", answer: true },
      { text: "Bilangan desimal 0,35 sama dengan pecahan 1/3.", answer: false },
      { text: "15% dari 200 adalah 30.", answer: true }
    ],
    explanation: "3/5 = 0,6. Sementara 0,35 = 35/100 = 7/20, bukan 1/3. Kemudian 15% × 200 = 30."
  },
  {
    type: "CATEGORY",
    question: "17. Diketahui beberapa persamaan linear satu variabel. Tentukan kebenaran setiap pernyataan berikut.",
    statements: [
      { text: "Jika 3x + 2 = 14, maka x = 4.", answer: true },
      { text: "Jika 2(x − 3) = 10, maka x = 8.", answer: true },
      { text: "Jika x/3 + 2 = 5, maka x = 12.", answer: false }
    ],
    explanation: "Pernyataan pertama dan kedua benar. Pada persamaan ketiga, x/3 = 3 sehingga x = 9, bukan 12."
  },
  {
    type: "CATEGORY",
    question: "18. Perhatikan barisan bilangan 2, 6, 12, 20, 30, .... Tentukan kebenaran pernyataan berikut.",
    statements: [
      { text: "Selisih dua suku berurutan bertambah 2.", answer: true },
      { text: "Suku keenam adalah 42.", answer: true },
      { text: "Suku kesepuluh adalah 100.", answer: false }
    ],
    explanation: "Pola suku ke-n adalah n(n + 1). Suku keenam = 6 × 7 = 42. Suku kesepuluh = 10 × 11 = 110."
  },
  {
    type: "CATEGORY",
    question: "19. Sebuah segitiga memiliki panjang sisi 7 cm, 24 cm, dan 25 cm. Tentukan kebenaran pernyataan berikut.",
    statements: [
      { text: "Segitiga tersebut merupakan segitiga siku-siku.", answer: true },
      { text: "Keliling segitiga adalah 56 cm.", answer: true },
      { text: "Luas segitiga adalah 84 cm².", answer: true }
    ],
    explanation: "7² + 24² = 49 + 576 = 625 = 25². Jadi segitiga siku-siku. Keliling = 7 + 24 + 25 = 56 cm. Luas = 1/2 × 7 × 24 = 84 cm²."
  },
  {
    type: "CATEGORY",
    question: "20. Diberikan data nilai: 4, 5, 5, 6, 10. Tentukan kebenaran pernyataan berikut.",
    statements: [
      { text: "Rata-rata data adalah 6.", answer: true },
      { text: "Median data adalah 5.", answer: true },
      { text: "Jangkauan data adalah 5.", answer: false }
    ],
    explanation: "Rata-rata = 30/5 = 6. Median adalah nilai tengah yaitu 5. Jangkauan = 10 − 4 = 6, bukan 5."
  },
  {
    type: "CATEGORY",
    question: "21. Sebuah kantong berisi 3 bola merah, 2 bola biru, dan 1 bola hijau. Satu bola diambil secara acak. Tentukan kebenaran pernyataan berikut.",
    statements: [
      { text: "Peluang mengambil bola merah adalah 1/2.", answer: true },
      { text: "Peluang tidak mengambil bola biru adalah 2/3.", answer: true },
      { text: "Peluang mengambil bola hijau adalah 1/3.", answer: false }
    ],
    explanation: "Jumlah bola = 6. Peluang merah = 3/6 = 1/2. Peluang bukan biru = 4/6 = 2/3. Peluang hijau = 1/6, bukan 1/3."
  },
  {
    type: "CATEGORY",
    question: "22. Diketahui titik A(3, −2) pada bidang koordinat. Tentukan kebenaran pernyataan berikut.",
    statements: [
      { text: "Bayangan titik A terhadap sumbu X adalah (3, 2).", answer: true },
      { text: "Bayangan titik A terhadap sumbu Y adalah (−3, −2).", answer: true },
      { text: "Jika titik A ditranslasikan oleh (2, −1), bayangannya adalah (5, −3).", answer: true }
    ],
    explanation: "Pencerminan sumbu X mengubah tanda koordinat y. Pencerminan sumbu Y mengubah tanda koordinat x. Translasi (2, −1) menghasilkan (3 + 2, −2 − 1) = (5, −3)."
  },

  // ==========================================
  // BAGIAN C — PILIHAN GANDA KOMPLEKS (23–30)
  // ==========================================
  {
    type: "MCMA",
    question: "23. Sepasang sepatu memiliki harga awal Rp400.000 dan mendapat diskon 15%. Pilih semua pernyataan yang benar.",
    options: [
      "Besar potongan harga adalah Rp60.000.",
      "Harga setelah diskon adalah Rp340.000.",
      "Pembeli membayar 85% dari harga awal.",
      "Jika harga awal Rp500.000 dengan diskon sama, harga akhirnya Rp435.000."
    ],
    answer: [0, 1, 2],
    explanation: "Diskon 15% dari Rp400.000 adalah Rp60.000. Harga akhir Rp340.000 atau 85% dari harga awal. Untuk harga Rp500.000, harga setelah diskon adalah Rp425.000, bukan Rp435.000."
  },
  {
    type: "MCMA",
    question: "24. Diketahui persamaan 2x + 3y = 18, dengan x dan y bilangan cacah. Pilih semua pasangan bilangan yang memenuhi persamaan tersebut.",
    options: [
      "(0, 6)",
      "(3, 4)",
      "(6, 2)",
      "(9, 1)"
    ],
    answer: [0, 1, 2],
    explanation: "(0,6): 0 + 18 = 18. (3,4): 6 + 12 = 18. (6,2): 12 + 6 = 18. (9,1): 18 + 3 = 21, sehingga tidak memenuhi."
  },
  {
    type: "MCMA",
    question: "25. Sebuah segitiga siku-siku memiliki panjang kedua sisi tegaknya 9 cm dan 12 cm. Pilih semua pernyataan yang benar.",
    options: [
      "Panjang sisi miring adalah 15 cm.",
      "Keliling segitiga adalah 36 cm.",
      "Luas segitiga adalah 54 cm².",
      "Panjang sisi miring adalah 14 cm."
    ],
    answer: [0, 1, 2],
    explanation: "Sisi miring = √(9² + 12²) = √225 = 15 cm. Keliling = 9 + 12 + 15 = 36 cm. Luas = 1/2 × 9 × 12 = 54 cm²."
  },
  {
    type: "MCMA",
    question: "26. Sebuah kubus memiliki panjang rusuk 5 cm. Pilih semua pernyataan yang benar.",
    options: [
      "Volume kubus adalah 125 cm³.",
      "Luas permukaan kubus adalah 150 cm².",
      "Jumlah panjang seluruh rusuk kubus adalah 60 cm.",
      "Panjang diagonal sisi kubus adalah 10 cm."
    ],
    answer: [0, 1, 2],
    explanation: "Volume = 5³ = 125 cm³. Luas permukaan = 6 × 5² = 150 cm². Jumlah rusuk = 12 × 5 = 60 cm. Diagonal sisi = 5√2 cm, bukan 10 cm."
  },
  {
    type: "MCMA",
    question: "27. Diketahui fungsi f(x) = −2x + 5. Pilih semua pernyataan yang benar.",
    options: [
      "Nilai f(−2) adalah 9.",
      "Nilai f(0) adalah 5.",
      "Nilai f(3) adalah 1.",
      "Jika f(x) = 1, maka x = 2."
    ],
    answer: [0, 1, 3],
    explanation: "f(−2) = 4 + 5 = 9. f(0) = 5. f(3) = −6 + 5 = −1, bukan 1. Jika −2x + 5 = 1, maka x = 2."
  },
  {
    type: "MCMA",
    question: "28. Dua buah dadu dilempar secara bersamaan. Pilih semua pernyataan yang benar tentang peluang kejadian berikut.",
    image: "q28_dadu.svg",
    options: [
      "Peluang jumlah kedua mata dadu sama dengan 7 adalah 1/6.",
      "Peluang jumlah kedua mata dadu genap adalah 1/2.",
      "Peluang muncul dua mata dadu yang sama adalah 1/6.",
      "Peluang jumlah kedua mata dadu sama dengan 12 adalah 1/3."
    ],
    answer: [0, 1, 2],
    explanation: "Jumlah 7 memiliki 6 pasangan dari 36 kemungkinan, yaitu 1/6. Jumlah genap memiliki peluang 1/2. Pasangan kembar ada 6 dari 36, yaitu 1/6. Jumlah 12 hanya terjadi pada (6,6), sehingga peluangnya 1/36, bukan 1/3."
  },
  {
    type: "MCMA",
    question: "29. Diberikan data nilai: 70, 75, 75, 80, 85, 85, 85, 90. Pilih semua pernyataan yang benar.",
    options: [
      "Modus data adalah 85.",
      "Median data adalah 82,5.",
      "Rata-rata data adalah 80,625.",
      "Jangkauan data adalah 20."
    ],
    answer: [0, 1, 2, 3],
    explanation: "Modus adalah 85 karena paling sering muncul. Median = (80 + 85)/2 = 82,5. Rata-rata = 645/8 = 80,625. Jangkauan = 90 − 70 = 20."
  },
  {
    type: "MCMA",
    question: "30. Sebuah bus menempuh jarak 180 km dalam waktu 3 jam dengan kecepatan tetap. Pilih semua pernyataan yang benar.",
    options: [
      "Kecepatan rata-rata bus adalah 60 km/jam.",
      "Dalam 2 jam bus menempuh jarak 120 km.",
      "Dalam 5 jam bus menempuh jarak 300 km.",
      "Untuk menempuh jarak 420 km, bus membutuhkan waktu 6 jam."
    ],
    answer: [0, 1, 2],
    explanation: "Kecepatan = 180 ÷ 3 = 60 km/jam. Dalam 2 jam jarak = 120 km. Dalam 5 jam jarak = 300 km. Waktu untuk 420 km = 420 ÷ 60 = 7 jam, bukan 6 jam."
  }
];
