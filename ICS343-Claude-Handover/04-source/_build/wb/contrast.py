"""text contrast in the work look: solid backgrounds composited up the tree, SVG text against its nearest filled shape skipped (HTML text only)"""
import os,sys
from playwright.sync_api import sync_playwright
U='file:///'+os.path.abspath('_build/wb/index.html').replace('\\','/')
J="""()=>{var cv=document.createElement('canvas');cv.width=cv.height=1;var x=cv.getContext('2d',{willReadFrequently:true});function px(c){x.clearRect(0,0,1,1);x.fillStyle=c;x.fillRect(0,0,1,1);var d=x.getImageData(0,0,1,1).data;return [d[0],d[1],d[2],d[3]/255]}
function L(c){var f=c.slice(0,3).map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*f[0]+.7152*f[1]+.0722*f[2]}
function over(a,b){return [0,1,2].map(i=>a[i]*a[3]+b[i]*(1-a[3])).concat(1)}
var out={};var w=document.createTreeWalker(document.body,4);while(w.nextNode()){var n=w.currentNode,t=n.nodeValue.trim(),e=n.parentElement;if(!t||!e||!e.getClientRects().length||e.closest('svg,.sr,.rd-sr,option')||e.closest('.rt')||/^(SCRIPT|STYLE)$/.test(e.tagName))continue;var r=e.getBoundingClientRect();if(r.width<3||r.height<3)continue;
var st=[],op=1;for(var p=e;p;p=p.parentElement){var c=getComputedStyle(p);op*=+c.opacity;var b=px(c.backgroundColor);if(b[3]>0)st.push(b);if(b[3]>=1)break}
var bg=[27,54,48,1];st.reverse().forEach(b=>bg=over(b,bg));var f=px(getComputedStyle(e).color);f[3]*=op;f=over(f,bg);var a=L(f),b=L(bg),k=(Math.max(a,b)+.05)/(Math.min(a,b)+.05),s=getComputedStyle(e),cls=e.tagName+'.'+(e.className||'')+' < '+(e.parentElement.className||e.parentElement.tagName);var body=!!e.closest('.slide .body,.fb p,.qb-q');
if(k<(body?7:4.6)){var key=cls.slice(0,80);if(!out[key]||out[key][0]>k)out[key]=[+k.toFixed(2),s.fontSize,t.slice(0,30),e.disabled||!!e.closest(':disabled')]}}return out}"""
F="""()=>{var r=[];document.querySelectorAll('button,a[href],select,input,textarea,summary').forEach(e=>{if(!e.offsetParent||e.disabled)return;e.focus({focusVisible:true});if(document.activeElement!==e)return;var c=getComputedStyle(e);if(c.outlineStyle=='none'||parseFloat(c.outlineWidth)<2){var p=e.closest('.search');if(!(p&&getComputedStyle(p).boxShadow.includes('2px')))r.push(e.tagName+'.'+e.className+'#'+e.id)}});return [...new Set(r)]}"""
with sync_playwright() as p:
    b=p.chromium.launch();seen={};fs=set()
    c=b.new_context(viewport={'width':1500,'height':950},reduced_motion='reduce');g=c.new_page();g.goto(U);g.evaluate("localStorage.setItem('u1:net343:pal','work');localStorage.setItem('u1:prefs','{\"theme\":\"dark\"}')")
    N=g.evaluate("__u1.S.length")
    def chk():
        for k,v in g.evaluate(J).items():
            if k not in seen or seen[k][0]>v[0]: seen[k]=v
    for js in ["document.getElementById('crumbBtn').click()","__u1.go(__u1.S.findIndex(s=>s.id=='three-ways'));document.getElementById('tutorBtn').click()","__u1.go(__u1.S.findIndex(s=>s.id=='three-ways'));document.getElementById('nPill').click()","__u1.go(__u1.S.findIndex(s=>s.id=='check-learning'));document.querySelector('.opt').click()","document.getElementById('qbBtn').click();document.querySelector('.qp-sc').click()","QBK.openItem('Q3B-27')","QBK.openItem('Q3B-27');document.querySelectorAll('.opt')[0].click()","QBK.booklet('ch8-drill')","QBK.mock(QBK.mocks()[0].id)","document.getElementById('nbBtn').click()"]:
        g.goto('about:blank');g.goto(U);g.wait_for_function("document.getElementById('palBtn')");g.evaluate(js);g.wait_for_timeout(400);chk();fs|=set(g.evaluate(F))
    print('reduced motion transitions:',g.evaluate("[...document.querySelectorAll('button')].filter(e=>getComputedStyle(e).transitionProperty!='none'&&parseFloat(getComputedStyle(e).transitionDuration)>0).length"))
    for i in range(N): g.evaluate("i=>__u1.go(i)",i);chk()
    for k,v in sorted(seen.items(),key=lambda a:a[1][0]): print(v,k)
    print('NO FOCUS RING',fs)
