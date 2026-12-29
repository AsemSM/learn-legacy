"""Independent recomputation of every number the module 1 models show, swept across their controls."""
import os, re
from playwright.sync_api import sync_playwright
B = os.path.dirname(os.path.abspath(__file__))
DECK = 'file:///' + os.path.join(B, 'ch3-m1.html').replace('\\', '/')
bad = []

def bitstuff(d):
    o, c = '', 0
    for x in d:
        o += x; c = c + 1 if x == '1' else 0
        if c == 5: o += '0'; c = 0
    return o

def bytestuff(t, rule='all'):
    o = []
    for x in t:
        if (rule == 'all' and x in 'EF') or (rule == 'flag' and x == 'F'): o.append('E')
        o.append(x)
    return o

def byterx(w):  # receiver on payload followed by closing flag
    out, i = [], 0
    w = w + ['F']
    while i < len(w):
        x = w[i]
        if x == 'E':
            if i + 1 == len(w) - 1 and w[i+1] == 'F':  # the closing flag eaten
                out.append('F'); return out, 'noend'
            out.append(w[i+1]); i += 2; continue
        if x == 'F': return out, ('ok' if i == len(w) - 1 else 'early')
        out.append(x); i += 1
    return out, 'noend'

def unstuff(w):
    out, c, rm = '', 0, 0
    for i, b in enumerate(w):
        if c == 5:
            if b == '0': rm += 1; c = 0; continue
            return out, rm, ('flag' if i + 1 < len(w) and w[i+1] == '0' else 'abort'), i
        out += b; c = c + 1 if b == '1' else 0
    return out, rm, 'ok', None

def check(cond, msg):
    if not cond: bad.append(msg)

