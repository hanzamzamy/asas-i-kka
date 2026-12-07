"""Sumber tunggal bank soal. Jalankan: python3 -I src/questions.py  -> src/questions.json (+ verifikasi)."""
import json, io, contextlib, pathlib, textwrap

Q = []          # pilihan ganda
E = []          # esai

def mc(set_, kisi, q, opts, ans, exp, code=None, run=False):
    """ans = huruf A-D. run=True -> kode dijalankan & output harus sama dengan opsi jawaban."""
    Q.append(dict(set=set_, kisi=kisi, q=q, code=textwrap.dedent(code).strip("\n") if code else None,
                  opts=opts, ans="ABCD".index(ans), exp=exp, run=run))

def es(set_, kisi, q, ans, code=None):
    E.append(dict(set=set_, kisi=kisi, q=q, code=textwrap.dedent(code).strip("\n") if code else None, ans=ans))

DISKON = """
if belanja > 500000:
    diskon = 0.20 * belanja
elif belanja > 300000:
    diskon = 0.15 * belanja
elif belanja > 100000:
    diskon = 0.10 * belanja
else:
    diskon = 0
total_bayar = belanja - diskon"""

MAKS = """
def maksimum(data):
    if len(data) == 1:
        return data[0]
    else:
        tengah = len(data) // 2
        kiri = maksimum(data[:tengah])
        kanan = maksimum(data[tengah:])
        return kiri if kiri > kanan else kanan"""

PEC = "Pecahan yang tersedia: Rp100.000, Rp50.000, Rp20.000, Rp10.000, Rp5.000."

# ======================================================================
# SET "asli" — latihan per topik
# ======================================================================
S = "asli"
mc(S,1,"Perhatikan kode berikut. Output dari kode tersebut adalah ....",
   ["False","65","Error","True"],"D","65 berada di antara 60 dan 70 (70 tidak termasuk), jadi True.",
   "poin = 65\nprint(60 < poin < 70)", run=True)
mc(S,2,"Output dari kode tersebut adalah ....",["Gugur","Masuk final","Ikut latihan ulang","Error"],"A",
   "62 tidak >= 70 → masuk else. sudah_latihan False → else dalam → Gugur.",
   """
skor_lomba = 62
sudah_latihan = False
if skor_lomba >= 70:
    print("Masuk final")
else:
    if sudah_latihan:
        print("Ikut latihan ulang")
    else:
        print("Gugur")""", run=True)
mc(S,3,"Output dari kode tersebut adalah ....",["['Kamus', 'Novel', 'Komik']","['Novel', 'Komik', 'Kamus']","['Novel', 'Komik']","Error"],"B",
   "append() menambah di paling belakang.", 'buku = ["Novel", "Komik"]\nbuku.append("Kamus")\nprint(buku)', run=True)
mc(S,4,"Koperasi sekolah memakai kode diskon berikut. Seorang siswa berbelanja Rp450.000. Pernyataan yang paling tepat adalah ....",
   ["Program mengalami runtime error.","Siswa tidak mendapat diskon.",
    "Siswa mendapat diskon 10%, padahal seharusnya 25%, karena kondisi pertama sudah terpenuhi sehingga kondisi kedua tidak pernah dicek.",
    "Siswa mendapat diskon 25% karena belanjanya lebih dari Rp400.000."],"C",
   "450.000 > 200.000 sudah benar duluan, jadi elif tidak pernah dicek. Syarat yang paling besar harus ditaruh paling atas.",
   """
if total > 200000:
    diskon = 0.10 * total
elif total > 400000:
    diskon = 0.25 * total
else:
    diskon = 0""")
mc(S,5,"Manakah yang merupakan metode pada list?",[".append()","len()","print()","int()"],"A",
   "Metode ditulis setelah titik: list.append(). len, print, int adalah fungsi bawaan.")
mc(S,6,"Pesan \"Lambat\" akan muncul jika ....",["waktu ≤ 10","waktu ≤ 20","waktu < 10","waktu > 20"],"D",
   "else jalan kalau semua syarat di atasnya salah: bukan ≤10 dan bukan ≤20 → waktu > 20.",
   """
if waktu <= 10:
    print("Cepat")
elif waktu <= 20:
    print("Sedang")
else:
    print("Lambat")""")
mc(S,7,"Output dari kode tersebut adalah ....",["[88, 72, 45]","[45, 72, 88]","[72, 45, 88]","[88, 45, 72]"],"B",
   "sort() mengurutkan dari kecil ke besar.","skor = [88, 45, 72]\nskor.sort()\nprint(skor)", run=True)
mc(S,8,"Output dari kode tersebut adalah ....",["Dewasa","Anak","Remaja","Error"],"C",
   "14 tidak >= 17 → else; 14 >= 12 → Remaja.",
   """
umur = 14
if umur >= 17:
    print("Dewasa")
else:
    if umur >= 12:
        print("Remaja")
    else:
        print("Anak")""", run=True)
mc(S,9,"Isi daftar setelah baris kedua adalah ....",["[4, 2]","[4, 7, 2]","[7, 2]","[4, 2, 7]"],"A",
   "remove(7) menghapus NILAI 7 (bukan posisi ke-7).","daftar = [4, 7, 2]\ndaftar.remove(7)\nprint(daftar)", run=True)
mc(S,10,"Output dari kode tersebut adalah ....",["[3, 9]","[6, 3, 9]","[6, 3, 6, 9]","[3, 6, 9]"],"D",
   "remove() hanya menghapus kemunculan PERTAMA.","daftar = [6, 3, 6, 9]\ndaftar.remove(6)\nprint(daftar)", run=True)
mc(S,11,"Kode manakah yang menyebabkan syntax error?",['print("Hai")',"if nilai => 5:","total = 2 * 4","harga = 3000"],"B",
   "Python tidak kenal =>. Yang benar >= (tanda > dulu, baru =).")
mc(S,12,"Kasir harus memberi kembalian Rp165.000. "+PEC+" Dengan strategi greedy, jumlah lembar paling sedikit adalah ....",
   ["3 lembar","5 lembar","4 lembar","6 lembar"],"C","100.000 + 50.000 + 10.000 + 5.000 → 4 lembar.")
mc(S,13,"Jenis bug pada kode tersebut adalah ....",["runtime error","syntax error","logical error","tidak ada bug"],"A",
   "Penulisan benar, tapi saat dijalankan teks tidak bisa dikurangi angka → TypeError → runtime error.",'nama = "Rian"\nhasil = nama - 1')
mc(S,14,"Output dari kode tersebut adalah ....",["['Nadia']","[]","['Rafi', 'Nadia']","['Rafi']"],"D",
   "Rafi 85 → lolos; Nadia 70 → gagal. Hanya Rafi yang di-append.",
   """
def cek_lomba(poin):
    if poin >= 80:
        return "lolos"
    else:
        return "gagal"
peserta = [{"nama": "Rafi", "poin": 85}, {"nama": "Nadia", "poin": 70}]
lolos = []
for p in peserta:
    hasil = cek_lomba(p["poin"])
    if hasil != "gagal":
        lolos.append(p["nama"])
print(lolos)""", run=True)
mc(S,15,"Istilah untuk menyebut kesalahan dalam program adalah ....",["debug","bug","byte","bitmap"],"B","Kesalahan = bug. Memperbaikinya = debugging.")
mc(S,16,'Jumlah kata "Halo" yang tercetak adalah ....',["2","3","6","9"],"C","Luar 2 kali × dalam 3 kali = 6.",
   'for i in range(2):\n    for j in range(3):\n        print("Halo")')
mc(S,17,"Kembalian Rp75.000. "+PEC+" Jumlah lembar paling sedikit dengan greedy adalah ....",["3 lembar","2 lembar","4 lembar","5 lembar"],"A",
   "50.000 + 20.000 + 5.000 → 3 lembar.")
mc(S,18,"Jika pecahan disusun dari yang TERKECIL (Rp5.000, Rp10.000, Rp20.000, Rp50.000, Rp100.000) lalu kembalian Rp230.000 dihitung dengan cara yang sama, jumlah lembarnya adalah ....",
   ["23 lembar","5 lembar","230 lembar","46 lembar"],"D","Rp5.000 dipakai duluan sampai habis: 230.000 ÷ 5.000 = 46 lembar. Boros!")
mc(S,19,"Ketika program menampilkan pesan error, langkah pertama yang paling tepat adalah ....",
   ["menghapus seluruh kode dan menulis ulang","membaca pesan error dengan cermat untuk mengetahui jenis error dan barisnya","mengabaikan pesan error","meminta teman mengerjakan programnya"],"B",
   "Pesan error memberi tahu JENIS dan BARIS kesalahan.")
