# Persiapan ASAS I: Koding & KA Kelas 9

Study material for the ASAS I exam. The handouts are standalone and never refer to each other.

## Layout
| Path | What |
|---|---|
| `docs/` | Static website, served by GitHub Pages from `main` / `docs` |
| `out/` | Built PDFs: `bahan-belajar.pdf` (study booklet), `latihan.pdf` (exercises and two mock exams), `kunci.pdf` (answer key, hand out separately) |
| `pdf/` | Typst sources for the PDFs |
| `src/` | Question bank (`questions.py`, `analisis.py`), the single source for the PDFs and the site |
| `preview/` | Phone-width screenshots of the site |

## Build
```sh
python3 -I src/questions.py      # checks every code question, writes src/questions.json and docs/questions.js
cd pdf && for f in bahan-belajar latihan kunci; do typst compile --root .. $f.typ ../out/$f.pdf; done
```

## Website
- GitHub Pages: Settings → Pages → Source: Deploy from a branch → `main`, folder `/docs`. No build step.
- Pages on a private repo needs a paid plan.
- Everything except the Python editor works when opened from the folder. The Python editor needs http(s): `python3 -m http.server -d docs 8000`.
- Pyodide 314.0.8 is vendored in `docs/vendor/pyodide` (MPL-2.0, licence included).
- `docs/media/` holds real AI and real-photo examples from Wikimedia Commons, licences in `docs/media/CREDITS.md`. The PDFs embed some of them.
