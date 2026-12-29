"""Cold reader input: one chapter exactly as a student sees it, slide by slide, for a no-context reader agent.

usage: python tools/cold_reader.py <course> <chapter> [--out file.txt]

Builds the chapter (--only), opens it in a headless browser (Python playwright), and walks it with the Next button,
writing for every slide its id, the visible text of the prose, and the visible text of the figure (code listings,
tables, graph labels), so the reader sees what the student sees, not a summary. Stops when the chapter ends.
The reader prompt is tools/COLD-READER.md: read in order, stop at the FIRST sentence you cannot follow, quote it.
"""
import os, re, subprocess, sys

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JS = r"""() => {
  const s = document.getElementById('slide'); if (!s) return null;
  const svgTxt = [...s.querySelectorAll('svg')].map(g => [...g.querySelectorAll('text')].map(t => t.textContent.trim()).filter(Boolean).join(' ')).filter(Boolean);
  /* print exponents as ^n and subscripts as _n, or 2<sup>8</sup> reads as 28 */
  s.querySelectorAll('sup:not([data-cr])').forEach(function(e){e.setAttribute('data-cr',1);e.insertAdjacentText('afterbegin','^')});
  return {hash: location.hash, text: s.innerText, svg: svgTxt};
}"""


def main(a):
    course, ch = a[0], a[1]
    out = a[a.index("--out") + 1] if "--out" in a else None
    html = os.path.join(R, "_build", course, f"cold-{ch}.html")
    subprocess.run([sys.executable, "-P", os.path.join(R, "tools", "build.py"), course, "--only", ch, "--out", html], check=True, capture_output=True)
    from playwright.sync_api import sync_playwright
    parts, seen = [], set()
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1600, "height": 900})
        pg.goto("file:///" + html.replace("\\", "/")); pg.wait_for_timeout(1200)
        # systems/reading: open every beat, so one Next = one slide and the reader sees the whole slide text
        pg.evaluate("localStorage.setItem('u1:reading','all')"); pg.reload(); pg.wait_for_timeout(1200)
        try:
            pg.locator("#learnBtn").click(timeout=2000); pg.wait_for_timeout(500)
        except Exception:
            pass
        for _ in range(200):
            r = pg.evaluate(JS)
            if not r or r["hash"] in seen:
                break
            seen.add(r["hash"])
            txt = re.sub(r"\n{3,}", "\n\n", r["text"]).strip()
            if r["svg"]:
                txt += "\n[Figure labels: " + " | ".join(r["svg"]) + "]"
            parts.append(f"=== Slide {len(parts) + 1} ({r['hash'].lstrip('#')}) ===\n{txt}")
            nxt = pg.locator("#next")
            if not nxt.is_visible() or nxt.is_disabled():
                break
            nxt.click(); pg.wait_for_timeout(250)
            if not pg.evaluate("location.hash").lstrip("#").startswith(ch):
                break
        b.close()
    text = "\n\n".join(parts) + "\n"
    if out:
        open(out, "w", encoding="utf-8").write(text); print("wrote", out, len(parts), "slides")
    else:
        sys.stdout.reconfigure(encoding="utf-8"); print(text)


if __name__ == "__main__":
    if len(sys.argv) < 3:
        print(__doc__); sys.exit(1)
    main(sys.argv[1:])