mc(S,20,"Untuk data [9, 4, 6, 1], bagian kiri pada pemanggilan pertama adalah ....",["[9, 4]","[9]","[6, 1]","[4, 6]"],"A",
   "tengah = 4 // 2 = 2 → data[:2] = [9, 4].", MAKS)
mc(S,21,"Tanda # pada kode Python digunakan untuk ....",["membuat variabel baru","mengulang perintah","menonaktifkan kode sementara (komentar) agar lebih mudah mencari kesalahan","menghitung penjumlahan"],"C",
   "Baris yang diawali # adalah komentar: tidak dijalankan.")
mc(S,22,"Pelanggan berbelanja Rp180.000. Total bayarnya adalah ....",["Rp180.000","Rp18.000","Rp152.000","Rp162.000"],"D",
   "180.000 > 100.000 → diskon 10% = 18.000 → bayar 162.000.", DISKON)
mc(S,23,"Output dari kode tersebut adalah ....",["['Eka', 'Fajar']","['Dani', 'Fajar']","['Dani', 'Eka']","['Dani', 'Eka', 'Fajar']"],"B",
   "Eka dihapus.",'daftar = ["Dani", "Eka", "Fajar"]\ndaftar.remove("Eka")\nprint(daftar)', run=True)
mc(S,24,"Mengapa pada program kembalian pecahan diurutkan dari yang terbesar?",
   ["agar program tidak perlu variabel","agar program lebih lambat","agar jumlah lembar kembalian sedikit","agar kembalian dicetak sebagai tulisan"],"C",
   "Pecahan besar dulu → lembar paling sedikit.")
mc(S,25,"Proses mencari dan memperbaiki kesalahan dalam kode disebut ....",["debugging","compiling","looping","printing"],"A","Debugging = membuang bug.")
mc(S,26,"Fungsi maksimum dipanggil dengan maksimum([2, 7, 4]). Jumlah pemanggilan fungsi dari awal sampai selesai (termasuk yang pertama) adalah ....",
   ["3","4","5","6"],"C","[2,7,4] → [2] dan [7,4] → [7] dan [4]. Total 5 pemanggilan.", MAKS)
mc(S,27,"Kembalian Rp130.000. "+PEC+" Jumlah lembar paling sedikit dengan greedy adalah ....",["2 lembar","4 lembar","5 lembar","3 lembar"],"D",
   "100.000 + 20.000 + 10.000 → 3 lembar.")
mc(S,28,"Program ini ingin menghitung (4 + 5) × 2, tetapi hasilnya 14. Jenis bug pada kode tersebut adalah ....",
   ["syntax error","logical error","runtime error","tidak ada bug"],"B","* dikerjakan sebelum + → 4 + 10 = 14. Tidak error, tapi hasil salah → logical. Perbaikan: (4 + 5) * 2.",
   "hasil = 4 + 5 * 2\nprint(hasil)")
mc(S,29,"Output dari kode tersebut adalah ....",["10","7","11","Error"],"A","3 × 2 + 4 = 10.","def hitung(a, b):\n    return a * 2 + b\nprint(hitung(3, 4))", run=True)
mc(S,30,"Kembalian Rp260.000. "+PEC+" Dengan greedy, jumlah lembar paling sedikit adalah ....",["5 lembar","3 lembar","4 lembar","6 lembar"],"C",
   "100.000 × 2 + 50.000 + 10.000 → 4 lembar.")
# Bab 3 asli
mc(S,31,"Pernyataan yang tepat tentang penyalahgunaan data pribadi adalah ....",
   ["Data pribadi selalu dihapus otomatis setelah diunggah.","Data pribadi tidak pernah disalahgunakan jika akunnya dilindungi.",
    "Data pribadi yang bocor dapat dipakai untuk mengajukan pinjaman online atas nama korban.","Data pribadi selalu aman karena disimpan di server resmi."],"C",
   "Data bocor bisa dipakai untuk pencurian identitas, misalnya pinjol atas nama korban.")
mc(S,32,'Dina menerima email atas nama bank: "Akun Anda diblokir. Segera klik tautan ini dan masukkan data rekening." Ancaman ini adalah ....',
   ["Phishing","Ransomware","Deepfake","Malware"],"A","Tautan palsu yang memancing data = phishing.")
mc(S,33,"Data: (1) Nomor HP (2) Riwayat penyakit asma (3) Tanggal lahir (4) Data sidik jari. Data pribadi SPESIFIK ditunjukkan oleh ....",
   ["(1) dan (3)","(1) dan (2)","(3) dan (4)","(2) dan (4)"],"D","Kesehatan dan biometrik = data spesifik (sensitif).")
mc(S,34,"Di aplikasi chat dengan enkripsi end-to-end, pesan hanya bisa dibaca oleh ....",
   ["Admin server game","Pengirim dan penerima pesan","Penyedia wifi sekolah","Pemilik server aplikasi"],"B","Ujung ke ujung: hanya pengirim & penerima yang punya kunci.")
mc(S,35,"Tujuan utama enkripsi adalah ....",["Melindungi data agar hanya bisa dibaca pihak yang memiliki kunci","Menyebarkan data ke banyak orang","Menghapus jejak digital","Mempercepat internet"],"A","Enkripsi = mengacak data; hanya pemilik kunci yang bisa membaca.")
mc(S,36,"Kata MAKAN dienkripsi dengan sandi Caesar geser 3 ke kanan. Hasilnya ....",["PDNDM","LZJZL","PDNDQ","NBLBQ"],"C","M→P, A→D, K→N, A→D, N→Q.")
mc(S,37,"Pernyataan yang TIDAK tepat mengenai rekayasa sosial adalah ....",
   ["Tujuannya mencuri info sensitif seperti kata sandi/PIN.","Pesannya sering mendesak korban segera bertindak.","Pelaku sering berpura-pura menjadi institusi tepercaya.","Serangan ini hanya bisa terjadi melalui email."],"D",
   "Rekayasa sosial bisa lewat telepon, chat, bahkan tatap muka.")
mc(S,38,"Fungsi verifikasi dua langkah (2FA) adalah ....",["Mempercepat unggah foto","Menambah lapisan keamanan setelah password","Menghapus riwayat login","Menyimpan password di server"],"B","2FA = kunci kedua setelah password.")
mc(S,39,"Prinsip pertama dalam kampanye Stop, Think, Connect adalah ....",["Berhenti dan berpikir dulu","Klik sebelum berpikir","Bagikan informasi sebanyak mungkin","Bertindak langsung"],"A","STOP = berhenti dulu.")
mc(S,40,"Yang BUKAN ciri video deepfake adalah ....",["Bibir tidak sinkron dengan suara","Ekspresi wajah kaku","Suara jelas dan latar belakang tampak wajar","Pencahayaan wajah tidak konsisten"],"C","Yang wajar justru bukan ciri deepfake.")
mc(S,41,'Pesan di grup gaming: "Selamat! Kamu dapat voucher game. Kirim nama lengkap, alamat, dan nomor HP." Tindakan paling tepat ....',
   ["Mengirim data karena hadiahnya menarik","Tidak mengirim data, lalu melaporkan dan menghapus pesan","Mengirim data palsu saja","Meneruskan pesan ke semua anggota grup"],"B","Jangan beri data; laporkan dan hapus.")
mc(S,42,"Foto sekolah tampak realistis, tetapi jendela di satu lantai letaknya tidak beraturan dan saling bertabrakan. Petunjuk paling tepat bahwa foto ini buatan AI ....",
   ["Ukuran file besar","Resolusi sangat tinggi","Warna terlalu cerah","Adanya detail objek yang tidak masuk akal"],"D","AI sering gagal di detail: objek janggal/bertabrakan.")
mc(S,43,"(1) Phishing (2) Chatbot palsu (3) Malware (4) Deepfake. Ancaman yang menggunakan AI ditunjukkan oleh ....",
   ["(2) dan (4)","(1) dan (3)","(1) dan (2)","(3) dan (4)"],"A","Chatbot palsu & deepfake pasti pakai AI.")
mc(S,44,"Yang BUKAN cara aman berselancar di internet adalah ....",
   ["Kata sandi berbeda di tiap akun","Mengaktifkan verifikasi dua langkah","Menyimpan PIN di catatan ponsel lalu membagikannya ke grup chat","Berhati-hati memakai WiFi publik"],"C","Membagikan PIN jelas tidak aman.")
