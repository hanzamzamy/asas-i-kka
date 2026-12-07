#import "lib.typ": *
#show: setup.with(title: "Koding & KA Kelas 9 · Bahan belajar")

// ================= SAMPUL =================
#page(footer: none, margin: 0pt)[
  #block(width: 100%, height: 100%, fill: gradient.linear(c2.lighten(75%), c3.lighten(78%), angle: 60deg), inset: (x: 2.2cm, y: 2.4cm))[
    #v(1fr)
    #text(12pt, fill: muted, weight: "bold", tracking: 1pt)[ASAS I · KELAS 9 · TA 2026/2027]
    #v(0.4cm)
    #text(36pt, weight: "bold")[Koding &\ Kecerdasan Artifisial]
    #v(0.3cm)
    #text(15pt, fill: ink.lighten(20%))[Bahan belajar untuk persiapan ujian]
    #v(1.4cm)
    #let bab(c, judul, isi, meta) = (white, [
      #text(fill: c, weight: "bold", 14pt, judul) \
      #v(2pt) #isi \
      #v(4pt) #text(fill: muted, 9pt, meta)])
    #kartu(gutter: 14pt, inset: 14pt, radius: 8pt,
      bab(c2, "Bab 2", [Membuat Program \ yang Lebih Canggih], [PG no. 1–30 · esai no. 1–3]),
      bab(c3, "Bab 3", [Keamanan Siber \ di Era AI], [PG no. 31–45 · esai no. 4–5]))
    #v(1.6cm)
    #block(width: 100%, fill: white.transparentize(40%), radius: 8pt, inset: 14pt)[
      #set text(10pt)
      #grid(columns: (1fr, 1fr), gutter: 14pt,
        raw("poin = 65\nprint(60 < poin < 70)\n# True", lang: "python", block: false),
        align(right, text(fill: muted)[VHNRODK #h(4pt) → #h(4pt) *SEKOLAH* \ #text(9pt)[sandi Caesar, geser 3]]))]
    #v(1.3fr)
  ]
]

// ================= PENGANTAR =================
= Sebelum mulai

Setiap topik di sini pendek, kebanyakan cuma satu halaman. Lihat gambar atau tabelnya dulu, baru baca kodenya. Kalau ada potongan kode, coba tebak sendiri outputnya di kertas sebelum membaca penjelasan di sebelahnya. Cara ini lebih cepat nempel daripada hanya membaca.

Kisi-kisi ujian sudah dibagikan guru, jadi isi tiap nomor soal sudah bisa ditebak. Di samping judul topik ada keterangan kecil seperti #kisi(4), artinya materi itu dipakai di soal nomor 4.

#let chip(n, t, c) = box(fill: soft(c), stroke: 0.6pt + c.lighten(40%), radius: 4pt, inset: (x: 5pt, y: 3pt),
  text(8pt)[*#n* #t])
#block(fill: soft(c2).lighten(40%), radius: 6pt, inset: 10pt, width: 100%)[
  #text(fill: c2, weight: "bold")[Bab 2: 30 soal PG] \
  #for (k, v) in BANK.kisi.pairs().slice(0, 30) [#chip(k, v, c2) ]
]
#block(fill: soft(c3).lighten(40%), radius: 6pt, inset: 10pt, width: 100%)[
  #text(fill: c3, weight: "bold")[Bab 3: 15 soal PG] \
  #for (k, v) in BANK.kisi.pairs().slice(30) [#chip(k, v, c3) ]
]
#block(fill: soft(gold).lighten(30%), radius: 6pt, inset: 10pt, width: 100%)[
  #text(fill: gold.darken(20%), weight: "bold")[Esai: 5 soal] \
  #for (k, v) in BANK.esai.pairs() [#chip(k, v, gold) ]
]

Bab 2 mengisi dua pertiga soal PG. Yang paling banyak keluar adalah bug dan debugging (7 soal), greedy (6), list (6), dan percabangan (6). Kalau waktunya mepet, dahulukan materi itu.

Sebelum ujian, baca ringkasan di halaman terakhir dan kotak merah "Hati-hati" di setiap topik.

// ======================================================
= Bab 2: Membuat Program yang Lebih Canggih

Soal kode paling aman dikerjakan dengan berpura-pura jadi komputer. Baca kodenya dari atas, satu baris demi satu baris, dan catat isi setiap variabel di kertas coretan.

