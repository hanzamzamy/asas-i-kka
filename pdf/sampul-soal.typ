#import "lib.typ": *
#let sampul(judul, sub, kunci) = page[
  #v(2cm)
  #align(center)[#text(28pt, weight: "bold", judul) \ #v(2pt) #text(12pt, fill: muted, sub)]
  #v(1cm)
  #if not kunci [
    Bagian A berisi soal latihan yang dikelompokkan per topik. Bagian B dan C adalah dua tryout yang disusun seperti ujian sungguhan, 45 PG dan 5 esai, dengan topik yang sama di setiap nomor. Kerjakan tryout dalam 90 menit tanpa membuka catatan, dan kerjakan Tryout 2 setelah membahas kesalahan di Tryout 1.

    Untuk soal kode, tulis isi variabelnya baris demi baris di kertas coretan sebelum memilih jawaban.
  ] else [
    Untuk setiap jawaban yang salah, baca pembahasannya, pelajari lagi materinya, lalu coba soal itu sekali lagi tanpa melihat pembahasan.
  ]
  #v(10pt)
  === Catatan nilai
  #table(columns: (1.3fr, 1fr, 1fr, 2.5fr), align: (left, center, center, left), inset: 9pt,
    [], [PG benar (dari 45)], [Nilai PG], [Nomor yang salah / topik yang perlu diulang],
    [Latihan per topik], [-], [-], [],
    [Tryout 1], [], [], [],
    [Tryout 2], [], [], [])
  #text(9pt, fill: muted)[Nilai PG = benar ÷ 45 × 100.]
]
