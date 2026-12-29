"""Screenshots of SWE 326 ch11 on the reading system (beats, notation tokens, peeks), before (07-backups build) and after.
usage: python -P systems/reading/_verify/shots_ch11.py [before.html]
Writes systems/reading/_shots/ch11/*.png and contact-ch11.png; prints page errors and failed checks."""
import os, sys, subprocess
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
OUT = os.path.join(R, 'systems', 'reading', '_shots', 'ch11'); os.makedirs(OUT, exist_ok=True)
HTML = os.path.join(R, '_build', 'swe326', 'only-ch11.html')
subprocess.run([sys.executable, '-P', os.path.join(R, 'tools', 'build.py'), 'swe326', '--only', 'ch11', '--out', HTML], check=True, capture_output=True)
URL = 'file:///' + HTML.replace('\\', '/')
BEFORE = sys.argv[1] if len(sys.argv) > 1 else None
# slide, beat to show, token or link to point at, token to peek
SL = [('where-logic', 2, '.beat.now .lk[data-ln="cl:gear"]', '.beat.now .tm'),
      ('pc', 3, '.beat.now .lk[data-ln="row:1"]', '.beat.now .nt[data-k=set]'),
      ('predicate-clause', 3, '.beat.now .nt[data-k=cl]', '.beat.now .nt[data-k=pred]'),
      ('cacc', 3, '.beat.now .lk', '.beat.now .nt[data-k=cl]'),
      ('subsumption', 2, '.beat.now .lk', '.beat.now .tm'),
      ('xor-extra', 4, '.beat.now .nt[data-k=pred]', '.beat.now .tm[data-t="De Morgan"]'),
      ('tabular', 2, '.beat.now .nt[data-k=rows]', '.beat.now .nt[data-k=rows]')]
errs, shots = [], []
with sync_playwright() as P:
    b = P.chromium.launch()
    for sid, beat, pt, pk in SL:
        for W, H, tag in ((1600, 900, 'w'), (390, 844, 'm')):
            ctx = b.new_context(viewport={'width': W, 'height': H}, has_touch=W < 900, is_mobile=W < 900)
            if BEFORE:
                pg = ctx.new_page(); pg.goto('file:///' + BEFORE.replace('\\', '/') + f'#ch11-{sid}'); pg.wait_for_timeout(900)
                pg.screenshot(path=os.path.join(OUT, f'{sid}-{tag}-0-before.png')); pg.close()
            pg = ctx.new_page(); pg.on('pageerror', lambda e, sid=sid: errs.append(f'{sid}: {e}'))
            pg.goto(URL + f'#ch11-{sid}'); pg.wait_for_timeout(1400)
            for _ in range(beat - 1): pg.keyboard.press('ArrowRight'); pg.wait_for_timeout(120)
            pg.wait_for_timeout(300); pg.screenshot(path=os.path.join(OUT, f'{sid}-{tag}-1-beat{beat}.png'))
            el = pg.query_selector(pt)
            if el:
                el.scroll_into_view_if_needed()
                (el.hover() if tag == 'w' else el.tap()); pg.wait_for_timeout(600)
                pg.screenshot(path=os.path.join(OUT, f'{sid}-{tag}-2-point.png'))
            else: errs.append(f'{sid} {tag}: nothing at {pt}')
            pg.mouse.move(2, 2); pg.keyboard.press('Escape'); pg.wait_for_timeout(200)
            t = pg.query_selector(pk)
            if t:
                t.scroll_into_view_if_needed()
                (t.hover() if tag == 'w' else t.tap()); pg.wait_for_timeout(700)
                if not pg.evaluate("!!document.querySelector('.rd-peek.show')"): errs.append(f'{sid} {tag}: no peek for {pk}')
                pg.screenshot(path=os.path.join(OUT, f'{sid}-{tag}-3-peek.png'))
            else: errs.append(f'{sid} {tag}: nothing at {pk}')
            ctx.close()
    b.close()
from PIL import Image, ImageDraw
cols = (['0-before'] if BEFORE else []) + ['1-beat', '2-point', '3-peek']
TW = {'w': 560, 'm': 180}; TH = {'w': 315, 'm': 390}
names = sorted(os.listdir(OUT))
rows = [(sid, tag) for sid, *_ in SL for tag in ('w', 'm')]
sheet = Image.new('RGB', (8 + len(cols) * 568, 30 + sum(TH[t] + 26 for _, t in rows)), 'white'); d = ImageDraw.Draw(sheet)
for j, c in enumerate(cols): d.text((8 + j * 568, 8), c.split('-', 1)[1], fill='black')
y = 30
for sid, tag in rows:
    d.text((8, y), f'{sid} {"1600x900" if tag == "w" else "390x844"}', fill='black'); y += 16
    for j, c in enumerate(cols):
        f = [n for n in names if n.startswith(f'{sid}-{tag}-{c}')]
        if not f: continue
        im = Image.open(os.path.join(OUT, f[0])); im.thumbnail((TW[tag], TH[tag])); sheet.paste(im, (8 + j * 568, y))
    y += TH[tag] + 10
sheet.save(os.path.join(R, 'systems', 'reading', '_shots', 'contact-ch11.png'))
print('ERRORS', errs)
