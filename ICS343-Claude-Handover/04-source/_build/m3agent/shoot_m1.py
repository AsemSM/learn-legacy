import sys, os
from playwright.sync_api import sync_playwright
B = os.path.dirname(os.path.abspath(__file__))
DECK = 'file:///' + os.path.join(B, 'ch3-m1.html').replace('\\', '/')
SH = os.path.join(os.path.dirname(B), 'shots')
os.makedirs(SH, exist_ok=True)
HOOKS = ['m1_path', 'm1_nodes', 'm1_links', 'm1_atm', 'm1_flagq', 'm1_escq', 'm1_cases', 'm1_a2', 'm1_a3', 'm1_unst', 'm1_dbyte', 'm1_dbit']
only = sys.argv[1:] or HOOKS
errs = []
with sync_playwright() as p:
    b = p.chromium.launch()
    for W, H in ((390, 844), (1180, 820)):
        pg = b.new_page(viewport={'width': W, 'height': H})
        pg.on('pageerror', lambda e: errs.append(f'{W}: {e}'))
        pg.goto(DECK); pg.evaluate('localStorage.clear()'); pg.reload()
        n = int(pg.inner_text('#pnum').split('/')[1])
        idx = {}
        for k in range(n):
            for h in HOOKS:
                if pg.query_selector('#' + h): idx[h] = k
            if k < n - 1: pg.click('#next')
        for h in only:
            k = idx[h]
            # navigate by reload to slide k
            pg.goto(DECK); pg.evaluate('localStorage.clear()'); pg.reload()
            for _ in range(k): pg.click('#next')
            pg.wait_for_timeout(150)
            el = pg.query_selector('#' + h)
            def shot(tag):
                pg.wait_for_timeout(120)
                sw = pg.evaluate('document.documentElement.scrollWidth')
                if sw > W: errs.append(f'{W} {h} {tag}: overflow {sw}')
                # widest descendant
                wide = pg.evaluate("""(id)=>{const r=[];document.querySelectorAll('#'+id+' *').forEach(e=>{const b=e.getBoundingClientRect();if(b.right>document.documentElement.clientWidth+1)r.push(e.tagName+'.'+e.className+' '+Math.round(b.right))});return r.slice(0,5)}""", h)
                if wide: errs.append(f'{W} {h} {tag}: wide {wide}')
                el.scroll_into_view_if_needed()
                pg.evaluate("(id)=>{const e=document.getElementById(id);e.scrollIntoView({block:'start'});}",h); pg.wait_for_timeout(80); pg.screenshot(path=os.path.join(SH, f'ch3-m1-{h}-{tag}-{W}.png'))
            shot('a')
            print(W,h,'dg',pg.evaluate("(id)=>[...document.querySelectorAll('#'+id+' .dg')].map(d=>d.clientWidth+'/'+d.scrollWidth)",h))
            act = {
                'm1_path': ["document.querySelector('#m1_path [data-r]').value=3;document.querySelector('#m1_path [data-r]').dispatchEvent(new Event('input'))", "document.querySelector('#m1_path [data-sw=\"1\"]').click()"],
                'm1_nodes': ["document.querySelector('#m1_nodes [data-ly=net]').click()"],
                'm1_links': ["document.querySelector('#m1_links [data-lk=\"3\"]').click();var r=document.querySelector('#m1_links [data-pr]');r.value=3;r.dispatchEvent(new Event('input'))", "document.querySelector('#m1_links [data-lk=\"1\"]').click()"],
                'm1_atm': ["var r=document.querySelector('#m1_atm [data-b]');r.value=1080;r.dispatchEvent(new Event('input'))", "document.querySelector('#m1_atm [data-fm=var]').click()"],
                'm1_flagq': ["document.querySelector('#m1_flagq [data-fb=\"2\"]').click()", "document.querySelector('#m1_flagq [data-fb=\"0\"]').click()"],
                'm1_escq': ["document.querySelector('#m1_escq [data-ru=flag]').click()", "document.querySelector('#m1_escq [data-pd=AEFB]').click()", "document.querySelector('#m1_escq [data-ru=none]').click()"],
                'm1_cases': ["document.querySelector('#m1_cases [data-vw=rcv]').click()"],
                'm1_a2': ["document.querySelector('#m1_a2 [data-tk=\"0\"]').click()"],
                'm1_a3': ["var r=document.querySelector('#m1_a3 [data-ln]');r.value=20;r.dispatchEvent(new Event('input'))"],
                'm1_unst': ["var r=document.querySelector('#m1_unst [data-k]');r.value=12;r.dispatchEvent(new Event('input'))", "var r=document.querySelector('#m1_unst [data-k]');r.value=23;r.dispatchEvent(new Event('input'))", "document.querySelector('#m1_unst [data-nz=\"1\"]').click();var r=document.querySelector('#m1_unst [data-k]');r.value=99;r.dispatchEvent(new Event('input'))"],
            }.get(h, [])
            for i, js in enumerate(act):
                pg.evaluate(js); shot('bcdefg'[i])
            print(W, h, 'slide', k + 1, 'note:', (pg.inner_text('#' + h + ' [data-n]') if pg.query_selector('#' + h + ' [data-n]') else '')[:300].replace('\n', ' '))
    b.close()
print('ERRORS', errs)
