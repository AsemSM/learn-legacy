"""In-app Markdown export (task 21). Must print  ERRORS [].
usage: python -P tests/test_export_action.py [course] [course.html]     (default ics343, _build/<course>/index.html; build first)
The course page footer has Copy course as Markdown / Download as Markdown / Chapter N only; the Finish slide has the chapter
download. Downloads and the copied text must equal tools/export_md.py's files byte for byte (same pieces, same assembly)."""
import os, sys, re
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(R, 'tools'))
import export_md
args = sys.argv[1:]
COURSE = next((a for a in args if not a.endswith('.html')), 'ics343')
PATH = next((a for a in args if a.lower().endswith('.html')), os.path.join(R, '_build', COURSE, 'index.html'))
URL = 'file:///' + os.path.abspath(PATH).replace('\\', '/')
errs = []
def bad(*a): errs.append(' '.join(str(x) for x in a))
import json, gzip, base64
# the pieces the build embedded (MDX), assembled by export_md.assemble: the page must give these exact bytes
page = open(PATH, encoding='utf-8').read()
P = json.loads(gzip.decompress(base64.b64decode(json.loads(re.search(r'var MDX=(\{.*?\});\n', page).group(1))['gz'])).decode('utf-8'))
want = {None: export_md.assemble(P)}
for c in P['order']: want[c] = export_md.assemble(P, c)
# and the build's pieces should be the current source's (a difference only means the source changed after the build)
files, P2 = export_md.build_all(COURSE, None, False, fallback=False)
if files[f'{COURSE}-course.md'] != want[None]: print('WARN the build is older than the source (rebuild before publishing); comparing with the embedded pieces')
with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={'width': 1280, 'height': 860}, accept_downloads=True)
    pg = ctx.new_page()
    pg.route(re.compile(r'^https?://'), lambda r: r.abort())
    pg.on('pageerror', lambda e: bad('pageerror', str(e)[:300]))
    pg.goto(URL); pg.wait_for_timeout(200); pg.evaluate('localStorage.clear()'); pg.goto(URL + '#home'); pg.reload(); pg.wait_for_timeout(500)
    links = [x.strip() for x in pg.locator('#courseBody .u1-md [data-md]').all_inner_texts()]
    if links[:2] != ['Copy course as Markdown', 'Download as Markdown'] or not any(x.endswith('only') for x in links): bad('course page links', links)
    def dl(sel, root='#courseBody'):
        with pg.expect_download(timeout=15000) as d: pg.locator(root + ' ' + sel).first.click()
        dd = d.value; return dd.suggested_filename, open(dd.path(), encoding='utf-8', newline='').read()
    name, text = dl('[data-md=down]:not([data-mdch])')
    if name != f'{COURSE}-course.md' or text != want[None]: bad('course download', name, len(text), len(want[None]))
    ch = pg.locator('#courseBody [data-md=down][data-mdch]').get_attribute('data-mdch')
    name, text = dl('[data-md=down][data-mdch]')
    if name != f'{COURSE}-{ch}.md' or text != want[ch]: bad('chapter download', name, len(text), len(want[ch]))
    # copy: clipboard when allowed, else the select-and-copy box; either way the same text
    pg.locator('#courseBody [data-md=copy]').click(); pg.wait_for_timeout(1500)
    out = pg.locator('#courseBody .u1-md-out')
    if out.locator('textarea').count():
        if out.locator('textarea').input_value() != want[None]: bad('copy fallback text differs')
    elif 'Copied' not in out.inner_text(): bad('copy result', out.inner_text()[:200])
    # Finish slide of every chapter: this chapter only
    for c in P['order']:
        k = pg.evaluate(f'(()=>{{var u=window.__u1;for(var k=0;k<u.S.length;k++)if(u.S[k].ch==="{c}"&&u.S[k].finish)return k;return -1}})()')
        pg.evaluate(f'window.__u1.go({k})'); pg.wait_for_timeout(150)
        name, text = dl('.u1-md [data-md=down]', '#slide')
        if name != f'{COURSE}-{c}.md' or text != want[c]: bad('finish download', c, name, len(text), len(want[c]))
    size = pg.evaluate('document.documentElement.outerHTML.length')
    print('page chars', size)
    ctx.close(); b.close()
print('ERRORS', errs)
