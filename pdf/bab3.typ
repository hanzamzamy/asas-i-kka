#import "lib.typ": *

= Bab 3: Keamanan Siber \ #text(15pt, fill: muted)[Melindungi Diri di Era AI]

Soal Bab 3 kebanyakan berupa cerita. Tugasmu mengenali jenis ancamannya, lalu memilih tindakan yang paling aman. Biasanya jawaban yang benar mirip-mirip: jangan berikan data, cek ke sumber resmi, lalu laporkan.

// ------------------------------------------------------
#topik("Data pribadi", 31, 33, c: c3)

Menurut UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP), data pribadi adalah data tentang seseorang yang bisa dipakai untuk mengenali orang itu, baik sendiri maupun setelah digabung dengan data lain. Undang-undang ini membaginya menjadi dua.

#dua[
  #block(fill: soft(c3), radius: 6pt, inset: 9pt, width: 100%)[
    *Data pribadi umum* \
    nama lengkap, jenis kelamin, kewarganegaraan, agama, status perkawinan, dan data yang baru bisa mengenali orang setelah digabung (no. HP, tanggal lahir, alamat)]
][
  #block(fill: soft(warn), radius: 6pt, inset: 9pt, width: 100%)[
    *Data pribadi spesifik* (lebih sensitif) \
    kesehatan (riwayat asma, rekam medis), biometrik (sidik jari, wajah), genetik, catatan kejahatan, data anak, keuangan pribadi]
]

Kalau data ini bocor, orang jahat bisa memakainya untuk menipu lewat phishing, membuat akun atau pinjol atas namamu, membobol akunmu, atau menyebar hoaks.

#jebakan[Pilihan yang bilang data "selalu aman", "pasti dihapus otomatis", atau "tidak pernah disalahgunakan" hampir selalu salah. Kata seperti selalu, pasti, dan tidak pernah patut dicurigai.]

// ------------------------------------------------------
#topik("Prinsip FIPPs", 45, c: c3)

FIPPs (Fair Information Practice Principles) adalah aturan internasional tentang bagaimana aplikasi atau lembaga harus memperlakukan datamu. UU PDP juga berpijak pada prinsip ini. Ada lima prinsip, dan di bawah tiap kartu ada contoh pelanggarannya.

#let fip(n, arti, langgar) = (soft(c3), [
  *#n* \ #text(9pt)[#arti] \ #v(1pt) #text(8.5pt, fill: warn)[✗ #langgar]])
#kartu(gutter: 6pt, inset: 8pt,
  fip("Notice", [Kamu harus diberi tahu kalau datamu dikumpulkan.], [data diambil diam-diam]),
  fip("Choice", [Kamu boleh setuju atau menolak.], [tidak ada tombol Tolak]),
  fip("Access", [Kamu boleh melihat dan membetulkan datamu.], [tidak bisa cek atau hapus data]),
  fip("Integrity & Security", [Data harus akurat dan dijaga supaya tidak bocor.], [password disimpan tanpa enkripsi]),
  fip("Enforcement", [Ada aturan dan sanksi (UU PDP).], [pelanggar dibiarkan]))

Soal FIPPs biasanya berupa kasus. Cari petunjuk di ceritanya. Data diambil tanpa pemberitahuan berarti Notice. Pengguna tidak diberi pilihan berarti Choice. Tidak bisa melihat atau mengubah data berarti Access. Data bocor atau diretas berarti Integrity & Security. Pelanggar tidak dihukum berarti Enforcement.

// ------------------------------------------------------
#topik("Enkripsi dan sandi Caesar", 34, 35, 36, c: c3)

Enkripsi mengubah data menjadi kode acak yang hanya bisa dibaca oleh orang yang memegang kuncinya. Gunanya untuk menjaga data tetap rahasia.

#dua[
  Enkripsi dipakai di aplikasi chat seperti WhatsApp, situs HTTPS (yang ada ikon gemboknya), pembayaran dan e-banking, serta penyimpanan awan seperti Google Drive.
][
  *End-to-end encryption (E2E)* \
  #langkah([Pengirim \ #text(8pt)[mengunci]], [Server \ #text(8pt)[cuma lihat kode acak]], [Penerima \ #text(8pt)[membuka]], c: c3)
  Hanya pengirim dan penerima yang bisa membaca isinya. Admin server, penyedia wifi, bahkan pemilik aplikasinya tidak bisa.
]

