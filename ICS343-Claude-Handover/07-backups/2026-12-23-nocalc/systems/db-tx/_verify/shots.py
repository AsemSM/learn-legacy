"""Pictures and checks of every figure in demo.html. python -P systems/db-tx/_verify/shots.py OUT width dark|light [aglass|work|none] [figure ids]"""
import sys,os
from playwright.sync_api import sync_playwright
out,w,th=sys.argv[1],int(sys.argv[2]),sys.argv[3];pal=sys.argv[4] if len(sys.argv)>4 else 'aglass';ids=sys.argv[5:];ch=os.environ.get('CH','');os.makedirs(out,exist_ok=True)
CHK=r"""()=>{const o={};document.querySelectorAll('.slide').forEach(s=>{const b=new Set(),k=s.querySelector('.db-kit'),K=k.getBoundingClientRect();s.querySelectorAll('.db-kit *').forEach(e=>{if(e.closest('.db-kit-sr'))return;const r=e.getBoundingClientRect(),c=getComputedStyle(e);if(!r.width||c.visibility==='hidden')return;
 if(r.right>K.right+1.5||r.left<K.left-1.5)b.add('outside '+(e.getAttribute('class')||e.tagName)+' '+Math.round(r.left-K.left)+'..'+Math.round(r.right-K.left)+' of '+Math.round(K.width));
 if(!e.children.length&&e.textContent.trim()&&parseFloat(c.fontSize)<13)b.add('font '+c.fontSize+' '+e.textContent);
 if(e.matches('.db-kit-btn,.db-kit-tabs button,.db-tx-ed,.db-tx-lv button,.db-tx-tp button')&&(r.width<43&&!e.matches('.db-tx-tp button,.db-tx-ed')||r.height<39))b.add('small '+Math.round(r.width)+'x'+Math.round(r.height)+' '+e.textContent)});
 /* words that run into each other inside one row */
 s.querySelectorAll('.db-tx-r').forEach(r=>{const t=[...r.querySelectorAll('.db-tx-o,.db-tx-v,.db-tx-dn')].map(e=>{const g=document.createRange();g.selectNodeContents(e);return [g.getBoundingClientRect(),e.textContent]}).filter(q=>q[0].width).sort((a,b)=>a[0].left-b[0].left);for(let i=1;i<t.length;i++)if(t[i][0].left<t[i-1][0].right-1)b.add('overlap '+t[i-1][1]+' / '+t[i][1])});
 s.querySelectorAll('.db-kit-d>div').forEach(d=>{if(d.scrollWidth>d.clientWidth+1)b.add('table scrolls')});o[s.id.slice(2)]=[Math.round(K.height),...b]});return o}"""
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':w,'height':900},device_scale_factor=1);er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]))
    pg.goto('file:///'+os.path.abspath('systems/db-tx/_verify/demo.html').replace('\\','/')+f'?t={th}&p={pal}'+(f'&ch={ch}' if ch else '')+('&only='+','.join(ids) if ids else ''));pg.wait_for_timeout(500)
    for k,v in pg.evaluate(CHK).items(): print(k,v)
    for s in pg.query_selector_all('.slide'): s.screenshot(path=f"{out}/{s.get_attribute('id')[2:]}.png")
    print('errors',er);b.close()
