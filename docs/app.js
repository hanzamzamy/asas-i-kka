"use strict";
/* ============ util ============ */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const B = window.BANK;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const KW = /\b(def|return|if|elif|else|for|in|while|and|or|not|True|False|None)\b/;
function hl(code) {
  // tokenizer kecil: komentar, string, angka, kata kunci, fungsi
  const re = /(#.*$)|("[^"\n]*"|'[^'\n]*')|(\b\d[\d_]*(?:\.\d+)?\b)|(\b(?:def|return|if|elif|else|for|in|while|and|or|not|True|False|None)\b)|(\b(?:print|len|int|input|range|str)\b(?=\())/gm;
  let out = "", last = 0, m;
  while ((m = re.exec(code))) {
    out += esc(code.slice(last, m.index));
    const cls = m[1] ? "c" : m[2] ? "s" : m[3] ? "n" : m[4] ? "k" : "f";
    out += `<span class="${cls}">${esc(m[0])}</span>`;
    last = re.lastIndex;
  }
  return out + esc(code.slice(last));
}
const code = c => `<pre class="code">${hl(c.trim())}</pre>`;
const codeR = c => `<div class="codewrap">${code(c)}<button class="trypy" type="button">▶ Coba</button></div>`;
const rp = n => "Rp" + Math.round(n).toLocaleString("id-ID");
const box = (cls, title, body) => `<div class="box ${cls}">${title ? `<b class="h">${title}</b>` : ""}${body}</div>`;
const ide = b => box("ide", "", b), ide3 = b => box("ide3", "", b);
const trap = b => box("trap", "Hati-hati", b), ingat = b => box("ingat", "", b);
const fig = (src, cap, why) => `<figure class="mf"><img src="${src}" alt="${cap}" loading="lazy"><figcaption><b>${cap}</b><span>${why}</span></figcaption></figure>`;
const vid = (src, cap, why) => `<figure class="mf"><video src="${src}" controls muted loop playsinline preload="metadata"></video><figcaption><b>${cap}</b><span>${why}</span></figcaption></figure>`;
function burst(el, chars = ["⭐", "✨", "🎉", "💫"]) {
  if (reduce || !el) return;
  const r = el.getBoundingClientRect();
  for (let i = 0; i < 6; i++) {
    const s = document.createElement("span");
    s.className = "burst"; s.textContent = chars[i % chars.length];
    s.style.left = r.left + r.width / 2 + "px"; s.style.top = r.top + r.height / 2 + "px";
    const a = Math.random() * Math.PI * 2, d = 40 + Math.random() * 50;
    s.style.setProperty("--dx", Math.cos(a) * d + "px"); s.style.setProperty("--dy", Math.sin(a) * d - 20 + "px");
    document.body.appendChild(s); setTimeout(() => s.remove(), 950);
  }
}
/* ============ penyimpanan ============ */
const ST = (() => { try { return JSON.parse(localStorage.getItem("kka9") || "{}"); } catch { return {}; } })();
ST.ans ??= {}; ST.read ??= {}; ST.best ??= {};
const save = () => { try { localStorage.setItem("kka9", JSON.stringify(ST)); } catch {} };

/* ============ TOPIK ============ */
const TOPICS = [
 { id: "perbandingan", bab: 2, ico: "⚖️", title: "Perbandingan berantai", kisi: [1], quiz: [1], html: () => `
  <p>Hasil perbandingan selalu <code>True</code> (benar) atau <code>False</code> (salah).</p>
  <div class="scroll"><table class="t"><tr><th>==</th><th>!=</th><th>&gt;</th><th>&lt;</th><th>&gt;=</th><th>&lt;=</th></tr>
  <tr><td>sama</td><td>tidak sama</td><td>lebih dari</td><td>kurang dari</td><td>lebih dari / sama</td><td>kurang dari / sama</td></tr></table></div>
  <p>Di Python, perbandingan boleh disambung seperti di matematika:</p>
  ${codeR(`poin = 65\nprint(60 < poin < 70)   # True`)}
  <p>Baris itu sama dengan <code>60 &lt; poin and poin &lt; 70</code>. Hasilnya True hanya kalau kedua bagian benar. Geser angkanya di bawah ini dan perhatikan apa yang terjadi di 60 dan 70.</p>
  <div class="lab" data-lab="chain"></div>
  ${trap("<code>60 &lt; 70 &lt; 70</code> hasilnya False, karena 70 tidak lebih kecil dari 70. Pilihan jawaban sering memasang angka seperti 65 sebagai pengecoh, padahal <code>print</code> yang isinya perbandingan selalu mencetak True atau False.")}` },
 { id: "ifelif", bab: 2, ico: "🚦", title: "if, elif, else, dan diskon", kisi: [6, 22, 4], quiz: [6, 22, 4], html: () => `
  <p>Python memeriksa syaratnya dari atas ke bawah. Syarat pertama yang True langsung dijalankan, dan semua yang di bawahnya dilewati. <code>else</code> baru jalan kalau tidak ada satu pun yang True.</p>
  <div class="lab" data-lab="gates"></div>
  <h3>Diskon bertingkat</h3>
  <p>Cari syarat pertama yang True, kalikan persennya dengan harga belanja, lalu kurangkan diskon itu dari harga belanja.</p>
  <div class="lab" data-lab="diskon"></div>
  ${trap("Kalau syarat yang kecil ditaruh di atas, belanja 450.000 cuma dapat 10%, karena <code>&gt; 200000</code> sudah True duluan. Programnya tidak error, hanya hasilnya salah. Coba tombol \"urutan salah\" di atas untuk melihatnya.")}` },
 { id: "nested", bab: 2, ico: "🌳", title: "if di dalam if", kisi: [2, 8], quiz: [2, 8], html: () => `
  <p>Sebuah if boleh ditaruh di dalam if lain. Jarak menjoroknya menunjukkan if itu ada di dalam bagian mana. Tekan tombol Langkah untuk mengikuti jalannya program.</p>
  <div class="lab" data-lab="trace-umur"></div>
  <p>Variabel yang isinya True atau False bisa langsung dipakai sebagai syarat. <code>if sudah_latihan:</code> artinya "kalau sudah_latihan bernilai True".</p>` },
 { id: "list", bab: 2, ico: "📦", title: "List dan metodenya", kisi: [3, 5, 7, 9, 10, 23], quiz: [3, 5, 7, 9, 10, 23], html: () => `
  <p>List adalah kumpulan data di dalam <code>[ ]</code> yang punya urutan, mirip antrean di kantin.</p>
  <div class="scroll"><table class="t"><tr><th>Kode</th><th>Yang terjadi</th></tr>
  <tr><td><code>.append(x)</code></td><td>menambah x di paling belakang</td></tr>
  <tr><td><code>.remove(x)</code></td><td>membuang nilai x, hanya yang pertama ketemu</td></tr>
  <tr><td><code>.sort()</code></td><td>mengurutkan dari kecil ke besar (teks dari A ke Z)</td></tr>
  <tr><td><code>len(list)</code></td><td>menghitung banyaknya isi (ini fungsi bawaan)</td></tr></table></div>
  <div class="lab" data-lab="list"></div>
  <h3>Metode dan fungsi bawaan</h3>
  <p>Metode ditulis setelah titik, misalnya <code>nilai.append(5)</code> dan <code>nilai.sort()</code>. Fungsi bawaan berdiri sendiri dan datanya ditaruh di dalam kurung, misalnya <code>len(nilai)</code>, <code>print()</code>, <code>int()</code>, dan <code>input()</code>.</p>
  ${trap("<code>remove(7)</code> membuang nilai 7, bukan isi di posisi ke-7. Kalau nilainya kembar, yang hilang hanya yang paling kiri. Kalau ada beberapa perintah, kerjakan sesuai urutan barisnya.")}` },
 { id: "loop", bab: 2, ico: "🔁", title: "Perulangan di dalam perulangan", kisi: [16], quiz: [16], html: () => `
  ${codeR(`for i in range(2):\n    for j in range(3):\n        print("Halo")`)}
  <p><code>range(3)</code> berisi 0, 1, 2, jadi tiga kali. Setiap kali loop luar berputar, loop dalam jalan sampai habis. Banyaknya cetakan adalah putaran luar dikali putaran dalam.</p>
  <div class="lab" data-lab="loop"></div>
  <h3>List yang isinya list</h3>
  ${codeR(`kelas = [[1, 2], [3, 4, 5]]\nfor baris in kelas:\n    for x in baris:\n        print(x)`)}
  <p>Di sini banyaknya cetakan sama dengan jumlah semua angka, yaitu 2 + 3 = 5. Jangan dikali, karena panjang barisnya tidak sama.</p>` },
 { id: "fungsi", bab: 2, ico: "🧃", title: "Fungsi: def, parameter, return", kisi: [29, 14], quiz: [29, 14], html: () => `
  ${codeR(`def hitung(a, b):\n    return a * 2 + b\n\nprint(hitung(3, 4))   # 10`)}
  <p>Bayangkan blender. Bahan yang dimasukkan adalah parameter (di sini a=3 dan b=4), dan jus yang keluar adalah nilai return, yaitu 10. Baris <code>def</code> hanya merakit blendernya. Blender baru bekerja ketika fungsinya dipanggil.</p>
  <h3>Soal gabungan fungsi, list, dan if</h3>
  <div class="lab" data-lab="trace-lomba"></div>` },
 { id: "greedy", bab: 2, ico: "💵", title: "Greedy untuk uang kembalian", kisi: [12, 17, 18, 24, 27, 30], quiz: [12, 17, 18, 24, 27, 30], html: () => `
  <p>Greedy artinya rakus. Di setiap langkah, ambil pecahan terbesar yang masih muat, kurangi sisanya, lalu ulangi sampai sisanya nol.</p>
  <div class="lab" data-lab="greedy"></div>
  ${codeR(`kembalian = int(input("Kembalian: "))\npecahan = [100000, 50000, 20000, 10000, 5000]\nfor p in pecahan:\n    jumlah = kembalian // p\n    if jumlah > 0:\n        print(jumlah, "lembar", p)\n    kembalian = kembalian % p`)}
  <div class="scroll"><table class="t"><tr><th>Operasi</th><th>Arti</th><th>Contoh</th></tr>
  <tr><td><code>//</code></td><td>hasil bagi, dibulatkan ke bawah</td><td><code>130000 // 100000 = 1</code></td></tr>
  <tr><td><code>%</code></td><td>sisa bagi</td><td><code>130000 % 100000 = 30000</code></td></tr></table></div>
  ${trap("Kalau pecahannya diurutkan dari yang kecil, semuanya habis jadi lembar 5.000. Kembalian 230.000 jadi 46 lembar, coba sendiri di atas. Kalau list-nya acak, program tetap mengikuti urutan list. Di soal kasir, hitung dulu kembaliannya dari uang yang dibayar dikurangi harga belanja.")}` },
 { id: "dnc", bab: 2, ico: "✂️", title: "Divide and conquer", kisi: [20, 26], quiz: [20, 26], html: () => `
  <p>Masalah yang besar dibelah dua, masing-masing bagian diselesaikan, lalu hasilnya digabung. Fungsi yang memanggil dirinya sendiri seperti ini disebut fungsi rekursif.</p>
  ${codeR(`def maksimum(data):\n    if len(data) == 1:\n        return data[0]\n    else:\n        tengah = len(data) // 2\n        kiri = maksimum(data[:tengah])\n        kanan = maksimum(data[tengah:])\n        return kiri if kiri > kanan else kanan\n\nprint(maksimum([2, 7, 4]))`)}
  <div class="scroll"><table class="t"><tr><td><code>data[:2]</code></td><td>ambil yang sebelum posisi 2: [9,4,6,1] jadi [9, 4]</td></tr>
  <tr><td><code>data[2:]</code></td><td>ambil mulai posisi 2: [9,4,6,1] jadi [6, 1]</td></tr>
  <tr><td><code>5 // 2</code></td><td>hasilnya 2 (dibulatkan ke bawah)</td></tr></table></div>
  <div class="lab" data-lab="dnc"></div>
  <p>Polanya tetap: list berisi n angka selalu butuh 2n − 1 pemanggilan, jadi 3 angka butuh 5 dan 4 angka butuh 7. Nilai yang dikembalikan selalu angka terbesar.</p>` },
 { id: "bug", bab: 2, ico: "🐞", title: "Bug dan debugging", kisi: [11, 13, 15, 19, 21, 25, 28], quiz: [11, 13, 15, 19, 21, 25, 28], html: () => `
  <p>Bug adalah kesalahan di dalam program, dan debugging adalah pekerjaan mencari lalu membetulkannya. Kesalahannya dibagi tiga jenis:</p>
  <div class="scroll"><table class="t wide"><tr><th></th><th style="color:var(--warn)">Syntax</th><th style="color:var(--gold)">Runtime</th><th style="color:var(--c2)">Logical</th></tr>
  <tr><td>Artinya</td><td>salah tulis, Python tidak mengerti</td><td>macet waktu dijalankan</td><td>jalan lancar, tapi hasilnya salah</td></tr>
  <tr><td>Pesan error</td><td>ada, sebelum program jalan</td><td>ada, di tengah jalan</td><td>tidak ada</td></tr>
  <tr><td>Contoh</td><td><code>if x =&gt; 5:</code><br>lupa <code>:</code><br>kurung tidak ditutup</td><td><code>"Rian" - 1</code><br><code>10 / 0</code><br>hasil <code>input()</code> dibandingkan angka</td><td><code>p + l</code> padahal harus *<br><code>4 + 5 * 2</code><br>urutan if terbalik</td></tr></table></div>
  <div class="lab" data-lab="bug"></div>
  <h3>Urutan operasi hitung</h3><p><code>*</code> dan <code>/</code> dikerjakan sebelum <code>+</code> dan <code>-</code>. Jadi <code>4 + 5 * 2</code> hasilnya 14, sedangkan <code>(4 + 5) * 2</code> hasilnya 18.</p>
  <h3>Cara mendebug</h3><p>Baca pesan errornya dulu, karena di situ tertulis jenis kesalahan dan nomor barisnya. Buka baris itu, betulkan, lalu jalankan lagi dan coba dengan beberapa nilai. Di halaman Python kamu bisa berlatih memperbaiki program yang rusak.</p>
  <h3>Komentar #</h3><p>Baris yang diawali <code>#</code> tidak dijalankan. Biasanya dipakai untuk catatan, atau untuk mematikan sebagian kode sementara.</p>
  ${trap("<code>input()</code> selalu menghasilkan teks. Bungkus dengan <code>int(input(...))</code> sebelum dibandingkan dengan angka.")}` },
 { id: "esai2", bab: 2, ico: "✍️", title: "Menjawab esai Bab 2", kisi: [], quiz: null, html: () => `
  ${box("ide", "Esai debugging", "Periksa titik dua, indentasi, kurung dan petik, koma di dalam <code>print</code>, <code>input()</code> yang lupa dibungkus <code>int()</code>, operator yang tertukar (* dengan +, &gt;= dengan =&gt;), dan huruf besar seperti <code>Print</code>. Untuk setiap bug, tulis barisnya, apa yang salah, jenis errornya, dan alasannya.")}
  ${box("ide", "Esai tabel diskon", "Kerjakan baris per baris. Tentukan syarat yang True, hitung diskonnya, lalu kurangkan dari harga belanja. Hati-hati dengan angka yang pas di batas: <code>&gt; 200000</code> berarti 200.000 tidak termasuk.")}
  ${box("ide", "Esai menulis program", "Bentuknya hampir selalu seperti ini, tinggal ganti nama variabel, angka, dan teksnya:" + code(`for i in range(3):\n    nilai = int(input("Masukkan nilai: "))\n    if nilai >= 85:\n        print("Sangat Mampu")\n    elif nilai >= 70:\n        print("Mampu")\n    else:\n        print("Perlu Latihan")`))}
  <a class="btn full" href="#/esai" style="display:block;text-align:center;text-decoration:none">Latihan esai dengan contoh jawaban</a>` },
 { id: "data", bab: 3, ico: "🪪", title: "Data pribadi", kisi: [31, 33], quiz: [31, 33], html: () => `
  <p>Menurut UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP), data pribadi adalah data tentang seseorang yang bisa dipakai untuk mengenali orang itu, baik sendiri maupun setelah digabung dengan data lain.</p>
  <div class="grid">
   <div class="card" style="margin:0;background:var(--c3s)"><b>Data umum</b><br><span class="small">nama lengkap, jenis kelamin, kewarganegaraan, agama, status perkawinan, dan data yang baru bisa mengenali orang setelah digabung (no. HP, tanggal lahir)</span></div>
   <div class="card" style="margin:0;background:var(--warns)"><b>Data spesifik</b><br><span class="small">kesehatan, biometrik (sidik jari, wajah), genetik, catatan kejahatan, data anak, keuangan pribadi</span></div></div>
  <p>Kalau data ini bocor, orang jahat bisa memakainya untuk menipu, membuat akun atau pinjol atas namamu, membobol akunmu, atau menyebar hoaks.</p>
  ${trap("Pilihan yang bilang data \"selalu aman\" atau \"tidak pernah disalahgunakan\" hampir selalu salah.")}` },
 { id: "fipps", bab: 3, ico: "📋", title: "Prinsip FIPPs", kisi: [45], quiz: [45], html: () => `
  <p>FIPPs (Fair Information Practice Principles) adalah aturan tentang bagaimana aplikasi harus memperlakukan datamu. UU PDP juga berpijak pada prinsip ini.</p>
  <div class="scroll"><table class="t wide"><tr><th>Prinsip</th><th>Artinya</th><th>Contoh pelanggaran</th></tr>
  <tr><td>Notice</td><td>kamu diberi tahu</td><td>data diambil diam-diam</td></tr>
  <tr><td>Choice</td><td>kamu boleh menolak</td><td>tidak ada tombol Tolak</td></tr>
  <tr><td>Access</td><td>kamu boleh melihat dan membetulkan data</td><td>tidak bisa cek atau hapus data</td></tr>
  <tr><td>Integrity & Security</td><td>data akurat dan dijaga</td><td>bocor, disimpan tanpa enkripsi</td></tr>
  <tr><td>Enforcement</td><td>ada aturan dan sanksi</td><td>pelanggar dibiarkan</td></tr></table></div>
  <div class="lab t3" data-lab="fipps"></div>` },
 { id: "enkripsi", bab: 3, ico: "🔐", title: "Enkripsi dan sandi Caesar", kisi: [34, 35, 36], quiz: [34, 35, 36], html: () => `
  <p>Enkripsi mengubah data menjadi kode acak yang hanya bisa dibaca oleh orang yang memegang kuncinya. Enkripsi dipakai di WhatsApp, situs HTTPS yang ada ikon gemboknya, e-banking, dan penyimpanan awan.</p>
  <p>Pada end-to-end encryption, pesan dikunci di HP pengirim dan baru dibuka di HP penerima. Server di tengahnya hanya melihat kode acak, jadi yang bisa membaca cuma pengirim dan penerima.</p>
  <div class="lab t3" data-lab="caesar"></div>
  ${trap("Di ujung alfabet hurufnya memutar ke awal: X jadi A, Y jadi B, Z jadi C. Untuk mendekripsi, geser ke arah sebaliknya.")}` },
 { id: "aman", bab: 3, ico: "🧷", title: "Kebiasaan aman dan 2FA", kisi: [38, 44], quiz: [38, 44], html: () => `
  <div class="scroll"><table class="t"><tr><th>Kebiasaan</th><th>Contohnya</th></tr>
  <tr><td>Tidak asal berbagi data</td><td>alamat, no. HP, nama sekolah, dan foto KTP tidak diunggah sembarangan</td></tr>
  <tr><td>Password kuat dan berbeda</td><td>campuran huruf besar, huruf kecil, angka, dan simbol</td></tr>
  <tr><td>Menyalakan 2FA</td><td>setelah password, masih harus memasukkan kode OTP</td></tr>
  <tr><td>Mengecek izin aplikasi</td><td>aplikasi senter yang minta akses kontak sebaiknya ditolak</td></tr>
  <tr><td>Memperbarui aplikasi</td><td>pembaruan biasanya berisi perbaikan keamanan</td></tr></table></div>
  <p>2FA ibarat rumah dengan dua kunci. Kalau password-mu dicuri, pencurinya masih butuh kode yang dikirim ke HP-mu.</p>
  ${trap("Password yang sama untuk semua akun berbahaya, karena satu bocor berarti semuanya terbuka. WiFi publik juga jangan dipakai untuk e-banking.")}` },
 { id: "ancaman", bab: 3, ico: "🎣", title: "Jenis ancaman siber", kisi: [32, 37, 41, 43], quiz: [32, 37, 41, 43], html: () => `
  <div class="scroll"><table class="t wide"><tr><th>Ancaman</th><th>Cara kerjanya</th><th>Cara menghindari</th></tr>
  <tr><td>Phishing</td><td>pesan, email, atau tautan palsu yang memancing kamu mengisi data</td><td>jangan klik, periksa pengirimnya, nyalakan filter spam</td></tr>
  <tr><td>Malware</td><td>program jahat seperti virus, trojan, dan spyware</td><td>jangan mengunduh sembarangan, pakai antivirus</td></tr>
  <tr><td>Ransomware</td><td>mengunci file lalu meminta tebusan</td><td>rajin backup, jangan buka file atau USB asing</td></tr>
  <tr><td>Pencurian identitas</td><td>data orang lain dipakai untuk akun palsu atau pinjol</td><td>jangan unggah KTP, nyalakan 2FA</td></tr>
  <tr><td>Social engineering</td><td>menyamar dan memainkan kepercayaan korban, lewat chat, telepon, atau bertemu langsung</td><td>pastikan dulu lewat jalur resmi</td></tr></table></div>
  <p>Phishing adalah salah satu bentuk social engineering. Sebaliknya, social engineering tidak harus lewat email atau tautan.</p>
  <h3>Ancaman yang memakai AI</h3><p>Deepfake adalah gambar, video, atau suara palsu buatan AI. Spear phishing buatan AI berupa email penipuan yang terasa personal dan alami. Ada juga chatbot palsu yang ujung-ujungnya meminta OTP. Phishing dan malware biasa tidak harus memakai AI.</p>
  <div class="lab t3" data-lab="ancaman"></div>` },
 { id: "stc", bab: 3, ico: "✋", title: "Stop, Think, Connect", kisi: [39], quiz: [39], html: () => `
  <p>Ini kampanye keamanan internet dari National Cyber Security Alliance (NCSA) di Amerika Serikat, dimulai tahun 2010.</p>
  <div class="grid">
   <div class="card" style="margin:0;background:#fee2e2"><b>Stop</b><div class="small">Berhenti sebentar sebelum mengklik, mengunduh, atau membalas.</div></div>
   <div class="card" style="margin:0;background:#fef3c7"><b>Think</b><div class="small">Siapa pengirimnya, apa maunya, dan apakah ini aman?</div></div>
   <div class="card" style="margin:0;background:#dcfce7"><b>Connect</b><div class="small">Lanjutkan hanya kalau sumbernya resmi, misalnya go.id atau ac.id.</div></div></div>
  <p>Selain itu, cek dulu kebenaran konten sebelum percaya. Hoaks biasanya bisa dikenali dari bahasanya yang emosional atau memaksa. Antivirus, VPN, dan browser dengan perlindungan phishing juga membantu.</p>` },
 { id: "deteksi", bab: 3, ico: "🕵️", title: "Mengenali konten buatan AI", kisi: [40, 42], quiz: [40, 42], html: () => `
  <div class="grid">
   <div class="card" style="margin:0;background:var(--c3s)"><b>Video deepfake</b><ul class="small" style="padding-left:18px;margin:4px 0">
    <li>gerak bibir tidak pas dengan suara</li><li>ekspresi kaku</li><li>cahaya di wajah janggal</li><li>mata jarang berkedip, kepala terlalu diam</li><li>suara datar seperti robot</li></ul></div>
   <div class="card" style="margin:0;background:var(--c3s)"><b>Gambar buatan AI</b><ul class="small" style="padding-left:18px;margin:4px 0">
    <li>latar aneh atau kabur</li><li>telinga kiri dan kanan tidak sama</li><li>gigi atau mulut janggal</li><li>rambut menyatu dengan latar</li><li>aksesori tidak wajar</li><li>jumlah jari salah</li></ul></div></div>
  <p>Untuk teks, cek sumbernya dan bandingkan dengan media yang terpercaya. Teks buatan AI sering terlalu umum dan berulang-ulang. Chatbot atau suara palsu biasanya membalas terlalu cepat, tidak bisa keluar dari skripnya, dan suaranya terlalu datar atau terlalu sempurna.</p>
  <div class="lab t3" data-lab="ciri"></div>
  <h3>Contoh nyata</h3>
  <p>Semua gambar, video, dan suara di bawah ini benar-benar buatan AI, diambil dari Wikimedia Commons. Bandingkan yang lama dengan yang baru.</p>
  <h4>AI beberapa tahun lalu</h4>
  <div class="gal">
   ${fig("media/ai-craiyon.jpg", "Craiyon, sekitar 2022", "Wajahnya meleleh, matanya tidak jelas, dan tangannya seperti gumpalan. Waktu itu hasil AI gampang sekali dikenali.")}
   ${fig("media/ai-stylegan.jpg", "StyleGAN2, sekitar 2020", "Wajahnya sudah meyakinkan, tapi pinggirannya berantakan. Ada gumpalan aneh di kedua pojok bawah dan garis nyasar di atas kepala.")}
   ${vid("media/vid-anjing.mp4", "Video Runway Gen-2, 2023", "Kepala anjingnya bergoyang tanpa sebab, mulutnya tidak membentuk kata apa pun, dan bendera di belakangnya bergerak kaku.")}
  </div>
  <h4>AI sekarang</h4>
  <div class="gal">
   ${fig("media/ai-jas.jpg", "ChatGPT, 2025", "Hampir tidak ada yang janggal. Cahayanya rapi, tangannya tidak kelihatan, latarnya polos. Dari gambarnya saja, ini nyaris mustahil ditebak.")}
   ${fig("media/ai-pejabat.jpg", "Foto \"pejabat\" buatan AI", "Kelihatan resmi, tapi pin di jasnya cuma gumpalan kuning tanpa lambang, dan telepon di pojok kiri bawah menyatu dengan meja.")}
   ${vid("media/vid-bodycam.mp4", "Video Sora, 2025", "Rekaman kamera polisi palsu. Gerakannya sangat meyakinkan. Petunjuknya ada di jam di pojok kanan atas, yang lompat mundur dari 21:14:30 ke 21:14:20. Ada juga tanda air Sora di kiri bawah, yang bisa saja dipotong orang.")}
  </div>
  <h4>Suara buatan AI</h4>
  <div class="card" style="margin:0"><audio controls preload="none" src="media/suara-ai.mp3" style="width:100%"></audio>
   <p class="small">Suara ini dibuat AI, membacakan teks lisensi Creative Commons dalam bahasa Inggris. Perhatikan napasnya. Pembaca manusia berhenti untuk menarik napas, kadang salah ucap sedikit, dan nadanya naik turun mengikuti makna kalimat. Suara AI biasanya terlalu rata dan tidak pernah tersendat.</p></div>
  <p>Pelajarannya, makin baru AI-nya, makin sedikit ciri yang kelihatan. Ciri-ciri di atas tetap berguna, tapi cara yang paling bisa diandalkan adalah mengecek siapa yang pertama kali mengunggah, dan apakah sumber resmi memberitakan hal yang sama.</p>
  <div class="lab t3" data-lab="asliai"></div>
  <p class="small muted">Sumber media: Wikimedia Commons. Domain publik, kecuali foto Craiyon, foto perempuan dengan kucing (ImagineUnMonde), video anjing (Lwneal), dan tiga foto asli (Crisco 1492; Marcin Konsek), yang berlisensi CC BY-SA 4.0.</p>
  ${box("ide3", "Menjawab esai Bab 3", "Untuk esai phishing dan social engineering, jelaskan keduanya, sebutkan bahwa phishing termasuk social engineering, lalu beri contoh dari cerita di soal dan cara mencegahnya. Untuk esai ciri wajah buatan AI, telinga yang tidak sama, gigi yang janggal, dan rambut yang menyatu dengan latar paling mudah ditulis. Tambahkan cara memeriksanya, misalnya memperbesar gambar atau membandingkan dengan foto asli.")}` },
];

/* ============ LABS ============ */
const LABS = {};
LABS.chain = el => {
  el.innerHTML = `<div class="lt">Geser nilai poin</div>${code("print(60 < poin < 70)")}
   <input type="range" min="50" max="80" value="65" aria-label="poin"><div class="row" style="justify-content:space-between"><span>poin = <b class="v"></b></span><span class="big r"></span></div>`;
  const r = $("input", el), f = () => { const v = +r.value, ok = 60 < v && v < 70; $(".v", el).textContent = v; const o = $(".r", el); o.textContent = ok ? "True" : "False"; o.style.color = ok ? "var(--ok)" : "var(--warn)"; };
  r.oninput = f; f();
};
LABS.gates = el => {
  el.innerHTML = `<div class="lt">Geser skornya dan lihat syarat mana yang terpenuhi</div>
   <div class="row"><button class="btn sm o1">urutan benar</button><button class="btn sm ghost o2">urutan salah</button></div>
   <input type="range" min="0" max="100" value="80" aria-label="skor" style="margin-top:10px"><div>skor = <b class="v"></b></div><div class="gates"></div><div class="outbox"></div>`;
  let wrong = false;
  const G = () => wrong ? [[60, "Perunggu"], [75, "Perak"], [90, "Emas"]] : [[90, "Emas"], [75, "Perak"], [60, "Perunggu"]];
  const f = () => {
    const v = +$("input", el).value; $(".v", el).textContent = v;
    let hit = -1; G().forEach(([t], i) => { if (hit < 0 && v >= t) hit = i; });
    $(".gates", el).innerHTML = G().map(([t, n], i) => `<div class="g ${i === hit ? "hit" : hit >= 0 && i > hit ? "skip" : "no"}"><span>${i ? "elif" : "if"} skor &gt;= ${t}:</span><span>${i === hit ? "jalan: " + n : hit >= 0 && i > hit ? "dilewati" : "False"}</span></div>`).join("")
      + `<div class="g ${hit < 0 ? "hit" : "skip"}"><span>else:</span><span>${hit < 0 ? "jalan: Coba lagi" : "dilewati"}</span></div>`;
    $(".outbox", el).textContent = hit < 0 ? "Coba lagi" : G()[hit][1];
  };
  $(".o1", el).onclick = () => { wrong = false; $(".o1", el).classList.remove("ghost"); $(".o2", el).classList.add("ghost"); f(); };
  $(".o2", el).onclick = () => { wrong = true; $(".o2", el).classList.remove("ghost"); $(".o1", el).classList.add("ghost"); f(); };
  $("input", el).oninput = f; f();
};
LABS.diskon = el => {
  el.innerHTML = `<div class="lt">Kasir diskon</div><label>Belanja: <input type="number" step="10000" min="0" value="180000"></label><div class="gates"></div><div class="card" style="margin:8px 0 0"><div class="row" style="justify-content:space-between"><span>Diskon</span><b class="d"></b></div><div class="row" style="justify-content:space-between"><span>Total bayar</span><b class="big t"></b></div></div>`;
  const G = [[500000, .20], [300000, .15], [100000, .10]];
  const f = () => {
    const b = Math.max(0, +$("input", el).value || 0); let hit = G.findIndex(([t]) => b > t);
    $(".gates", el).innerHTML = G.map(([t, p], i) => `<div class="g ${i === hit ? "hit" : hit >= 0 && i > hit ? "skip" : "no"}"><span>${i ? "elif" : "if"} belanja &gt; ${t}:</span><span>${i === hit ? "diskon " + p * 100 + "%" : ""}</span></div>`).join("")
      + `<div class="g ${hit < 0 ? "hit" : "skip"}"><span>else:</span><span>${hit < 0 ? "tanpa diskon" : ""}</span></div>`;
    const d = hit < 0 ? 0 : G[hit][1] * b; $(".d", el).textContent = rp(d); $(".t", el).textContent = rp(b - d);
  };
  $("input", el).oninput = f; f();
};
function traceLab(el, title, src, steps) {
  const lines = src.trim().split("\n");
  el.innerHTML = `<div class="lt">${title}</div><div class="trace"><pre class="code">${lines.map((l, i) => `<span class="ln" data-i="${i}">${hl(l) || " "}</span>`).join("")}</pre>
   <div><b class="small">Isi variabel</b><div class="vars"></div><b class="small">Output</b><div class="outbox"></div><p class="small note"></p></div></div>
   <div class="row"><button class="btn sm ghost prev">◀ Mundur</button><button class="btn sm next">Langkah ▶</button><span class="small muted cnt"></span></div>`;
  let k = 0;
  const show = () => {
    const s = steps[k];
    $$(".ln", el).forEach(x => x.classList.toggle("on", +x.dataset.i === s.l));
    const prev = k ? steps[k - 1].v : {};
    $(".vars", el).innerHTML = Object.entries(s.v).map(([a, b]) => `<div class="${JSON.stringify(prev[a]) !== JSON.stringify(b) ? "new" : ""}"><span>${a}</span><span>${esc(b)}</span></div>`).join("") || `<span class="muted small">(kosong)</span>`;
    $(".outbox", el).textContent = s.o || ""; $(".note", el).textContent = s.n || ""; $(".cnt", el).textContent = `${k + 1}/${steps.length}`;
  };
  $(".next", el).onclick = () => { if (k < steps.length - 1) { k++; show(); } else burst($(".next", el), ["⭐"]); };
  $(".prev", el).onclick = () => { if (k) { k--; show(); } };
  show();
}
LABS["trace-umur"] = el => traceLab(el, "Jalankan baris demi baris", `umur = 14
if umur >= 17:
    print("Dewasa")
else:
    if umur >= 12:
        print("Remaja")
    else:
        print("Anak")`, [
  { l: 0, v: { umur: 14 }, n: "umur diisi 14." }, { l: 1, v: { umur: 14 }, n: "Apakah 14 >= 17? Tidak, jadi program lompat ke else." },
  { l: 3, v: { umur: 14 }, n: "Sekarang ada di dalam else yang luar." }, { l: 4, v: { umur: 14 }, n: "Apakah 14 >= 12? Ya, jadi masuk ke sini." },
  { l: 5, v: { umur: 14 }, o: "Remaja", n: "Remaja dicetak dan programnya selesai. Bagian Anak tidak pernah dijalankan." }]);
LABS["trace-lomba"] = el => traceLab(el, "Tabel jejak", `def cek_lomba(poin):
    if poin >= 80:
        return "lolos"
    else:
        return "gagal"
peserta = [Rafi 85, Nadia 70]
lolos = []
for p in peserta:
    hasil = cek_lomba(p["poin"])
    if hasil != "gagal":
        lolos.append(p["nama"])
print(lolos)`, [
  { l: 0, v: {}, n: "Baris def hanya membuat fungsinya. Isinya belum dijalankan." }, { l: 5, v: { peserta: "Rafi 85, Nadia 70" } },
  { l: 6, v: { peserta: "Rafi 85, Nadia 70", lolos: "[]" } },
  { l: 7, v: { p: "Rafi 85", lolos: "[]" }, n: "Putaran pertama, p berisi data Rafi." },
  { l: 8, v: { p: "Rafi 85", hasil: '"lolos"', lolos: "[]" }, n: "cek_lomba(85) dijalankan. 85 >= 80, jadi hasilnya \"lolos\"." },
  { l: 10, v: { p: "Rafi 85", hasil: '"lolos"', lolos: "['Rafi']" }, n: "\"lolos\" memang tidak sama dengan \"gagal\", jadi Rafi dimasukkan ke list." },
  { l: 7, v: { p: "Nadia 70", hasil: '"lolos"', lolos: "['Rafi']" }, n: "Putaran kedua, p berisi data Nadia." },
  { l: 8, v: { p: "Nadia 70", hasil: '"gagal"', lolos: "['Rafi']" }, n: "cek_lomba(70) dijalankan. 70 tidak sampai 80, jadi hasilnya \"gagal\"." },
  { l: 9, v: { p: "Nadia 70", hasil: '"gagal"', lolos: "['Rafi']" }, n: "\"gagal\" sama dengan \"gagal\", jadi syaratnya False dan Nadia tidak dimasukkan." },
  { l: 11, v: { lolos: "['Rafi']" }, o: "['Rafi']", n: "Loop selesai, list-nya dicetak." }]);
LABS.list = el => {
  let L = ["Novel", "Komik"];
  el.innerHTML = `<div class="lt">Main dengan list</div><div class="mono small">buku = <span class="repr"></span></div><div class="cells" style="margin:8px 0"></div>
   <div class="row"><input type="text" value="Kamus" aria-label="isi" style="max-width:140px">
   <button class="btn sm ap">.append()</button><button class="btn sm teal rm">.remove()</button><button class="btn sm ghost so">.sort()</button><button class="btn sm ghost rs">ulang</button></div>
   <div class="outbox" style="margin-top:8px"></div>`;
  const draw = (anim) => {
    $(".cells", el).innerHTML = L.map((x, i) => `<span class="cell" style="${anim ? "" : "animation:none"}">${esc(x)}</span>`).join("") || "<span class='muted'>[ ] kosong</span>";
    $(".repr", el).textContent = "[" + L.map(x => isNaN(x) ? `'${x}'` : x).join(", ") + "]";
  };
  const val = () => { const v = $("input", el).value.trim(); return v; };
  const say = t => $(".outbox", el).textContent = t;
  $(".ap", el).onclick = () => { const v = val(); if (!v) return; L.push(v); draw(false); const c = $$(".cell", el).pop(); c.style.animation = ""; c.classList.add("hl"); say(`buku.append("${v}") menaruh ${v} di paling belakang.`); };
  $(".rm", el).onclick = () => {
    if (el._busy) return;
    const v = val(), i = L.indexOf(v);
    if (i < 0) return say(`ValueError: "${v}" tidak ada di list. Ini runtime error.`);
    el._busy = true; L.splice(i, 1);
    const c = $$(".cell", el)[i]; c.classList.add("out"); say(`remove("${v}") membuang yang pertama ketemu, di posisi ${i}.`);
    setTimeout(() => { el._busy = false; draw(false); }, reduce ? 0 : 340);
  };
  $(".so", el).onclick = () => { L.sort((a, b) => (isNaN(a) || isNaN(b)) ? a.localeCompare(b) : a - b); draw(true); say("sort() mengurutkan dari kecil ke besar, atau dari A ke Z untuk teks."); };
  $(".rs", el).onclick = () => { L = ["6", "3", "6", "9"]; draw(true); $("input", el).value = "6"; say("Sekarang coba remove(6). Angka 6 yang mana yang hilang?"); };
  draw(true); say("Ketik sesuatu, lalu tekan salah satu tombol.");
};
LABS.loop = el => {
  el.innerHTML = `<div class="lt">Berapa kali "Halo" dicetak?</div><div class="mono small">for i in range(<b class="a"></b>):<br>&nbsp;&nbsp;&nbsp;&nbsp;for j in range(<b class="b"></b>):</div>
   <div class="row"><label class="small">luar <input type="range" min="1" max="5" value="2" class="ra"></label><label class="small">dalam <input type="range" min="1" max="6" value="3" class="rb"></label></div>
   <div class="loopgrid"></div><div class="row"><button class="btn sm play">▶ Jalankan</button><span class="big tot"></span></div>`;
  let timer;
  const draw = () => {
    clearInterval(timer); const a = +$(".ra", el).value, b = +$(".rb", el).value;
    $(".a", el).textContent = a; $(".b", el).textContent = b;
    const g = $(".loopgrid", el); g.style.gridTemplateColumns = `repeat(${b},1fr)`; g.style.maxWidth = b * 64 + "px";
    g.innerHTML = Array.from({ length: a * b }, (_, k) => `<div title="i=${Math.floor(k / b)}, j=${k % b}">i${Math.floor(k / b)} j${k % b}</div>`).join("");
    $(".tot", el).textContent = `${a} × ${b} = ${a * b}`;
  };
  $(".ra", el).oninput = draw; $(".rb", el).oninput = draw;
  $(".play", el).onclick = () => {
    clearInterval(timer); const cells = $$(".loopgrid div", el); cells.forEach(c => c.classList.remove("on"));
    let k = 0; timer = setInterval(() => { if (k >= cells.length) { clearInterval(timer); burst($(".tot", el)); return; } cells[k++].classList.add("on"); $(".tot", el).textContent = `Halo ke-${k}`; if (k === cells.length) $(".tot", el).textContent = `Total ${k} kali`; }, reduce ? 1 : 180);
  };
  draw();
};
LABS.greedy = el => {
  el.innerHTML = `<div class="lt">Kasir greedy</div>
   <div class="row"><label>Kembalian Rp <input type="number" step="5000" min="0" max="1000000" value="165000" style="max-width:150px"></label></div>
   <div class="row" style="margin-top:8px"><button class="btn sm o1">urut dari besar</button><button class="btn sm ghost o2">urut dari kecil</button></div>
   <div class="steps small" style="margin-top:8px"></div><div class="bills" style="margin-top:6px"></div><div class="big tot"></div>`;
  let asc = false;
  const f = () => {
    let k = Math.max(0, Math.min(1000000, +$("input", el).value || 0));
    const P = asc ? [5000, 10000, 20000, 50000, 100000] : [100000, 50000, 20000, 10000, 5000];
    const steps = [], bills = [];
    for (const p of P) { const n = Math.floor(k / p); if (n > 0) { steps.push(`${rp(k)} // ${p / 1000}rb = <b>${n}</b> lembar, sisa ${rp(k % p)}`); for (let i = 0; i < Math.min(n, 60); i++) bills.push(p); } k %= p; }
    $(".steps", el).innerHTML = steps.map(s => `<div>${s}</div>`).join("") + (k ? `<div style="color:var(--warn)">Sisa ${rp(k)} tidak bisa dibayar (bukan kelipatan 5.000)</div>` : "");
    $(".bills", el).innerHTML = bills.map((p, i) => `<span class="bill b${p / 1000}" style="animation-delay:${Math.min(i, 30) * 60}ms">${p / 1000}rb</span>`).join("");
    const n = steps.reduce((s, t) => s + +t.match(/<b>(\d+)<\/b>/)[1], 0);
    $(".tot", el).textContent = `${n} lembar`;
  };
  $(".o1", el).onclick = () => { asc = false; $(".o1", el).classList.remove("ghost"); $(".o2", el).classList.add("ghost"); f(); };
  $(".o2", el).onclick = () => { asc = true; $(".o2", el).classList.remove("ghost"); $(".o1", el).classList.add("ghost"); f(); };
  $("input", el).onchange = f; $("input", el).oninput = () => { clearTimeout(el._t); el._t = setTimeout(f, 350); };
  f();
};
LABS.dnc = el => {
  el.innerHTML = `<div class="lt">Gambar pemanggilan maksimum()</div><div class="row"><input type="text" value="2, 7, 4" aria-label="data"><button class="btn sm go">Gambar</button></div>
   <div class="tree"></div><div class="small res"></div>`;
  const go = () => {
    const d = $("input", el).value.split(/[ ,]+/).filter(Boolean).map(Number).filter(x => !isNaN(x)).slice(0, 8);
    if (!d.length) return;
    const lv = []; let calls = 0;
    const rec = (a, depth) => { calls++; (lv[depth] ??= []).push(a); if (a.length === 1) return a[0]; const t = Math.floor(a.length / 2); return Math.max(rec(a.slice(0, t), depth + 1), rec(a.slice(t), depth + 1)); };
    const mx = rec(d, 0); let k = 0;
    $(".tree", el).innerHTML = lv.map(row => `<div class="lvl">${row.map(a => `<span class="node ${a.length === 1 ? "leaf" : ""}" style="animation-delay:${(k++) * 120}ms">[${a.join(", ")}]</span>`).join("")}</div>`).join("");
    const t = Math.floor(d.length / 2);
    $(".res", el).innerHTML = `tengah = ${d.length} // 2 = <b>${t}</b>, kiri <code>[${d.slice(0, t)}]</code>, kanan <code>[${d.slice(t)}]</code><br>Jumlah pemanggilan: <b>${calls}</b> (2×${d.length}−1). Hasilnya <b>${mx}</b>.`;
  };
  $(".go", el).onclick = go; go();
};
function sortGame(el, title, items, cats, t3 = true) {
  el.classList.toggle("t3", t3);
  let i = 0, score = 0; const order = [...items].sort(() => Math.random() - .5);
  const show = () => {
    if (i >= order.length) { el.innerHTML = `<div class="lt">${title}</div><div class="big" style="text-align:center">${score}/${order.length} benar</div><button class="btn sm again">Main lagi</button>`; $(".again", el).onclick = () => sortGame(el, title, items, cats, t3); return; }
    const [txt, ans, why] = order[i];
    el.innerHTML = `<div class="lt">${title} <span class="muted small">(${i + 1}/${order.length})</span></div><div class="scn">${txt}</div><div class="choices">${cats.map(c => `<button>${c}</button>`).join("")}</div><div class="why small"></div>`;
    $$(".choices button", el).forEach(b => b.onclick = () => {
      if (el._lock) return; el._lock = true; const ok = b.textContent === ans;
      b.classList.add(ok ? "right" : "wrong"); if (!ok) $$(".choices button", el).find(x => x.textContent === ans).classList.add("right");
      if (ok) { score++; burst(b); }
      $(".why", el).innerHTML = `<div class="exp ${ok ? "ok" : "no"}">${ok ? "Betul. " : "Jawabannya <b>" + ans + "</b>. "}${why}</div><button class="btn sm nx" style="margin-top:8px">Lanjut</button>`;
      $(".nx", el).onclick = () => { el._lock = false; i++; show(); };
    });
  };
  show();
}
LABS.bug = el => sortGame(el, "Tebak jenis bug", [
  [`<code>if nilai =&gt; 70:</code>`, "Syntax", "Python tidak mengenal =>. Yang benar >=."],
  [`<code>print("Halo"</code>`, "Syntax", "Kurung tutupnya tidak ada."],
  [`<code>hasil = "Rian" - 1</code>`, "Runtime", "Teks tidak bisa dikurangi angka. Kesalahannya baru muncul waktu dijalankan (TypeError)."],
  [`<code>bagian = 10 / 0</code>`, "Runtime", "Tidak ada bilangan yang bisa dibagi nol, jadi program berhenti dengan ZeroDivisionError."],
  [`<code>luas = panjang + lebar</code> (untuk luas persegi panjang)`, "Logical", "Programnya jalan, tapi rumusnya salah. Luas itu panjang kali lebar."],
  [`<code>rata = a + b / 2</code>`, "Logical", "Pembagian dikerjakan duluan, jadi hasilnya salah. Seharusnya (a + b) / 2."],
  [`<code>umur = input()</code> lalu <code>umur &gt;= 17</code>`, "Runtime", "input() menghasilkan teks, dan teks tidak bisa dibandingkan dengan angka (TypeError)."],
  [`<code>else</code> (tanpa titik dua)`, "Syntax", "Baris if, elif, else, for, dan def harus diakhiri titik dua."],
  [`Diskon 10% dicek sebelum diskon 25%`, "Logical", "Urutan syaratnya terbalik. Programnya tidak error, hanya hasilnya salah."],
  [`<code>Print("Hai")</code>`, "Runtime", "Python tidak mengenal Print dengan P besar, jadi muncul NameError waktu dijalankan."],
], ["Syntax", "Runtime", "Logical"], false);
LABS.ancaman = el => sortGame(el, "Ancaman apa ini?", [
  ["SMS: \"Paket tertahan, klik bit.ly/xx dan isi nomor kartu ATM.\"", "Phishing", "Ada tautan palsu yang memancing kamu mengisi data."],
  ["Semua file di laptop terkunci, muncul pesan: \"Bayar 1 juta untuk membuka.\"", "Ransomware", "File dikunci, lalu pelakunya minta tebusan."],
  ["Seseorang menelepon mengaku teknisi sekolah dan meminta password.", "Social engineering", "Pelaku menyamar lewat telepon. Tidak ada tautan, jadi ini bukan phishing."],
  ["Game bajakan yang diunduh diam-diam merekam semua ketikanmu.", "Malware", "Ada program jahat (spyware) yang diam-diam terpasang."],
  ["Video kepala sekolah \"mengumumkan libur\", tetapi bibirnya tidak sinkron.", "Deepfake", "Videonya diubah dengan AI."],
  ["\"CS\" di DM menjawab super cepat, tidak nyambung, lalu meminta OTP.", "Chatbot palsu", "Ini bot AI yang menyamar sebagai customer service."],
  ["Foto KTP-mu dipakai orang lain untuk pinjol.", "Pencurian identitas", "Data pribadimu dipakai orang lain atas namamu."],
], ["Phishing", "Malware", "Ransomware", "Social engineering", "Pencurian identitas", "Deepfake", "Chatbot palsu"]);
LABS.fipps = el => sortGame(el, "Prinsip mana yang dilanggar?", [
  ["Aplikasi diam-diam mengambil lokasimu tanpa memberi tahu.", "Notice", "Kamu tidak diberi tahu."],
  ["Aplikasi meminta akses kamera, tetapi tidak ada tombol \"Tolak\".", "Choice", "Kamu tidak bisa menolak."],
  ["Kamu ingin melihat dan menghapus data akunmu, tetapi tidak ada caranya.", "Access", "Kamu tidak bisa melihat atau membetulkan datamu."],
  ["Password pengguna disimpan tanpa enkripsi lalu bocor.", "Integrity & Security", "Datanya tidak dijaga dengan aman."],
  ["Perusahaan yang membocorkan data tidak pernah diberi sanksi.", "Enforcement", "Pelanggarnya tidak dihukum."],
], ["Notice", "Choice", "Access", "Integrity & Security", "Enforcement"]);
LABS.asliai = el => {
  const items = [
    ["ai-craiyon", true, "Buatan AI (Craiyon). Wajah dan tangannya meleleh."],
    ["asli-tari", false, "Foto asli. Penari Bali dari kelompok Sekar Jepun, 2014. Foto asli boleh saja terlihat sangat indah."],
    ["ai-stylegan", true, "Buatan AI (StyleGAN2). Lihat gumpalan aneh di pojok bawah dan garis di atas kepala."],
    ["asli-jalan", false, "Foto asli dari Kutaisi, Georgia, 2014. Tulisan di payung itu huruf Georgia sungguhan, dan orang-orang di belakang bentuknya utuh."],
    ["ai-kucing", true, "Buatan AI. Matanya terlalu lebar dan bening, dan benda kuning di depannya tidak jelas apa."],
    ["asli-mobil", false, "Foto asli dari Georgia, 2014. Pantulan di kaca dan debu di mobilnya wajar."],
    ["ai-jas", true, "Buatan AI (ChatGPT, 2025). Kalau kamu tertipu, itu wajar. Foto seperti ini hampir tidak punya ciri."],
    ["ai-pejabat", true, "Buatan AI. Pin di jasnya cuma gumpalan, dan teleponnya menyatu dengan meja."]];
  let i = 0, score = 0;
  const show = () => {
    if (i >= items.length) {
      el.innerHTML = `<div class="lt">Asli atau AI?</div><div class="big" style="text-align:center">${score}/${items.length} benar</div>
        <p class="small">Gambar AI yang lama gampang ditebak, yang baru jauh lebih sulit. Karena itu, kalau ragu, cek sumbernya dan jangan langsung disebarkan.</p><button class="btn sm again">Main lagi</button>`;
      $(".again", el).onclick = () => { i = 0; score = 0; show(); };
      return;
    }
    const [f, ai, why] = items[i];
    el.innerHTML = `<div class="lt">Asli atau AI? <span class="muted small">(${i + 1}/${items.length})</span></div>
      <img class="quizimg" src="media/${f}.jpg" alt="gambar ${i + 1}">
      <div class="choices"><button data-a="0">Foto asli</button><button data-a="1">Buatan AI</button></div><div class="why small"></div>`;
    $$(".choices button", el).forEach(b => b.onclick = () => {
      if ($(".why", el).innerHTML) return;
      const ok = (b.dataset.a === "1") === ai;
      if (ok) score++;
      b.classList.add(ok ? "right" : "wrong");
      if (!ok) $$(".choices button", el).find(x => (x.dataset.a === "1") === ai).classList.add("right");
      $(".why", el).innerHTML = `<div class="exp ${ok ? "ok" : "no"}">${ok ? "Betul. " : ""}${why}</div><button class="btn sm nx" style="margin-top:8px">Lanjut</button>`;
      $(".nx", el).onclick = () => { i++; show(); };
    });
  };
  show();
};
LABS.ciri = el => sortGame(el, "Ciri konten AI atau bukan?", [
  ["Mata orang di video jarang berkedip.", "Ciri AI", "Gerak matanya tidak wajar."],
  ["Foto beresolusi sangat tinggi.", "Bukan", "Resolusi tinggi bukan bukti buatan AI."],
  ["Tangan di foto punya 6 jari.", "Ciri AI", "AI memang sering salah menggambar jari."],
  ["Intonasi suara alami dan bervariasi.", "Bukan", "Itu justru ciri video asli."],
  ["Kacamata hanya ada di satu sisi wajah.", "Ciri AI", "Aksesorinya tidak wajar."],
  ["Bibir telat mengikuti suara.", "Ciri AI", "Bibir yang tidak pas dengan suara adalah ciri deepfake."],
  ["Ada nama fotografer di pojok foto.", "Bukan", "Nama fotografer tidak ada hubungannya dengan AI."],
  ["Rambut tampak menyatu dengan latar belakang.", "Ciri AI", "Tepi rambutnya kabur dan menyatu dengan latar."],
], ["Ciri AI", "Bukan"]);
LABS.caesar = el => {
  const A = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  el.innerHTML = `<div class="lt">Sandi Caesar</div><div class="row"><input type="text" value="MAKAN" maxlength="20" aria-label="teks" style="text-transform:uppercase">
   <button class="btn sm teal dir">Enkripsi</button></div><label class="small">geser: <b class="g"></b><input type="range" min="1" max="25" value="3"></label>
   <div class="alpha"></div><div class="outbox" style="margin-top:8px;font-size:20px;letter-spacing:3px"></div>`;
  let dec = false;
  const f = () => {
    const g = +$("input[type=range]", el).value, s = dec ? -g : g; $(".g", el).textContent = g;
    const t = $("input[type=text]", el).value.toUpperCase().replace(/[^A-Z ]/g, "");
    const used = new Set(t);
    $(".alpha", el).innerHTML = [...A].map((c, i) => `<div class="${used.has(c) ? "hl" : ""}">${c}<b>${A[(i + s + 26) % 26]}</b></div>`).join("");
    $(".outbox", el).textContent = [...t].map(c => c === " " ? " " : A[(A.indexOf(c) + s + 26) % 26]).join("");
  };
  $(".dir", el).onclick = () => { dec = !dec; $(".dir", el).textContent = dec ? "Dekripsi" : "Enkripsi"; f(); };
  $$("input", el).forEach(i => i.oninput = f); f();
};