=== Sandi Caesar
Setiap huruf digeser beberapa langkah di alfabet. Tabel ini untuk geser 3:
#let abc = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".clusters()
#table(columns: 27, inset: (x: 2pt, y: 4pt), align: center, stroke: 0.4pt + rgb("#cbd5e1"),
  text(7.5pt)[asli], ..abc.map(x => text(10pt, x)),
  text(7.5pt)[+3], ..abc.map(x => text(10pt, weight: "bold", fill: c3, abc.at(calc.rem(abc.position(y => y == x) + 3, 26)))))

#dua[
  Mengenkripsi berarti menggeser ke kanan. \
  M→P, A→D, K→N, A→D, N→Q, jadi \
  *MAKAN → PDNDQ*
][
  Mendekripsi berarti menggeser balik ke kiri. \
  V→S, H→E, N→K, R→O, O→L, D→A, K→H, jadi \
  *VHNRODK → SEKOLAH*
]
#jebakan[Di ujung alfabet hurufnya memutar ke awal: X jadi A, Y jadi B, Z jadi C. Tulis alfabetnya di kertas coretan dan hitung pelan-pelan. Pilihan pengecoh biasanya hanya beda satu huruf, misalnya PDNDM dan PDNDQ.]

// ------------------------------------------------------
#topik("Kebiasaan aman sehari-hari", 38, 44, c: c3)

#table(columns: (auto, 1fr), align: left, fill: (_, y) => if y == 0 { soft(c3) },
  [Kebiasaan], [Contohnya],
  [Tidak asal berbagi data], [alamat, no. HP, nama sekolah, foto KTP atau kartu pelajar tidak diunggah sembarangan],
  [Password kuat dan berbeda], [campuran huruf besar, huruf kecil, angka, dan simbol, dan tidak dipakai di akun lain],
  [Menyalakan 2FA], [setelah password, masih harus memasukkan kode OTP],
  [Mengecek izin aplikasi], [aplikasi senter atau kalkulator yang minta akses kontak sebaiknya ditolak],
  [Memperbarui aplikasi], [pembaruan biasanya berisi perbaikan keamanan])

#dua[
  #kotak("2FA (verifikasi dua langkah)", c3)[
    Ibarat rumah dengan dua kunci. Kalau password-mu dicuri, pencurinya masih butuh kode OTP yang dikirim ke HP-mu.]
][
  #jebakan[
    Password yang sama untuk semua akun berbahaya, karena satu bocor berarti semuanya terbuka. WiFi publik di kafe atau mal jangan dipakai untuk e-banking. Membagikan PIN ke grup jelas tidak aman, tapi pilihan ini tetap sering muncul.]
]

// ------------------------------------------------------
#block(breakable: false)[#topik("Jenis ancaman siber", 32, 37, 41, c: c3)
#table(columns: (auto, 1fr, 1fr), align: left,
  fill: (_, y) => if y == 0 { soft(c3) },
  [Ancaman], [Cara kerjanya], [Cara menghindari],
  [*Phishing*], [Pesan, email, atau tautan palsu yang memancing kamu mengisi data seperti rekening atau PIN. Sering mengaku dari bank, kurir, atau panitia hadiah.], [Jangan klik tautan yang mencurigakan, periksa alamat pengirim dan nama situsnya, nyalakan filter spam.],
  [*Malware*], [Program jahat (virus, trojan, spyware) yang mencuri data, merusak file, atau memata-matai.], [Jangan mengunduh dari situs tidak jelas, perbarui antivirus, abaikan iklan "Download Now".],
  [*Ransomware*], [Jenis malware yang mengunci file lalu meminta tebusan.], [Rajin backup, jangan membuka file kiriman orang asing, jangan mencolok USB yang tidak dikenal.],
  [*Pencurian identitas*], [Data orang lain dipakai untuk membuat akun palsu, pinjol, atau menyamar.], [Jangan unggah KTP atau kartu pelajar, pakai username yang tidak mudah ditebak, nyalakan 2FA.],
  [*Social engineering*], [Menipu dengan cara memainkan perasaan atau kepercayaan. Pelakunya menyamar jadi guru, teman, atau teknisi supaya korban mau memberi informasi dengan sukarela. Bisa lewat chat, telepon, atau bertemu langsung.], [Pastikan dulu lewat jalur resmi, dan tanyakan pada diri sendiri kenapa orang ini butuh data tersebut.])]

