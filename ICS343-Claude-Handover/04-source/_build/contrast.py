import os,sys
from playwright.sync_api import sync_playwright
pal,th=sys.argv[1:3]
J="""()=>{const P=c=>{const m=(c.match(/[\\d.]+/g)||[0,0,0,0]).map(Number);if(/^color\\(srgb/.test(c))return [m[0]*255,m[1]*255,m[2]*255,m[3]??1];if(!/^rgb/.test(c))return null;return [m[0],m[1],m[2],m[3]??1]};
const L=c=>{const f=c.slice(0,3).map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*f[0]+.7152*f[1]+.0722*f[2]};const o=[];
const w=document.createTreeWalker(document.querySelector('#slide'),4);let n;while(n=w.nextNode()){const e=n.parentElement;if(!n.data.trim()||!e.getClientRects().length||e.closest('.sr,[class*=-sr],text,svg,.remember,button:disabled'))continue;const s=getComputedStyle(e);if(s.visibility!='visible')continue;let bg=null,op=1,x=e,st=[];while(x){const q=getComputedStyle(x);op*=+q.opacity;if(!bg){if(/url|gradient/.test(q.backgroundImage)&&x!==document.body&&x!==document.documentElement){st=null;break}const c=P(q.backgroundColor);if(!c){st=null;break}st.push(c);if(c[3]>=.99)bg=c}x=x.parentElement}
if(!st||op<.6)continue;let b=bg?null:BASE;let r=bg||BASE;for(let i=st.length-1;i>=0;i--){const c=st[i];r=[0,1,2].map(k=>c[k]*c[3]+r[k]*(1-c[3]))}const f=P(s.color);if(!f)continue;const a=f[3]*op,F=[0,1,2].map(k=>f[k]*a+r[k]*(1-a)),l1=L(F),l2=L(r),R=(Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05);const big=parseFloat(s.fontSize)>=24;if(R<(big?3:4.4))o.push(R.toFixed(1)+' '+(e.className.baseVal??e.className).toString().slice(0,18)+' "'+n.data.trim().slice(0,22)+'"')}return [...new Set(o)].slice(0,5)}"""
J=J.replace('BASE','[10,11,15]' if th=='dark' else '[236,241,248]') if pal=='aglass' else J.replace('BASE','[20,22,28]' if th=='dark' else '[255,255,255]')
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1536,'height':860},color_scheme=th,reduced_motion='reduce')
    g.goto('file:///'+os.path.abspath('_build/db321/p.html').replace('\\','/'),wait_until='domcontentloaded');g.wait_for_function('window.__u1&&__u1.S.length')
    g.evaluate("([p,t])=>{document.documentElement.dataset.pal=p;document.documentElement.dataset.theme=t}",[pal,th]);bad={}
    for i in range(g.evaluate("__u1.S.length")):
        g.evaluate("i=>__u1.go(i)",i);g.wait_for_timeout(50)
        for r in g.evaluate(J): bad.setdefault(r,[]).append(g.evaluate("i=>__u1.S[i].id",i))
    print(pal,th,len(bad),[(k,v[:3]) for k,v in sorted(bad.items())[:14]],flush=True);b.close()
