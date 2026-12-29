# Lists slides whose Remember line runs under the footer at 1600x900. Usage: python -P fit.py
import pathlib, json
from playwright.sync_api import sync_playwright
root = pathlib.Path(__file__).resolve().parents[4]
deck = (root / '_build/swe326/only-rev.html').as_uri()
ids = json.load(open(pathlib.Path(__file__).parents[1] / 'ids.lock.json', encoding='utf-8'))['slides']
with sync_playwright() as pw:
    b = pw.chromium.launch(); p = b.new_page(viewport={'width': 1600, 'height': 900})
    p.goto(deck); p.wait_for_timeout(800)
    for s in ids:
        if s.get('retired'): continue
        p.goto(deck + '#rev-' + s['id']); p.wait_for_timeout(350)
        r = p.evaluate("""() => { const l = [...document.querySelectorAll('*')].find(e => e.children.length===0 && e.textContent.trim()==='Remember' && e.offsetParent);
          if (!l) return null; const k = l.parentElement.getBoundingClientRect(); return Math.round(k.bottom) }""")
        if r and r > 828: print(s['id'], r)
    b.close()
