from common import *
WRAPJS = """()=>{var out=[];document.querySelectorAll('#slide pre').forEach(function(p){var cs=getComputedStyle(p),lh=parseFloat(cs.lineHeight),pad=parseFloat(cs.paddingTop)+parseFloat(cs.paddingBottom),n=p.textContent.replace(/\\n+$/,'').split('\\n').length,rows=Math.round((p.clientHeight-pad)/lh);if(rows>n)out.push(n+' lines drawn as '+rows+' rows');});return out}"""
with sync_playwright() as p:
    d = Deck(p, 2, 390, 844); pg = d.pg; pg.set_default_timeout(4000)
    for s, hid, n in [(29, 'm2-enc', 5), (31, 'm2-dec', 2)]:
        d.L(s)
        for k in range(n - 1): pg.locator('#%s [data-a=step]' % hid).click()
        print('slide', s, hid, 'wrapped pre:', pg.evaluate(WRAPJS)); pg.screenshot(path=os.path.join(OUT, 'm2_%s_390.png' % hid), full_page=True)
    d.L(30); h = pg.locator('#m2-crcm'); V = h.locator('[data-v]')
    for k in range(3):
        h.locator('[data-p]').select_option(str(k)); h.locator('[data-mo=watch]').click(); V.locator('[data-w=all]').click(); a = pg.evaluate(WRAPJS)
        h.locator('[data-mo=you]').click(); b = pg.evaluate(WRAPJS)
        h.locator('[data-mo=rx]').click(); V.locator('[data-rx=all]').click(); c = pg.evaluate(WRAPJS)
        print('crcm preset', k, 'watch:', a, 'you(step0):', b, 'rx:', c)
    # random problems: how many wrap
    wr = 0; tot = 0; ex = []
    for _ in range(40):
        h.locator('[data-rand]').click(); h.locator('[data-mo=watch]').click(); V.locator('[data-w=all]').click(); tot += 1
        if pg.evaluate(WRAPJS): wr += 1; ex.append(re.search(r'Dataword (\d+), divisor (\d+)', txt(V)).groups())
    print('crcm random problems with wrapped division at 390: %d of %d' % (wr, tot), ex[:6])
    # max columns
    print('pre client width / char width:', pg.evaluate("""()=>{var p=document.querySelector('#m2-crcm pre');var s=document.createElement('span');s.textContent='0000000000';p.appendChild(s);var w=s.getBoundingClientRect().width/10;s.remove();var cs=getComputedStyle(p);return [p.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),w,cs.fontSize]}"""))
    d.L(12); h = pg.locator('#m2-hd')
    for n in (5, 8, 10, 12, 14, 16, 20, 24, 32):
        h.locator('[data-a]').fill('10' * (n // 2) + '1' * (n % 2)); h.locator('[data-b]').fill('1' * n)
        print('hd', n, 'bits: page overflow', d.overflow(), 'wrap', pg.evaluate(WRAPJS))
    h.locator('[data-a]').fill('1' * 24); h.locator('[data-b]').fill('0' * 24); pg.screenshot(path=os.path.join(OUT, 'm2_hd24_390.png'), full_page=True)
    print('hd overflow culprit:', pg.evaluate("""()=>{var W=document.documentElement.clientWidth,o=[];document.querySelectorAll('#slide *').forEach(function(e){var r=e.getBoundingClientRect();if(r.right>W+1&&e.children.length==0)o.push(e.tagName+'.'+e.className+':'+Math.round(r.right))});return o.slice(0,5)}"""))
    d.L(44); print('cks 16:', pg.evaluate(WRAPJS)); pg.locator('#m2-cks [data-ws="4"]').click(); print('cks 4:', pg.evaluate(WRAPJS))
    d.L(34); h = pg.locator('#m2-dcrc')
    for _ in range(30):
        h.locator('[data-new]').click(); h.locator('[data-a=work]').click()
        if pg.evaluate(WRAPJS): pg.screenshot(path=os.path.join(OUT, 'm2_dcrc_wrap_390.png'), full_page=True); print('dcrc wrap example:', txt(h.locator('.body').first)[:80]); break
    d.close()
