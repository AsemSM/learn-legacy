import os
from playwright.sync_api import sync_playwright
D=os.path.dirname(os.path.abspath(__file__)).replace('\\','/')
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1180,'height':820})
    pg.goto('file:///'+D+'/ch3-m4.html');pg.evaluate('localStorage.clear()');pg.reload()
    while not pg.query_selector('#slide #m4snake'):pg.click('#next')
    for R,F,L,n in [('1e8','512','2500','a'),('1e7','12144','100','b'),('1e9','512','5000','c')]:
        pg.select_option('[data-i=R]',R);pg.select_option('[data-i=F]',F)
        pg.eval_on_selector('[data-i=L]','(e,v)=>{e.value=v;e.dispatchEvent(new Event("input"))}',L)
        pg.eval_on_selector('#m4snake [data-o]','e=>e.scrollIntoView({block:"start"})')
        pg.query_selector('#m4snake [data-o]').screenshot(path=D+'/shots/m4-snake-'+n+'.png')
    b.close()
