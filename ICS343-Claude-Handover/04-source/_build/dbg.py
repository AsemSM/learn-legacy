import os
from playwright.sync_api import sync_playwright
url='file:///'+os.getcwd().replace('\\','/')+'/_build/net343/only-rev.html'
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(); pg.on('pageerror',lambda e:print('ERR',str(e)[:400],(e.stack or '')[:300])); pg.on('console',lambda m:print('C',m.text[:300]))
    pg.goto(url); pg.wait_for_timeout(1500); print(pg.evaluate("[typeof QBK,typeof U1,typeof QB,document.body.innerText.slice(0,200)]"))
