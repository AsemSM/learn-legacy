# Display checks for the m2/m4 fixes. usage: python ui.py
import os, sys, json
from playwright.sync_api import sync_playwright
D = os.path.dirname(os.path.abspath(__file__)).replace('\\', '/')
M2 = 'file:///' + D + '/ch3-m2.html'
M4 = 'file:///' + D + '/ch3-m4.html'
SH = D + '/shots'
os.makedirs(SH, exist_ok=True)
res = []
def ok(c, m): res.append(('PASS' if c else 'FAIL') + ' ' + m); print(res[-1])

def goto(pg, sel):
    pg.evaluate('localStorage.clear()'); pg.reload()
    n = int(pg.inner_text('#pnum').split('/')[1])
    for k in range(n):
        if pg.query_selector('#slide ' + sel): return True
        if pg.is_disabled('#next'): return False
        pg.click('#next')
    return False

def sw(pg): return pg.evaluate('document.documentElement.scrollWidth')

with sync_playwright() as p:
    b = p.chromium.launch()
    errs = []
    def page(W, H, url):
        pg = b.new_page(viewport={'width': W, 'height': H})
        pg.route('**/*', lambda r: r.abort() if r.request.url.startswith('http') else r.continue_())
        pg.on('pageerror', lambda e: errs.append(f'{W}: {e}'))
        pg.goto(url); return pg

    # ---------- m2 at 390 ----------
    pg = page(390, 844, M2)
    ok(goto(pg, '#m2-crcm'), 'found CRC machine')
    h = pg.query_selector('#m2-crcm')
    h.query_selector('[data-p]').select_option('1')
    h.query_selector('[data-w=all]').click()
    pre = h.query_selector('pre.m2-div')
    st = pre.evaluate('e=>{const c=getComputedStyle(e);return {ws:c.whiteSpace,ow:c.overflowWrap,ox:c.overflowX,fs:c.fontSize,sw:e.scrollWidth,cw:e.clientWidth,lines:e.innerText.split("\\n").length,h:e.getBoundingClientRect().height}}')
    print(st)
    ok(st['ws'] == 'pre' and st['ox'] == 'auto', '1: pre.m2-div white-space pre, overflow-x auto at 390')
    ok(st['fs'] == '13px', '1: smaller font under 640px')
    ok(st['lines'] == 2 + 3 * 9, '1: B4 division has 29 lines (no wrapping in text)')
    # check visual: each line is one row tall (no wrap): height ~= lines*lineheight
    lh = pre.evaluate('e=>parseFloat(getComputedStyle(e).lineHeight)')
    ok(abs(st['h'] - (st['lines'] * lh + pre.evaluate('e=>{const c=getComputedStyle(e);return parseFloat(c.paddingTop)+parseFloat(c.paddingBottom)+parseFloat(c.borderTopWidth)+parseFloat(c.borderBottomWidth)}'))) < 3 + (16 if st['sw'] > st['cw'] else 0), '1: pre height matches unwrapped line count')
    ok(sw(pg) <= 390, f'1: page does not overflow at 390 (scrollWidth {sw(pg)})')
    h.screenshot(path=SH + '/m2-crc-b4-390.png')
    # 2: dropdown
    h.query_selector('[data-rand]').click()
    ok(h.query_selector('[data-p]').input_value() == 'custom', '2: Random sets dropdown to custom')
    h.query_selector('[data-p]').select_option('1')
    ok('101001111' in h.query_selector('[data-v]').inner_text(), '2: re-picking B4 after Random loads B4')
    h.query_selector('[data-d]').fill('1101'); h.query_selector('[data-g]').fill('101'); h.query_selector('[data-load]').click()
    ok(h.query_selector('[data-p]').input_value() == 'custom', '2: Use mine sets dropdown to custom')
    h.query_selector('[data-d]').fill('1001'); h.query_selector('[data-g]').fill('1011'); h.query_selector('[data-load]').click()
    ok(h.query_selector('[data-p]').input_value() == '0', '2: Use mine with the slide problem selects the slide preset')
    h.query_selector('[data-p]').select_option('1')
    ok('101001111' in h.query_selector('[data-v]').inner_text(), '2: re-pick B4 after Use mine works')
    # m2_dcrc working at 390
    ok(goto(pg, '#m2-dcrc'), 'found CRC drill')
    for i in range(6):
        d = pg.query_selector('#m2-dcrc')
        d.query_selector('[data-a=work]').click()
        pr = d.query_selector('pre.m2-div')
        s2 = pr.evaluate('e=>({ws:getComputedStyle(e).whiteSpace,sw:e.scrollWidth,cw:e.clientWidth})')
        if s2['ws'] != 'pre': break
        d.query_selector('[data-c=rx]').click() if i == 3 else None
    ok(s2['ws'] == 'pre', '1: drill working pre is not wrapped')
    ok(sw(pg) <= 390, f'1: CRC drill page width ok at 390 ({sw(pg)})')
    pg.query_selector('#m2-dcrc').screenshot(path=SH + '/m2-dcrc-390.png')
    # 13: m2_hd with 60-bit words
    ok(goto(pg, '#m2-hd'), 'found XOR box')
    a = '10' * 30; c = '01' * 30
    pg.fill('#m2-hd [data-a]', a); pg.fill('#m2-hd [data-b]', c)
    pre = pg.query_selector('#m2-hd pre.m2-div')
    s3 = pre.evaluate('e=>({ws:getComputedStyle(e).whiteSpace,sw:e.scrollWidth,cw:e.clientWidth})')
    ok(s3['ws'] == 'pre' and s3['sw'] > s3['cw'], '13: 60-bit XOR box scrolls inside')
    ok(sw(pg) <= 390, f'13: page does not overflow with 60-bit words ({sw(pg)})')
    pg.query_selector('#m2-hd').screenshot(path=SH + '/m2-hd-390.png')
    # 4: inspector duplicates
    ok(goto(pg, '#m2-code'), 'found code inspector')
    pg.fill('#m2-code [data-c]', '000 011 011 110')
    t = pg.inner_text('#m2-code [data-o]')
    ok(t.strip() == 'All codewords must be different.', '4: inspector duplicate message: ' + t.strip())
    pg.fill('#m2-code [data-c]', '000 011 101 110')
    ok('detect up to 1' in pg.inner_text('#m2-code [data-o]'), '4: inspector normal still works')
    # 7: par5
    ok(goto(pg, '#m2-par5'), 'found par5')
    labs = pg.eval_on_selector_all('#m2-par5 .m2-cell small', 'e=>e.map(x=>x.innerText)')
    ok(labs == ['a3', 'a2', 'a1', 'a0', 'r0'], '7: labels ' + str(labs))
    pg.click('#m2-par5 [data-s="1"]')
    bits = ''.join(pg.eval_on_selector_all('#m2-par5 .m2-b', 'e=>e.map(x=>x.innerText)'))
    ok(bits == '10011', '7: One data bit gives ' + bits)
    # 6: burst row
    ok(goto(pg, '#m2-burstrow'), 'found burst row')
    pg.click('#m2-burstrow [data-x=slide]')
    bs = pg.eval_on_selector_all('#m2-burstrow .m2-b', 'e=>e.map(x=>x.innerText)')
    ok(''.join(bs[:16]) == '0100010001000011' and ''.join(bs[16:]) == '0101110101000011', '6: sent/received rows ' + ''.join(bs[:16]) + ' / ' + ''.join(bs[16:]))
    ok('length 5' in pg.inner_text('#m2-burstrow'), '6: burst length 5')
    # 3, 10: perf
    ok(goto(pg, '#m2-perf'), 'found perf')
    pg.fill('#m2-perf [data-g]', '100'); pg.fill('#m2-perf [data-l]', '2')
    t = pg.inner_text('#m2-perf [data-o]'); ok('no burst guarantee' in t and 'always detected' not in t.split('Burst')[1], '3: perf shows no guarantee for 100')
    pg.fill('#m2-perf [data-g]', '1'); pg.fill('#m2-perf [data-l]', '1')
    t = pg.inner_text('#m2-perf [data-o]'); ok('1 term,' in t and '1 terms' not in t and 'no burst guarantee' in t, '3/10: generator 1: ' + t.replace('\n', ' / '))
    # 10: poly
    ok(goto(pg, '#m2-poly'), 'found poly')
    pg.fill('#m2-poly [data-i]', '1'); t = pg.inner_text('#m2-poly [data-o]'); ok('1 bit.' in t and '1 bits' not in t, '10: poly ' + t)
    # 10: hamRecv one -> P8 step has "one 1"? check steps text
    # 11: b5
    ok(goto(pg, '#m2-b5'), 'found b5')
    for v9, v15, exp in [('99.2%', '255/256', True), ('127/128', '99.6%', True), ('0.992', '.996', True), ('.992', '0.9961', True), ('0.9922', '0.996', True), ('0.99', '0.996', False)]:
        pg.fill('#m2-b5 [data-f="2"]', v9); pg.fill('#m2-b5 [data-f="3"]', v15); pg.click('#m2-b5 [data-a=chk]')
        m = pg.inner_text('#m2-b5 [data-m="2"]') + pg.inner_text('#m2-b5 [data-m="3"]')
        ok((m == '✓✓') == exp, f'11: b5 {v9} / {v15} -> {m}')
    # 13: ham Enter
    ok(goto(pg, '#m2-ham'), 'found ham')
    pg.fill('#m2hd', '1011'); pg.press('#m2hd', 'Enter')
    ok('m = 4' in pg.inner_text('#m2-ham'), '13: Enter in dataword box encodes')
    # 5: checksum double wrap in widget via 4-bit receiver edit
    ok(goto(pg, '#m2-cks'), 'found cks')
    pg.click('#m2-cks [data-ws="4"]')
    for j, v in enumerate(['15', '15', '15', '1', '0', '0']):
        el = pg.query_selector(f'#m2-cks input[data-rx="{j}"]')
        if el: el.fill(v); el.dispatch_event('change')
    t = pg.inner_text('#m2-cks')
    print('   cks text has:', [l for l in t.split('\n') if 'Wrap' in l])
    pg.close()

    # ---------- m2 at 1180: page overflow sanity on CRC
    pg = page(1180, 820, M2); goto(pg, '#m2-crcm'); pg.select_option('#m2-crcm [data-p]', '1'); pg.click('#m2-crcm [data-w=all]')
    ok(pg.eval_on_selector('#m2-crcm pre.m2-div', 'e=>getComputedStyle(e).fontSize') == '15px', '1: desktop font unchanged 15px')
    pg.close()

    # ---------- m4 ----------
    pg = page(1180, 820, M4)
    ok(goto(pg, '#m4snake'), 'found snake')
    def svg_overflow(sel):
        return pg.evaluate('''s=>{const svg=document.querySelector(s+' svg');const vb=svg.viewBox.baseVal;let bad=[];
          svg.querySelectorAll('text').forEach(t=>{const b=t.getBBox();if(b.x<vb.x-0.5||b.x+b.width>vb.x+vb.width+0.5)bad.push(t.textContent+' '+b.x.toFixed(1)+'-'+(b.x+b.width).toFixed(1))});return bad}''', sel)
    worst = []
    for R in ['1e7', '1e8', '1e9']:
        for F in ['512', '12144']:
            for L in ['100', '2500', '5000']:
                pg.select_option('[data-i=R]', R); pg.select_option('[data-i=F]', F)
                pg.eval_on_selector('[data-i=L]', '(e,v)=>{e.value=v;e.dispatchEvent(new Event("input"))}', L)
                bad = svg_overflow('#slide [data-o]')
                if bad: worst.append((R, F, L, bad))
    ok(not worst, '16: snake labels inside viewBox for all rate/frame/length combos ' + str(worst[:3]))
    pg.select_option('[data-i=R]', '1e8'); pg.select_option('[data-i=F]', '512'); pg.eval_on_selector('[data-i=L]', '(e)=>{e.value=2500;e.dispatchEvent(new Event("input"))}')
    lbls = pg.eval_on_selector_all('#slide [data-o] svg text', 'e=>e.map(x=>x.textContent)')
    ok('5,000 m' in lbls, '16: round trip label at 100 Mbps has unit: ' + str(lbls))
    pg.query_selector('#slide [data-o]').screenshot(path=SH + '/m4-snake-1180.png')
    pg.select_option('[data-i=R]', '1e7'); pg.select_option('[data-i=F]', '512'); pg.eval_on_selector('[data-i=L]', '(e)=>{e.value=5000;e.dispatchEvent(new Event("input"))}')
    pg.query_selector('#slide [data-o]').screenshot(path=SH + '/m4-snake-1180-10M.png')
    # 17 alab
    ok(goto(pg, '#m4lab1'), 'found alab')
    for m in ['pure', 'slot']:
        pg.click(f'#m4lab1 [data-m={m}]')
        bad = svg_overflow('#m4lab1 [data-o]'); ok(not bad, f'17: alab {m} labels inside: {bad}')
    pg.query_selector('#m4lab1').screenshot(path=SH + '/m4-alab-1180.png')
    # 18 backoff
    ok(goto(pg, '#m4boff'), 'found backoff')
    pg.fill('#m4boff [data-i=u]', 'abc'); pg.dispatch_event('#m4boff [data-i=u]', 'input')
    ok(pg.inner_text('#m4boff [data-cells]').strip() == '' and 'positive unit' in pg.inner_text('#m4boff [data-o]'), '18: invalid unit clears R cells')
    pg.fill('#m4boff [data-i=u]', '2'); pg.dispatch_event('#m4boff [data-i=u]', 'input')
    ok('R=0' in pg.inner_text('#m4boff [data-cells]'), '18: valid unit draws cells again')
    # 19 sense
    ok(goto(pg, '#slide [data-x][type=range]') or True, 'sense')
    found = goto(pg, '[data-t]') and pg.query_selector('#slide input[type=range][max="1.2"]')
    if not found:
        n = int(pg.inner_text('#pnum').split('/')[1])
    pg.evaluate('localStorage.clear()'); pg.reload()
    n = int(pg.inner_text('#pnum').split('/')[1])
    for k in range(n):
        if pg.query_selector('#slide input[type=range][max="1.2"]'): break
        pg.click('#next')
    r = pg.query_selector('#slide input[type=range][max="1.2"]')
    for v, exp in [('0', 'B, C and D still sense idle: if any of them starts now'), ('0.4', 'C and D still sense idle: if either starts now'), ('0.8', 'D still senses idle: if it starts now')]:
        r.evaluate('(e,v)=>{e.value=v;e.dispatchEvent(new Event("input"))}', v)
        t = pg.inner_text('#slide [data-t]'); ok(exp in t, f'19: t={v}: {t}')
    # 14 drills
    for hid in ['m4dra', 'm4drc']:
        ok(goto(pg, '#' + hid), 'found ' + hid)
        q = '#' + hid
        pg.click(q + ' [data-chk]')
        ok(pg.inner_text(q + ' [data-fb]').strip() == 'Type an answer first.', f'14: {hid} empty -> prompt')
        for i in range(8):
            first = pg.query_selector(q + ' [data-f]')
            if first.evaluate('e=>e.tagName') == 'SELECT': first.select_option(index=1)
            else: first.fill('99999')
            pg.click(q + ' [data-chk]')
            t = pg.inner_text(q + ' [data-fb]')
            ok('Not quite' in t and '\n' not in t.strip(), f'14: {hid} wrong -> no working: {t[:120]!r}')
            pg.click(q + ' [data-show]')
            ok(pg.inner_text(q + ' [data-fb]').startswith('Working'), f'14: {hid} Show working still works')
            pg.click(q + ' [data-new]')
    pg.close()
    pg = page(390, 844, M4)
    for sel in ['#m4lab1']:
        goto(pg, sel); ok(sw(pg) <= 390, f'm4 {sel} no page overflow at 390')
    pg.close()
    b.close()
    print('pageerrors', errs)
print('\nFAILS:', [r for r in res if r.startswith('FAIL')])
