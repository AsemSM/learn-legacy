import os
from playwright.sync_api import sync_playwright
from PIL import Image
R=os.getcwd(); url='file:///'+R.replace('\\','/')+'/_build/net343/only-rev.html'
with sync_playwright() as p:
    b=p.chromium.launch(); ims=[]
    for w,h in((1600,900),(390,844)):
        pg=b.new_page(viewport={'width':w,'height':h}); er=[]; pg.on('pageerror',lambda e:er.append(str(e)))
        pg.goto(url); pg.wait_for_function("typeof QBK===\"object\"&&!!QBK.openItem"); pg.evaluate("QBK.openItem('GR-1')"); pg.wait_for_selector('.np-i')
        f=pg.locator('.np-i:visible'); vals=['100110','010101','37','21','52','m','V']
        for i,v in enumerate(vals): f.nth(i).fill(v)
        pg.locator('.tp-check:visible').click(); print(pg.locator('.tp-fb:visible').inner_text())
        pg.screenshot(path=f'_build/np{w}.png')
        f.nth(2).fill('38'); pg.locator('.tp-check:visible').click(); print(w,pg.evaluate("document.querySelectorAll('.np-good').length"),er, pg.evaluate("document.documentElement.scrollWidth"))
    b.close()
