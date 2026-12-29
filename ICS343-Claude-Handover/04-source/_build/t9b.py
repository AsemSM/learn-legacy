import os,re
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1500,'height':1000},reduced_motion='reduce')
    g.goto('file:///'+os.path.abspath('_build/db321/index.html').replace('\\','/'),wait_until='domcontentloaded');g.wait_for_function('window.__u1&&__u1.S.length')
    g.evaluate("()=>__u1.go(__u1.S.findIndex(s=>(s.b||'').includes('id=\"ch6-manyone')))");g.wait_for_timeout(500);f=g.locator('#ch6-manyone')
    show=lambda n:(f.screenshot(path=f'_build/shots/r9_{n}.png'),print(n,re.findall(r'ArrivalAirportCode.{0,12}',re.sub(r'\s+',' ',f.text_content()))[:3]))
    show('a')
    for i,n in ((1,'airport_optional'),(1,'back'),(0,'flight_min')):
        f.locator('[role=button],button,[tabindex="0"]').nth(i).focus();g.keyboard.press('Enter');g.wait_for_timeout(600);show(n)
    b.close()