/* ============ KUIS ============ */
const topikName = { kondisi: "Percabangan", list: "List", "loop-fungsi": "Loop & fungsi", greedy: "Greedy", dnc: "Divide & conquer", bug: "Bug & debugging", data: "Data pribadi & FIPPs", enkripsi: "Enkripsi", ancaman: "Ancaman siber", "ai-konten": "Konten AI" };
const topikOf = k => Object.keys(B.topik).find(t => B.topik[t].includes(k));
const topicPage = k => TOPICS.find(t => t.kisi.includes(k));
let CURQ = null;
function quiz(...a) { CURQ = () => runQuiz(...a); location.hash = "#/q/" + Date.now().toString(36); }
function runQuiz(title, qs, exam, key) {
  $("header h1").textContent = title;
  let i = 0, picks = [];
  const v = $("main");
  const show = () => {
    const q = qs[i];
    v.innerHTML = `<div class="qtop"><span class="small muted">${i + 1}/${qs.length}</span><div class="prog"><i style="width:${i / qs.length * 100}%"></i></div><span class="chip ${q.kisi > 30 ? "t" : ""}">${topikName[topikOf(q.kisi)]}</span></div>
     <div class="card fade"><div>${esc(q.q)}</div>${q.code ? code(q.code) : ""}
     ${q.opts.map((o, j) => `<button class="opt" data-j="${j}"><span class="L">${"ABCD"[j]}</span><span>${esc(o)}</span></button>`).join("")}
     <div class="fb"></div></div>`;
    $$(".opt", v).forEach(b => b.onclick = () => pick(+b.dataset.j));
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };
  const pick = j => {
    const q = qs[i]; if (picks[i] !== undefined) return; picks[i] = j;
    const ok = j === q.ans; ST.ans[q.id] = ok; save();
    const bs = $$(".opt", v); bs.forEach(b => b.disabled = true);
    if (exam) { bs[j].classList.add("sel"); const h = location.hash; setTimeout(() => { if (location.hash === h) next(); }, reduce ? 0 : 260); return; }
    bs[q.ans].classList.add("right"); if (!ok) bs[j].classList.add("wrong"); else burst(bs[j]);
    const tp = topicPage(q.kisi);
    $(".fb", v).innerHTML = `<div class="exp ${ok ? "ok" : "no"}"><b>${ok ? "Betul." : "Belum tepat. Jawabannya " + "ABCD"[q.ans] + "."}</b><br>${esc(q.exp)}${!ok && tp ? `<br><a href="#/t/${tp.id}">Baca lagi materi ${tp.title}</a>` : ""}</div>
      <button class="btn full" style="margin-top:10px">${i < qs.length - 1 ? "Lanjut" : "Lihat hasil"}</button>`;
    $(".fb .btn", v).onclick = next;
  };
  const next = () => { i++; i < qs.length ? show() : result(); };
  const result = () => {
    const ok = qs.filter((q, k) => picks[k] === q.ans).length, sc = Math.round(ok / qs.length * 100);
    if (key) { ST.best[key] = Math.max(ST.best[key] || 0, sc); save(); }
    const per = {};
    qs.forEach((q, k) => { const t = topikOf(q.kisi); (per[t] ??= [0, 0]); per[t][1]++; if (picks[k] === q.ans) per[t][0]++; });
    const wrong = qs.map((q, k) => [q, k]).filter(([q, k]) => picks[k] !== q.ans);
    const weak = Object.entries(per).filter(([, [a, b]]) => a / b < .7).map(([t]) => topikName[t]);
    v.innerHTML = `<div class="card fade" style="text-align:center"><div class="muted">${esc(title)}</div><div class="score">${sc}</div>
      <div>${ok} dari ${qs.length} benar ${sc >= 85 ? "" : sc >= 70 ? "Sedikit lagi." : "Baca lagi materinya, lalu coba ulang."}</div></div>
      <div class="card"><h3 style="margin-top:0">Hasil per topik</h3>${Object.entries(per).map(([t, [a, b]]) => `
        <div style="margin:8px 0"><div class="row" style="justify-content:space-between"><span>${topikName[t]}</span><b>${a}/${b}</b></div>
        <div class="prog"><i style="width:${a / b * 100}%;background:${a / b >= .7 ? "var(--ok)" : "var(--warn)"}"></i></div></div>`).join("")}
        <p class="small">${weak.length ? `Yang masih lemah: <b>${weak.join(", ")}</b>. Baca lagi topiknya di tab Belajar, lalu ulangi soal yang salah.` : "Semua topik sudah di atas 70%."}</p></div>
      ${wrong.length ? `<div class="card"><h3 style="margin-top:0">Soal yang salah</h3><div class="revlist">${wrong.map(([q, k]) => `<div class="it"><b>No. ${q.kisi}.</b> ${esc(q.q.slice(0, 110))}${q.q.length > 110 ? "…" : ""}<br>
        Jawabanmu: <span style="color:var(--warn)">${esc(q.opts[picks[k]] ?? "-")}</span>, yang benar: <span style="color:var(--ok)">${esc(q.opts[q.ans])}</span><br><span class="muted">${esc(q.exp)}</span></div>`).join("")}</div>
        <button class="btn full redo" style="margin-top:10px">Ulangi yang salah (${wrong.length})</button></div>` : ""}
      <a class="btn ghost full" href="#/kuis" style="display:block;text-align:center;text-decoration:none">Kembali ke menu kuis</a>`;
    if (sc >= 85) setTimeout(() => burst($(".score", v), ["🎉", "⭐", "🏆", "✨"]), 200);
    const r = $(".redo", v); if (r) r.onclick = () => quiz("Ulang soal yang salah", wrong.map(([q]) => q), false);
  };
  show();
}
const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);