#dua[
  *Phishing dan social engineering*
  #align(center)[
    #box(fill: soft(c3), radius: 50%, inset: 14pt, width: 92%)[
      *Social engineering* \ #text(8.5pt)[telepon palsu, menyamar jadi teknisi, membujuk langsung] \
      #box(fill: soft(warn), radius: 50%, inset: 10pt)[*Phishing* \ #text(8.5pt)[lewat pesan atau tautan palsu]]]]
  #text(9pt)[Phishing adalah salah satu bentuk social engineering. Sebaliknya, social engineering tidak harus lewat tautan atau email.]
][
  *Tanda-tanda pesan penipuan*
  - mengaku dari pihak resmi seperti bank atau sekolah
  - terburu-buru: "segera!", "akun akan diblokir!"
  - hadiah dari undian yang tidak pernah kamu ikuti
  - meminta data, PIN, OTP, atau biaya admin
  - tautannya aneh (bit.ly, atau nama situs yang mirip aslinya)

  Kalau menerima pesan seperti ini, jangan kirim data apa pun. Hapus, blokir, lalu laporkan.
]

// ------------------------------------------------------
#topik("Ancaman yang memakai AI", 43, c: c3)

Sekarang penipu juga memakai AI. *Deepfake* adalah gambar, video, atau suara yang diubah dengan AI sampai terlihat asli, sehingga seseorang tampak mengucapkan hal yang tidak pernah ia katakan. *Spear phishing* adalah email penipuan yang dibuat khusus untuk satu orang. Dengan AI, bahasanya terasa alami dan akrab. Ada juga *chatbot palsu* yang menyamar sebagai customer service lalu meminta nomor identitas, password, atau OTP.

#jebakan[Phishing biasa dan malware tidak harus memakai AI. Kalau soalnya bertanya ancaman yang menggunakan AI, carilah deepfake, chatbot palsu, spear phishing buatan AI, atau suara tiruan.]

// ------------------------------------------------------
#block(breakable: false)[
#topik("Stop, Think, Connect", 39, c: c3)

Ini kampanye keamanan internet dari National Cyber Security Alliance (NCSA) di Amerika Serikat, dimulai tahun 2010. Isinya kebiasaan sebelum mengklik apa pun di internet.