// ------------------------------------------------------
#topik("Perbandingan dan perbandingan berantai", 1)

Hasil perbandingan selalu `True` (benar) atau `False` (salah).

#table(columns: 7, align: center,
  [`==`], [`!=`], [`>`], [`<`], [`>=`], [`<=`], [hasil],
  [sama], [tidak sama], [lebih dari], [kurang dari], [lebih dari / sama], [kurang dari / sama], [True / False])

#dua[
  Di Python, perbandingan boleh disambung seperti di matematika:
  ```python
  poin = 65
  print(60 < poin < 70)   # True
  ```
  Baris itu sama dengan `60 < poin and poin < 70`. Hasilnya True hanya kalau kedua bagian benar.
][
  #align(center)[
    #box(width: 100%)[
      #grid(columns: (1fr,) * 5, align: center,
        text(fill: muted)[55], text(fill: warn, weight: "bold")[60 ○], text(fill: ok, weight: "bold")[65 ✓], text(fill: warn, weight: "bold")[○ 70], text(fill: muted)[75])
      #box(width: 100%, height: 10pt)[
        #place(dy: 2pt, box(width: 100%, height: 6pt, fill: rgb("#e5e7eb"), radius: 3pt))
        #place(dx: 30%, dy: 2pt, box(width: 40%, height: 6pt, fill: ok.lighten(40%)))
        #place(dx: 30% - 5pt, box(width: 10pt, height: 10pt, radius: 50%, fill: white, stroke: 1.5pt + warn))
        #place(dx: 70% - 5pt, box(width: 10pt, height: 10pt, radius: 50%, fill: white, stroke: 1.5pt + warn))]
      #text(9.5pt, fill: muted)[Bagian hijau menghasilkan True (61 sampai 69). Bulatan kosong berarti angka itu tidak ikut, karena tandanya `<`. Jadi 60 dan 70 menghasilkan False.]
    ]
  ]
]

#jebakan[
  `print(60 < 70 < 70)` hasilnya False, karena 70 tidak lebih kecil dari 70. Pilihan jawaban sering memasang angka seperti `65` sebagai pengecoh, padahal `print` yang isinya perbandingan selalu mencetak True atau False.
]

// ------------------------------------------------------
#topik("if, elif, else", 6, 22, 4)

#dua(cols: (1.1fr, 1fr))[
  ```python
  if skor >= 90:
      print("Emas")
  elif skor >= 75:
      print("Perak")
  elif skor >= 60:
      print("Perunggu")
  else:
      print("Coba lagi")
  ```
][
  #ide[Python memeriksa syaratnya dari atas ke bawah. Syarat pertama yang True langsung dijalankan, dan semua yang di bawahnya dilewati. `else` baru jalan kalau tidak ada satu pun yang True.]
]

Soal seperti "pesan Perak muncul jika ..." paling gampang dijawab dengan menggambar garis bilangan:

#block(width: 100%, inset: (y: 4pt))[
  #grid(columns: (1fr, 15%, 15%, 10%), align: center, gutter: 2pt,
    box(fill: rgb("#e5e7eb"), width: 100%, inset: 5pt)[Coba lagi \ #text(8pt)[skor < 60]],
    box(fill: rgb("#fcd9b6"), width: 100%, inset: 5pt)[Perunggu \ #text(8pt)[60–74]],
    box(fill: rgb("#e2e8f0"), width: 100%, inset: 5pt, stroke: 1.5pt + c2)[*Perak* \ #text(8pt)[75–89]],
    box(fill: rgb("#fde68a"), width: 100%, inset: 5pt)[Emas \ #text(8pt)[≥ 90]])
]
"Perak" muncul kalau skornya 75 sampai 89. Skor itu gagal di syarat `>= 90`, lalu lolos di `>= 75`.

=== Diskon bertingkat #kisi(22)
#dua[
  ```python
  if belanja > 500000:
      diskon = 0.20 * belanja
  elif belanja > 300000:
      diskon = 0.15 * belanja
  elif belanja > 100000:
      diskon = 0.10 * belanja
  else:
      diskon = 0
  total_bayar = belanja - diskon
  ```
][
  Misalnya belanjanya Rp180.000. Syarat pertama yang True adalah `> 100000`, jadi diskonnya `0.10 × 180.000 = 18.000`. Yang dibayar `180.000 − 18.000 = 162.000`.

  #text(9pt, fill: muted)[Hitung persen tanpa kalkulator: 10% tinggal buang satu nol. 15% itu 10% ditambah separuhnya. 20% itu 10% dikali dua.]
]

#table(columns: 4, align: (left, center, right, right),
  [Belanja], [Syarat yang True], [Diskon], [Total bayar],
  [Rp80.000], [else], [0], [80.000],
  [Rp180.000], [> 100.000 → 10%], [18.000], [162.000],
  [Rp400.000], [> 300.000 → 15%], [60.000], [340.000],
  [Rp600.000], [> 500.000 → 20%], [120.000], [480.000])

=== Kalau urutan syaratnya terbalik #kisi(4)
#dua[
  ```python
  if total > 200000:      # sudah True duluan
      diskon = 0.10 * total
  elif total > 400000:    # tidak pernah dicek
      diskon = 0.25 * total
  ```
][
  #jebakan[Belanja 450.000 cuma dapat 10%, padahal seharusnya 25%. Programnya tidak error, hanya hasilnya salah. Ini disebut logical error. Cara memperbaikinya, taruh syarat yang paling besar di paling atas.]
]

