import sys,os
from playwright.sync_api import sync_playwright
S=sys.argv[2];err=[]
KEY={'ami':'0+-0+0','nrzl':'+--+-+'}
def lv(ch):return {'+':1,'-':-1,'0':0}[ch]
def dm(bits,st):
    o=[];c=st
    for b in bits:
        if b=='0':c=-c
        o+=[c,-c];c=-c
    return o
T={'F241-B13':('AB AC CD DF BE',[]),'Fx-B28':('AB BC BE AD EF FG',['B','5','F','4','G','3','2','A','5','C','5','A','4','E','6','E','7','E']),
'Fx-B49':('AB AC CD DE CF',['4','B','2','C','5','C','7','c','6','C']),'Fx-B70':('AB AC AD BE CF',['7','B','5','C','8','D','8','B','7','C'])}
with sync_playwright() as p:
    for vw in (1250,390):
        g=p.chromium.launch().new_page(viewport={'width':vw,'height':1500},color_scheme='dark');g.route('**/fonts.g*/**',lambda r:r.abort());g.on('pageerror',lambda e:err.append(str(e)));g.on('console',lambda m:err.append(m.text) if m.type=='error' and 'net::' not in m.text else None)
        g.goto('file:///'+os.path.abspath(sys.argv[1]).replace('\\','/'),wait_until='domcontentloaded');g.wait_for_function('window.QBK&&__qbItems.length')
        ids=dict(g.evaluate("__qbItems.map(q=>[q.id,q.id])"));find=lambda i:next(k for k in ids if k.endswith(i))
        def op(i):g.evaluate("i=>QBK.openItem(i)",find(i));g.wait_for_timeout(300);return g.locator('.qp-qcard').first
        c=op('Fx-B21')
        def tap(code,i,v):c.locator(f'[data-c="{code}"][data-i="{i}"][data-v="{v}"]').click()
        for i,ch in enumerate(KEY['ami']):tap('ami',i,{'+':-1,'-':1,'0':0}[ch])   # first pulse down
        for i,ch in enumerate(KEY['nrzl']):tap('nrzl',i,lv(ch))
        for i,v in enumerate(dm('011010',1 if vw<500 else -1)):tap('dmanchester',i,v)
        tap('nrzl',2,1);v0=dm('011010',1 if vw<500 else -1);tap('dmanchester',5,v0[4]);
        c.locator('.tp-check').click();print(vw,'WRONG wave:',c.locator('.tp-fb').inner_text().replace('\n',' / '),'| locked',c.locator('.tp-check').is_hidden());c.screenshot(path=f'{S}/dw{vw}.png')
        tap('nrzl',2,-1);tap('dmanchester',5,v0[5]);c.locator('.tp-check').click();g.wait_for_timeout(200);print('RIGHT wave accepted:',not c.locator('.tp-check').is_visible())
        for i,(e,b) in T.items():
            c=op(i);E=g.evaluate("i=>__qbItems.find(q=>q.id==i).a.edges",find(i))
            def link(n):
                k=next(k for k,x in enumerate(E) if x[0]+x[1]==n);c.locator(f'.nd-l[data-k="{k}"] .nd-t').first.dispatch_event('click')
            for n in e.split()[:-1]:link(n)
            other=next(x[0]+x[1] for x in E if x[0]+x[1] not in e.split() and e.split()[-1][1] in x[0]+x[1]);link(other)
            I=c.locator('.nd-r .np-i')
            for k,x in enumerate(b):I.nth(k).fill(x)
            c.locator('.tp-check').click();print(i,'WRONG',other,':',c.locator('.tp-fb').inner_text().replace('\n',' / ')[:330],'| locked',c.locator('.tp-check').is_hidden())
            if i=='Fx-B28':c.screenshot(path=f'{S}/dt{vw}.png')
            link(other);link(e.split()[-1]);c.locator('.tp-check').click();g.wait_for_timeout(200);print('  RIGHT accepted:',not c.locator('.tp-check').is_visible())
            if i=='Fx-B49':c.locator('.tp-all,.tp-next').locator('visible=true').first.click();g.wait_for_timeout(200);c.screenshot(path=f'{S}/ds{vw}.png')
print('err',err[:5])
