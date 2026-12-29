# python -P courses/net343/rev/_verify/shots.py <out folder> : every rev slide at 1600x900 and 390x844 as contact sheets, plus Remember lines under the footer, sideways overflow and page errors
import sys, json, pathlib
from playwright.sync_api import sync_playwright
from PIL import Image
root = pathlib.Path(__file__).resolve().parents[4]; out = pathlib.Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
deck = (root / '_build/net343/only-rev.html').as_uri()
ids = [s['id'] for s in json.load(open(pathlib.Path(__file__).parents[1] / 'ids.lock.json', encoding='utf-8'))['slides']]
with sync_playwright() as pw:
    b = pw.chromium.launch()
    for W, H, tag in ((1600, 900, 'w'), (390, 844, 'm')):
        p = b.new_page(viewport={'width': W, 'height': H}); p.on('pageerror', lambda e: print('ERROR', e)); ims = []
        p.goto(deck); p.wait_for_timeout(700)
        for s in ids:
            p.goto(deck + '#rev-' + s); p.wait_for_timeout(330)
            r = p.evaluate("""() => { const l = [...document.querySelectorAll('*')].find(e => e.children.length===0 && e.textContent.trim()==='Remember' && e.offsetParent);
              return [l ? Math.round(l.parentElement.getBoundingClientRect().bottom) : 0, document.documentElement.scrollWidth - innerWidth] }""")
            if (tag == 'w' and r[0] > 828) or r[1] > 2: print(tag, s, 'Remember bottom', r[0], 'sideways', r[1])
            f = out / f'{tag}-{s}.png'; p.screenshot(path=str(f), full_page=(tag == 'm')); ims.append(Image.open(f).convert('RGB'))
        n, cols, w = (6, 2, 900) if tag == 'w' else (7, 7, 300)
        for k in range(0, len(ims), n):
            g = [i.resize((w, int(i.height * w / i.width))) for i in ims[k:k + n]]; h = max(i.height for i in g); sh = Image.new('RGB', (cols * w, h * -(-len(g) // cols)), 'white')
            for j, i in enumerate(g): sh.paste(i, (j % cols * w, j // cols * h))
            sh.save(out / f'sheet-{tag}{k // n}.jpg', quality=82)
        p.close()
    b.close()
