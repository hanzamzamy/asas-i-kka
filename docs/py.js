"use strict";
/* ===== Python sungguhan di browser (Pyodide) ===== */
const PY = (() => {
  let w = null, ready = false, ver = "", waiters = [], cur = null, seq = 0;
  const start = () => {
    ready = false;
    w = new Worker("py-worker.js", { type: "module" });
    w.onmessage = ({ data: d }) => {
      if (d.t === "ready") { ready = true; ver = d.v; waiters.splice(0).forEach(f => f()); return; }
      if (d.t === "fatal") { waiters.splice(0).forEach(f => f(d.e)); return; }
      if (!cur || d.id !== cur.id) return;
      if (d.t === "out") cur.out(d.s);
      else if (d.t === "echo") cur.out(d.s + "\n", "echo");
      else if (d.t === "done" || d.t === "err") { clearTimeout(cur.timer); const c = cur; cur = null; c.resolve({ ok: d.t === "done", err: d.e }); }
    };
    w.onerror = e => waiters.splice(0).forEach(f => f(e.message || "Worker gagal dimuat"));
  };
  return {
    get ready() { return ready; }, get version() { return ver; },
    load() { if (!w) start(); return new Promise((res, rej) => ready ? res() : waiters.push(e => e ? rej(e) : res())); },
    cancel() {   // hentikan run yang masih berjalan (mis. pindah halaman saat loop tak berujung)
      if (!cur) return;
      clearTimeout(cur.timer); const c = cur; cur = null;
      w.terminate(); w = null; start(); c.resolve({ ok: false, cancelled: true });
    },
    async run(code, stdin, out = () => {}, quiet = false, ms = 6000) {
      if (cur) this.cancel();
      await this.load();
      return new Promise(resolve => {
        const id = ++seq;
        cur = { id, out, resolve, timer: setTimeout(() => {   // loop tak berujung? matikan worker & mulai ulang
          if (!cur || cur.id !== id) return;
          cur = null; w.terminate(); w = null; start();
          resolve({ ok: false, timeout: true });
        }, ms) };
        w.postMessage({ id, code, stdin, quiet });
      });
    },
  };
})();

/* ---- pesan error yang ramah ---- */
function explain(err) {
  const lines = err.trim().split("\n");
  let line = null;
  for (const l of lines) { const m = l.match(/File "kode\.py", line (\d+)/) || l.match(/^\s*File "<[^>]+>", line (\d+)/); if (m) line = +m[1]; }
  const last = lines[lines.length - 1] || "";
  const [type, ...rest] = last.split(":"); const msg = rest.join(":").trim();
  const syntax = /SyntaxError|IndentationError|TabError/.test(type);
  const T = [
    [/expected ':'/, "Kurang <b>titik dua (:)</b> di akhir baris if / elif / else / for / def."],
    [/was never closed|unexpected EOF|unterminated string/, "Ada <b>kurung atau tanda petik</b> yang belum ditutup."],
    [/expected an indented block/, "Isi if / else / for / def harus <b>menjorok</b> (4 spasi) ke dalam."],
    [/unindent does not match|unexpected indent/, "Jumlah spasi di awal baris tidak cocok. Samakan indentasinya."],
    [/Perhaps you forgot a comma/, "Sepertinya kurang <b>koma</b>, misalnya di <code>print(\"Total:\", total)</code>."],
    [/invalid syntax/, "Python tidak bisa membaca tulisan ini. Periksa operatornya (yang benar <code>&gt;=</code>, bukan <code>=&gt;</code>), titik dua, dan tanda petik."],
    [/not supported between instances of '(str)' and '(int|float)'|not supported between instances of '(int|float)' and '(str)'/, "Membandingkan <b>teks</b> dengan <b>angka</b>. Lupa <code>int(input(...))</code>?"],
    [/can only concatenate str|unsupported operand type\(s\).*'str'/, "Ada <b>teks</b> yang dihitung bersama <b>angka</b>. Ubah teksnya jadi angka dengan <code>int()</code>, atau angkanya jadi teks dengan <code>str()</code>."],
    [/name '(.+)' is not defined/, m => `Nama <code>${esc(m[1])}</code> belum dikenal Python. Mungkin salah ketik, huruf besarnya keliru (<code>Print</code> berbeda dengan <code>print</code>), atau variabelnya belum dibuat.`],
    [/division by zero/, "Tidak ada bilangan yang bisa dibagi <b>nol</b>."],
    [/x not in list|not in list/, "<code>remove()</code> mencari nilai yang <b>tidak ada</b> di list."],
    [/invalid literal for int/, "<code>int()</code> hanya bisa mengubah teks angka, misalnya \"17\". Isi kotak Input dengan angka."],
    [/index out of range/, "Posisi (indeks) di luar list. Ingat, posisi mulai dari 0."],
    [/EOF|input habis/, "Program meminta <code>input()</code> lebih banyak daripada baris di kotak <b>Input</b>."],
  ];
  let hint = "Baca pesan aslinya di bawah, terutama jenis error dan nomor barisnya.";
  for (const [re, h] of T) { const m = (type + ": " + msg).match(re); if (m) { hint = typeof h === "function" ? h(m) : h; break; } }
  return { line, syntax, type: type.trim(), hint, raw: lines.slice(-3).join("\n") };
}

