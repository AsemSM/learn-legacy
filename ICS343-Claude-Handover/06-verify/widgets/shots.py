from common import *
def sr(loc, v): loc.evaluate("(e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))}", str(v))
with sync_playwright() as p:
    for W, H in ((1180, 820), (390, 844)):
        d = Deck(p, 4, W, H); pg = d.pg; pg.set_default_timeout(5000)
        d.L(42); h = pg.locator('#m4lab'); P2 = h.locator('[data-pr2]')
        P2.locator('[data-y=c]').click(); P2.locator('[data-y=a]').click(); P2.locator('[data-y=b]').click()
        h.scroll_into_view_if_needed(); pg.wait_for_timeout(300); h.screenshot(path=os.path.join(OUT, 'm4lab_predict_%d.png' % W))
        P2.locator('[data-rv]').click(); pg.wait_for_timeout(300); h.screenshot(path=os.path.join(OUT, 'm4lab_reveal_%d.png' % W))
        # text collisions inside the lab SVG for several settings
        for (a, b, c) in [(25, 40, 23), (25.6, 51.2, 25.5), (50, 120, 0), (3, 5, 2.5), (50, 2, 49.9), (1, 130, 0), (25, 40, 30)]:
            P2.locator('[data-again]').click() if P2.locator('[data-again]').count() else None
            sr(h.locator('[data-i=Tp]'), a); sr(h.locator('[data-i=Tfr]'), b); sr(h.locator('[data-i=tB]'), c); P2.locator('[data-rv]').click()
            ov = h.locator('svg').evaluate("""s=>{var vb=s.viewBox.baseVal,T=[].slice.call(s.querySelectorAll('text')),o=[];T.forEach(function(x,i){var b=x.getBBox();if(b.x<-1||b.x+b.width>vb.width+1)o.push('CLIPPED: '+x.textContent);for(var j=i+1;j<T.length;j++){var c=T[j].getBBox();if(b.width&&c.width&&b.x<c.x+c.width-2&&c.x<b.x+b.width-2&&b.y<c.y+c.height-3&&c.y<b.y+b.height-3)o.push('OVERLAP: "'+x.textContent+'" / "'+T[j].textContent+'"')}});return o}""")
            print(W, (a, b, c), ov)
            if (a, b, c) == (50, 2, 49.9): h.locator('svg').screenshot(path=os.path.join(OUT, 'm4lab_edge_%d.png' % W))
        if W == 390:
            d.L(40); h = pg.locator('#m4snake'); h.locator('[data-i=R]').select_option('1e8'); h.scroll_into_view_if_needed(); pg.wait_for_timeout(200); h.locator('svg').screenshot(path=os.path.join(OUT, 'm4_snake_clip_390.png'))
            d.L(32); h = pg.locator('#m4race'); h.locator('[data-n="5"]').click(); h.locator('[data-many]').click(); pg.wait_for_timeout(200); h.screenshot(path=os.path.join(OUT, 'm4_race_390.png'))
        print(W, 'errs', d.errs); d.close()
    # generic scan of every slide in both decks at both viewports: page overflow, console errors, clipped svg text, first-control click
    for mod in (2, 4):
        for W, H in ((1180, 820), (390, 844)):
            d = Deck(p, mod, W, H); pg = d.pg; n = int(pg.inner_text('#pnum').split('/')[1]); bad = []
            for k in range(1, n + 1):
                d.goto(k); ov = d.overflow()
                if ov > 0: bad.append('slide %d overflow %dpx' % (k, ov))
                cl = pg.evaluate("""()=>{var o=[];document.querySelectorAll('#slide svg').forEach(function(s){var vb=s.viewBox&&s.viewBox.baseVal;if(!vb||!vb.width)return;s.querySelectorAll('text').forEach(function(x){var b=x.getBBox();if(b.width&&(b.x<vb.x-2||b.x+b.width>vb.x+vb.width+2||b.y<vb.y-2||b.y+b.height>vb.y+vb.height+4))o.push(x.textContent.slice(0,30))})});return o}""")
                if cl: bad.append('slide %d svg text outside viewBox: %s' % (k, cl[:3]))
                small = pg.evaluate("""()=>{var o=[];document.querySelectorAll('#slide svg').forEach(function(s){var r=s.getBoundingClientRect(),vb=s.viewBox&&s.viewBox.baseVal;if(vb&&vb.width&&r.width){var sc=r.width/vb.width;if(sc<0.62)o.push(Math.round(sc*100)+'% scale, 12px text renders at '+(12*sc).toFixed(1)+'px')}});return o}""")
                if small and W == 390: bad.append('slide %d: %s' % (k, small[0]))
            print('SCAN M%d @%d: %d slides, errors %s' % (mod, W, n, d.errs)); print('\n'.join('   ' + b for b in bad)); d.close()
