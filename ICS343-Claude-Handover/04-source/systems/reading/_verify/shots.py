"""Screenshots of the reading-system demo (courses/rddemo1) against the current swe326 slides, plus a contact sheet.
usage: python -P systems/reading/_verify/shots.py      (builds rddemo1 first; uses _build/swe326/index.html for "before")
Writes systems/reading/_shots/*.png and _shots/contact.png. Prints any page errors and the checks it makes."""
import os, sys, subprocess
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
OUT = os.path.join(R, 'systems', 'reading', '_shots'); os.makedirs(OUT, exist_ok=True)
subprocess.run([sys.executable, '-P', os.path.join(R, 'tools', 'build.py'), 'rddemo1'], check=True, capture_output=True)
DEMO = 'file:///' + os.path.join(R, '_build', 'rddemo1', 'index.html').replace('\\', '/')
OLD = 'file:///' + os.path.join(R, '_build', 'swe326', 'index.html').replace('\\', '/')
# slide, the link to hover at beat 2, the term to open
SLIDES = [('ch11', 'where-logic', '.beat.now .lk[data-ln="cl:gear"]', '.beat.now .tm[data-t="guard"]'),
          ('ch11', 'pc', '.beat.now .lk', '.beat.now .tm[data-t="TR"]'),
          ('rev', 'loops-prime', '.beat.now .lk', '.beat.now .tm[data-t="simple path"]')]
errs, shots = [], []

def open_at(b, url, ch, sid, W, H):
    ctx = b.new_context(viewport={'width': W, 'height': H}, device_scale_factor=1, has_touch=W < 900, is_mobile=W < 900)
    pg = ctx.new_page()
    pg.on('pageerror', lambda e: errs.append(f'{sid} {W}: {e}'))
    pg.goto(url + f'#{ch}-{sid}'); pg.wait_for_timeout(900)
    return pg

def snap(pg, name, full=False):
    p = os.path.join(OUT, name + '.png'); pg.screenshot(path=p, full_page=full); shots.append(name); return p

with sync_playwright() as P:
    b = P.chromium.launch()
    for ch, sid, lk, tm in SLIDES:
        for W, H, tag in ((1600, 900, 'w'), (390, 844, 'm')):
            full = False
            pg = open_at(b, OLD, ch, sid, W, H); snap(pg, f'{sid}-{tag}-0-current', full); pg.close()
            pg = open_at(b, DEMO, ch, sid, W, H)
            if not pg.query_selector('.beats .beat.now'): errs.append(f'{sid} {W}: no current beat')
            snap(pg, f'{sid}-{tag}-1-beat1', full)
            pg.keyboard.press('ArrowRight'); pg.wait_for_timeout(300)
            if not pg.query_selector('.beats .beat:nth-child(2).now'): errs.append(f'{sid} {W}: ArrowRight did not step the beat')
            snap(pg, f'{sid}-{tag}-2-beat2', full)
            # hover (wide) or tap (phone) a linked phrase, at beat 2 or 3
            if not pg.query_selector(lk): pg.keyboard.press('ArrowRight'); pg.wait_for_timeout(300)
            el = pg.query_selector(lk)
            if el:
                el.scroll_into_view_if_needed()
                if tag == 'w': el.hover()
                else: el.tap(); pg.wait_for_timeout(500)
                pg.wait_for_timeout(250)
                lit = pg.evaluate("document.querySelectorAll('.rd-hov').length")
                if not lit: errs.append(f'{sid} {W}: hovering {lk} lit nothing in the figure')
                snap(pg, f'{sid}-{tag}-3-link', full)
            else: errs.append(f'{sid} {W}: no link {lk}')
            pg.mouse.move(2, 2)
            if tag == 'm': pg.touchscreen.tap(380, 200); pg.wait_for_timeout(100)
            # term peek (go back to the beat that holds it)
            for k in range(4):
                if pg.query_selector(tm): break
                pg.keyboard.press('ArrowLeft' if k < 2 else 'ArrowRight'); pg.wait_for_timeout(150)
            t = pg.query_selector(tm)
            if t:
                t.scroll_into_view_if_needed()
                if tag == 'w': t.hover(); pg.wait_for_timeout(500)
                else: t.tap(); pg.wait_for_timeout(400)
                if not pg.evaluate("!!document.querySelector('.rd-peek.show')"): errs.append(f'{sid} {W}: no peek for {tm}')
                snap(pg, f'{sid}-{tag}-4-peek', False)
            else: errs.append(f'{sid} {W}: no term {tm}')
            pg.mouse.move(2, 2); pg.keyboard.press('Escape')
            # read all
            pg.click('.rd-mode'); pg.wait_for_timeout(250); pg.evaluate('scrollTo(0,0)')
            snap(pg, f'{sid}-{tag}-5-readall', full)
            pg.click('.rd-mode'); pg.close()
    b.close()

# contact sheet: rows = slide x size, columns = current, beat 1, beat 2, link, peek, read all
from PIL import Image, ImageDraw
cols = ['0-current', '1-beat1', '2-beat2', '3-link', '4-peek', '5-readall']
rows = [(sid, tag) for _, sid, _, _ in SLIDES for tag in ('w', 'm')]
TW = {'w': 480, 'm': 150}; TH = {'w': 270, 'm': 325}
colw = 484; pad = 8; head = 28
sheet = Image.new('RGB', (pad + len(cols) * (colw + pad), head + sum(TH[t] + pad + 18 for _, t in rows)), 'white')
d = ImageDraw.Draw(sheet)
for j, c in enumerate(cols): d.text((pad + j * (colw + pad), 8), c.split('-', 1)[1], fill='black')
y = head
for sid, tag in rows:
    d.text((pad, y), f'{sid} ({"1600x900" if tag == "w" else "390x844"})', fill='black'); y += 16
    for j, c in enumerate(cols):
        p = os.path.join(OUT, f'{sid}-{tag}-{c}.png')
        if not os.path.exists(p): continue
        im = Image.open(p)
        if tag == 'm': im = im.crop((0, 0, im.width, min(im.height, int(im.width * TH['m'] / TW['m']))))
        im.thumbnail((TW[tag], TH[tag]))
        sheet.paste(im, (pad + j * (colw + pad), y))
    y += TH[tag] + pad + 2
sheet.save(os.path.join(OUT, 'contact.png'))
print('shots', len(shots), 'ERRORS', errs)
