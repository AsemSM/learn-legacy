import os,io,json
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
P={'ch6':['part-key+artificial','weak-idea+weak-one','many-one+fk-required','many-many+pair-facts','plural+plural-max'],
'ch7':['start+repeated-fact','depends+rows-cannot-prove','two-on-the-left+why-repeated','candidate+non-key','normalize+two-causes'],
'ch8a':['row-storage+large-column','sorted+split','hash+deep','dense-sparse+names','binary+halve'],
'ch8b':['fan-out+few-levels','reads+top-in-memory','grow+balanced','create-index+show-index','explain+explain-type'],
'ch9a':['dirty+nonrepeatable','conflict+equivalent','locks+scope','two-phase+strict-rigorous','snapshot+swap'],
'ch9b':['start+memory-disk','redo+undo','boundaries+chain','savepoint+lab','rollback+checkpoint']}
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1500,'height':1000},reduced_motion='reduce',color_scheme='light')
    g.goto('file:///'+os.path.abspath('_build/db321/index.html').replace('\\','/'),wait_until='domcontentloaded');g.wait_for_function('window.__u1&&__u1.S.length')
    ids=g.evaluate("""__u1.S.map(s=>[s.id,((s.b||'').match(/id="(ch[0-9ab]+)-/)||['',''])[1]+'_'])""")

    ids=[(a.split(':')[-1].split('/')[-1],f) for a,f in ids]
    for c,L in P.items():
        T=[]
        for x in L:
            for i in x.split('+'):
                k=[n for n,(a,f) in enumerate(ids) if a==i and f.startswith(c+'_')][0]
                g.evaluate('k=>__u1.go(k)',k);g.wait_for_timeout(200)
                e=g.query_selector('.'+c+'-fig');T.append((i,Image.open(io.BytesIO(e.screenshot()))))
        W=Image.new('RGB',(5*560,2*560),'white');d=ImageDraw.Draw(W)
        for n,(i,im) in enumerate(T):
            h=im.height;s=min(540/im.width,520/im.height);im=im.resize((int(im.width*s),int(im.height*s)));X,Y=(n//2)*560,(n%2)*560
            W.paste(im,(X+8,Y+26));d.text((X+8,Y+6),f'{i}  h={h}','red')
        W.save(f'_build/shots/mg/{c}.png')
    b.close()
