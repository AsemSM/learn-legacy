from playwright.sync_api import sync_playwright
import json
p='file:///C:/Users/Asems/AppData/Local/Temp/claude/s/486648207717/scratchpad/build.html'
d=json.load(open('slides.json'))
T=[x for x in d if not x['q'] and (x['after'] or x['svg'] or x['steps']) and not x['t'].startswith('Practice')]
JS="""(()=>{const s=document.querySelector('#slide');
const skip=e=>e.matches('.slide-top,h1,section.card,p.remember,.navrow,.cue');
const els=[...s.children].filter(e=>!skip(e));
let r=null;els.forEach(e=>{const b=e.getBoundingClientRect();if(b.height<2)return;r=r?{x:Math.min(r.x,b.x),y:Math.min(r.y,b.y),r:Math.max(r.r,b.right),b:Math.max(r.b,b.bottom)}:{x:b.x,y:b.y,r:b.right,b:b.bottom}});
const q=sel=>els.reduce((n,e)=>n+e.querySelectorAll(sel).length+(e.matches(sel)?1:0),0);
const txt=els.map(e=>e.innerText||'').join(' ');
const svgt=els.reduce((n,e)=>n+[...e.querySelectorAll('svg text')].length,0);
const vis=sel=>els.reduce((n,e)=>n+[...e.querySelectorAll(sel)].filter(x=>x.offsetParent!==null).length,0);
return {box:r?{x:r.x,y:r.y+scrollY,w:r.r-r.x,h:r.b-r.y}:null,buttons:vis('button'),inputs:vis('input:not([type=range]),textarea'),ranges:vis('input[type=range]'),selects:vis('select'),chips:vis('.chips > *, .chip'),svgs:q('svg'),svgText:svgt,words:txt.split(/\\s+/).filter(Boolean).length,ctlRows:vis('.ctl'),canvas:q('canvas'),cardWords:(s.querySelector('section.card')||{innerText:''}).innerText.split(/\\s+/).length}})()"""
out=[]
with sync_playwright() as pw:
    b=pw.chromium.launch(); pg=b.new_page(viewport={'width':1180,'height':900})
    pg.goto(p); pg.wait_for_timeout(1500)
    for x in T:
        pg.evaluate(f"__go({x['k']})"); pg.wait_for_timeout(350)
        m=pg.evaluate(JS); x.update(m)
        st=pg.evaluate(f"(__S[{x['k']}]._o.steps||[]).length"); x['nsteps']=st
        fn=f"shots/{x['k']:03d}-{x['ch']}-{x['id'][:40]}.jpg"; x['shot']=fn
        if m['box'] and m['box']['h']>4:
            bx=m['box']; pg.screenshot(path=fn,full_page=True,type='jpeg',quality=70,clip={'x':max(0,bx['x']-8),'y':max(0,bx['y']-8),'width':min(1180,bx['w']+16),'height':min(2400,bx['h']+16)})
        out.append(x)
    b.close()
json.dump(out,open('audit.json','w',encoding='utf8'),indent=0,ensure_ascii=False)
print(len(out))
