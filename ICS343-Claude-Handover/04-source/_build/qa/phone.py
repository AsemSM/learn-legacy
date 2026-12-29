"""python -P phone.py <ch> [ids]: panel-only phone shots packed in columns -> s/<ch>-ph-N.png"""
import sys,os,io,re
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
ch=sys.argv[1]; pick=sys.argv[2].split(',') if len(sys.argv)>2 else None
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':390,'height':844}); pg.goto('file:///'+os.path.abspath(f'{ch}.html').replace('\\','/')); pg.wait_for_timeout(600)
    S=pg.evaluate("window.__u1.S.map((s,i)=>({i,id:s.id,t:s.t||'',q:!!(s.q||s.qset)}))"); ims=[]
    for s in S:
        if s['q'] or re.match(r'^(Practice|Activity|Class question|Warm-up|D\d|Check|Review)\b',s['t']): continue
        if pick and s['id'] not in pick: continue
        pg.evaluate(f"window.__u1.go({s['i']})"); pg.wait_for_timeout(350)
        r=pg.evaluate("()=>{const a=document.querySelector('#slide .panel');if(!a)return null;const b=document.querySelector('#slide .remember')||a;const q=a.getBoundingClientRect(),z=b.getBoundingClientRect();document.querySelector('.nav').style.visibility='hidden';document.querySelector('.top').style.visibility='hidden';return [Math.min(q.top,z.top)+scrollY-30,Math.max(q.bottom,z.bottom)+scrollY+6]}")
        if not r: continue
        im=Image.open(io.BytesIO(pg.screenshot(full_page=True))).convert('RGB').crop((0,int(r[0]),390,int(r[1]))); ImageDraw.Draw(im).text((4,2),f"{s['i']} {s['id']}",fill='#e00',font_size=20); ims.append(im)
    b.close()
w=330;n=0;C=[[]];H=1560;hh=[0]
def flush():
    global C,hh,n
    S=Image.new('RGB',((w+5)*len(C),max(hh)),'#888')
    for k,c in enumerate(C):
        y=0
        for i in c: S.paste(i,((w+5)*k,y)); y+=i.height+5
    S.save(f's/{ch}-ph-{n}.png'); n+=1; C=[[]];hh=[0]
for i in ims:
    i=i.resize((w,int(i.height*w/390)),Image.LANCZOS)
    if hh[-1]+i.height+5>H and hh[-1]:
        if len(C)==5: flush()
        else: C.append([]);hh.append(0)
    C[-1].append(i); hh[-1]+=i.height+5
flush(); print(ch,n)
