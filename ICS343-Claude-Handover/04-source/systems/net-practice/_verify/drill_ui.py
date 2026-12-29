# python -P systems/net-practice/_verify/drill_ui.py <full build.html> <out folder> : every drill at 1600 and 390 px, filled right, new numbers, filled wrong, reloaded; and one np-grid item
import sys, re, pathlib
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright
deck = pathlib.Path(sys.argv[1]).resolve().as_uri(); out = pathlib.Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True)
CNT = {'ch7': 3, 'ch8': 2, 'ch3a': 1, 'ch3b': 4, 'ch3c': 2, 'ch4': 2, 'ch6': 4, 'ch2': 4, 'ch13': 2}
FILL = """([id, wrong]) => { const el = document.querySelector(`[data-qid="${id}"]`), A = U1.K.use('net-practice'), q = window.__q[id];
 const a = q.a.gen ? A.drill(q.a.gen, q._ds).a : q.a, L = A.engine.blanks(a), ins = [...el.querySelectorAll('.np-i')].sort((x, y) => x.dataset.n - y.dataset.n); let at = -1, tag = '', whyT = '';
 ins.forEach((x, i) => { let v = String(A.engine.keys(L[i].b)[0]); const s = Object.keys(L[i].b.slips || {}); if (wrong && at < 0 && i > 0 && s.length) { at = i; v = x.tagName === 'SELECT' ? s.find(k => L[i].b.sel.includes(k)) : s[0]; whyT = L[i].b.slips[v].why } x.value = v; x.dispatchEvent(new Event(x.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true })) });
 return { n: ins.length, at, why: whyT, where: at < 0 ? '' : A.where(L[at]) } }"""
# keeps the item of every card, so FILL can read its key
HOOK = """() => { window.__q = {}; ['np-drill', 'np-grid'].forEach(n => { const k = U1.kinds[n], f = k.render; k.render = function (w, q) { window.__q[q.id] = q; return f.apply(k, arguments) } }) }"""
GET = """id => { const el = document.querySelector(`[data-qid="${id}"]`), t = s => { const x = el.querySelector(s); return x ? x.textContent.trim() : '' }; return { prob: t('.np-d'), vals: [...el.querySelectorAll('.np-i')].map(x => x.value).join('|'),
 fb: t('.tp-fb'), bad: [...el.querySelectorAll('.np-i.np-bad')].map(x => +x.dataset.n), res: t('.qb-res').slice(0, 60), streak: t('.np-ds'), figs: el.querySelectorAll('.np-d-f svg').length, figErr: /figure needs/.test(el.textContent), side: document.documentElement.scrollWidth - innerWidth,
 wide: [...el.querySelectorAll('.np-d-w .np-w')].some(x => x.scrollWidth > x.clientWidth + 2) } }"""
def run(W, H):
    log = []; bad = 0
    def ok(c, *m):
        nonlocal bad
        if not c: bad += 1; log.append('FAIL ' + str(W) + ' ' + ' '.join(map(str, m)))
    with sync_playwright() as pw:
        b = pw.chromium.launch(); p = b.new_context(viewport={'width': W, 'height': H}).new_page(); p.on('pageerror', lambda e: ok(False, 'page error', e))
        def load(): p.wait_for_function('window.QBK'); p.wait_for_timeout(400); p.evaluate(HOOK)
        def op(i): p.evaluate('id => QBK.openItem(id)', i); p.wait_for_selector(f'[data-qid="{i}"] .np-i'); p.wait_for_timeout(150)
        p.goto(deck); load()
        ids = [f'B-{c}-drill-{n + 1}' for c in CNT for n in range(CNT[c])]; state = {}
        for i in ids:
            op(i); s = p.locator(f'[data-qid="{i}"]'); g0 = p.evaluate(GET, i)
            p.evaluate(FILL, [i, False]); s.locator('.tp-check').click(); g1 = p.evaluate(GET, i)
            ok(g1['res'].startswith(('✓Right', '✓ Right')) or 'Right.' in g1['res'], i, 'right fill:', g1['res'], g1['fb']); ok(g1['streak'].startswith('1 solved'), i, 'streak', g1['streak'])
            s.locator('.np-new').click(); g2 = p.evaluate(GET, i); ok(g2['prob'] != g0['prob'], i, 'same problem'); ok(not g2['vals'].replace('|', ''), i, 'not cleared'); ok(not g2['res'], i, 'result left'); ok(g2['streak'].startswith('1 solved'), i, 'streak lost')
            f = p.evaluate(FILL, [i, True]); s.locator('.tp-check').click(); g3 = p.evaluate(GET, i)
            ok(g3['bad'] == [f['at']], i, 'marked', g3['bad'], 'expected', f['at']); pl = lambda t: re.sub(r'<[^>]+>', '', t)
            ok(pl(f['why'])[:30] in g3['fb'] and pl(f['where']) in g3['fb'], i, 'feedback', g3['fb'], '|', f); ok(g3['side'] <= 2, i, 'sideways', g3['side'])
            if g3['wide'] and W > 600: log.append(f'note {W} {i} table scrolls')
            if g3['wide'] and W < 600: log.append(f'note {W} {i} table scrolls')
            s.screenshot(path=str(out / f'{W}-{i}.png')); state[i] = p.evaluate(GET, i)
        p.reload(); load()
        for i in ids:
            op(i); g = p.evaluate(GET, i); ok(g['prob'] == state[i]['prob'], i, 'reload changed the problem'); ok(g['vals'] == state[i]['vals'], i, 'reload lost values', g['vals'])
        # typed but never checked, then reloaded; then a right check after a mistake is not counted as a streak
        i = 'B-ch7-drill-1'; s = p.locator(f'[data-qid="{i}"]'); op(i); s.locator('.np-new').click(); s.locator('.np-i').first.fill('/9'); pr = p.evaluate(GET, i); p.reload(); load(); op(i)
        g = p.evaluate(GET, i); ok(g['prob'] == pr['prob'] and g['vals'].startswith('/9'), 'typed values after reload', g['vals'])
        s = p.locator(f'[data-qid="{i}"]'); s.locator('.tp-check').click(); p.evaluate(FILL, [i, False]); s.locator('.tp-check').click(); g = p.evaluate(GET, i); ok('retry' in g['res'] and g['streak'] == '', 'retry', g['res'], g['streak'])
        i = 'B-ch7-vlsm-1-1'; op(i); f = p.evaluate(FILL, [i, True]); s = p.locator(f'[data-qid="{i}"]'); s.locator('.tp-check').click(); g = p.evaluate(GET, i); ok(g['bad'] == [f['at']], 'np-grid wrong', g); p.evaluate(FILL, [i, False]); s.locator('.tp-check').click(); g = p.evaluate(GET, i); ok('Right' in g['res'], 'np-grid right', g['res'])
        b.close()
    log.append(f'{W} px: {bad} problems'); return log
with ThreadPoolExecutor(2) as ex:
    for L in ex.map(lambda z: run(*z), [(1600, 900), (390, 844)]): print('\n'.join(L))
