import sys,os
from playwright.sync_api import sync_playwright
from PIL import Image
f,out=sys.argv[1:3];I=[];err=[]
with sync_playwright() as p:
    b=p.chromium.launch().new_context();b.route('**/fonts.g*/**',lambda r:r.abort());g=b.new_page();g.set_viewport_size({'width':1500,'height':950});g.on('pageerror',lambda e:err.append(str(e)))
    g.goto('file:///'+os.path.abspath(f).replace('\\','/'),wait_until='domcontentloaded');g.wait_for_function('window.__u1&&__u1.S.length')
    for i in sys.argv[3].split(','):
        g.evaluate("i=>__u1.go(__u1.S.findIndex(s=>s.ch+':'+s.id==i))",i);g.wait_for_timeout(350);g.screenshot(path=out+'/x.png',full_page=True);print(i,g.evaluate("document.querySelector('#slide').scrollHeight"));I.append(Image.open(out+'/x.png').convert('RGB').crop((270,60,1500,950)))
    b.browser.close()
S=Image.new('RGB',(2460,890*-(-len(I)//2)))
for k,i in enumerate(I):S.paste(i,(k%2*1230,k//2*890))
S.resize((S.width*2//3,S.height*2//3)).save(out+'/c.png');print('ERR',err)
