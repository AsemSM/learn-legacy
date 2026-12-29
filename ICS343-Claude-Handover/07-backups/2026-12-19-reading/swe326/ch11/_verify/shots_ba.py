# Before/after screenshots of chosen ch11 slides at 1600x900 (Python playwright).
# Usage: python -P courses/swe326/ch11/_verify/shots_ba.py <prefix> id1 id2 ...
import sys, pathlib
from playwright.sync_api import sync_playwright
root = pathlib.Path(__file__).resolve().parents[4]
deck = (root / '_build/swe326/only-ch11.html').as_uri()
out = pathlib.Path(__file__).parent / 'shots'; out.mkdir(exist_ok=True)
pre, ids = sys.argv[1], sys.argv[2:]
with sync_playwright() as pw:
    b = pw.chromium.launch(); p = b.new_page(viewport={'width': 1600, 'height': 900}); errs = []
    p.on('pageerror', lambda e: errs.append(str(e)))
    for i in ids:
        p.goto(deck + '#ch11-' + i); p.wait_for_timeout(900)
        p.screenshot(path=str(out / f'{pre}-{i}.png'))
    b.close()
print('shots', len(ids), 'errors:', errs or 'none')
