import os
from playwright.sync_api import sync_playwright
from PIL import Image
L=[('work','dark'),('classic','light'),('classic','dark'),('aglass','dark')]
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1536,'height':760},reduced_motion='reduce')
    g.goto('file:///'+os.path.abspath('_build/db321/p.html').replace('\\','/'),wait_until='domcontentloaded');g.wait_for_function('window.__u1&&__u1.S.length')
    W=Image.new('RGB',(1536,1520))
    for k,(pal,t) in enumerate(L):
        g.evaluate("([p,t])=>{document.documentElement.dataset.pal=p;document.documentElement.dataset.theme=t;__u1.go(__u1.S.findIndex(s=>s.id==='create-index'))}",[pal,t]);g.wait_for_timeout(600)
        print(pal,t,g.evaluate("(()=>{const r=document.querySelector('.nav .in').getBoundingClientRect(),m=document.querySelector('.main').getBoundingClientRect();return [r.left|0,r.right|0,'centre',(r.left+r.right)/2|0,'area centre',(m.left+m.right)/2|0]})()"))
        g.screenshot(path='_build/shots/r2/_dk.png');W.paste(Image.open('_build/shots/r2/_dk.png').resize((768,380)),(768*(k%2),380*(k//2)))
    W.crop((0,0,1536,760)).save('_build/shots/r2/dk.png');b.close()