mc(S,45,"Aplikasi gim mengumpulkan lokasi pemain dan menjualnya ke perusahaan iklan tanpa pemberitahuan; pemain tidak diberi pilihan menolak. Prinsip FIPPs yang paling dilanggar ....",
   ["Access","Notice dan Choice","Integrity & Security","Tidak ada"],"B","Tanpa pemberitahuan = Notice; tanpa pilihan = Choice.")
mc(S,44,"Pernyataan yang tepat tentang hoaks adalah ....",["Hoaks selalu untuk hiburan","Info lembaga resmi tak mungkin salah","Berita viral pasti benar","Hoaks dapat disebarkan untuk menipu atau memengaruhi pendapat orang"],"D","Hoaks punya tujuan: menipu/menggiring opini.")
mc(S,40,'Di grup kelas beredar video kepala sekolah "Ujian dibatalkan" tanpa sumber. Langkah pertama yang tepat ....',
   ["Cek pengumuman di akun resmi sekolah atau tanya guru","Langsung bagikan","Berkomentar menebak asli/palsu","Mengabaikan tanpa cek"],"A","Verifikasi ke sumber resmi.")
mc(S,42,"Ciri yang paling kuat menunjukkan gambar dibuat oleh AI ....",["Resolusi tinggi","Latar hitam","Jumlah jari pada tangan tidak wajar","Ada nama fotografer"],"C","Jari berlebih/kurang = ciri klasik gambar AI.")
mc(S,39,"Dalam tahap Connect, tindakan yang tepat adalah ....",["Mengirim info sebelum diperiksa","Klik tautan orang tak dikenal","Membagikan tautan ke semua kontak","Terhubung hanya dengan situs resmi, misalnya berakhiran go.id atau ac.id"],"D","Connect = terhubung hanya jika yakin resmi.")
mc(S,44,"Lani memakai password yang sama untuk semua akun. Risiko utamanya ....",["Akun lebih lambat dibuka","Jika satu akun bocor, akun lain juga bisa dibobol","Tidak bisa pakai 2FA","Harus bayar biaya tambahan"],"B","Satu kunci untuk semua pintu.")

# ======================================================================
# TRYOUT 1
# ======================================================================
T = "tryout1"
mc(T,1,"Output dari kode tersebut adalah ....",["75","False","True","Error"],"C","70 <= 75 benar DAN 75 < 80 benar → True.","nilai = 75\nprint(70 <= nilai < 80)", run=True)
mc(T,2,"Output dari kode tersebut adalah ....",["Lulus","Lulus bersyarat","Remedial","Error"],"B","80 >= 75 → masuk if luar. hadir False → else dalam.",
   """
nilai = 80
hadir = False
if nilai >= 75:
    if hadir:
        print("Lulus")
    else:
        print("Lulus bersyarat")
else:
    print("Remedial")""", run=True)
mc(T,3,"Output dari kode tersebut adalah ....",["['mangga', 'jeruk', 'apel']","['apel', 'jeruk']","['apel', 'mangga', 'jeruk']","['apel', 'jeruk', 'mangga']"],"D",
   "Setiap append menaruh di belakang, sesuai urutan dipanggil.",'buah = ["apel"]\nbuah.append("jeruk")\nbuah.append("mangga")\nprint(buah)', run=True)
mc(T,4,"Program nilai huruf berikut dijalankan dengan nilai = 95. Pernyataan yang paling tepat ....",
   ["Output A, karena 95 >= 90","Output C, karena kondisi pertama sudah benar sehingga elif tidak dicek; urutan kondisi harus dari yang terbesar","Output B","Program error"],"B",
   "95 >= 60 benar duluan → C. Seharusnya cek >= 90 paling atas.",
   """
if nilai >= 60:
    print("C")
elif nilai >= 80:
    print("B")
elif nilai >= 90:
    print("A")""")
mc(T,5,"Manakah yang BUKAN metode list?",[".sort()",".remove()","len()",".append()"],"C","len() fungsi bawaan: len(list), bukan list.len().")
mc(T,6,'Pesan "Perak" akan muncul jika ....',["skor >= 90","75 <= skor < 90","skor >= 75","60 <= skor < 75"],"B",
   "Perak: tidak lolos >= 90, tapi lolos >= 75.",
   """
if skor >= 90:
    print("Emas")
elif skor >= 75:
    print("Perak")
elif skor >= 60:
    print("Perunggu")
else:
    print("Coba lagi")""")
mc(T,7,"Output dari kode tersebut adalah ....",["['Citra', 'Andi', 'Budi']","['Andi', 'Budi', 'Citra']","['Citra', 'Budi', 'Andi']","['Budi', 'Andi', 'Citra']"],"B",
   "Teks diurutkan seperti kamus (A–Z).",'nama = ["Citra", "Andi", "Budi"]\nnama.sort()\nprint(nama)', run=True)
mc(T,8,"Output dari kode tersebut adalah ....",["Beli + jajan","Beli saja","Uang tidak cukup","Error"],"B",
   "50.000 >= 30.000 → if luar. Sisa 20.000 < 25.000 → else → Beli saja.",
   """
saldo = 50000
harga = 30000
if saldo >= harga:
    if saldo - harga >= 25000:
        print("Beli + jajan")
    else:
        print("Beli saja")
else:
    print("Uang tidak cukup")""", run=True)
mc(T,9,"Output dari kode tersebut adalah ....",["['hijau', 'biru']","['merah', 'hijau']","['merah', 'biru']","['merah', 'hijau', 'biru']"],"A",
   "merah dihapus.",'warna = ["merah", "hijau", "biru"]\nwarna.remove("merah")\nprint(warna)', run=True)
mc(T,10,"Output dari kode tersebut adalah ....",["[1, 1]","[1, 2, 1]","[1, 1, 2]","[1, 2, 1, 2]"],"C",
   "Angka 2 PERTAMA (posisi ke-2) yang dihapus. 2 yang terakhir tetap.","x = [1, 2, 1, 2]\nx.remove(2)\nprint(x)", run=True)
mc(T,11,"Kode manakah yang menyebabkan syntax error?",['print("Halo"',"x = 5","if x == 5:","nilai = [1, 2]"],"A","Kurung tutup hilang.")
mc(T,12,"Kembalian Rp185.000. "+PEC+" Dengan greedy, jumlah lembar paling sedikit adalah ....",["4 lembar","5 lembar","6 lembar","3 lembar"],"B",
   "100 + 50 + 20 + 10 + 5 (ribu) → 5 lembar.")
mc(T,13,"Jenis bug pada kode tersebut adalah ....",["syntax error","logical error","runtime error","tidak ada bug"],"C",
   "Penulisan benar, tapi saat dijalankan pembagian dengan nol → ZeroDivisionError → runtime.","jumlah = 10\norang = 0\nbagian = jumlah / orang")
mc(T,14,"Output dari kode tersebut adalah ....",["['Ayu', 'Caca']","['Bima']","['Bima', 'Caca']","[]"],"B",
   "Ayu 90 tuntas, Bima 60 remedial, Caca 75 tuntas (>= 75). Yang masuk list: Bima.",
   """
def kategori(n):
    if n >= 75:
        return "tuntas"
    else:
        return "remedial"
data = [{"nama": "Ayu", "nilai": 90},
        {"nama": "Bima", "nilai": 60},
        {"nama": "Caca", "nilai": 75}]
remedial = []
for d in data:
    if kategori(d["nilai"]) == "remedial":
        remedial.append(d["nama"])
print(remedial)""", run=True)
mc(T,15,"Program kalkulator menampilkan 2 + 2 = 5. Hal ini menunjukkan adanya ....",["bug","debug","komentar","variabel"],"A","Kesalahan dalam program = bug.")
mc(T,16,'Jumlah tanda "*" yang tercetak adalah ....',["7","4","3","12"],"D","3 × 4 = 12.",'for i in range(3):\n    for j in range(4):\n        print("*")')
mc(T,17,"Kembalian Rp45.000. "+PEC+" Jumlah lembar paling sedikit dengan greedy ....",["3 lembar","2 lembar","4 lembar","5 lembar"],"A","20 + 20 + 5 → 3 lembar.")
mc(T,18,"Jika pecahan disusun dari yang terkecil (Rp5.000 dulu) dan kembalian Rp150.000 dihitung dengan cara greedy yang sama, jumlah lembarnya ....",
   ["2 lembar","15 lembar","30 lembar","3 lembar"],"C","Rp5.000 dipakai terus sampai habis: 150.000 ÷ 5.000 = 30.")
