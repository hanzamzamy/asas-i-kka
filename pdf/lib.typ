// ===== Komponen bersama =====
#let ink = rgb("#1f2937")
#let muted = rgb("#6b7280")
#let c2 = rgb("#2563eb")     // Bab 2 (biru)
#let c3 = rgb("#0d9488")     // Bab 3 (teal)
#let warn = rgb("#e11d48")   // jebakan
#let ok = rgb("#16a34a")
#let gold = rgb("#d97706")
#let soft(c) = c.lighten(88%)

#let setup(doc, title: "") = {
  set document(title: title)
  set page(paper: "a4", margin: (x: 1.7cm, top: 1.6cm, bottom: 1.7cm),
    footer: context [
      #set text(8pt, fill: muted)
      #title #h(1fr) #counter(page).display()
    ])
  set text(font: ("Noto Sans", "Noto Color Emoji"), size: 10.5pt, fill: ink, lang: "id")
  set par(leading: 0.62em, spacing: 0.9em)
  show raw: set text(font: "JetBrains Mono NL", size: 9pt, ligatures: false, features: (calt: 0))
  show raw.where(block: true): it => block(fill: rgb("#f4f6fb"), stroke: (left: 3pt + c2.lighten(40%)),
    inset: (x: 9pt, y: 7pt), radius: 4pt, width: 100%, it)
  show raw.where(block: false): it => box(fill: rgb("#eef1f7"), inset: (x: 3pt), outset: (y: 2.5pt), radius: 2pt, it)
  show heading.where(level: 1): it => { pagebreak(weak: true); block(below: 1em, text(20pt, weight: "bold", it.body)) }
  show heading.where(level: 2): it => block(above: 1.4em, below: 0.7em, text(14pt, weight: "bold", fill: c2.darken(20%), it.body))
  show heading.where(level: 3): it => block(above: 1em, below: 0.5em, text(11.5pt, weight: "bold", it.body))
  set table(stroke: 0.5pt + rgb("#d1d5db"), inset: 6pt)
  show table.cell.where(y: 0): set text(weight: "bold")
  doc
}

// label nomor soal di ujian
#let kisi(..n, c: c2) = text(9pt, fill: c.darken(15%))[soal no. #n.pos().map(str).join(", ")]

// judul topik
#let topik(judul, ..n, c: c2) = block(above: 1.6em, below: 0.8em, breakable: false,
  [#text(15pt, weight: "bold", judul) #h(6pt) #kisi(..n, c: c)])

#let kotak(judul, warna, body) = block(width: 100%, fill: soft(warna), stroke: (left: 3pt + warna),
  radius: 4pt, inset: 9pt, breakable: false)[
  #if judul != none [#text(weight: "bold", fill: warna.darken(30%), judul) \ ]#body]

#let ide(body) = kotak(none, c2, body)
#let ide3(body) = kotak(none, c3, body)
#let jebakan(body) = kotak("Hati-hati", warn, body)
#let ingat(body) = kotak(none, gold, body)

// dua kolom
#let dua(a, b, cols: (1fr, 1fr)) = grid(columns: cols, gutter: 12pt, a, b)

// tabel jejak (trace) sederhana
#let jejak(header, ..rows) = table(columns: header.len(), fill: (_, y) => if y == 0 { soft(c2) },
  ..header.map(h => h), ..rows.pos().flatten())

// "kotak list" visual: ["a","b"] -> sel-sel
#let sel(isi, warna: c2, coret: false) = box(stroke: 1pt + warna, fill: if coret { soft(warn) } else { soft(warna) },
  radius: 3pt, inset: (x: 6pt, y: 4pt),
  if coret { text(fill: warn, strike(isi)) } else { isi })
#let daftar(..xs, warna: c2) = box(xs.pos().map(x => sel(x, warna: warna)).join(h(3pt)))