// ------------------------------------------------------
#topik("if di dalam if (nested if)", 2, 8)

#dua[
  ```python
  umur = 14
  if umur >= 17:
      print("Dewasa")
  else:
      if umur >= 12:
          print("Remaja")
      else:
          print("Anak")
  ```
  Jarak menjorok (indentasi) menunjukkan if itu ada di dalam bagian mana.
][
  #align(center)[
    #block(fill: soft(c2), radius: 5pt, inset: 6pt)[umur >= 17 ?]
    #grid(columns: 2, gutter: 18pt,
      [#text(fill: muted, 8pt)[True ↙] \ #block(fill: rgb("#e5e7eb"), radius: 5pt, inset: 6pt)[Dewasa]],
      [#text(fill: ok, 8pt)[↘ False (14)] \ #block(fill: soft(c2), radius: 5pt, inset: 6pt, stroke: 1pt + ok)[umur >= 12 ?]
       #grid(columns: 2, gutter: 8pt,
         [#text(fill: ok, 8pt)[True ✓] \ #block(fill: ok.lighten(70%), radius: 5pt, inset: 6pt)[*Remaja*]],
         [#text(fill: muted, 8pt)[False] \ #block(fill: rgb("#e5e7eb"), radius: 5pt, inset: 6pt)[Anak]])])
  ]
]
Ikuti jalurnya seperti membaca peta: jawab pertanyaan paling atas, belok, lalu jawab pertanyaan berikutnya. Variabel yang isinya True atau False bisa langsung dipakai sebagai syarat. `if sudah_latihan:` artinya "kalau sudah_latihan bernilai True".

// ------------------------------------------------------
#topik("List dan metodenya", 3, 5, 7, 9, 10, 23)

List adalah kumpulan data di dalam `[ ]` yang punya urutan, mirip antrean di kantin.

#table(columns: (auto, 1fr, auto), align: (left, left, left),
  [Kode], [Yang terjadi], [Hasil],
  [`buku.append("Kamus")`], [menambah di paling belakang], [#daftar("Novel", "Komik") ➜ #daftar("Novel", "Komik", text(fill: ok)[*Kamus*])],
  [`daftar.remove(7)`], [menghapus nilai 7, bukan posisi ke-7], [#box[#sel("4") #sel("7", coret: true) #sel("2")] ➜ #daftar("4", "2")],
  [`daftar.remove(6)`], [kalau nilainya kembar, yang hilang hanya yang pertama], [#box[#sel("6", coret: true) #sel("3") #sel("6") #sel("9")] ➜ #daftar("3", "6", "9")],
  [`skor.sort()`], [mengurutkan dari kecil ke besar (teks: A ke Z)], [#daftar("88", "45", "72") ➜ #daftar("45", "72", "88")],
  [`len(daftar)`], [menghitung banyaknya isi], [#daftar("a", "b", "c") ➜ 3])

=== Metode dan fungsi bawaan #kisi(5)
#dua[
  #block(fill: soft(c2), radius: 5pt, inset: 8pt, width: 100%)[
    *Metode* ditulis setelah titik, menempel pada list-nya. \
    `nilai.append(5)`, `nilai.remove(5)`, `nilai.sort()`]
][
  #block(fill: rgb("#f3f4f6"), radius: 5pt, inset: 8pt, width: 100%)[
    *Fungsi bawaan* berdiri sendiri, datanya ditaruh di dalam kurung. \
    `len(nilai)`, `print(nilai)`, `int("5")`, `input()`]
]

#jebakan[
  `remove(x)` menghapus nilai x, dan hanya yang pertama ketemu. Kalau ada beberapa metode berurutan, kerjakan satu per satu sesuai urutan barisnya. Teks di dalam list ditulis dengan petik, misalnya `['Dani', 'Fajar']`, jadi perhatikan juga urutan nama di pilihan jawaban.
]

// ------------------------------------------------------
#topik("Perulangan di dalam perulangan (nested loop)", 16)

#dua[
  ```python
  for i in range(2):
      for j in range(3):
          print("Halo")
  ```
  `range(3)` berisi 0, 1, 2, jadi tiga kali. Setiap kali loop luar berputar sekali, loop dalam jalan sampai habis.
][
  #align(center)[
    #table(columns: 4, align: center, inset: 5pt,
      [], [j=0], [j=1], [j=2],
      [i=0], [Halo], [Halo], [Halo],
      [i=1], [Halo], [Halo], [Halo])
    2 × 3 = *6 kali*
  ]
]
#dua[
  Bentuk lain, list yang isinya list:
  ```python
  kelas = [[1, 2], [3, 4, 5]]
  for baris in kelas:
      for x in baris:
          print(x)
  ```
][
  #v(1em)
  Loop luar mengambil satu baris, loop dalam mengambil angka di baris itu. Banyaknya cetakan sama dengan jumlah semua angka, yaitu 2 + 3 = *5*. Di sini jangan dikali, karena panjang barisnya tidak sama.
]