/* ---- editor ---- */
function editor(host, initial) {
  host.innerHTML = `<div class="ed"><pre class="gut" aria-hidden="true"></pre><textarea spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" aria-label="Kode Python"></textarea></div>
   <div class="keys">${["⇥", ":", "(", ")", '"', "=", "<", ">", "[", "]", ",", "#", "⌫⇤"].map(k => `<button type="button" data-k="${k}">${k === "⇥" ? "⇥ spasi" : k === "⌫⇤" ? "⇤" : esc(k)}</button>`).join("")}</div>`;
  const ta = $("textarea", host), gut = $(".gut", host);
  let errLine = null;
  const nums = () => { gut.innerHTML = ta.value.split("\n").map((_, i) => `<span class="${i + 1 === errLine ? "bad" : ""}">${i + 1}</span>`).join("\n"); gut.scrollTop = ta.scrollTop; };
  const ins = t => { const s = ta.selectionStart, e = ta.selectionEnd; ta.setRangeText(t, s, e, "end"); ta.focus(); errLine = null; nums(); };
  ta.value = initial; nums();
  ta.addEventListener("input", () => { errLine = null; nums(); });
  ta.addEventListener("scroll", () => gut.scrollTop = ta.scrollTop);
  ta.addEventListener("keydown", e => {
    if (e.key === "Tab") { e.preventDefault(); ins("    "); }
    else if (e.key === "Enter") {
      e.preventDefault();
      const before = ta.value.slice(0, ta.selectionStart), cur = before.split("\n").pop();
      let ind = cur.match(/^ */)[0]; if (/:\s*$/.test(cur)) ind += "    ";
      ins("\n" + ind);
    }
  });
  $$(".keys button", host).forEach(b => b.onclick = () => {
    const k = b.dataset.k;
    if (k === "⇥") return ins("    ");
    if (k === "⌫⇤") { // hapus 4 spasi di awal baris
      const s = ta.selectionStart, ls = ta.value.lastIndexOf("\n", s - 1) + 1;
      if (ta.value.slice(ls, ls + 4) === "    ") { ta.setRangeText("", ls, ls + 4, "preserve"); ta.selectionStart = ta.selectionEnd = Math.max(ls, s - 4); nums(); }
      return ta.focus();
    }
    ins(k);
  });
  return { get: () => ta.value, set: v => { ta.value = v; errLine = null; nums(); }, mark: n => { errLine = n; nums(); } };
}

