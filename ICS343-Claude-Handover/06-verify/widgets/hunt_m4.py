from common import *
with sync_playwright() as p:
    d = Deck(p, 4, 1180, 820); pg = d.pg; pg.set_default_timeout(4000)
    d.L(23); h = pg.locator('#m4dra'); A = h.locator('[data-q]')
    A.locator('[data-chk]').click(); print('EMPTY CHECK on fresh problem →', txt(A.locator('[data-fb]'))[:260])
    found = False
    for i in range(3000):
        h.locator('[data-new]').click(); q = txt(A.locator('.body').first)
        if 'pure ALOHA channel runs at 10 Mbps' in q and '20,000 frames per second' in q:
            found = True; print('FOUND after', i, ':', q)
            for vals in (['2', '0.037', '370'], ['2', '0.037', '366'], ['2', '0.0366', '366.3'], ['2', '0.037', '366.3']):
                for el, v in zip(A.locator('[data-f]').all(), vals): el.fill(v)
                A.locator('[data-chk]').click(); print('  typed', vals, '→', txt(A.locator('[data-fb]'))[:230])
            break
    print('found', found)
    d.L(48); h = pg.locator('#m4drc'); A = h.locator('[data-q]')
    A.locator('[data-chk]').click(); print('EMPTY CHECK drc →', txt(A.locator('[data-fb]'))[:200])
    # snake screenshot with clipped label
    d.L(40); h = pg.locator('#m4snake'); h.locator('[data-i=R]').select_option('1e8')
    h.locator('[data-i=L]').evaluate("e=>{e.value=2500;e.dispatchEvent(new Event('input',{bubbles:true}))}")
    h.scroll_into_view_if_needed(); pg.wait_for_timeout(200); h.screenshot(path=os.path.join(OUT, 'm4_snake_clip_1180.png'))
    d.close()