mc(T,19,"Program berhenti dan menampilkan: NameError: name 'totl' is not defined (line 7). Langkah pertama yang tepat ....",
   ["Menulis ulang seluruh program","Membaca pesan error lalu memeriksa baris 7","Menambah komentar di semua baris","Mengganti semua nama variabel"],"B",
   "Pesan error sudah memberi tahu jenis (NameError) dan barisnya (7).")
mc(T,20,"Fungsi maksimum dipanggil dengan data [5, 8, 3, 7, 2, 6]. Bagian KANAN pada pemanggilan pertama adalah ....",
   ["[5, 8, 3]","[7, 2, 6]","[3, 7, 2, 6]","[2, 6]"],"B","tengah = 6 // 2 = 3 → data[3:] = [7, 2, 6].", MAKS)
mc(T,21,"Output dari kode tersebut adalah ....",["Halo","tes\nHalo","tes","Error"],"A","Baris # adalah komentar → tidak dijalankan.",'# print("tes")\nprint("Halo")', run=True)
mc(T,22,"Pelanggan berbelanja Rp400.000. Total bayarnya ....",["Rp360.000","Rp340.000","Rp320.000","Rp400.000"],"B",
   "400.000 tidak > 500.000, tapi > 300.000 → diskon 15% = 60.000 → 340.000.", DISKON)
mc(T,23,"Output dari kode tersebut adalah ....",["3","1","2","Error"],"C","Rabu dihapus → sisa 2 elemen.",'hari = ["Senin", "Selasa", "Rabu"]\nhari.remove("Rabu")\nprint(len(hari))', run=True)
mc(T,24,"Strategi greedy dalam memberi kembalian berarti ....",
   ["Selalu memilih pecahan terkecil","Memilih pecahan terbesar yang masih muat pada setiap langkah","Memilih pecahan secara acak","Mencoba semua kemungkinan"],"B",
   "Greedy = rakus: ambil yang terbaik SAAT ITU.")
mc(T,25,"Rani menemukan programnya salah hitung, lalu mencari penyebabnya dan memperbaikinya. Kegiatan Rani disebut ....",
   ["looping","debugging","printing","sorting"],"B","Mencari + memperbaiki bug = debugging.")
mc(T,26,"Jumlah pemanggilan fungsi maksimum([3, 8, 5, 1]) dari awal sampai selesai (termasuk yang pertama) adalah ....",
   ["4","5","6","7"],"D","[3,8,5,1] → [3,8] → [3],[8]; [5,1] → [5],[1]. Total 1 + 2 + 4 = 7.", MAKS)
mc(T,27,"Kembalian Rp120.000. "+PEC+" Jumlah lembar paling sedikit dengan greedy ....",["2 lembar","3 lembar","4 lembar","6 lembar"],"A","100 + 20 → 2 lembar.")
mc(T,28,"Program ingin menghitung rata-rata dua nilai (80 dan 90), tetapi hasilnya 125.0. Penyebab dan jenis bugnya ....",
   ["Syntax error karena tanda /","Logical error: / dikerjakan sebelum +; seharusnya (a + b) / 2","Runtime error karena pembagian","Tidak ada bug"],"B",
   "b / 2 = 45 dulu, lalu 80 + 45 = 125. Tidak error tapi salah → logical.","a = 80\nb = 90\nrata = a + b / 2\nprint(rata)")
mc(T,29,"Output dari kode tersebut adalah ....",["9","20","45","Error"],"B","4 × 5 = 20.","def luas(p, l):\n    return p * l\nprint(luas(4, 5))", run=True)
mc(T,30,"Rina belanja Rp35.000 dan membayar Rp100.000. "+PEC+" Kasir memakai greedy. Jumlah lembar kembalian ....",
   ["2 lembar","3 lembar","4 lembar","5 lembar"],"B","Kembalian 65.000 = 50 + 10 + 5 → 3 lembar.")
mc(T,31,"Foto KTP Budi tersebar di media sosial. Akibat yang paling mungkin ....",
   ["Akun Budi otomatis lebih aman","Data Budi dipakai orang lain membuat akun palsu atau pinjol atas nama Budi","Foto akan terhapus sendiri","Tidak ada akibat apa pun"],"B","Pencurian identitas.")
mc(T,32,'SMS: "Paket Anda tertahan. Klik bit.ly/paket-cek dan isi nomor kartu ATM." Ancaman ini termasuk ....',
   ["Ransomware","Phishing","Deepfake","Spyware"],"B","Tautan palsu memancing data → phishing.")
mc(T,33,"(1) Nama lengkap (2) Rekam medis (3) Agama (4) Foto wajah untuk face unlock. Data pribadi SPESIFIK ....",
   ["(1) dan (3)","(2) dan (4)","(1) dan (2)","(3) dan (4)"],"B","Kesehatan & biometrik = spesifik.")
mc(T,34,"Server aplikasi chat dengan enkripsi end-to-end diretas. Pesan pengguna ....",
   ["Langsung terbaca peretas","Tetap tidak bisa dibaca peretas karena kuncinya hanya ada di perangkat pengirim dan penerima","Otomatis terhapus","Dikirim ulang ke semua orang"],"B","Isi tersimpan dalam bentuk acak.")
mc(T,35,"Ikon gembok dan alamat https:// pada situs menandakan ....",
   ["Situs pasti bebas hoaks","Data yang dikirim antara browser dan situs dienkripsi","Internet lebih cepat","Situs milik pemerintah"],"B","HTTPS = koneksi terenkripsi (tapi belum tentu situsnya jujur!).")
mc(T,36,"Kata BUKU dienkripsi sandi Caesar geser 3 ke kanan. Hasilnya ....",["EXNX","EXNU","DWMW","YRHR"],"A","B→E, U→X, K→N, U→X.")
mc(T,37,'Seseorang menelepon: "Saya teknisi IT sekolah, tolong sebutkan password akun belajarmu untuk perbaikan." Ini contoh ....',
   ["Malware","Social engineering","Ransomware","Enkripsi"],"B","Manipulasi psikologis dengan menyamar → social engineering.")
mc(T,38,"Contoh penerapan verifikasi dua langkah adalah ....",
   ["Password ditulis dua kali","Setelah password, harus memasukkan kode OTP yang dikirim ke HP","Login di dua perangkat","Membuat dua akun"],"B","Password (yang kamu tahu) + OTP (yang kamu punya).")
mc(T,39,"Urutan langkah yang benar dalam kerangka keamanan siber dari NCSA adalah ....",
   ["Think, Stop, Connect","Connect, Think, Stop","Stop, Think, Connect","Stop, Connect, Think"],"C","STOP → THINK → CONNECT.")
mc(T,40,"Ciri video deepfake berikut yang tepat adalah ....",
   ["Mata jarang berkedip dan kepala terlalu diam","Video diunggah akun resmi","Ukuran video kecil","Video berdurasi panjang"],"A","Gerak kepala/mata tidak natural = ciri deepfake.")
mc(T,41,'Pesan WA: "Selamat! Nomor Anda memenangkan HP. Transfer biaya admin Rp100.000 untuk klaim." Kamu tidak pernah ikut undian. Tindakan paling tepat ....',
   ["Transfer agar hadiah cepat dikirim","Abaikan, jangan transfer, blokir dan laporkan","Tanya alamat pengirim lalu datangi","Bagikan ke teman agar ikut menang"],"B","Undian yang tidak pernah diikuti + minta biaya = penipuan.")
mc(T,42,"Foto profil seseorang tampak sangat nyata, tetapi bingkai kacamatanya bengkok di satu sisi dan menyatu dengan rambut. Kesimpulan paling tepat ....",
   ["Foto diambil dengan kamera mahal","Kemungkinan gambar buatan AI karena aksesori tidak wajar","Foto hasil scan","Foto lama"],"B","Aksesori asimetris/setengah hilang = ciri gambar AI.")
mc(T,43,"(1) Ransomware (2) Spear phishing buatan AI (3) Virus dari flashdisk (4) Suara tiruan anggota keluarga. Ancaman yang diperkuat AI ....",
   ["(1) dan (3)","(2) dan (4)","(1) dan (2)","(3) dan (4)"],"B","Spear phishing AI & suara kloning = ancaman berbasis AI.")
mc(T,44,"Yang BUKAN cara aman berselancar di internet ....",
   ["Memperbarui aplikasi secara berkala","Login e-banking memakai WiFi publik kafe tanpa pengaman","Memeriksa izin aplikasi","Memakai kata sandi kuat"],"B","WiFi publik rawan disadap.")
