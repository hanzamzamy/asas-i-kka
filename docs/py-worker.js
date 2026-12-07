// Python sungguhan (Pyodide/CPython-WASM) di Web Worker supaya halaman tidak macet.
import { loadPyodide } from "./vendor/pyodide/pyodide.mjs";

let py;
const ready = loadPyodide({ indexURL: new URL("./vendor/pyodide/", import.meta.url).href })
  .then(p => { py = p; p.runPython("import builtins; builtins._orig_input = builtins.input"); postMessage({ t: "ready", v: p.runPython("import sys; sys.version.split()[0]") }); })
  .catch(e => postMessage({ t: "fatal", e: String(e) }));

const decOut = new TextDecoder(), decErr = new TextDecoder();
onmessage = async ({ data }) => {
  await ready;
  if (!py) return;
  const { id, code, stdin = [], quiet = false } = data;
  let k = 0;
  py.setStdout({ write: b => { postMessage({ t: "out", id, s: decOut.decode(b, { stream: true }) }); return b.length; } });
  py.setStderr({ write: b => { postMessage({ t: "out", id, s: decErr.decode(b, { stream: true }) }); return b.length; } });
  py.setStdin({
    stdin: () => {
      if (k >= stdin.length) return null;           // -> EOFError di Python
      const v = stdin[k++];
      if (!quiet) postMessage({ t: "echo", id, s: v });
      return v + "\n";
    },
  });
  const g = py.globals.get("dict")();
  try {
    if (quiet) py.runPython(
      "import builtins, sys\n" +
      "def _in(prompt=''):\n" +
      "    s = sys.stdin.readline()\n" +
      "    if not s: raise EOFError('input habis')\n" +
      "    return s.rstrip('\\n')\n" +
      "builtins.input = _in", { globals: g });
    py.runPython(code, { globals: g, filename: "kode.py" });
    postMessage({ t: "done", id });
  } catch (e) {
    postMessage({ t: "err", id, e: String(e.message || e) });
  } finally {
    // kembalikan input asli untuk run berikutnya
    try { py.runPython("import builtins; builtins.input = builtins._orig_input"); } catch {}
    g.destroy();
  }
};