with sync_playwright() as p:
    br = p.chromium.launch(); pg = br.new_page(viewport={'width': 1180, 'height': 820})
    pg.on('pageerror', lambda e: bad.append(str(e)))
    pg.goto(DECK); pg.evaluate('localStorage.clear()'); pg.reload()
    n = int(pg.inner_text('#pnum').split('/')[1])
    seen = {}
    def note(h): return pg.inner_text('#' + h + ' [data-n]')
    def slide(h, sel, v): pg.evaluate("([h,s,v])=>{const r=document.querySelector('#'+h+' '+s);r.value=v;r.dispatchEvent(new Event('input'))}", [h, sel, v])
    def strip(h, sel): return pg.evaluate("([h,s])=>[...document.querySelectorAll('#'+h+' '+s+' .m1-c')].map(e=>e.textContent)", [h, sel])
    for k in range(n):
        if pg.query_selector('#m1_path'):
            for q in range(6):
                slide('m1_path', '[data-r]', q); t = note('m1_path')
                if q < 5: check(f'Links crossed: {q} of 5' in t, f'path {q}: {t[:80]}')
                else: check('5 links, 5 separate' in t, 'path end')
                lit = pg.evaluate("document.querySelectorAll('#m1_path rect.hl').length")
                exp = 1 + 2 * min(q, 4) + (1 if q == 5 else 0)
                check(lit == exp, f'path lit boxes {q}: {lit} vs {exp}')
            seen['path'] = 1
        if pg.query_selector('#m1_links'):
            for L in range(4):
                pg.click(f'#m1_links [data-lk="{L}"]')
                for m in (1, 2, 3):
                    if L in (0, 3): slide('m1_links', '[data-pr]', m)
                    labs = pg.evaluate("[...document.querySelectorAll('#m1_links svg text')].map(t=>t.textContent).filter(t=>/%$/.test(t))")
                    mm = m if L in (0, 3) else 1
                    check(len(labs) == mm and all(l.endswith(f'{round(100/mm)}%') for l in labs), f'links L{L} m{m}: {labs}')
                    mac = pg.evaluate("document.querySelector('#m1_links svg').textContent.includes('needs MAC')")
                    check(mac == (L in (0, 3)), f'links mac L{L}')
            seen['links'] = 1
        if pg.query_selector('#m1_atm'):
            for Bv in list(range(0, 1167, 7)) + [1060, 1166, 53, 106]:
                slide('m1_atm', '[data-b]', Bv); t = note('m1_atm').replace(',', '')
                full, left = Bv // 53, Bv % 53
                check(f'{Bv} bytes ÷ 53 = {full} cell' in t and f'{left} byte' in t and f'{full} × 48 = {full*48} bytes' in t, f'atm {Bv}: {t[:120]}')
                cells = pg.evaluate("[...document.querySelectorAll('#m1_atm svg text')].length")
                check(cells == full, f'atm cell labels {Bv}: {cells}')
            pg.click('#m1_atm [data-fm=var]')
            V = [80,34,120,53,71,45,96,60,150,38,101,66,58,120,90]
            for Bv in range(0, 1167, 11):
                slide('m1_atm', '[data-b]', Bv); t = note('m1_atm')
                bd, a = set(), 0
                for L in V:
                    a += L
                    if a <= Bv: bd.add(a)
                cuts = Bv // 53; hit = sum(1 for x in range(53, Bv + 1, 53) if x in bd)
                check(f'cuts {cuts} time' in t and f'{hit} of those cuts' in t, f'atm var {Bv}: {t[:120]}')
            seen['atm'] = 1
        if pg.query_selector('#m1_flagq'):
            import itertools
            for bits in itertools.product([0, 1], repeat=5):
                cur = pg.evaluate("[...document.querySelectorAll('#m1_flagq [data-fb]')].map(b=>b.textContent==='Flag'?1:0)")
                for i in range(5):
                    if cur[i] != bits[i]: pg.click(f'#m1_flagq [data-fb="{i}"]')
                t = note('m1_flagq')
                if 1 not in bits: check('all 5 data bytes' in t, 'flagq none')
                else:
                    f = bits.index(1); check(f'data byte {f+1}.' in t, f'flagq {bits}: {t[:90]}')
            seen['flagq'] = 1
        if pg.query_selector('#m1_escq'):
            for pd in ['AFBCED', 'AEFB', 'ABCE']:
                pg.click(f'#m1_escq [data-pd={pd}]')
                for rule in ['all', 'flag', 'none']:
                    pg.click(f'#m1_escq [data-ru={rule}]')
                    sent = [x for x in strip('m1_escq', '[data-s]') if x not in ('Header', 'Trailer')][1:-1]
                    sent = ['F' if x == 'Flag' else 'E' if x == 'ESC' else x for x in sent]
                    exp = bytestuff(list(pd), rule)
                    check(sent == exp, f'escq sent {pd} {rule}: {sent} vs {exp}')
                    out, st = byterx(exp)
                    got = ['F' if x == 'Flag' else 'E' if x == 'ESC' else x for x in strip('m1_escq', '[data-u]')]
                    t = note('m1_escq')
                    check(got == out, f'escq out {pd} {rule}: {got} vs {out}')
                    kind = 'Delivered exactly' if st == 'ok' and out == list(pd) else 'too early' if st == 'early' else 'never ends' if st == 'noend' else 'comes out changed'
                    check(kind in t, f'escq msg {pd} {rule}: {st} {t[:60]}')
            seen['escq'] = 1
        if pg.query_selector('#m1_cases'):
            badges = pg.evaluate("[...document.querySelectorAll('#m1_cases .m1-badge')].map(b=>b.textContent)")
            check(badges[:4] == ['+1', '+1', '+2', '+2'], f'cases {badges}')
            seen['cases'] = 1
        if pg.query_selector('#m1_a2'):
            t = note('m1_a2'); s = strip('m1_a2', '[data-s]')
            check(''.join(s) == 'DEEDDEFDDEEEEDEFD' and '12 + 5 = 17 bytes' in t, f'a2 default {t}')
            import random
            for trial in range(25):
                for i in range(12):
                    for _ in range(random.randint(0, 2)): pg.click(f'#m1_a2 [data-tk="{i}"]')
                toks = pg.evaluate("[...document.querySelectorAll('#m1_a2 [data-tk]')].map(b=>b.textContent)")
                s = strip('m1_a2', '[data-s]'); exp = bytestuff(toks)
                sp = sum(1 for x in toks if x != 'D')
                check(s == exp and f'{len(toks)} + {sp} = {len(toks)+sp} bytes' in note('m1_a2'), f'a2 {toks}')
            seen['a2'] = 1
        if pg.query_selector('#m1_a3'):
            for L in range(21):
                slide('m1_a3', '[data-ln]', L)
                d = '0001111111001111101000' + '1' * L + '0000111'; e = bitstuff(d)
                got = ''.join(pg.evaluate("[...document.querySelectorAll('#m1_a3 [data-s] .m1-c')].map(e=>e.textContent)"))
                t = note('m1_a3')
                check(got == e and f'{len(d)} + {len(e)-len(d)} = {len(e)} bits' in t, f'a3 {L}: {got} vs {e}')
                if L == 11: check(e == '00011111011001111100100011111011111010000111' and len(e) == 44, 'a3 slide answer')
            seen['a3'] = 1
        if pg.query_selector('#m1_unst'):
            W0 = '01111101111101001111100'
            for nz in ('0', '1'):
                pg.click(f'#m1_unst [data-nz="{nz}"]')
                w = W0 if nz == '0' else W0[:6] + '1' + W0[7:]
                out, rm, st, at = unstuff(w)
                slide('m1_unst', '[data-k]', 99)
                got = ''.join(strip('m1_unst', '[data-o]'))
                t = note('m1_unst')
                if st == 'ok':
                    check(got == out == '01111111111100111110' and rm == 3 and '20 bits' in t, f'unst ok {got} {t[:80]}')
                else:
                    check(st == 'abort' and at == 6 and 'thrown away' in t, f'unst noise {st} {at} {t[:60]}')
            seen['unst'] = 1
        if pg.query_selector('#m1_nodes'):
            for ly, cnt in (('app', '1'), ('tr', '1'), ('net', '1'), ('dl', '5'), ('ph', '5')):
                pg.click(f'#m1_nodes [data-ly={ly}]')
                check(pg.evaluate("document.querySelector('#m1_nodes svg text').textContent").startswith(cnt), f'nodes {ly}')
            seen['nodes'] = 1
        if k < n - 1: pg.click('#next')
    br.close()
print('seen', sorted(seen))
print('BAD', bad)
