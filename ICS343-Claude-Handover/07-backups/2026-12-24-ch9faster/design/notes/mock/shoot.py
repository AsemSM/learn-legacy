# Screenshots of the notes mocks: desktop 1280x860 and phone 390x844, dark and light. Run: python shoot.py
import pathlib
from playwright.sync_api import sync_playwright
HERE = pathlib.Path(__file__).parent
with sync_playwright() as p:
    b = p.chromium.launch()
    for scheme in ['dark', 'light']:
        for tag, w, h in [('desk', 1280, 860), ('phone', 390, 844)]:
            ctx = b.new_context(viewport={'width': w, 'height': h}, color_scheme=scheme, is_mobile=w < 600, has_touch=w < 600)
            pg = ctx.new_page()
            for n in ['note-on-slide', 'notebook', 'test-me']:
                pg.goto((HERE / f'{n}.html').as_uri()); pg.wait_for_timeout(900)
                pg.screenshot(path=str(HERE / f'{n}-{tag}-{scheme}.png'), full_page=(n != 'note-on-slide'))
                if n == 'note-on-slide':
                    pg.evaluate("document.querySelector('.margin').scrollTop = 520")
                    pg.screenshot(path=str(HERE / f'{n}-{tag}-{scheme}-scrolled.png'))
            ctx.close()
    b.close()
print('ok')
