window.questions = [
  // SOAL 1–15: PILIHAN GANDA
  {
    type: "PG",
    question: "1. Hasil dari 3/4 - 2/5 adalah ....",
    options: ["7/20", "1/20", "5/20", "11/20"],
    answer: 0,
    explanation: "Samakan penyebut menjadi 20. Jadi 15/20 - 8/20 = 7/20."
  },
  {
    type: "PG",
    question: "2. Hasil dari 2^3 × 2^4 adalah ....",
    options: ["32", "64", "128", "256"],
    answer: 2,
    explanation: "Jika bilangan pokok sama, pangkat dijumlahkan. 2^3 × 2^4 = 2^7 = 128."
  },
  {
    type: "PG",
    question: "3. Sebuah barang berharga Rp240.000 mendapat potongan harga 15%. Besar potongannya adalah ....",
    options: ["Rp24.000", "Rp30.000", "Rp36.000", "Rp40.000"],
    answer: 2,
    explanation: "15% × 240.000 = 36.000."
  },
  {
    type: "PG",
    question: "4. Perbandingan jumlah siswa laki-laki dan perempuan adalah 2 : 3. Jika jumlah seluruh siswa 40 orang, banyak siswa laki-laki adalah ....",
    options: ["12 orang", "16 orang", "20 orang", "24 orang"],
    answer: 1,
    explanation: "Jumlah bagian = 2 + 3 = 5. Siswa laki-laki = 2/5 × 40 = 16 orang."
  },
  {
    type: "PG",
    question: "5. Sebuah pekerjaan dapat diselesaikan oleh 12 pekerja dalam 15 hari. Jika dikerjakan oleh 20 pekerja dengan kemampuan sama, pekerjaan selesai dalam ....",
    options: ["6 hari", "8 hari", "9 hari", "12 hari"],
    answer: 2,
    explanation: "Perbandingan berbalik nilai. 12 × 15 = 20 × x, sehingga x = 180/20 = 9 hari."
  },
  {
    type: "PG",
    question: "6. Sebuah peta menggunakan skala 1 : 250.000. Jika jarak pada peta 7,2 cm, jarak sebenarnya adalah ....",
    image: "q06_skala_peta.svg",
    options: ["12 km", "15 km", "18 km", "20 km"],
    answer: 2,
    explanation: "Jarak sebenarnya = 7,2 × 250.000 = 1.800.000 cm = 18 km."
  },
  {
    type: "PG",
    question: "7. Nilai x yang memenuhi persamaan 3x - 5 = 16 adalah ....",
    options: ["5", "6", "7", "8"],
    answer: 2,
    explanation: "3x - 5 = 16, maka 3x = 21 dan x = 7."
  },
  {
    type: "PG",
    question: "8. Diketahui barisan 4, 9, 14, 19, .... Suku ke-12 adalah ....",
    options: ["54", "59", "64", "69"],
    answer: 1,
    explanation: "Suku pertama 4 dan beda 5. U12 = 4 + 11 × 5 = 59."
  },
  {
    type: "PG",
    question: "9. Besar sudut sebuah segitiga berturut-turut adalah 2x, 3x, dan 4x. Besar sudut terbesar adalah ....",
    image: "q09_sudut_segitiga.svg",
    options: ["60 derajat", "70 derajat", "80 derajat", "90 derajat"],
    answer: 2,
    explanation: "2x + 3x + 4x = 180. Jadi x = 20 dan sudut terbesar = 4 × 20 = 80 derajat."
  },
  {
    type: "PG",
    question: "10. Sebuah lingkaran memiliki jari-jari 7 cm. Keliling lingkaran tersebut adalah .... (Gunakan pi = 22/7)",
    image: "q10_lingkaran.svg",
    options: ["22 cm", "44 cm", "88 cm", "154 cm"],
    answer: 1,
    explanation: "Keliling = 2 × pi × r = 2 × 22/7 × 7 = 44 cm."
  },
  {
    type: "PG",
    question: "11. Sebuah prisma memiliki alas berbentuk segitiga dengan panjang alas 8 cm dan tinggi 6 cm. Jika panjang prisma 10 cm, volumenya adalah ....",
    image: "q11_prisma_segitiga.svg",
    options: ["120 cm3", "180 cm3", "240 cm3", "480 cm3"],
    answer: 2,
    explanation: "Luas alas = 1/2 × 8 × 6 = 24 cm2. Volume = 24 × 10 = 240 cm3."
  },
  {
    type: "PG",
    question: "12. Rata-rata dari lima bilangan adalah 9. Empat bilangan tersebut adalah 6, 8, 9, dan 11. Bilangan kelima adalah ....",
    options: ["9", "10", "11", "12"],
    answer: 2,
    explanation: "Jumlah lima bilangan = 5 × 9 = 45. Jumlah empat bilangan = 34. Bilangan kelima = 45 - 34 = 11."
  },
  {
    type: "PG",
    question: "13. Sebuah dadu bersisi enam dilempar satu kali. Peluang muncul mata dadu kelipatan 3 adalah ....",
    options: ["1/6", "1/3", "1/2", "2/3"],
    answer: 1,
    explanation: "Kelipatan 3 adalah 3 dan 6. Peluang = 2/6 = 1/3."
  },
  {
    type: "PG",
    question: "14. Titik A(2, -3) ditranslasikan oleh (-4, 5). Koordinat bayangannya adalah ....",
    image: "q14_translasi.svg",
    options: ["(6, -8)", "(-2, 2)", "(2, 2)", "(-6, 8)"],
    answer: 1,
    explanation: "Koordinat bayangan = (2 - 4, -3 + 5) = (-2, 2)."
  },
  {
    type: "PG",
    question: "15. Nilai x yang memenuhi 2(x + 3) = 18 adalah ....",
    options: ["3", "5", "6", "9"],
    answer: 2,
    explanation: "2(x + 3) = 18, sehingga x + 3 = 9 dan x = 6."
  },

  // SOAL 16–22: BENAR / SALAH
  {
    type: "CATEGORY",
    question: "16. Perhatikan pernyataan tentang operasi bilangan bulat berikut.",
    statements: [
      { text: "-7 + 12 = 5", answer: true },
      { text: "(-3) × (-4) = -12", answer: false },
      { text: "-24 : 6 = -4", answer: true }
    ]
  },
  {
    type: "CATEGORY",
    question: "17. Perhatikan pernyataan tentang pecahan dan desimal berikut.",
    statements: [
      { text: "0,25 sama dengan 1/4", answer: true },
      { text: "2/5 sama dengan 0,4", answer: true },
      { text: "0,7 lebih kecil daripada 2/3", answer: false }
    ]
  },
  {
    type: "CATEGORY",
    question: "18. Sebuah peta menggunakan skala 1 : 100.000. Perhatikan pernyataan berikut.",
    statements: [
      { text: "1 cm pada peta mewakili 1 km sebenarnya", answer: true },
      { text: "Jarak 3,5 cm pada peta mewakili 3,5 km sebenarnya", answer: true },
      { text: "Jarak sebenarnya 8 km digambarkan sepanjang 6 cm pada peta", answer: false }
    ]
  },
  {
    type: "CATEGORY",
    question: "19. Diketahui fungsi f(x) = 3x - 2. Perhatikan pernyataan berikut.",
    statements: [
      { text: "f(2) = 4", answer: true },
      { text: "f(0) = -2", answer: true },
      { text: "Jika f(x) = 10, maka x = 4", answer: true }
    ]
  },
  {
    type: "CATEGORY",
    question: "20. Perhatikan pernyataan tentang segitiga berikut.",
    statements: [
      { text: "Segitiga dengan sisi 9 cm, 12 cm, dan 15 cm merupakan segitiga siku-siku", answer: true },
      { text: "Pada segitiga siku-siku tersebut, sisi miringnya adalah 12 cm", answer: false },
      { text: "Keliling segitiga tersebut adalah 36 cm", answer: true }
    ]
  },
  {
    type: "CATEGORY",
    question: "21. Diketahui data: 4, 6, 6, 8, 11. Perhatikan pernyataan berikut.",
    statements: [
      { text: "Rata-rata data adalah 7", answer: true },
      { text: "Median data adalah 6", answer: true },
      { text: "Jangkauan data adalah 7", answer: true }
    ]
  },
  {
    type: "CATEGORY",
    question: "22. Dalam sebuah kotak terdapat 2 bola merah, 3 bola biru, dan 5 bola hijau. Satu bola diambil secara acak. Perhatikan pernyataan berikut.",
    statements: [
      { text: "Peluang terambil bola biru adalah 3/10", answer: true },
      { text: "Peluang terambil bola bukan hijau adalah 1/2", answer: true },
      { text: "Peluang terambil bola merah adalah 1/5", answer: true }
    ]
  },

  // SOAL 23–30: PILIHAN GANDA KOMPLEKS
  {
    type: "MCMA",
    question: "23. Sebuah tas berharga Rp200.000 mendapat diskon 25%. Pilih semua pernyataan yang benar.",
    options: [
      "Besar diskon adalah Rp50.000",
      "Harga setelah diskon adalah Rp150.000",
      "Pembeli membayar 80% dari harga awal",
      "Pembeli menghemat 1/4 dari harga awal"
    ],
    answer: [0, 1, 3],
    explanation: "Diskon = 25% × 200.000 = 50.000. Harga akhir = 150.000 atau 75% harga awal."
  },
  {
    type: "MCMA",
    question: "24. Diketahui barisan aritmetika 7, 11, 15, 19, .... Pilih semua pernyataan yang benar.",
    options: [
      "Beda barisan adalah 4",
      "Suku ke-6 adalah 27",
      "Suku pertama adalah 7",
      "Suku ke-8 adalah 35"
    ],
    answer: [0, 1, 2, 3],
    explanation: "Beda = 4. U6 = 7 + 5 × 4 = 27 dan U8 = 7 + 7 × 4 = 35."
  },
  {
    type: "MCMA",
    question: "25. Sebuah persegi panjang memiliki panjang 12 cm dan lebar 5 cm. Pilih semua pernyataan yang benar.",
    options: [
      "Kelilingnya 34 cm",
      "Luasnya 60 cm2",
      "Diagonalnya 13 cm",
      "Lebarnya 7 cm"
    ],
    answer: [0, 1, 2],
    explanation: "Keliling = 2 × (12 + 5) = 34 cm. Luas = 12 × 5 = 60 cm2. Diagonal = akar(12^2 + 5^2) = 13 cm."
  },
  {
    type: "MCMA",
    question: "26. Diketahui persamaan 2x + y = 10. Pilih semua pasangan (x, y) yang memenuhi persamaan tersebut.",
    options: [
      "(0, 10)",
      "(2, 6)",
      "(4, 2)",
      "(5, 0)"
    ],
    answer: [0, 1, 2, 3],
    explanation: "Semua pasangan memenuhi persamaan: 0 + 10 = 10; 4 + 6 = 10; 8 + 2 = 10; dan 10 + 0 = 10."
  },
  {
    type: "MCMA",
    question: "27. Sebuah kubus memiliki panjang rusuk 4 cm. Pilih semua pernyataan yang benar.",
    image: "q27_kubus.svg",
    options: [
      "Volume kubus adalah 64 cm3",
      "Luas permukaan kubus adalah 96 cm2",
      "Jumlah panjang seluruh rusuk adalah 48 cm",
      "Diagonal bidangnya adalah 4√2 cm"
    ],
    answer: [0, 1, 2, 3],
    explanation: "Volume = 4^3 = 64 cm3. Luas permukaan = 6 × 4^2 = 96 cm2. Jumlah rusuk = 12 × 4 = 48 cm. Diagonal bidang = 4√2 cm."
  },
  {
    type: "MCMA",
    question: "28. Diketahui data 2, 4, 4, 6, 9. Pilih semua pernyataan yang benar.",
    options: [
      "Median data adalah 4",
      "Modus data adalah 4",
      "Jangkauan data adalah 7",
      "Rata-rata data adalah 5"
    ],
    answer: [0, 1, 2, 3],
    explanation: "Median = 4, modus = 4, jangkauan = 9 - 2 = 7, dan rata-rata = 25/5 = 5."
  },
  {
    type: "MCMA",
    question: "29. Dalam sebuah kotak terdapat 5 bola merah, 3 bola biru, dan 2 bola kuning. Satu bola diambil secara acak. Pilih semua pernyataan yang benar.",
    image: "q29_bola_peluang.svg",
    options: [
      "Peluang mengambil bola merah adalah 1/2",
      "Peluang mengambil bola biru adalah 3/10",
      "Peluang mengambil bola kuning adalah 1/5",
      "Peluang mengambil bola bukan kuning adalah 4/5"
    ],
    answer: [0, 1, 2, 3],
    explanation: "Jumlah bola = 10. Peluang merah = 5/10 = 1/2, biru = 3/10, kuning = 2/10 = 1/5, dan bukan kuning = 8/10 = 4/5."
  },
  {
    type: "MCMA",
    question: "30. Sebuah kendaraan menempuh jarak 180 km dalam waktu 3 jam dengan kecepatan tetap. Pilih semua pernyataan yang benar.",
    options: [
      "Kecepatannya 60 km/jam",
      "Dalam 4 jam kendaraan menempuh 240 km",
      "Dalam 5 jam kendaraan menempuh 300 km",
      "Untuk menempuh 360 km diperlukan waktu 5 jam"
    ],
    answer: [0, 1, 2],
    explanation: "Kecepatan = 180/3 = 60 km/jam. Dalam 4 jam jaraknya 240 km, dalam 5 jam 300 km, dan untuk 360 km diperlukan 6 jam."
  }
];