mc(T,45,"Aplikasi belajar memberi tahu pengguna dan meminta izin, tetapi pengguna TIDAK bisa melihat atau memperbaiki data yang disimpan tentang dirinya. Prinsip FIPPs yang dilanggar ....",
   ["Notice","Choice","Access","Enforcement"],"C","Access = hak melihat/mengoreksi data milik sendiri.")

# ======================================================================
# TRYOUT 2
# ======================================================================
T = "tryout2"
mc(T,1,"Output dari kode tersebut adalah ....",["True","False","38","Error"],"B","36 <= 38 benar, tetapi 38 <= 37 salah → False.","suhu = 38\nprint(36 <= suhu <= 37)", run=True)
mc(T,2,"Output dari kode tersebut adalah ....",["Boleh naik","Harus didampingi","Tidak boleh","Error"],"B","150 >= 140 → if luar; 10 tidak >= 12 → else dalam.",
   """
tinggi = 150
usia = 10
if tinggi >= 140:
    if usia >= 12:
        print("Boleh naik")
    else:
        print("Harus didampingi")
else:
    print("Tidak boleh")""", run=True)
mc(T,3,"Output dari kode tersebut adalah ....",["2","3","[3, 1, 2]","Error"],"B","Setelah append ada 3 elemen; len() menghitung jumlahnya.","angka = [3, 1]\nangka.append(2)\nprint(len(angka))", run=True)
mc(T,4,"Kode ongkir: paket 7 kg dikenai Rp10.000, padahal seharusnya Rp25.000. Perbaikan yang tepat ....",
   ["Mengganti else menjadi elif","Menukar urutan: cek berat > 5 lebih dulu, baru berat > 1","Menghapus baris else","Mengganti > menjadi <"],"B",
   "7 > 1 sudah benar duluan. Syarat yang lebih ketat (> 5) harus di atas.",
   """
if berat > 1:
    ongkir = 10000
elif berat > 5:
    ongkir = 25000
else:
    ongkir = 5000""")
mc(T,5,"Pada kode nilai.sort(), bagian sort() disebut ....",["metode list","fungsi bawaan","variabel","operator"],"A","Dipanggil dengan titik setelah list → metode.")
mc(T,6,'Pesan "Sejuk" muncul jika ....',["suhu < 20","20 <= suhu < 30","suhu >= 30","suhu < 30"],"B","Bukan < 20, tetapi < 30.",
   """
if suhu < 20:
    print("Dingin")
elif suhu < 30:
    print("Sejuk")
else:
    print("Panas")""")
mc(T,7,"Output dari kode tersebut adalah ....",["5","9","1","2"],"C","Setelah sort: [1, 2, 5, 9]. Indeks 0 = 1.","angka = [5, 2, 9, 1]\nangka.sort()\nprint(angka[0])", run=True)
mc(T,8,"Output dari kode tersebut adalah ....",["Pagi","Sore","Malam","Error"],"B","15 tidak < 12 → else; 15 < 18 → Sore.",
   """
jam = 15
if jam < 12:
    print("Pagi")
else:
    if jam < 18:
        print("Sore")
    else:
        print("Malam")""", run=True)
mc(T,9,"Output dari kode tersebut adalah ....",["[10, 20, 40]","[10, 20, 30]","[10, 30, 40]","[20, 30, 40]"],"A","Nilai 30 dihapus.","x = [10, 20, 30, 40]\nx.remove(30)\nprint(x)", run=True)
mc(T,10,"Output dari kode tersebut adalah ....",["['Budi']","['Ani', 'Budi']","['Budi', 'Ani']","['Ani', 'Budi', 'Ani']"],"C",
   "Hanya Ani PERTAMA yang terhapus.",'absen = ["Ani", "Budi", "Ani"]\nabsen.remove("Ani")\nprint(absen)', run=True)
mc(T,11,"Kesalahan pada kode tersebut adalah ....",["Runtime error karena nilai belum diisi","Syntax error karena tidak ada titik dua setelah kondisi if","Logical error karena > seharusnya <","Tidak ada kesalahan"],"B",
   "Setiap if/elif/else/for/def harus diakhiri titik dua.",'nilai = 80\nif nilai > 70\n    print("Lulus")')
mc(T,12,"Kembalian Rp95.000. "+PEC+" Dengan greedy, jumlah lembar paling sedikit ....",["3 lembar","4 lembar","5 lembar","6 lembar"],"B","50 + 20 + 20 + 5 → 4 lembar.")
mc(T,13,"Jika pengguna mengetik 14, jenis bug pada kode tersebut ....",["syntax error","logical error","runtime error","tidak ada bug"],"C",
   'input() menghasilkan teks "14". Teks + angka → TypeError saat dijalankan.','umur = input("Umur: ")\nprint(umur + 1)')
mc(T,14,"Output dari kode tersebut adalah ....",["1","2","3","0"],"B","160 ya, 145 tidak, 150 ya → 2.",
   """
def cek(t):
    if t >= 150:
        return "ya"
    else:
        return "tidak"
tinggi = [160, 145, 150]
jumlah = 0
for t in tinggi:
    if cek(t) == "ya":
        jumlah = jumlah + 1
print(jumlah)""", run=True)
mc(T,15,"Bug dalam pemrograman adalah ....",["Proses memperbaiki program","Kesalahan dalam program yang membuat hasil tidak sesuai harapan","Jenis variabel","Perangkat keras komputer"],"B","Bug = kesalahan.")
mc(T,16,"Jumlah angka yang dicetak adalah ....",["2","3","5","6"],"C","Baris 1 berisi 2 angka, baris 2 berisi 3 angka → 5.",
   "kelas = [[1, 2], [3, 4, 5]]\nfor baris in kelas:\n    for x in baris:\n        print(x)")
mc(T,17,"Kembalian Rp70.000. "+PEC+" Jumlah lembar paling sedikit ....",["2 lembar","3 lembar","4 lembar","7 lembar"],"A","50 + 20 → 2 lembar.")
mc(T,18,"Program kembalian memakai pecahan = [20000, 100000, 50000, 10000, 5000] (tidak urut) dan memproses sesuai urutan list. Untuk kembalian Rp170.000, jumlah lembarnya ....",
   ["3 lembar","5 lembar","9 lembar","17 lembar"],"C","20.000 × 8 = 160.000 (sisa 10.000) → 10.000 × 1. Total 9. Jika urut besar→kecil cukup 3.")
mc(T,19,"Urutan langkah debugging yang tepat: (1) memperbaiki kode (2) membaca pesan error (3) menjalankan ulang untuk menguji (4) menemukan baris penyebab.",
   ["1-2-3-4","2-4-1-3","4-2-3-1","2-1-4-3"],"B","Baca → temukan → perbaiki → uji.")
mc(T,20,"Fungsi maksimum dipanggil dengan [4, 9, 1, 7, 3]. Bagian KIRI pada pemanggilan pertama ....",
   ["[4, 9, 1]","[4, 9]","[1, 7, 3]","[4]"],"B","tengah = 5 // 2 = 2 (// membulatkan ke bawah) → data[:2] = [4, 9].", MAKS)
mc(T,21,"Baris yang TIDAK dijalankan oleh Python adalah ....",["baris 1","baris 2","baris 3","semua dijalankan"],"B","Baris 2 diawali # → komentar.",
   "a = 5\n# a = a * 100\nprint(a)")
mc(T,22,"Pelanggan berbelanja Rp600.000. Total bayarnya ....",["Rp480.000","Rp510.000","Rp540.000","Rp120.000"],"A","> 500.000 → diskon 20% = 120.000 → 480.000.", DISKON)
mc(T,23,"Output dari kode tersebut adalah ....",["['nasi', 'mie', 'bakso']","['nasi', 'soto', 'bakso']","['bakso', 'nasi', 'soto']","['nasi', 'soto']"],"B",
   "mie dihapus, bakso ditambah di belakang.",'menu = ["nasi", "mie", "soto"]\nmenu.remove("mie")\nmenu.append("bakso")\nprint(menu)', run=True)
mc(T,24,"Untuk sisa kembalian Rp30.000, mengapa pecahan Rp50.000 dilewati?",
   ["Karena Rp50.000 jarang ada","Karena nilainya lebih besar dari sisa kembalian","Karena greedy selalu memilih pecahan terkecil","Karena programnya error"],"B","Hanya pecahan yang ≤ sisa yang bisa dipakai.")
