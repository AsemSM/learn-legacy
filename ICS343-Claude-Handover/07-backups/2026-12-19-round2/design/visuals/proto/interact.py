"""Use each prototype's controls and screenshot the in-between states (desktop light, phone dark)."""
import os
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));S=os.path.join(H,'shots')
u=lambda n,t:'file:///'+os.path.join(H,n).replace('\\','/')+'?theme='+t
with sync_playwright() as pw:
    b=pw.chromium.launch()
    for W,Hh,theme in ((1440,1000,'light'),(390,844,'dark')):
        tag='desktop' if W>500 else 'phone'
        pg=b.new_page(viewport={'width':W,'height':Hh},color_scheme=theme);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        # P2: play, grab mid-animation
        pg.goto(u('p2-ch3-who-hears-collision.html',theme));pg.wait_for_timeout(300)
        pg.click('#st .replay');pg.wait_for_timeout(2400)
        pg.query_selector('#st').screenshot(path=os.path.join(S,f'p2-ch3-who-hears-collision-{theme}-{tag}-playing.png'))
        # P3: play, grab during frame 2
        pg.goto(u('p3-ch6-switch-learns.html',theme));pg.wait_for_timeout(300)
        pg.click('#sw .replay');pg.wait_for_timeout(2800+1600)
        pg.query_selector('#sw').screenshot(path=os.path.join(S,f'p3-ch6-switch-learns-{theme}-{tag}-playing.png'))
        # P4: drag bridge to gap 2, then off the cable
        pg.goto(u('p4-ch4-bridge-domains.html',theme));pg.wait_for_timeout(300)
        bb=pg.query_selector('#br svg g[role=slider]').bounding_box();svgb=pg.query_selector('#br svg').bounding_box();sc=svgb['width']/520
        cx,cy=bb['x']+bb['width']/2,bb['y']+bb['height']/2
        pg.mouse.move(cx,cy);pg.mouse.down();pg.mouse.move(svgb['x']+140*sc,svgb['y']+222*sc,steps=8);pg.mouse.up();pg.wait_for_timeout(150)
        pg.query_selector('#br').screenshot(path=os.path.join(S,f'p4-ch4-bridge-domains-{theme}-{tag}-moved.png'))
        print('aria',pg.get_attribute('#br svg g[role=slider]','aria-valuetext'))
        bb=pg.query_selector('#br svg g[role=slider]').bounding_box();cx,cy=bb['x']+bb['width']/2,bb['y']+bb['height']/2
        pg.mouse.move(cx,cy);pg.mouse.down();pg.mouse.move(svgb['x']+300*sc,svgb['y']+60*sc,steps=8);pg.mouse.up();pg.wait_for_timeout(150)
        pg.query_selector('#br').screenshot(path=os.path.join(S,f'p4-ch4-bridge-domains-{theme}-{tag}-removed.png'))
        print('aria',pg.get_attribute('#br svg g[role=slider]','aria-valuetext'))
        pg.focus('#br svg g[role=slider]');pg.keyboard.press('Enter');pg.keyboard.press('ArrowRight');print('aria',pg.get_attribute('#br svg g[role=slider]','aria-valuetext'))
        print(tag,'errors',errs);pg.close()
    b.close()
