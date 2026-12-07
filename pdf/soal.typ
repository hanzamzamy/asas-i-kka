#import "lib.typ": *
#let NAMA-TOPIK = (
  "kondisi": "Percabangan & perbandingan", "list": "List & metodenya", "loop-fungsi": "Nested loop & fungsi",
  "greedy": "Greedy (kembalian)", "dnc": "Divide & conquer", "bug": "Bug & debugging",
  "data": "Data pribadi & FIPPs", "enkripsi": "Enkripsi & Caesar", "ancaman": "Ancaman siber & kebiasaan aman",
  "ai-konten": "Konten AI")

#let BAB-TOPIK = ("kondisi": "perbandingan berantai, if-elif-else, urutan kondisi, nested if, diskon bertingkat",
  "list": "append, remove (kemunculan pertama), sort, metode vs fungsi bawaan", "loop-fungsi": "nested loop, def, parameter, return",
  "greedy": "pecahan terbesar dulu, // dan %, urutan pecahan", "dnc": "tengah = len // 2, slicing, jumlah pemanggilan rekursif",
  "bug": "syntax, runtime, dan logical error, langkah debugging, komentar #, urutan operasi",
  "data": "data pribadi umum dan spesifik, UU PDP, prinsip FIPPs", "enkripsi": "tujuan enkripsi, end-to-end, sandi Caesar",
  "ancaman": "phishing, malware, ransomware, social engineering, 2FA, Stop-Think-Connect, ancaman berbasis AI", "ai-konten": "ciri deepfake & gambar AI, teks/suara buatan AI")
#let isi(kunci) = {
  let render-pg(no, q) = if kunci { tampil-kunci(no, q) } else { tampil-pg(no, q) }
  [= Bagian A · Latihan per topik]
  text(fill: muted)[Kerjakan soal sebuah topik setelah selesai mempelajarinya.]
  let no = 1
  for (key, ks) in BANK.topik.pairs() {
    let qs = BANK.mc.filter(q => q.set == "asli" and ks.contains(q.kisi))
    if qs.len() == 0 { continue }
    heading(level: 2, NAMA-TOPIK.at(key))
    for q in qs { render-pg(no, q); no += 1 }
  }
  // ---- Asli atau AI? ----
  let gambar = (
    ("/docs/media/ai-craiyon.jpg", true, "Dibuat dengan Craiyon sekitar 2022. Wajah dan tangannya meleleh."),
    ("/docs/media/asli-tari.jpg", false, "Penari Bali dari kelompok Sekar Jepun, 2014. Foto asli boleh saja terlihat sangat indah."),
    ("/docs/media/ai-kucing.jpg", true, "Matanya terlalu lebar dan bening, dan benda kuning di depannya tidak jelas apa."),
    ("/docs/media/asli-mobil.jpg", false, "Diambil di Georgia, 2014. Pantulan di kaca dan debu di mobilnya wajar."),
    ("/docs/media/ai-pejabat.jpg", true, "Pin di jasnya cuma gumpalan kuning tanpa lambang, dan telepon di pojok kiri bawah menyatu dengan meja."),
    ("/docs/media/asli-jalan.jpg", false, "Diambil di Kutaisi, Georgia, 2014. Tulisan di payung itu huruf Georgia sungguhan, dan orang-orang di belakang bentuknya utuh."))
  block(breakable: false)[
    #heading(level: 2, "Asli atau AI?")
    #if kunci [Tiga foto asli dan tiga gambar buatan AI.] else [Untuk setiap gambar, tentukan apakah itu foto asli atau buatan AI, lalu tulis alasanmu.]
    #v(4pt)
    #grid(columns: (1fr, 1fr, 1fr), column-gutter: 12pt, row-gutter: 12pt,
      ..gambar.enumerate().map(((i, (src, ai, why))) => block(width: 100%, breakable: false)[
        #box(width: 100%, height: 3.6cm, clip: true, radius: 4pt, fill: rgb("#111"),
          align(center + horizon, image(src, height: 3.6cm)))
        #v(3pt)
        #if kunci [
          #text(9.5pt, weight: "bold", fill: if ai { warn } else { ok })[#(i + 1). #if ai [Buatan AI] else [Foto asli]] \
          #text(8.5pt, why)
        ] else [
          #text(9.5pt)[*#(i + 1).* #h(4pt) ☐ Asli #h(6pt) ☐ AI] \
          #text(8.5pt, fill: muted)[Alasan:] \ #v(1.6em) #line(length: 100%, stroke: 0.5pt + muted)
        ]]))
    #text(7.5pt, fill: muted)[Sumber: Wikimedia Commons. Gambar Craiyon dan gambar kucing (ImagineUnMonde) serta foto asli (Crisco 1492; Marcin Konsek) berlisensi CC BY-SA 4.0; gambar lainnya domain publik.]
  ]
  heading(level: 2, "Esai latihan")
  for (i, e) in BANK.essay.filter(e => e.set == "asli").enumerate() { tampil-esai(i + 1, e, kunci: kunci) }

  for (s, judul) in (("tryout1", "Tryout 1"), ("tryout2", "Tryout 2")) {
    heading(level: 1, [Bagian #if s == "tryout1" [B] else [C] · #judul ])
    if not kunci {
      block(fill: soft(gold), radius: 6pt, inset: 10pt, width: 100%)[
        Waktunya 90 menit, tanpa membuka catatan. Nomor 1 sampai 30 dari Bab 2, nomor 31 sampai 45 dari Bab 3, dan esainya ada di akhir.]
    }
    heading(level: 2, "Pilihan ganda")
    for q in BANK.mc.filter(q => q.set == s) { render-pg(q.kisi, q) }
    heading(level: 2, "Esai")
    for e in BANK.essay.filter(e => e.set == s) { tampil-esai(e.kisi, e, kunci: kunci) }
    if kunci {
      heading(level: 3, "Tabel skor cepat")
      let qs = BANK.mc.filter(q => q.set == s)
      table(columns: 15, align: center, inset: 4pt,
        ..qs.map(q => [#q.kisi #text(fill: ok, weight: "bold", huruf.at(q.ans))]))
      text(9pt, fill: muted)[Skor PG = jumlah benar ÷ 45 × 100.]
      heading(level: 3, "Lingkari nomor yang salah")
      block(breakable: false, table(columns: (1.25fr, 1fr, auto, 2.3fr), align: (left, left, center, left), inset: 6pt,
        [Topik], [Nomor soal], [Salah], [Materi yang perlu dibaca lagi],
        ..BANK.topik.pairs().map(((key, ks)) => (
          NAMA-TOPIK.at(key), ks.map(str).join(", "), [#box(width: 26pt, height: 12pt, stroke: 0.5pt + muted)],
          text(9pt, BAB-TOPIK.at(key)))).flatten()))
      text(9pt, fill: muted)[Untuk esai, bandingkan jawabanmu dengan contoh jawaban di atas.]
    }
  }
}
