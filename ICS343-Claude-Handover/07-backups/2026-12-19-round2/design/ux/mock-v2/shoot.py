# Screenshots every mock at desktop 1280x860 and phone 390x844, dark and light, into mock-v2/shots/.
import pathlib
from playwright.sync_api import sync_playwright
HERE = pathlib.Path(__file__).parent
OUT = HERE / 'shots'; OUT.mkdir(exist_ok=True)
PAGES = ['course', 'chapter-switch', 'practice-home', 'practice-home-chapters', 'practice-section', 'question']
with sync_playwright() as p:
    b = p.chromium.launch()
    for scheme in ['dark', 'light']:
        for tag, w, h in [('desk', 1280, 860), ('phone', 390, 844)]:
            ctx = b.new_context(viewport={'width': w, 'height': h}, color_scheme=scheme, is_mobile=(w < 600), has_touch=(w < 600))
            pg = ctx.new_page()
            names = PAGES + (['phone-sheet'] if w < 600 else [])
            for n in names:
                pg.goto((HERE / f'{n}.html').as_uri()); pg.wait_for_timeout(700)
                pg.screenshot(path=str(OUT / f'{n}-{tag}-{scheme}.png'), full_page=(n not in ('chapter-switch', 'question')))
            ctx.close()
    b.close()
print('ok')
