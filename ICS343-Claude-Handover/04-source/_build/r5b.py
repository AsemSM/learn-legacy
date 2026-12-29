import os,json
from playwright.sync_api import sync_playwright
from PIL import Image
S='_build/shots/r5/'
for n,L in {'A':['row-storage','count-scan','binary','fan-out'],'B':['few-levels','reads','one-calculation','deep']}.items():
    W=Image.new('RGB',(2200,1320))
    for k,x in enumerate(L): W.paste(Image.open(S+x+'.png').resize((1100,660)),(1100*(k%2),660*(k//2)))
    W.save(S+n+'.png')
W=Image.new('RGB',(2000,1200))
for k,x in enumerate(['p_out','p_q']): W.paste(Image.open(S+x+'.png').resize((1000,600)),(1000*k,0))
W.paste(Image.open(S+'q-reads.png').resize((1000,600)),(0,600));W.paste(Image.open(S+'m_out.png').resize((277,600)),(1050,600));W.paste(Image.open(S+'m_q.png').resize((277,600)),(1400,600));W.save(S+'C.png')
out=set(json.load(open('courses/db321/course.json',encoding='utf-8'))['qb']['out']['ids'])
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1500,'height':900},reduced_motion='reduce')
    g.goto('file:///'+os.path.abspath('_build/db321/p.html').replace('\\','/'),wait_until='domcontentloaded');g.wait_for_function('window.__u1&&__u1.S.length')
    g.evaluate("()=>QBK.home([])");g.wait_for_timeout(400)
    print('all chips',g.evaluate("()=>[...document.querySelectorAll('[data-pf]')].map(b=>b.textContent)"))
    print('next ids tagged on chapter cards:',g.evaluate("()=>[...document.querySelectorAll('.pg-nx')].map(x=>x.textContent.slice(0,60))"))
    g.evaluate("()=>{document.querySelector('.pg-mix').open=true;document.querySelector('[data-mxn=all]').click()}");g.wait_for_timeout(300)
    print(g.evaluate("()=>document.querySelector('.qp-mx-sum').textContent"));g.evaluate("()=>document.querySelector('.pg-mix').open=true");g.click('[data-mx=new]');g.wait_for_timeout(500)
    ids=g.evaluate("()=>{for(let i=0;i<localStorage.length;i++){const v=localStorage.getItem(localStorage.key(i));if(v&&v.includes('\"mix\"')){const o=JSON.parse(v);const m=o.mix||(o.v&&o.v.mix);if(m)return m.ids}}return null}")
    print('mixed set',ids and len(ids),'tagged in it',ids and len(out&set(ids)));b.close()
