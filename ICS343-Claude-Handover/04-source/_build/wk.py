import os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch()
    for f in ('r3-published','p'):
        g=b.new_page(viewport={'width':1536,'height':860},color_scheme='light',reduced_motion='reduce')
        g.goto('file:///'+os.path.abspath('_build/db321/'+f+'.html').replace('\\','/'),wait_until='domcontentloaded');g.wait_for_function('window.__u1&&__u1.S.length')
        g.evaluate("()=>{document.documentElement.dataset.pal='work';document.documentElement.dataset.theme='light'}")
        for i in ('create-index','set-level'):
            g.evaluate("i=>__u1.go(__u1.S.findIndex(s=>s.id===i))",i);g.wait_for_timeout(900)
            print(f,i,g.evaluate("[...document.querySelectorAll('#slide code *,#slide pre *')].filter(e=>/^(SET|CREATE|LEVEL|Address)$/.test(e.textContent.trim())).slice(0,5).map(e=>{let q=e,bg='';while(q&&(bg=getComputedStyle(q).backgroundColor,bg=='rgba(0, 0, 0, 0)'))q=q.parentElement;return [e.tagName,e.className,e.parentElement.tagName,e.parentElement.className,e.closest('.panel')?'fig':'text',getComputedStyle(e).color,bg]+''})"))
            g.screenshot(path=f'_build/shots/r2/wk-{f}-{i}.png')
        g.close()
    b.close()