/* ============ HALAMAN ============ */
const pages = {
  home() {
    const n = Object.keys(ST.ans).length, ok = Object.values(ST.ans).filter(Boolean).length, read = Object.keys(ST.read).length;
    return [`Koding & KA · ASAS I`, `
    <div class="hero fade"><h2>Halo!</h2><div>Ini tempat belajar untuk ujian Koding & KA. Pilih mau mulai dari mana.</div>
      <div class="row small" style="margin-top:10px;gap:14px"><span>${read}/${TOPICS.length} topik dibaca</span><span>${n} soal dicoba</span><span>${n ? Math.round(ok / n * 100) : 0}% benar</span></div></div>
    <div class="grid" style="margin-top:12px">
      <a class="tile b2" href="#/belajar"><div class="ico">📖</div><b>Belajar</b><span class="small muted">17 topik pendek</span></a>
      <a class="tile b3" href="#/lab"><div class="ico">🧪</div><b>Lab interaktif</b><span class="small muted">alat yang bisa dimainkan</span></a>
      <a class="tile b2" href="#/kuis"><div class="ico">🎯</div><b>Kuis & Tryout</b><span class="small muted">140 soal dengan pembahasan</span></a>
      <a class="tile b2" href="#/py"><div class="ico">🐍</div><b>Coba Python</b><span class="small muted">tulis dan perbaiki kode</span></a>
      <a class="tile b3" href="#/esai"><div class="ico">✍️</div><b>Esai</b><span class="small muted">20 soal dengan contoh jawaban</span></a></div>
    <div class="card"><b>Isi ujian</b><p class="small">PG nomor 1 sampai 30 dari Bab 2 (koding) dan nomor 31 sampai 45 dari Bab 3 (keamanan siber). Esai 1 sampai 3 dari Bab 2, esai 4 dan 5 dari Bab 3.</p>
      <div class="chips">${Object.entries(B.kisi).map(([k, v]) => `<span class="chip ${k > 30 ? "t" : ""}">${k} ${v}</span>`).join("")}</div></div>`];
  },
  belajar() {
    const tile = t => `<a class="tile b${t.bab}" href="#/t/${t.id}"><span class="no">${ST.read[t.id] ? "✓" : ""}</span><div class="ico">${t.ico}</div><b>${t.title}</b>
      ${t.kisi.length ? `<span class="small muted">soal no. ${t.kisi.join(", ")}</span>` : ""}</a>`;
    return ["Belajar", `<h2>Bab 2 · Koding</h2><div class="grid">${TOPICS.filter(t => t.bab === 2).map(tile).join("")}</div>
      <h2 style="margin-top:22px">Bab 3 · Keamanan siber</h2><div class="grid">${TOPICS.filter(t => t.bab === 3).map(tile).join("")}</div>`];
  },
  t(id) {
    const t = TOPICS.find(x => x.id === id); if (!t) return pages.home();
    ST.read[id] = 1; save();
    const k = TOPICS.indexOf(t), nx = TOPICS[k + 1];
    return [t.title, `<div class="fade"><div class="row">${t.kisi.map(n => `<span class="chip ${t.bab === 3 ? "t" : ""}">soal no. ${n}</span>`).join("")}</div>
      <h2>${t.title}</h2>${t.html()}
      ${t.quiz ? `<button class="btn full tq" style="margin-top:14px">Latihan soal topik ini</button>` : ""}
      ${nx ? `<a class="btn ghost full" style="display:block;text-align:center;text-decoration:none;margin-top:10px" href="#/t/${nx.id}">Topik berikutnya: ${nx.title}</a>` : ""}</div>`,
      () => { const b = $(".tq"); if (b) b.onclick = () => quiz(t.title, shuffle(B.mc.filter(q => t.quiz.includes(q.kisi))), false); }];
  },
  lab() {
    const L = [["chain", "⚖️", "Perbandingan berantai"], ["gates", "🚦", "Gerbang if-elif"], ["diskon", "🏷️", "Kasir diskon"], ["trace-umur", "🌳", "Jejak nested if"], ["trace-lomba", "🧃", "Jejak fungsi dan list"],
      ["list", "📦", "Main dengan list"], ["loop", "🔁", "Nested loop"], ["greedy", "💵", "Kasir greedy"], ["dnc", "✂️", "Pohon rekursi"], ["bug", "🐞", "Tebak jenis bug"],
      ["caesar", "🔐", "Sandi Caesar"], ["ancaman", "🎣", "Ancaman apa ini?"], ["fipps", "⚖️", "Prinsip FIPPs"], ["ciri", "🕵️", "Ciri konten AI"], ["asliai", "🖼️", "Asli atau AI?"]];
    return ["Lab interaktif", `<p class="muted">Semua alat ini jalan tanpa internet.</p><div class="grid">${L.map(([id, i, n], k) => `<a class="tile ${k > 9 ? "b3" : "b2"}" href="#/l/${id}"><div class="ico">${i}</div><b>${n}</b></a>`).join("")}</div>`];
  },
  q() { return ["Kuis", "", () => CURQ ? CURQ() : (location.hash = "#/kuis")]; },
  l(id) { return ["Lab", `<div class="lab" data-lab="${esc(id)}"></div><a class="btn ghost full" href="#/lab" style="display:block;text-align:center;text-decoration:none">Kembali ke daftar lab</a>`]; },
  kuis() {
    const best = k => ST.best[k] != null ? `<span class="small">terbaik: <b>${ST.best[k]}</b></span>` : `<span class="small muted">belum dicoba</span>`;
    const wrongN = B.mc.filter(q => ST.ans[q.id] === false).length;
    return ["Kuis & Tryout", `
     <div class="grid">
      <button class="tile b2" data-m="tryout1"><div class="ico">🏁</div><b>Tryout 1</b><span class="small muted">45 PG, format ujian</span><br>${best("tryout1")}</button>
      <button class="tile b2" data-m="tryout2"><div class="ico">🏁</div><b>Tryout 2</b><span class="small muted">45 PG, format ujian</span><br>${best("tryout2")}</button>
      <button class="tile b3" data-m="asli"><div class="ico">📝</div><b>Latihan per topik</b><span class="small muted">50 PG, langsung dibahas</span><br>${best("asli")}</button>
      <button class="tile b3" data-m="salah" ${wrongN ? "" : "disabled style='opacity:.5'"}><div class="ico">🔁</div><b>Soal yang pernah salah</b><span class="small muted">${wrongN} soal</span></button>
     </div>
     <div class="card"><label class="row"><input type="checkbox" class="ex" style="width:20px;height:20px"> <span><b>Mode ujian</b>, pembahasan baru muncul setelah semua soal selesai. Cocok untuk tryout.</span></label></div>
     <h3>Per topik</h3><div class="grid">${Object.keys(B.topik).map(t => `<button class="tile ${["data", "enkripsi", "ancaman", "ai-konten"].includes(t) ? "b3" : "b2"}" data-t="${t}"><b>${topikName[t]}</b>
        <span class="small muted">${B.mc.filter(q => B.topik[t].includes(q.kisi)).length} soal</span>
        <div class="bar"><i style="width:${(() => { const q = B.mc.filter(q => B.topik[t].includes(q.kisi)); return q.filter(x => ST.ans[x.id]).length / q.length * 100; })()}%"></i></div></button>`).join("")}</div>`,
     () => {
       $$("[data-m]").forEach(b => b.onclick = () => {
         const m = b.dataset.m, ex = $(".ex").checked;
         if (m === "salah") return quiz("Soal yang pernah salah", shuffle(B.mc.filter(q => ST.ans[q.id] === false)), false);
         const qs = B.mc.filter(q => q.set === m);
         quiz({ tryout1: "Tryout 1", tryout2: "Tryout 2", asli: "Latihan per topik" }[m], m === "asli" ? shuffle(qs) : qs, ex && m !== "asli", m);
       });
       $$("[data-t]").forEach(b => b.onclick = () => quiz(topikName[b.dataset.t], shuffle(B.mc.filter(q => B.topik[b.dataset.t].includes(q.kisi))), $(".ex").checked));
     }];
  },
  esai() {
    const lab = { asli: "Latihan", tryout1: "Tryout 1", tryout2: "Tryout 2" };
    const fmt = a => /\n    /.test(a) ? code(a) : `<div>${esc(a).replace(/\n/g, "<br>")}</div>`;
    return ["Esai", `<p class="muted">Tulis jawabanmu di kertas dulu, baru buka contoh jawabannya.</p>` + B.essay.map((e, k) => `
      <div class="card"><div class="row"><span class="chip ${e.kisi > 3 ? "t" : ""}">Esai ${e.kisi} · ${B.esai[e.kisi]}</span><span class="small muted">${lab[e.set]}</span></div>
      <p>${esc(e.q).replace(/\n/g, "<br>")}</p>${e.code ? code(e.code) : ""}
      <details><summary class="btn sm ghost" style="display:inline-block">Lihat contoh jawaban</summary><div class="exp ok">${fmt(e.ans)}</div></details></div>`).join("")];
  },
};

/* ============ router ============ */
function route() {
  const [, p = "", arg] = (location.hash || "#/").split("/");
  const fn = pages[p || "home"] || pages.home;
  const [title, html, after] = fn(arg && decodeURIComponent(arg));
  $("header h1").textContent = title;
  $(".back").style.visibility = p ? "visible" : "hidden";
  $("main").innerHTML = html;
  $$("[data-lab]").forEach(el => { const f = LABS[el.dataset.lab]; if (f) { el.classList.add("lab"); f(el); } });
  if (after) after();
  const tab = { "": "home", belajar: "belajar", t: "belajar", lab: "lab", l: "lab", kuis: "kuis", esai: "kuis", q: "kuis", py: "py" }[p] || "home";
  $$("nav.tabs a").forEach(a => a.classList.toggle("on", a.dataset.tab === tab));
  window.scrollTo(0, 0);
}
addEventListener("hashchange", route);
addEventListener("DOMContentLoaded", () => {
  $(".back").onclick = () => history.length > 1 ? history.back() : (location.hash = "#/");
  route();
});
