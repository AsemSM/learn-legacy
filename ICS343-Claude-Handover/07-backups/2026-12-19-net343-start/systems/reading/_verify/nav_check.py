"""Beat stepping on SWE 326 ch11 (run from 04-source after building --only ch11): Next/arrows step beats, the last beat moves on, Back lands on the last beat, Tab focus lights the figure."""
import os
from playwright.sync_api import sync_playwright
U='file:///'+os.path.abspath('_build/swe326/only-ch11.html').replace(chr(92),'/')
with sync_playwright() as P:
    b=P.chromium.launch();pg=b.new_page(viewport={'width':1600,'height':900});errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto(U+'#ch11-pc');pg.wait_for_timeout(700)
    h=lambda:pg.evaluate("document.querySelector('#slide h1').textContent.slice(0,30)")
    nb=lambda:pg.evaluate("[...document.querySelectorAll('.beat')].findIndex(x=>x.classList.contains('now'))")
    for k in range(3):pg.keyboard.press('ArrowRight')
    print('at last beat',nb(),h(),pg.text_content('#next'))
    pg.keyboard.press('ArrowRight');pg.wait_for_timeout(300);print('next slide',h())
    pg.keyboard.press('ArrowLeft');pg.wait_for_timeout(300);print('back lands on beat',nb(),h())
    pg.keyboard.press('Tab')
    for k in range(40):
        a=pg.evaluate("document.activeElement.className")
        if 'lk' in a: break
        pg.keyboard.press('Tab')
    print('focused',a,'lit',pg.evaluate("document.querySelectorAll('.rd-hov').length"))
    print('errors',errs);b.close()