// ------------------------------------------------------
#topik("Fungsi: def, parameter, return", 29, 14)

#dua[
  ```python
  def hitung(a, b):
      return a * 2 + b

  print(hitung(3, 4))   # 10
  ```
][
  #align(center)[
    #langkah([`3, 4` \ #text(8pt)[masuk]], [`a=3, b=4` \ `3*2+4`], [`10` \ #text(8pt)[return]])
  ]
  #v(4pt)
  Bayangkan blender. Bahan yang dimasukkan adalah parameter, dan jus yang keluar adalah nilai return. Baris `def` hanya merakit blendernya. Blender baru bekerja ketika fungsinya dipanggil.
]

=== Soal gabungan fungsi, list, dan if #kisi(14)
#dua(cols: (1.15fr, 1fr))[
  ```python
  def cek_lomba(poin):
      if poin >= 80:
          return "lolos"
      else:
          return "gagal"
  peserta = [{"nama": "Rafi", "poin": 85},
             {"nama": "Nadia", "poin": 70}]
  lolos = []
  for p in peserta:
      hasil = cek_lomba(p["poin"])
      if hasil != "gagal":
          lolos.append(p["nama"])
  print(lolos)
  ```
][
  Soal seperti ini paling enak dikerjakan dengan tabel jejak:
  #jejak(([p\["nama"\]], [poin], [hasil], [lolos]),
    [Rafi], [85], [lolos], [\['Rafi'\]],
    [Nadia], [70], [gagal], [\['Rafi'\]])
  Outputnya `['Rafi']`.
  #v(4pt)
  #text(9pt)[`p["poin"]` mengambil nilai poin dari data peserta p. Tanda `!=` artinya tidak sama dengan.]
]

// ------------------------------------------------------
#topik("Greedy: kembalian dengan lembar paling sedikit", 12, 17, 18, 24, 27, 30)

#ide[Greedy artinya rakus. Di setiap langkah, ambil pilihan yang paling menguntungkan saat itu juga. Untuk uang kembalian, ambil pecahan terbesar yang masih muat, kurangi sisanya, lalu ulangi.]