mc(T,25,"Pernyataan yang tepat tentang debugging adalah ....",["Menulis kode dari nol","Proses menemukan dan memperbaiki bug","Menjalankan program berulang-ulang tanpa perubahan","Menghapus semua komentar"],"B","Debugging = menemukan + memperbaiki.")
mc(T,26,"Output dari print(maksimum([4, 11, 6, 9, 2])) adalah ....",["4","9","11","2"],"C","Fungsi membagi list terus lalu membandingkan; nilai terbesar 11.",
   MAKS.strip("\n")+"\nprint(maksimum([4, 11, 6, 9, 2]))", run=True)
mc(T,27,"Kembalian Rp235.000. "+PEC+" Jumlah lembar paling sedikit ....",["4 lembar","5 lembar","6 lembar","7 lembar"],"B","100 + 100 + 20 + 10 + 5 → 5 lembar.")
mc(T,28,"Program ingin menghitung keliling persegi panjang 2 × (p + l) dengan p = 5 dan l = 3. Output yang muncul adalah ....",["16","13","11","Error"],"B",
   "2 * 5 = 10 dulu, lalu + 3 = 13. Seharusnya 2 * (p + l) = 16 → logical error.","p = 5\nl = 3\nkeliling = 2 * p + l\nprint(keliling)", run=True)
mc(T,29,"Output dari kode tersebut adalah ....",["Halo, nama","Halo, Dewi","Dewi","Error"],"B","Parameter nama diisi \"Dewi\".",
   'def sapa(nama):\n    return "Halo, " + nama\nprint(sapa("Dewi"))', run=True)
mc(T,30,"Dodi belanja Rp145.000 dan membayar Rp200.000. "+PEC+" Kasir memakai greedy. Jumlah lembar kembalian ....",
   ["2 lembar","3 lembar","4 lembar","5 lembar"],"A","Kembalian 55.000 = 50 + 5 → 2 lembar.")
mc(T,31,"Pernyataan yang TIDAK tepat tentang data pribadi ....",
   ["Data pribadi bisa dipakai untuk membobol akun","Data pribadi tidak berharga bagi penjahat siber jika hanya berisi nama dan tanggal lahir","Data bocor bisa dipakai menyebar hoaks atas nama kita","Data pribadi adalah aset berharga"],"B",
   "Nama + tanggal lahir sering dipakai menebak password atau menyamar.")
mc(T,32,"Ciri utama serangan phishing adalah ....",
   ["Mengunci file lalu meminta tebusan","Memancing korban lewat pesan/tautan palsu agar menyerahkan data","Merusak perangkat keras","Membuat video palsu"],"B","Phishing = memancing data lewat pesan/tautan palsu.")
mc(T,33,"Yang termasuk data pribadi UMUM adalah ....",["Rekam medis","Sidik jari","Nama lengkap dan jenis kelamin","Data keuangan pribadi"],"C","Nama & jenis kelamin = umum; lainnya spesifik.")
mc(T,34,"Pada enkripsi end-to-end, kunci untuk membuka pesan dimiliki oleh ....",["Penyedia aplikasi","Pengirim dan penerima","Pemerintah","Operator seluler"],"B","Hanya di kedua ujung.")
mc(T,35,"Data yang sudah dienkripsi akan berbentuk ....",["Teks yang mudah dibaca semua orang","Kode acak yang tidak bisa dibaca tanpa kunci","Gambar","File kosong"],"B","Enkripsi mengubah data menjadi kode acak.")
mc(T,36,"Pesan rahasia VHNRODK dibuat dengan sandi Caesar geser 3 ke kanan. Pesan aslinya ....",["SEKOLAH","SEPATU","SELASA","YKQURGN"],"A","Geser 3 ke KIRI: V→S, H→E, N→K, R→O, O→L, D→A, K→H.")
mc(T,37,"Pernyataan yang TIDAK tepat tentang social engineering ....",
   ["Pelaku memanfaatkan rasa percaya atau takut korban","Pelaku bisa menyamar jadi guru atau teman","Social engineering selalu memerlukan kemampuan meretas sistem komputer","Bisa lewat telepon atau tatap muka"],"C","Yang dimanipulasi manusianya, bukan sistem.")
mc(T,38,"Password akun Sinta dicuri, tetapi akunnya aktif 2FA. Yang terjadi ....",
   ["Penjahat langsung bisa masuk","Penjahat tetap butuh kode verifikasi kedua (mis. OTP di HP Sinta) sehingga sulit masuk","Akun otomatis terhapus","Password berubah sendiri"],"B","Lapisan kedua menahan penjahat.")
mc(T,39,'Tahap "Think" pada Stop, Think, Connect berarti ....',
   ["Langsung klik tautan","Bertanya: siapa pengirimnya, apa tujuannya, apakah aman?","Membagikan ke semua teman","Mematikan HP"],"B","Think = pikirkan dulu.")
mc(T,40,"Yang BUKAN ciri video deepfake ....",["Suara datar seperti robot","Wajah terlalu terang dibanding latar","Intonasi suara alami dan gerak bibir sesuai ucapan","Bibir terlambat mengikuti suara"],"C","Yang alami bukan ciri deepfake.")
mc(T,41,"Alasan paling kuat untuk curiga pada pesan undian berhadiah adalah ....",
   ["Pesan memakai emoji","Kamu tidak pernah ikut undian tersebut dan diminta data pribadi atau biaya","Pesan dikirim siang hari","Hadiahnya kecil"],"B","Tidak ikut + diminta data/biaya = tanda penipuan.")
mc(T,42,"Ciri gambar buatan AI pada bagian latar belakang adalah ....",
   ["Latar fokus dan jelas","Tulisan atau objek di latar acak, melengkung, atau tampak melayang","Latar berwarna putih","Ada orang lain di latar"],"B","Objek latar janggal.")
mc(T,43,'"Customer service" di DM menjawab super cepat tetapi tidak bisa menjawab pertanyaan di luar skrip, lalu meminta kode OTP. Ini kemungkinan ....',
   ["Chatbot palsu berbasis AI","Ransomware","Antivirus","Enkripsi"],"A","Chatbot palsu meminta OTP/PIN.")
mc(T,44,"Aplikasi senter meminta akses kontak dan mikrofon. Tindakan paling aman ....",
   ["Izinkan semuanya","Tolak izin yang tidak masuk akal","Bagikan aplikasinya ke teman","Matikan HP"],"B","Periksa izin aplikasi.")
mc(T,45,"Situs toko online menyimpan password pengguna tanpa enkripsi sehingga bocor saat diretas. Prinsip FIPPs yang paling dilanggar ....",
   ["Notice","Choice","Access","Integrity & Security"],"D","Data harus dijaga aman.")

# ======================================================================
# ESAI
# ======================================================================
es("asli",1,"Kode berikut dibuat untuk mengecek apakah peserta boleh ikut lomba.\na. Sebutkan tiga bug dan jenisnya.\nb. Tulis kode yang sudah diperbaiki.\nc. Jelaskan minimal 2 langkah debugging.",
   "a. Baris if umur >= 17 tidak diberi titik dua, ini syntax error. Baris else juga tidak diberi titik dua, sama-sama syntax error. Lalu input() menghasilkan teks, sehingga tidak bisa dibandingkan dengan angka 17. Kesalahan ketiga ini runtime error (TypeError), dan baru kelihatan setelah dua kesalahan pertama dibetulkan.\n"
   "b. Ubah baris pertama menjadi umur = int(input(\"Masukkan umur: \")), lalu tambahkan titik dua di akhir baris if dan else.\n"
   "c. Baca pesan errornya untuk tahu jenis kesalahan dan barisnya. Betulkan titik dua lalu jalankan lagi. Kalau muncul TypeError, bungkus input dengan int(). Terakhir, coba dengan umur 16 dan 17 untuk memastikan hasilnya benar.",
   'umur = input("Masukkan umur: ")\nif umur >= 17\n    print("Boleh mengikuti lomba")\nelse\n    print("Belum boleh mengikuti lomba")')
es("asli",2,"Lengkapi tabel diskon dan total bayar untuk belanja Rp30.000, Rp120.000, Rp250.000, dan Rp500.000.",
   "Rp30.000 tidak dapat diskon, jadi bayarnya Rp30.000.\nRp120.000 dapat 5%, yaitu Rp6.000, jadi bayarnya Rp114.000.\nRp250.000 dapat 15%, yaitu Rp37.500, jadi bayarnya Rp212.500.\nRp500.000 dapat 25%, yaitu Rp125.000, jadi bayarnya Rp375.000.",
   "if belanja > 400000:\n    diskon = 0.25 * belanja\nelif belanja > 200000:\n    diskon = 0.15 * belanja\nelif belanja > 50000:\n    diskon = 0.05 * belanja\nelse:\n    diskon = 0\ntotal_bayar = belanja - diskon")
