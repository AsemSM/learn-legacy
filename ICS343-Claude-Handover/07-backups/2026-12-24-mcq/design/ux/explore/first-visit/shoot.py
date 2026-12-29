"""Screenshots every prototype page (desktop + phone, dark + light) and builds side-by-side comparison sheets.
Needs shots/base-*.png from baseline.py for the live-build columns."""
import pathlib
from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright
HERE = pathlib.Path(__file__).parent; PROTO = HERE / 'proto'; OUT = HERE / 'shots'; OUT.mkdir(exist_ok=True)
NAMES = sorted({f.name.split('.')[0] for f in PROTO.glob('*.html')})

with sync_playwright() as p:
    b = p.chromium.launch()
    for scheme in ['dark', 'light']:
        for tag, w, h, suf in [('desk', 1280, 860, ''), ('phone', 390, 844, '.m')]:
            ctx = b.new_context(viewport={'width': w, 'height': h}, color_scheme=scheme, is_mobile=w < 600, has_touch=w < 600)
            pg = ctx.new_page()
            for n in NAMES:
                pg.goto((PROTO / f'{n}{suf}.html').as_uri()); pg.wait_for_timeout(700)
                pg.screenshot(path=str(OUT / f'proto-{n}-{tag}-{scheme}.png'))
            ctx.close()
    b.close()

def sheet(cols, out, gap=16):
    ims = [(lab, Image.open(OUT / f)) for lab, f in cols]
    W = sum(i.width for _, i in ims) + gap * (len(ims) + 1); H = max(i.height for _, i in ims) + 44 + gap
    c = Image.new('RGB', (W, H), (128, 128, 128)); d = ImageDraw.Draw(c)
    try: font = ImageFont.truetype('arial.ttf', 22)
    except Exception: font = ImageFont.load_default()
    x = gap
    for lab, im in ims:
        d.text((x, 10), lab, fill=(255, 255, 255), font=font); c.paste(im, (x, 44)); x += im.width + gap
    c.save(OUT / out)

for tag in ['desk', 'phone']:
    for sc in ['dark', 'light']:
        sheet([('Current: first slide', f'base-first-{tag}-{sc}.png'), ('A: course page landing', f'proto-A-home-{tag}-{sc}.png'),
               ('B: first slide + tip row', f'proto-B-slide-ch3-{tag}-{sc}.png')], f'cmp-first-{tag}-{sc}.png')
    sheet([('Current: To review, empty', f'proto-base-review-empty-{tag}-dark.png'), ('New', f'proto-review-empty-{tag}-dark.png'),
           ('Current: Marked, empty', f'proto-base-marked-empty-{tag}-dark.png'), ('New', f'proto-marked-empty-{tag}-dark.png')], f'cmp-filters-{tag}.png')
    sheet([('Current: Practice home, nothing answered', f'base-practice-{tag}-dark.png'), ('New', f'proto-practice-ch6-{tag}-dark.png')], f'cmp-practice-{tag}.png')
    sheet([('Current: search, no result', f'base-search-{tag}-dark.png'), ('New', f'proto-search-empty-{tag}-dark.png'),
           ('Current: tutor outside Claude', f'base-tutor-{tag}-dark.png'), ('New', f'proto-tutor-outside-{tag}-dark.png')], f'cmp-search-tutor-{tag}.png')
print('ok')