#v(4pt)
Contohnya kembalian Rp165.000 dengan pecahan 100, 50, 20, 10, dan 5 ribu:
#table(columns: (auto, auto, auto, 1fr), align: (center, center, center, left),
  [Sisa], [Muat?], [Ambil], [Lembar],
  [165], [100 ✓], [100], [#tumpuk(100)],
  [65], [50 ✓], [50], [#tumpuk(100, 50)],
  [15], [20 ✗, 10 ✓], [10], [#tumpuk(100, 50, 10)],
  [5], [5 ✓], [5], [#tumpuk(100, 50, 10, 5) → *4 lembar*])

#dua[
  Di Python, caranya memakai `//` dan `%`:
  ```python
  kembalian = 130000
  pecahan = [100000, 50000, 20000, 10000, 5000]
  for p in pecahan:
      jumlah = kembalian // p
      if jumlah > 0:
          print(jumlah, "lembar", p)
      kembalian = kembalian % p
  ```
][
  #table(columns: 3, align: center,
    [Operasi], [Arti], [Contoh],
    [`//`], [hasil bagi, dibulatkan], [`130 // 100 = 1`],
    [`%`], [sisa bagi], [`130 % 100 = 30`])
  Untuk 130.000 outputnya: \
  `1 lembar 100000` \ `1 lembar 20000` \ `1 lembar 10000`
]

#jebakan[
  Kalau pecahannya diurutkan dari yang kecil, 5.000 diambil duluan dan menghabiskan semuanya. Kembalian 230.000 jadi 46 lembar. Itu sebabnya pecahan diurutkan dari yang besar.

  Kalau list-nya acak, misalnya `[20000, 100000, ...]`, program tetap mengikuti urutan list. Kembalian 170.000 jadi 8 lembar 20.000 ditambah 1 lembar 10.000.

  Di soal kasir, hitung dulu kembaliannya (uang dibayar dikurangi harga belanja). Pecahan yang sama juga boleh dipakai berkali-kali, misalnya 260.000 = #tumpuk(100, 100, 50, 10).
]

// ------------------------------------------------------
#topik("Divide and conquer", 20, 26)

#ide[Masalah yang besar dibelah dua, masing-masing bagian diselesaikan, lalu hasilnya digabung. Fungsi yang memanggil dirinya sendiri seperti ini disebut fungsi rekursif.]

#dua(cols: (1.45fr, 1fr))[
  ```python
  def maksimum(data):
      if len(data) == 1:
          return data[0]
      else:
          tengah = len(data) // 2
          kiri = maksimum(data[:tengah])
          kanan = maksimum(data[tengah:])
          return kiri if kiri > kanan else kanan
  ```
][
  #table(columns: 2,
    [`data[:2]`], [ambil yang sebelum posisi 2 \ `[9,4,6,1]` → `[9, 4]`],
    [`data[2:]`], [ambil mulai posisi 2 \ `[9,4,6,1]` → `[6, 1]`],
    [`5 // 2`], [hasilnya 2 (dibulatkan ke bawah)])
]

#let node(t, hi: false) = box(fill: if hi { ok.lighten(70%) } else { soft(c2) }, stroke: 0.8pt + c2.lighten(30%), radius: 4pt, inset: (x: 5pt, y: 3pt), text(9pt, t))
#block(breakable: false)[
Ini gambar pemanggilan untuk `maksimum([2, 7, 4])`:
#align(center)[
  #node[\[2, 7, 4\]] \
  #text(fill: muted)[↙ #h(5em) ↘] \
  #node[\[2\] → 2] #h(3em) #node[\[7, 4\]] \
  #h(9em) #text(fill: muted)[↙ #h(2em) ↘] \
  #h(9em) #node[\[7\]] #h(1em) #node[\[4\]] \
  #v(2pt)
  Ada 5 kotak, berarti fungsinya dipanggil *5 kali*. Hasilnya max(2, max(7, 4)) = *7*.
]]
Untuk menghitung banyaknya pemanggilan, gambar dulu seperti di atas lalu hitung kotaknya. Polanya tetap: list berisi n angka selalu butuh 2n − 1 pemanggilan, jadi 3 angka butuh 5 dan 4 angka butuh 7. Nilai yang dikembalikan selalu angka terbesar di list.

// ------------------------------------------------------
#topik("Bug dan debugging", 11, 13, 15, 19, 21, 25, 28)

Bug adalah kesalahan di dalam program. Debugging adalah pekerjaan mencari dan membetulkannya. Kesalahan dibagi tiga jenis:

