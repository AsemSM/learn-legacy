# Screenshots of Practice items (with their q.fig figures) at 1600x900. Usage: python -P shot_items.py <prefix> id1 id2 ...
import sys, pathlib
from playwright.sync_api import sync_playwright
root = pathlib.Path(__file__).resolve().parents[4]
deck = (root / '_build/swe326/only-rev.html').as_uri()
out = pathlib.Path(__file__).parent / 'shots'; out.mkdir(exist_ok=True)
pre, ids = sys.argv[1], sys.argv[2:]
with sync_playwright() as pw:
    b = pw.chromium.launch(); p = b.new_page(viewport={'width': 1600, 'height': 900}); errs = []
    p.on('pageerror', lambda e: errs.append(str(e)))
    p.on('console', lambda m: m.type in ('warning', 'error') and errs.append(m.text))
    p.goto(deck); p.wait_for_timeout(900)
    for i in ids:
        p.evaluate('id => QBK.openItem(id)', i); p.wait_for_timeout(700)
        n = p.evaluate("id => { var e = document.querySelector('.qb-item[data-qid=\"'+id+'\"] .qb-fig svg'); return e ? 1 : 0 }", i)
        p.screenshot(path=str(out / f'{pre}-{i}.png')); print(i, 'figure' if n else 'NO FIGURE')
    b.close()
print('errors:', errs or 'none')