// lembar uang (greedy)
#let uang(n) = {
  let w = (("100": rgb("#ef4444"), "50": rgb("#3b82f6"), "20": rgb("#22c55e"), "10": rgb("#a855f7"), "5": rgb("#f59e0b")))
  box(fill: w.at(str(n)).lighten(70%), stroke: 1pt + w.at(str(n)), radius: 2pt, inset: (x: 5pt, y: 3pt),
    text(8.5pt, weight: "bold", fill: w.at(str(n)).darken(30%))[#n rb])
}
#let tumpuk(..ns) = box(ns.pos().map(uang).join(h(2pt)))

// panah alur
#let panah = text(fill: muted)[ → ]
#let langkah(..xs, c: c2) = {
  let items = xs.pos()
  grid(columns: items.len() * 2 - 1, gutter: 4pt, align: horizon,
    ..items.enumerate().map(((i, x)) => {
      let b = box(fill: soft(c), stroke: 1pt + c.lighten(30%), radius: 5pt, inset: 7pt, width: 100%, align(center, x))
      if i < items.len() - 1 { (b, text(14pt, fill: c)[➜]) } else { (b,) }
    }).flatten())
}

// ===== soal dari JSON =====
#let BANK = json("../src/questions.json")
#let huruf = ("A", "B", "C", "D")

#let tampil-pg(no, q, kunci: false) = block(breakable: false, below: 1em)[
  #grid(columns: (18pt, 1fr), gutter: 4pt,
    text(weight: "bold")[#no.],
    [
      #q.q
      #if q.code != none { raw(q.code, lang: "python", block: true) }
      #let maxlen = calc.max(..q.opts.map(o => o.clusters().len()))
      #let ncol = if maxlen <= 16 { 4 } else if maxlen <= 38 { 2 } else { 1 }
      #grid(columns: (1fr,) * ncol, row-gutter: 6pt, column-gutter: 10pt,
        ..q.opts.enumerate().map(((i, o)) => {
          let benar = kunci and i == q.ans
          par(hanging-indent: 20pt, [#box(baseline: -1pt, fill: if benar { ok } else { rgb("#eef1f7") }, radius: 50%, width: 15pt, height: 15pt,
              align(center + horizon, text(8pt, weight: "bold", fill: if benar { white } else { ink }, huruf.at(i)))) #h(3pt)#o])
        }))
    ])
]

#let tampil-kunci(no, q) = block(breakable: false, below: 0.55em, grid(columns: (22pt, 16pt, 1fr), gutter: 5pt,
  text(weight: "bold")[#no.], text(weight: "bold", fill: ok, huruf.at(q.ans)),
  [#text(9.5pt, weight: "bold", q.opts.at(q.ans)) \ #text(9pt, fill: muted, q.exp)]))

#let tampil-esai(no, e, kunci: false) = block(breakable: false, below: 1.1em)[
  #grid(columns: (18pt, 1fr), gutter: 4pt, text(weight: "bold")[#no.], [
    #for baris in e.q.split("\n") [#baris \ ]
    #if e.code != none { raw(e.code, lang: "python", block: true) }
    #if kunci {
      block(fill: soft(ok), radius: 4pt, inset: 8pt, width: 100%)[
        #text(weight: "bold", fill: ok.darken(30%))[Contoh jawaban] \
        #if e.ans.contains("\n    ") {
          raw(e.ans, lang: "python", block: true)
        } else { for baris in e.ans.split("\n") [#baris \ ] }]
    } else { v(15em) }
  ])
]

// baris kartu dengan tinggi sama (diukur, tidak pernah meluber)
#let kartu(..items, gutter: 8pt, inset: 9pt, radius: 6pt) = layout(size => {
  let xs = items.pos()   // tiap item: (warna, isi)
  let n = xs.len()
  let w = (size.width - gutter * (n - 1)) / n
  let h = calc.max(..xs.map(((c, b)) => measure(block(width: w, inset: inset, b)).height))
  grid(columns: (1fr,) * n, gutter: gutter,
    ..xs.map(((c, b)) => block(fill: c, radius: radius, inset: inset, width: 100%, height: h, b)))
})

// foto dengan keterangan, tinggi gambar seragam
#let foto(src, cap, why, h: 5.2cm) = block(width: 100%, breakable: false)[
  #box(width: 100%, height: h, clip: true, radius: 4pt, fill: rgb("#111"),
    align(center + horizon, image(src, height: h)))
  #v(3pt)
  #text(9.5pt, weight: "bold", cap) \
  #text(8.5pt, why)]
