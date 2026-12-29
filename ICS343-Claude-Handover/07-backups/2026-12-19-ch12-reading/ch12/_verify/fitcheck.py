# For every ch12 teaching slide at 1600x900: does the Remember line end above the footer?
import pathlib, re
from playwright.sync_api import sync_playwright
root = pathlib.Path(__file__).resolve().parents[4]
deck = (root / '_build/swe326/only-ch12.html').as_uri()
ids = re.findall(r"\{id:'([a-z0-9-]+)',s:", (pathlib.Path(__file__).parents[1] / 'content.js').read_text(encoding='utf-8'))
with sync_playwright() as pw:
    b = pw.chromium.launch(); p = b.new_page(viewport={'width': 1600, 'height': 900})
    for i in ids:
        p.goto(deck + '#ch12-' + i); p.wait_for_timeout(500)
        r = p.evaluate("""()=>{const l=[...document.querySelectorAll('.rl')].find(e=>e.offsetParent);if(!l)return null;
          const k=l.parentElement.getBoundingClientRect();return Math.round(k.bottom)}""")
        if r and r > 830: print('LOW', i, r)
    b.close()
print('done')