#table(columns: (auto, 1fr, 1fr, 1fr), align: left,
  [], [#text(fill: warn)[Syntax error]], [#text(fill: gold)[Runtime error]], [#text(fill: c2)[Logical error]],
  [Artinya], [Salah penulisan, Python tidak mengerti], [Penulisannya benar, tapi macet waktu dijalankan], [Jalan lancar, tapi hasilnya salah],
  [Pesan error], [Ada, sebelum program jalan], [Ada, di tengah jalan], [Tidak ada],
  [Contoh], [`if x => 5:` \ `if x > 5` tanpa `:` \ `print("Hai"` \ else tidak menjorok], [`"Rian" - 1` (teks dikurangi angka) \ `10 / 0` \ hasil `input()` dibandingkan dengan angka \ `Print(...)` dengan P besar], [`luas = p + l` padahal harus `*` \ `4 + 5 * 2` padahal maksudnya `(4+5)*2` \ urutan if-elif terbalik],
  [Kalau masak], [Resepnya salah ketik sampai tidak bisa dibaca], [Bahannya ternyata habis di tengah masak], [Kuenya jadi, tapi gulanya tertukar garam])

=== Urutan operasi hitung #kisi(28)
#dua[
  `*` dan `/` dikerjakan lebih dulu daripada `+` dan `−`, sama seperti di matematika. \
  `4 + 5 * 2` → `4 + 10` → *14* \
  `(4 + 5) * 2` → `9 * 2` → *18*
][
  `rata = a + b / 2` dengan a=80 dan b=90 jadi `80 + 45`, yaitu *125.0*. Itu salah. Yang benar `(a + b) / 2`, hasilnya *85.0*.
]

=== Cara mendebug #kisi(19)
Baca pesan errornya dulu. Pesan itu menyebutkan jenis kesalahan dan nomor barisnya. Buka baris itu, betulkan, lalu jalankan lagi dan coba dengan beberapa nilai untuk memastikan hasilnya benar.

#dua[
  === Komentar `#` #kisi(21)
  Baris yang diawali `#` tidak dijalankan. Biasanya dipakai untuk catatan, atau untuk mematikan sebagian kode sementara supaya lebih mudah mencari letak kesalahan.
  ```python
  # print("tes")   ← dilewati
  print("Halo")    ← output: Halo
  ```
][
  === `input()` selalu menghasilkan teks
  ```python
  umur = input("Umur: ")
  # "14" (teks) ✗
  umur = int(input("Umur: "))
  # 14 (angka) ✓
  ```
  Teks yang dibandingkan atau dijumlah dengan angka menyebabkan runtime error (TypeError).
]

// ------------------------------------------------------
== Menjawab esai Bab 2

#kotak("Esai debugging (cari bug, sebutkan jenisnya, perbaiki)", c2)[
  Periksa titik dua setelah if, else, for, dan def. Periksa juga indentasi, kurung dan petik yang belum ditutup, koma di dalam `print`, `input()` yang lupa dibungkus `int()`, operator yang tertukar (`*` dengan `+`, `>=` dengan `=>`), dan huruf besar seperti `Print`.

  Untuk setiap bug, tulis barisnya, apa yang salah, jenis errornya, dan alasannya. Lalu tulis ulang kodenya dengan lengkap dan garis bawahi bagian yang kamu ubah. Kalau ditanya langkah debugging, jawabannya: baca pesan error, cari barisnya, perbaiki, lalu jalankan lagi dan uji dengan beberapa nilai.
]
#kotak("Esai tabel diskon", c2)[
  Kerjakan baris per baris. Tentukan syarat mana yang True, hitung diskonnya, lalu kurangkan dari harga belanja. Hati-hati dengan angka yang pas di batas: `> 200000` berarti 200.000 tidak termasuk.
]
#kotak("Esai menulis program", c2)[
  Soalnya biasanya meminta program yang membaca beberapa data lalu menentukan kategorinya. Bentuknya hampir selalu seperti ini, tinggal ganti nama variabel, angka, dan teksnya:
  ```python
  for i in range(3):
      nilai = int(input("Masukkan nilai: "))
      if nilai >= 85:
          print("Sangat Mampu")
      elif nilai >= 70:
          print("Mampu")
      else:
          print("Perlu Latihan")
  ```
  Setelah itu tulis output untuk setiap input sesuai urutannya. Jangan lupa `int()`, titik dua, dan indentasi.
]

#include "bab3.typ"