es("asli",3,"Tulis program yang menerima nilai 3 peserta. Nilai 85 ke atas mendapat \"Sangat Mampu\", 70 sampai 84 mendapat \"Mampu\", dan di bawah 70 mendapat \"Perlu Latihan\". Tulis juga outputnya untuk input 88, 71, dan 64.",
   "for i in range(3):\n    nilai = int(input(\"Nilai: \"))\n    if nilai >= 85:\n        print(\"Sangat Mampu\")\n    elif nilai >= 70:\n        print(\"Mampu\")\n    else:\n        print(\"Perlu Latihan\")\n\n# Output:\n# Sangat Mampu\n# Mampu\n# Perlu Latihan")
es("asli",1,"Luas lapangan dihitung dengan kode berikut.\na. Tulis outputnya.\nb. Tentukan jenis bugnya dan jelaskan alasannya.\nc. Tulis kode perbaikannya.",
   "a. Luas lapangan: 60\nb. Logical error. Programnya jalan tanpa pesan error, tetapi rumus luasnya memakai tanda tambah, padahal seharusnya kali.\nc. Ganti menjadi luas = panjang * lebar, sehingga hasilnya 800.",
   'panjang = 40\nlebar = 20\nluas = panjang + lebar\nprint("Luas lapangan:", luas)')
es("asli",3,"Tulis program kasir greedy dengan pecahan Rp100.000, Rp50.000, Rp20.000, Rp10.000, dan Rp5.000 yang menampilkan pecahan dan jumlah lembarnya. Tulis outputnya untuk kembalian Rp130.000.",
   "kembalian = int(input(\"Kembalian: \"))\npecahan = [100000, 50000, 20000, 10000, 5000]\nfor p in pecahan:\n    jumlah = kembalian // p\n    if jumlah > 0:\n        print(jumlah, \"lembar\", p)\n    kembalian = kembalian % p\n\n# Output:\n# 1 lembar 100000\n# 1 lembar 20000\n# 1 lembar 10000")
es("asli",4,"Sebuah pesan atas nama sekolah meminta siswa mengisi formulir data pribadi lewat tautan. Jelaskan beda phishing dan social engineering, lalu beri satu contoh dari kasus ini.",
   "Phishing adalah penipuan lewat pesan, email, atau tautan palsu untuk mencuri data. Social engineering lebih luas, yaitu menipu dengan memanfaatkan perasaan atau kepercayaan korban supaya ia mau menyerahkan informasi sendiri. Caranya bisa lewat telepon, chat, atau bertemu langsung. Phishing termasuk salah satu bentuk social engineering. Dalam kasus ini, tautan formulir palsunya adalah phishing, dan nama sekolah dipakai untuk memancing kepercayaan siswa, yang merupakan ciri social engineering.")
es("asli",5,"Sebutkan tiga ciri gambar wajah buatan AI dan cara memeriksanya.",
   "Pilih tiga dari ciri berikut: telinga kiri dan kanan tidak sama, gigi atau mulut terlihat tidak alami, rambut menyatu dengan latar, latar kabur atau janggal, atau aksesori seperti kacamata dan anting tidak simetris. Untuk memeriksanya, perbesar bagian-bagian kecil gambar, bandingkan dengan foto asli dari sumber terpercaya, atau cari gambar yang mirip di internet (reverse image search).")
es("asli",4,"Jelaskan dua alasan data pribadi harus dijaga. Kaitkan dengan data yang sering dibagikan remaja.",
   "Pertama, data pribadi bisa dipakai untuk menipu atau mencuri identitas, misalnya mengajukan pinjol atas nama kita. Kedua, data itu bisa membuka jalan ke kejahatan lain seperti membobol akun atau menyebar hoaks memakai identitas kita. Remaja sering tanpa sadar membagikan nama sekolah, tanggal lahir, alamat rumah, atau foto kartu pelajar.")
es("asli",5,"Dinda menerima video temannya yang berkata kasar tentang guru, tetapi gerak bibirnya tidak pas dengan suara. Analisislah apakah video itu deepfake, dan bagaimana cara memastikannya.",
   "Video itu kemungkinan deepfake, karena gerak bibirnya tidak pas dengan suara. Ciri lain yang bisa dicek adalah ekspresi yang kaku dan cahaya yang janggal. Dinda sebaiknya tidak membagikan video itu. Ia bisa mengecek sumber aslinya, menanyakan langsung ke teman yang ada di video, dan kalau masih ragu, melapor ke guru atau orang tua.")
es("asli",4,'Temanmu berkata, "Akunku cuma isi foto makanan dan game, tidak perlu 2FA." Tanggapi pendapat itu dengan minimal dua alasan.',
   "Pendapat itu kurang tepat. Akun yang dibobol bisa dipakai untuk menipu teman-temannya, misalnya mengirim tautan phishing atas namanya. Selain itu, kalau password yang sama juga dipakai di akun lain, pembobolan satu akun bisa merembet ke email atau akun sekolahnya. 2FA melindungi siapa yang bisa masuk ke akun, apa pun isinya.")

es("tryout1",1,"Program berikut dipakai untuk menentukan tuntas atau remedial.\na. Sebutkan tiga bug dan jenisnya.\nb. Tulis kode perbaikannya.\nc. Jelaskan dua langkah debugging.",
   "a. Tidak ada titik dua setelah if nilai > 75, ini syntax error. print(\"Remedial\") tidak menjorok di bawah else, ini juga syntax error (IndentationError). Lalu hasil input() berupa teks dibandingkan dengan angka 75, ini runtime error (TypeError) yang baru muncul setelah kedua syntax error dibetulkan.\n"
   "b. Ubah baris pertama menjadi nilai = int(input(\"Nilai: \")), tambahkan titik dua setelah if nilai > 75, dan jorokkan print(\"Remedial\") ke dalam.\nc. Baca pesan error untuk tahu jenis dan barisnya, betulkan, lalu jalankan lagi dan coba dengan nilai 70 dan 80.",
   'nilai = input("Nilai: ")\nif nilai > 75\n    print("Tuntas")\nelse:\nprint("Remedial")')
es("tryout1",2,"Lengkapi tabel diskon dan total bayar untuk belanja Rp60.000, Rp100.000, Rp200.000, dan Rp350.000.",
   "Rp60.000 tidak dapat diskon, jadi bayarnya Rp60.000.\nRp100.000 dapat 5%, yaitu Rp5.000, jadi bayarnya Rp95.000.\nRp200.000 dapat 10%, yaitu Rp20.000, jadi bayarnya Rp180.000.\nRp350.000 dapat 20%, yaitu Rp70.000, jadi bayarnya Rp280.000.",
   "if belanja > 300000:\n    diskon = 0.20 * belanja\nelif belanja > 150000:\n    diskon = 0.10 * belanja\nelif belanja > 75000:\n    diskon = 0.05 * belanja\nelse:\n    diskon = 0\ntotal_bayar = belanja - diskon")
es("tryout1",3,"Tulis program yang menerima suhu selama 3 hari. Suhu 30 ke atas \"Panas\", 25 sampai 29 \"Hangat\", dan di bawah 25 \"Sejuk\". Tulis juga outputnya untuk input 32, 25, dan 20.",
   "for i in range(3):\n    suhu = int(input(\"Suhu: \"))\n    if suhu >= 30:\n        print(\"Panas\")\n    elif suhu >= 25:\n        print(\"Hangat\")\n    else:\n        print(\"Sejuk\")\n\n# Output:\n# Panas\n# Hangat\n# Sejuk")
es("tryout1",4,"Seseorang menelepon, mengaku wali kelas, dan meminta kode OTP yang baru masuk ke HP-mu \"untuk mendaftarkan ujian\". Apakah ini phishing atau social engineering? Jelaskan perbedaannya.",
   "Ini social engineering. Tidak ada pesan atau tautan palsu di sini. Pelaku menelepon dan menyamar sebagai orang yang kamu percaya supaya kamu mau memberikan kodenya. Phishing selalu memakai pesan, email, atau tautan palsu. Phishing memang termasuk social engineering, tetapi tidak semua social engineering berupa phishing.")