#kartu(gutter: 8pt, inset: 10pt, radius: 8pt,
  (rgb("#fee2e2"), [#text(13pt, weight: "bold")[Stop] \ Berhenti sebentar sebelum mengklik, mengunduh, atau membalas.]),
  (rgb("#fef3c7"), [#text(13pt, weight: "bold")[Think] \ Siapa pengirimnya, apa maunya, dan apakah ini aman?]),
  (rgb("#dcfce7"), [#text(13pt, weight: "bold")[Connect] \ Lanjutkan hanya kalau sumbernya resmi, misalnya situs go.id atau ac.id.]))
]

Selain itu, jangan langsung percaya konten di internet sebelum dicek. Hoaks biasanya bisa dikenali dari bahasanya yang emosional, berlebihan, atau memaksa. Antivirus, VPN, dan browser yang punya perlindungan phishing juga membantu.

// ------------------------------------------------------
#topik("Mengenali konten buatan AI", 40, 42, c: c3)

#dua[
  #block(fill: soft(c3), radius: 6pt, inset: 9pt, width: 100%)[
    *Video deepfake*
    - gerak bibir tidak pas dengan suara
    - ekspresi wajah kaku
    - cahaya di wajah berbeda dengan latar
    - kepala terlalu diam, mata jarang berkedip
    - suaranya datar seperti robot]
][
  #block(fill: soft(c3), radius: 6pt, inset: 9pt, width: 100%)[
    *Gambar buatan AI*
    - latar belakang aneh atau kabur, benda melengkung atau melayang
    - telinga kiri dan kanan tidak sama
    - gigi dan mulut janggal
    - rambut menyatu dengan latar
    - aksesori aneh, misalnya kacamata miring atau anting hanya sebelah
    - jumlah jari tidak wajar]
]
#dua[
  Untuk *teks*, cek sumbernya, bandingkan dengan media yang terpercaya, dan perhatikan gayanya. Teks buatan AI sering terlalu umum, berulang-ulang, dan menghindari detail.
][
  *Suara atau chatbot palsu* sering membalas terlalu cepat atau tidak nyambung, tidak bisa keluar dari skripnya, suaranya terlalu datar atau terlalu sempurna, dan ujung-ujungnya meminta PIN, OTP, atau uang.
]
#jebakan[Untuk soal "manakah yang bukan ciri deepfake?", pilih yang terdengar wajar, misalnya suara jelas, latar biasa, atau intonasi alami. Resolusi tinggi dan ukuran file besar juga bukan tanda buatan AI.]

#block(breakable: false)[
=== Contoh nyata
Semua gambar di bawah ini benar-benar buatan AI. Yang atas dibuat beberapa tahun lalu, yang bawah dibuat tahun 2025.
#v(4pt)
#grid(columns: (1fr, 1fr), column-gutter: 14pt, row-gutter: 12pt,
  foto("/docs/media/ai-stylegan.jpg", "StyleGAN2, sekitar 2020", [Wajahnya meyakinkan, tapi pinggirannya berantakan. Ada gumpalan aneh di kedua pojok bawah dan garis nyasar di atas kepala.]),
  foto("/docs/media/vid-anjing.jpg", "Potongan video Runway Gen-2, 2023", [Di videonya, kepala anjing bergoyang tanpa sebab dan mulutnya tidak membentuk kata apa pun.]),
  foto("/docs/media/ai-jas.jpg", "ChatGPT, 2025", [Hampir tidak ada yang janggal. Dari gambarnya saja, foto ini nyaris mustahil ditebak.]),
  foto("/docs/media/bodycam-1.jpg", "Potongan video Sora, 2025", [Rekaman kamera polisi palsu. Satu-satunya petunjuk adalah jam di pojok kanan atas yang melompat mundur, dan tanda air Sora di kiri bawah.]))
#v(4pt)
Makin baru AI-nya, makin sedikit ciri yang kelihatan. Ciri-ciri di atas tetap berguna, tapi cara yang paling bisa diandalkan adalah mengecek siapa yang pertama kali mengunggah dan apakah sumber resmi memberitakan hal yang sama. \
#text(7.5pt, fill: muted)[Sumber: Wikimedia Commons. Domain publik, kecuali video anjing (Lwneal, CC BY-SA 4.0).]
]

Kalau menemukan konten yang mencurigakan, jangan langsung disebar. Cek sumbernya, atau cari di situs cek fakta seperti cekfakta.tempo.co dan komdigi.go.id. Kalau masih ragu, tanyakan ke guru atau orang tua.

// ------------------------------------------------------
== Menjawab esai Bab 3

#kotak("Esai phishing dan social engineering", c3)[
  Jelaskan dulu phishing, yaitu penipuan lewat pesan, email, atau tautan palsu untuk mencuri data. Lalu jelaskan social engineering, yaitu penipuan yang memanfaatkan perasaan dan kepercayaan korban, bisa lewat telepon, chat, atau bertemu langsung. Sebutkan hubungannya: phishing termasuk salah satu bentuk social engineering. Tutup dengan contoh dari cerita di soal dan cara mencegahnya.
]
#kotak("Esai ciri wajah buatan AI", c3)[
  Ciri yang paling mudah ditulis adalah telinga yang tidak simetris, gigi atau mulut yang janggal, dan rambut yang menyatu dengan latar. Kalau perlu cadangan, ada aksesori yang aneh dan jumlah jari yang salah. Nilainya lebih bagus kalau ditambah cara memeriksanya, misalnya memperbesar gambar, membandingkan dengan foto asli dari sumber terpercaya, atau mencari gambar serupa di internet.
]

