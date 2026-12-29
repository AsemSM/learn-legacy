"""Screenshots of the built app (dist/index.html): desktop 1280, dark. Usage: python scripts/shots.py"""
import pathlib, sys
from playwright.sync_api import sync_playwright

root = pathlib.Path(__file__).resolve().parent.parent
url = (root / 'dist' / 'index.html').as_uri()
out = root / 'shots'
out.mkdir(exist_ok=True)
pages = [('gallery-top', '#gallery', False), ('course', '#home', False), ('slide', '#ch4-change-the-data-size-watch-the-padding', False), ('practice-home', '#practice', False)]
errors = []
with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={'width': 1280, 'height': 800}, color_scheme='dark', reduced_motion='reduce')
    pg = ctx.new_page()
    pg.on('pageerror', lambda e: errors.append(str(e)))
    pg.on('console', lambda m: m.type == 'error' and errors.append(m.text))
    pg.goto(url + '#home')
    pg.evaluate("localStorage.setItem('lp-last', JSON.stringify({ch:'ch4', slide:'the-seven-fields'}))")
    for name, h, full in pages:
        pg.goto(url + h)
        pg.reload()
        pg.wait_for_timeout(400)
        pg.screenshot(path=str(out / f'{name}.png'), full_page=full)
    b.close()
print('errors:', errors or 'none')
sys.exit(1 if errors else 0)