es("tryout1",5,"Sebuah akun baru mengirim DM dengan foto profil wajah yang sangat mulus. Sebutkan tiga ciri yang perlu kamu periksa untuk menduga foto itu buatan AI.",
   "Perhatikan telinga yang bentuknya tidak sama, gigi yang terlalu banyak atau tidak rapi, rambut yang menyatu dengan latar, latar yang kabur atau bendanya melengkung, dan anting atau kacamata yang tidak sepasang. Cukup sebutkan tiga. Untuk memeriksanya, perbesar gambar dan cari gambar yang mirip di internet.")
es("tryout2",1,"Program kasir berikut bermasalah.\na. Sebutkan tiga bug dan jenisnya.\nb. Tulis kode perbaikannya.",
   "a. total = harga + jumlah memakai tanda tambah padahal seharusnya kali, ini logical error. Tidak ada koma di antara \"Total:\" dan total, ini syntax error. Print ditulis dengan P besar, sehingga Python tidak mengenalnya dan muncul NameError, yaitu runtime error yang baru terlihat setelah komanya dibetulkan.\n"
   "b. Ganti menjadi total = harga * jumlah, lalu print(\"Total:\", total).",
   'harga = 5000\njumlah = int(input("Jumlah: "))\ntotal = harga + jumlah\nPrint("Total:" total)')
es("tryout2",2,"Lengkapi tabel diskon dan total bayar untuk belanja Rp90.000, Rp150.000, Rp600.000, dan Rp1.200.000.",
   "Rp90.000 tidak dapat diskon, jadi bayarnya Rp90.000.\nRp150.000 dapat 10%, yaitu Rp15.000, jadi bayarnya Rp135.000.\nRp600.000 dapat 20%, yaitu Rp120.000, jadi bayarnya Rp480.000.\nRp1.200.000 dapat 30%, yaitu Rp360.000, jadi bayarnya Rp840.000.",
   "if belanja > 1000000:\n    diskon = 0.30 * belanja\nelif belanja > 500000:\n    diskon = 0.20 * belanja\nelif belanja > 100000:\n    diskon = 0.10 * belanja\nelse:\n    diskon = 0\ntotal_bayar = belanja - diskon")
es("tryout2",3,"Tulis program yang menerima waktu lari (dalam detik) 3 siswa. Waktu 12 detik atau kurang \"Cepat\", 13 sampai 15 \"Sedang\", dan lebih dari 15 \"Perlu latihan\". Tulis juga outputnya untuk input 11, 15, dan 17.",
   "for i in range(3):\n    waktu = int(input(\"Waktu: \"))\n    if waktu <= 12:\n        print(\"Cepat\")\n    elif waktu <= 15:\n        print(\"Sedang\")\n    else:\n        print(\"Perlu latihan\")\n\n# Output:\n# Cepat\n# Sedang\n# Perlu latihan")
es("tryout2",4,"Jelaskan mengapa phishing disebut bagian dari social engineering, lalu tulis satu cara mencegah masing-masing.",
   "Keduanya menipu manusianya supaya mau menyerahkan data sendiri. Phishing hanyalah salah satu caranya, yaitu lewat tautan atau pesan palsu. Untuk mencegah phishing, jangan klik tautan yang mencurigakan dan periksa alamat pengirimnya. Untuk mencegah social engineering, pastikan dulu identitas orangnya lewat jalur resmi, dan tanyakan pada diri sendiri kenapa ia butuh data itu.")
es("tryout2",5,"Temanmu membagikan foto seorang artis yang katanya sedang berada di kantin sekolahmu. Sebutkan tiga ciri yang bisa menunjukkan foto itu buatan AI, dan apa yang kamu lakukan sebelum ikut membagikannya.",
   "Ciri yang bisa dicek antara lain jari yang tidak wajar, telinga atau gigi yang aneh, rambut yang menyatu dengan latar, tulisan atau benda di latar yang janggal, dan aksesori yang tidak simetris. Sebelum membagikan, berhenti dan pikirkan dulu. Perbesar gambarnya, cek akun resmi artis itu, dan cari di situs cek fakta. Kalau masih ragu, jangan dibagikan.")

# ======================================================================
KISI = {
 1:"Perbandingan berantai",2:"Nested if",3:"append()",4:"Urutan kondisi if-elif",5:"Metode list vs fungsi bawaan",
 6:"if-elif-else",7:"sort()",8:"Nested if",9:"remove()",10:"remove() nilai kembar",11:"Syntax error",12:"Greedy",
 13:"Runtime error",14:"Fungsi + list + if",15:"Pengertian bug",16:"Nested loop",17:"Greedy",18:"Greedy & urutan pecahan",
 19:"Langkah debugging",20:"Divide & conquer",21:"Komentar #",22:"Diskon bertingkat",23:"remove()",24:"Tujuan greedy",
 25:"Pengertian debugging",26:"Rekursi divide & conquer",27:"Greedy",28:"Logical error & urutan operasi",29:"Fungsi berparameter",
 30:"Greedy kasir",31:"Penyalahgunaan data pribadi",32:"Phishing",33:"Data pribadi umum/spesifik",34:"Enkripsi end-to-end",
 35:"Tujuan enkripsi",36:"Sandi Caesar",37:"Social engineering",38:"2FA",39:"Stop, Think, Connect",40:"Ciri deepfake",
 41:"Undian palsu",42:"Ciri gambar AI",43:"Ancaman berbasis AI",44:"Cara aman berinternet",45:"FIPPs"}
ESAI = {1:"Debugging 3 bug",2:"Tabel diskon",3:"Program for + if-elif",4:"Phishing vs social engineering",5:"Ciri gambar AI"}
TOPIK = {  # pengelompokan untuk kuis per topik
 "kondisi":[1,2,4,6,8,22], "list":[3,5,7,9,10,23], "loop-fungsi":[14,16,29], "greedy":[12,17,18,24,27,30],
 "dnc":[20,26], "bug":[11,13,15,19,21,25,28], "data":[31,33,45], "enkripsi":[34,35,36], "ancaman":[32,37,38,39,41,43,44],
 "ai-konten":[40,42]}

def verify():
    bad = 0
    for i, q in enumerate(Q):
        assert len(q["opts"]) == 4, i
        if q["run"]:
            buf = io.StringIO()
            with contextlib.redirect_stdout(buf):
                exec(q["code"], {})
            out = buf.getvalue().strip()
            if out != q["opts"][q["ans"]]:
                bad += 1; print("SALAH", q["set"], q["kisi"], repr(out), "!=", repr(q["opts"][q["ans"]]))
    for s in ("tryout1", "tryout2"):
        ks = [q["kisi"] for q in Q if q["set"] == s]
        assert ks == list(range(1, 46)), (s, ks)
        assert [e["kisi"] for e in E if e["set"] == s] == [1,2,3,4,5]
    covered = {q["kisi"] for q in Q}
    assert covered == set(range(1, 46))
    from collections import Counter
    print("PG:", len(Q), Counter(q["set"] for q in Q), "| esai:", len(E), "| dijalankan:", sum(q["run"] for q in Q), "| gagal:", bad)
    print("jawaban per huruf:", Counter("ABCD"[q["ans"]] for q in Q))
    return bad == 0

def shuffle_tryouts():
    import random
    rng = random.Random(9)
    for q in Q:
        if q["set"].startswith("tryout"):
            right = q["opts"][q["ans"]]
            rng.shuffle(q["opts"]); q["ans"] = q["opts"].index(right)

def apply_analisis():
    import sys; sys.path.insert(0, str(pathlib.Path(__file__).parent))
    from analisis import A
    seen = {}; used = set()
    for q in Q:
        k = (q["set"], q["kisi"]); n = seen.get(k, 0); seen[k] = n + 1
        if (k + (n,)) in A: q["exp"] = A[k + (n,)]; used.add(k + (n,))
    assert used == set(A), set(A) - used
    short = [(q["set"], q["kisi"]) for q in Q if len(q["exp"]) < 60]
    assert not short, short

if __name__ == "__main__":
    apply_analisis()
    shuffle_tryouts()
    ok = verify()
    here = pathlib.Path(__file__).parent
    for i, q in enumerate(Q): q["id"] = f"{q['set']}-{i}"
    data = dict(mc=Q, essay=E, kisi=KISI, esai=ESAI, topik=TOPIK)
    (here / "questions.json").write_text(json.dumps(data, ensure_ascii=False, indent=1))
    (here.parent / "docs" / "questions.js").write_text("window.BANK = " + json.dumps(data, ensure_ascii=False) + ";")
    print("OK" if ok else "ADA YANG GAGAL")