/* ---- tantangan ---- */
const CH = [
 { id: "umur", kind: "fix", title: "Perbaiki: cek umur lomba", ess: 1,
   desc: "Program ini punya tiga bug, dua syntax error dan satu runtime error. Betulkan sampai hasilnya benar.",
   code: `umur = input("Masukkan umur: ")\nif umur >= 17\n    print("Boleh mengikuti lomba")\nelse\n    print("Belum boleh mengikuti lomba")`,
   tests: [[["17"], "Boleh mengikuti lomba"], [["12"], "Belum boleh mengikuti lomba"]],
   hint: "Tekan Jalankan dan baca pesan errornya. Betulkan titik duanya dulu, baru <code>int()</code>." },
 { id: "luas", kind: "fix", title: "Perbaiki: luas lapangan", ess: 3,
   desc: "Programnya jalan tanpa error, tapi hasilnya salah. Ini logical error. Luas 40 × 20 seharusnya 800.",
   code: `panjang = 40\nlebar = 20\nluas = panjang + lebar\nprint("Luas lapangan:", luas)`,
   tests: [[[], "Luas lapangan: 800"]], hint: "Rumus luas persegi panjang memakai perkalian." },
 { id: "rata", kind: "fix", title: "Perbaiki: rata-rata", ess: 1,
   desc: "Rata-rata 80 dan 90 seharusnya 85.0, tapi program ini mencetak 125.0.",
   code: `a = 80\nb = 90\nrata = a + b / 2\nprint(rata)`, tests: [[[], "85.0"]], hint: "<code>/</code> dikerjakan sebelum <code>+</code>, jadi perlu kurung." },
 { id: "tuntas", kind: "fix", title: "Perbaiki: tuntas / remedial", ess: 1,
   desc: "Ada bug di titik dua, indentasi, dan <code>input()</code>. Nilai di atas 75 berarti Tuntas.",
   code: `nilai = input("Nilai: ")\nif nilai > 75\n    print("Tuntas")\nelse:\nprint("Remedial")`,
   tests: [[["80"], "Tuntas"], [["75"], "Remedial"]], hint: "Isi else harus menjorok 4 spasi." },
 { id: "kasirbug", kind: "fix", title: "Perbaiki: total belanja", ess: 1,
   desc: "Harga satu buku Rp5.000. Untuk 3 buku seharusnya tercetak <code>Total: 15000</code>. Ada tiga bug di sini.",
   code: `harga = 5000\njumlah = int(input("Jumlah: "))\ntotal = harga + jumlah\nPrint("Total:" total)`,
   tests: [[["3"], "Total: 15000"], [["1"], "Total: 5000"]], hint: "Periksa huruf besar, koma yang hilang, dan operatornya." },
 { id: "diskonurut", kind: "fix", title: "Perbaiki: urutan diskon", ess: 2,
   desc: "Belanja di atas 400.000 seharusnya dapat 25%, dan di atas 200.000 dapat 10%. Untuk belanja 450.000, yang dibayar seharusnya 337500.0.",
   code: `belanja = int(input("Belanja: "))\nif belanja > 200000:\n    diskon = 0.10 * belanja\nelif belanja > 400000:\n    diskon = 0.25 * belanja\nelse:\n    diskon = 0\nprint(belanja - diskon)`,
   tests: [[["450000"], "337500.0"], [["300000"], "270000.0"], [["100000"], "100000"]], hint: "Syarat yang paling besar harus diperiksa duluan." },
 { id: "kategori", kind: "write", title: "Tulis: kategori 3 peserta", ess: 3,
   desc: "Baca nilai 3 peserta dengan <code>input()</code>. Cetak <code>Sangat Mampu</code> (≥ 85), <code>Mampu</code> (70–84), atau <code>Perlu Latihan</code> (&lt; 70).",
   code: `# tulis programmu di sini\n`, tests: [[["88", "71", "64"], "Sangat Mampu\nMampu\nPerlu Latihan"], [["85", "70", "69"], "Sangat Mampu\nMampu\nPerlu Latihan"]],
   hint: "Mulai dengan <code>for i in range(3):</code>, ambil nilainya dengan <code>int(input())</code>, lalu pakai if-elif-else. Hati-hati dengan nilai yang pas di batas, yaitu 85 dan 70." },
 { id: "suhu", kind: "write", title: "Tulis: suhu 3 hari", ess: 3,
   desc: "Baca suhu selama 3 hari. Cetak <code>Panas</code> (≥ 30), <code>Hangat</code> (25–29), atau <code>Sejuk</code> (&lt; 25).",
   code: `# tulis programmu di sini\n`, tests: [[["32", "25", "20"], "Panas\nHangat\nSejuk"], [["30", "29", "24"], "Panas\nHangat\nSejuk"]] },
 { id: "greedy", kind: "write", title: "Tulis: kasir greedy", ess: 3,
   desc: "Baca jumlah kembalian. Pecahan: 100000, 50000, 20000, 10000, 5000. Untuk setiap pecahan yang dipakai, cetak <code>jumlah lembar pecahan</code>, misalnya <code>1 lembar 100000</code>.",
   code: `kembalian = int(input("Kembalian: "))\npecahan = [100000, 50000, 20000, 10000, 5000]\n# lanjutkan...\n`,
   tests: [[["130000"], "1 lembar 100000\n1 lembar 20000\n1 lembar 10000"], [["165000"], "1 lembar 100000\n1 lembar 50000\n1 lembar 10000\n1 lembar 5000"], [["260000"], "2 lembar 100000\n1 lembar 50000\n1 lembar 10000"]],
   hint: "<code>jumlah = kembalian // p</code> lalu <code>kembalian = kembalian % p</code>. Cetak hanya kalau jumlahnya lebih dari 0." },
 { id: "berantai", kind: "write", title: "Tulis: nilai B?", ess: null,
   desc: "Baca satu nilai. Cetak <code>True</code> kalau nilainya 70 sampai di bawah 80, dan <code>False</code> kalau tidak. Coba pakai perbandingan berantai.",
   code: `nilai = int(input())\n`, tests: [[["75"], "True"], [["80"], "False"], [["70"], "True"], [["69"], "False"]] },
 { id: "remedial", kind: "write", title: "Tulis: fungsi + list", ess: null,
   desc: "Lengkapi fungsi <code>kategori(n)</code> supaya mengembalikan <code>\"tuntas\"</code> jika n ≥ 75, selain itu <code>\"remedial\"</code>. Programnya harus mencetak <code>['Bima']</code>.",
   code: `def kategori(n):\n    # lengkapi\n\ndata = [{"nama": "Ayu", "nilai": 90},\n        {"nama": "Bima", "nilai": 60},\n        {"nama": "Caca", "nilai": 75}]\nremedial = []\nfor d in data:\n    if kategori(d["nilai"]) == "remedial":\n        remedial.append(d["nama"])\nprint(remedial)`,
   tests: [[[], "['Bima']"]] },
];
const norm = s => s.replace(/\r/g, "").split("\n").map(l => l.replace(/\s+$/, "")).filter(l => l !== "").join("\n");