// ================= RINGKASAN =================
#block(breakable: false)[
#v(10pt)
#text(20pt, weight: "bold")[Ringkasan] #text(11pt, fill: muted)[untuk dibaca sebelum ujian]
#v(4pt)
#set text(9.5pt)
#grid(columns: (1fr, 1fr), gutter: 12pt,
[
  #text(fill: c2, weight: "bold", 12pt)[Bab 2]
  - `60 < x < 70` menghasilkan True atau False, dan angka di ujung `<` tidak ikut
  - if-elif diperiksa dari atas, yang pertama True yang dijalankan. Syarat terbesar ditaruh di atas.
  - Pesan di suatu cabang muncul kalau syarat cabang itu lolos dan semua syarat di atasnya gagal
  - Diskon: cari syarat yang True, diskon = persen × belanja, bayar = belanja − diskon
  - `append` menambah di belakang, `remove(x)` membuang nilai x yang pertama, `sort()` mengurutkan dari kecil
  - Metode memakai titik (`.append()`), fungsi bawaan tidak (`len() print() int() input()`)
  - `range(a)` di luar dan `range(b)` di dalam berarti a × b kali. Untuk list berisi list, hitung semua isinya.
  - `def` membuat fungsi, `return` mengembalikan hasil, parameter diisi waktu fungsi dipanggil
  - Greedy mengambil pecahan terbesar yang muat lebih dulu
  - `//` hasil bagi yang dibulatkan, `%` sisa bagi
  - Divide and conquer: `tengah = len // 2`, kiri `data[:tengah]`, kanan `data[tengah:]`. n angka berarti 2n−1 pemanggilan.
  - Syntax error itu salah tulis (`:`, `=>`, kurung, indentasi). Runtime error macet waktu jalan (teks dikurangi angka, dibagi 0, `input` tanpa `int`). Logical error jalan tapi hasilnya salah.
  - `*` dan `/` dikerjakan sebelum `+` dan `−`, kecuali ada kurung
  - Debugging dimulai dari membaca pesan error
  - Baris yang diawali `#` tidak dijalankan
],
[
  #text(fill: c3, weight: "bold", 12pt)[Bab 3]
  - UU PDP adalah UU No. 27 Tahun 2022
  - Data spesifik: kesehatan, biometrik, genetik, catatan kejahatan, data anak, keuangan. Data umum: nama, jenis kelamin, agama, dan sejenisnya.
  - FIPPs: Notice (diberi tahu), Choice (boleh menolak), Access (boleh melihat dan membetulkan), Integrity & Security (dijaga), Enforcement (ada sanksi)
  - Enkripsi mengubah data jadi kode acak. Pada E2E hanya pengirim dan penerima yang bisa membaca.
  - Caesar +3: A jadi D, dan X, Y, Z jadi A, B, C. MAKAN jadi PDNDQ.
  - 2FA menambah lapisan kedua setelah password
  - Phishing lewat pesan atau tautan palsu. Malware adalah program jahat. Ransomware mengunci file dan minta tebusan. Social engineering memainkan kepercayaan, tidak hanya lewat email.
  - Ancaman yang memakai AI: deepfake, spear phishing buatan AI, chatbot palsu
  - Stop, Think, Connect dibuat oleh NCSA pada 2010
  - Deepfake: bibir tidak pas, ekspresi kaku, cahaya janggal, jarang berkedip, suara seperti robot
  - Gambar AI: latar aneh, telinga tidak sama, gigi janggal, rambut menyatu dengan latar, jari salah
  - Pilihan yang aman biasanya: jangan beri data, cek ke sumber resmi, laporkan, tanya guru
  - Pilihan yang memakai kata selalu, pasti, atau tidak mungkin biasanya salah
])
#v(8pt)
Waktu ujian, tulis jejak kode di kertas coretan, garis bawahi kata TIDAK atau BUKAN di soal, dan kerjakan yang mudah lebih dulu.
]