/* ---- halaman ---- */
const PYKEY = "kka9py";
pages.py = (id) => {
  const ch = CH.find(c => c.id === id);
  const solved = (() => { try { return JSON.parse(localStorage.getItem(PYKEY) || "{}"); } catch { return {}; } })();
  if (location.protocol === "file:") return ["Python", `<div class="card"><h2>Coba Python</h2><p>Python di browser tidak bisa jalan dari file lokal (<code>file://</code>). Buka halaman ini lewat alamat web (http/https), atau jalankan server kecil di folder halaman ini:</p>${code("python3 -m http.server 8000")}<p>lalu buka <code>http://localhost:8000</code>.</p></div>`];
  const start = ch ? ch.code : (sessionStorage.getItem("pycode") || `nama = input("Siapa namamu? ")\nprint("Halo,", nama)\n\nfor i in range(3):\n    print("Latihan ke", i + 1)`);
  const stdin0 = ch ? (ch.tests[0][0].join("\n")) : (sessionStorage.getItem("pyin") ?? "Dina");
  sessionStorage.removeItem("pycode"); sessionStorage.removeItem("pyin");
  return [ch ? ch.title : "Coba Python", `
   ${ch ? `<div class="card"><span class="chip ${ch.kind === "fix" ? "" : "t"}">${ch.kind === "fix" ? "Perbaiki bug" : "Tulis program"}</span>${ch.ess ? ` <span class="chip">mirip esai ${ch.ess}</span>` : ""}<p>${ch.desc}</p>${ch.hint ? `<details><summary class="small" style="cursor:pointer">💡 Petunjuk</summary><p class="small">${ch.hint}</p></details>` : ""}</div>` :
     `<p class="muted small">Ini Python sungguhan (versi <span class="pv">…</span>). Tulis kodenya, isi kotak Input kalau programmu memakai <code>input()</code>, lalu tekan Jalankan.</p>`}
   <div class="edhost"></div>
   <label class="small"><b>Input</b> (satu baris untuk setiap <code>input()</code>)<textarea class="stdin" rows="3" spellcheck="false" autocapitalize="off">${esc(stdin0)}</textarea></label>
   <div class="row" style="margin:8px 0"><button class="btn run">Jalankan</button>${ch ? `<button class="btn teal chk">Periksa</button><button class="btn ghost sm rst">Ulang</button>` : `<button class="btn ghost sm clr">Bersihkan</button>`}<span class="small muted st"></span></div>
   <div class="outbox pyout" aria-live="polite"></div><div class="errbox"></div>
   ${!ch ? `<h3>Tantangan</h3><div class="grid">${CH.map(c => `<a class="tile ${c.kind === "fix" ? "b2" : "b3"}" href="#/py/${c.id}"><span class="no">${solved[c.id] ? "✓" : ""}</span><div class="ico">${c.kind === "fix" ? "🐞" : "✍️"}</div><b>${c.title}</b></a>`).join("")}</div>` :
     `<a class="btn ghost full" href="#/py" style="display:block;text-align:center;text-decoration:none;margin-top:12px">Kembali ke daftar tantangan</a>`}`,
   () => {
     const ed = editor($(".edhost"), start), out = $(".pyout"), eb = $(".errbox"), st = $(".st");
     const lines = () => $(".stdin").value.split("\n").filter((l, i, a) => l !== "" || i < a.length - 1);
     const busy = b => $$(".run, .chk, .rst").forEach(x => x.disabled = b);
     const boot = async () => {
       if (PY.ready) return true;
       st.textContent = "Menyiapkan Python. Pertama kali biasanya agak lama…"; busy(true);
       try { await PY.load(); st.textContent = ""; const pv = $(".pv"); if (pv) pv.textContent = PY.version; return true; }
       catch (e) { st.textContent = "Gagal memuat Python: " + e; return false; } finally { busy(false); }
     };
     const showErr = r => {
       if (r.cancelled) return;
       if (r.timeout) { eb.innerHTML = `<div class="exp no"><b>Programnya terlalu lama</b><br>Mungkin ada perulangan yang tidak pernah berhenti. Python sudah dinyalakan ulang.</div>`; return; }
       const x = explain(r.err); ed.mark(x.line);
       eb.innerHTML = `<div class="exp no"><b>${x.syntax ? "Syntax error" : "Runtime error"}</b>${x.line ? ` di <b>baris ${x.line}</b>` : ""}<br>${x.hint}<pre class="code" style="margin-bottom:0">${esc(x.raw)}</pre></div>`;
     };
     $(".run").onclick = async () => {
       if (!(await boot())) return;
       out.textContent = ""; eb.innerHTML = ""; ed.mark(null); busy(true); st.textContent = "▶ berjalan…";
       const r = await PY.run(ed.get(), lines(), (s, kind) => { out.textContent += s; });
       busy(false); st.textContent = r.ok ? "selesai" : "";
       if (!r.ok) showErr(r);
       else if (!out.textContent) out.textContent = "(tidak ada output, mungkin lupa print?)";
     };
     const clr = $(".clr"); if (clr) clr.onclick = () => { out.textContent = ""; eb.innerHTML = ""; };
     if (ch) {
       $(".rst").onclick = () => { ed.set(ch.code); out.textContent = ""; eb.innerHTML = ""; };
       $(".chk").onclick = async () => {
         if (!(await boot())) return;
         busy(true); eb.innerHTML = ""; ed.mark(null); out.textContent = ""; st.textContent = "memeriksa…";
         const res = [];
         for (const [inp, want] of ch.tests) {
           let o = ""; const r = await PY.run(ed.get(), inp, s => o += s, true);
           if (!r.ok) { busy(false); st.textContent = ""; showErr(r); return; }
           res.push({ inp, want, got: o, pass: norm(o) === norm(want) });
         }
         busy(false); st.textContent = "";
         const all = res.every(x => x.pass);
         eb.innerHTML = `<div class="exp ${all ? "ok" : "no"}"><b>${all ? "Semua tes lulus." : "Belum tepat. Programnya jalan, tapi outputnya berbeda. Mungkin ada logical error."}</b>
           ${res.map((x, k) => `<div class="small" style="margin-top:6px">${x.pass ? "✓" : "✗"} Tes ${k + 1}${x.inp.length ? `, input: <code>${esc(x.inp.join(", "))}</code>` : ""}
           ${x.pass ? "" : `<div class="tcmp"><div><b>Diharapkan</b><pre class="code">${esc(x.want)}</pre></div><div><b>Output kamu</b><pre class="code">${esc(norm(x.got) || "(kosong)")}</pre></div></div>`}</div>`).join("")}</div>`;
         if (all) { const s = JSON.parse(localStorage.getItem(PYKEY) || "{}"); s[ch.id] = 1; localStorage.setItem(PYKEY, JSON.stringify(s)); burst($(".chk"), ["🎉", "🐍", "⭐"]); }
       };
     }
     boot();
   }];
};

addEventListener("hashchange", () => PY.cancel());

/* tombol "Coba di Python" pada setiap contoh kode di topik */
document.addEventListener("click", e => {
  const b = e.target.closest(".trypy"); if (!b) return;
  sessionStorage.setItem("pycode", b.parentElement.querySelector("pre").textContent);
  sessionStorage.setItem("pyin", "");
  location.hash = "#/py";
});
