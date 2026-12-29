# usage: audit.py outdir   -> screenshots + control counts for key study moments (ch4)
import sys,json
from playwright.sync_api import sync_playwright
out=sys.argv[1];F='/home/claude/ch4/ics343-ch4-lans.html';LK='ics343-ch4-lans-v1'
COUNT="""(()=>{var n=0,names=[];document.querySelectorAll('button,a[href],input,select,textarea,summary,[role=button]').forEach(e=>{var r=e.getBoundingClientRect(),cs=getComputedStyle(e);
 if(r.width<2||r.height<2||cs.visibility=='hidden'||r.bottom<0||r.top>innerHeight||r.right<0||r.left>innerWidth)return;if(e.closest('[hidden]'))return;var x=Math.min(Math.max(r.left+r.width/2,1),innerWidth-1),y=Math.min(Math.max(r.top+r.height/2,1),innerHeight-1),t=document.elementFromPoint(x,y);if(!t||!(e===t||e.contains(t)||t.contains(e)))return;n++;names.push((e.getAttribute('aria-label')||e.textContent||e.id||e.tagName).trim().slice(0,22))});return [n,names]})()"""
def load(pg,pos=0,extra=''):
    pg.goto('file://'+F);pg.wait_for_timeout(200)
    pg.evaluate(f"localStorage.clear();localStorage.setItem('{LK}:pos','{pos}');localStorage.setItem('{LK}:rail','0');{extra}")
    pg.reload();pg.wait_for_timeout(400);pg.evaluate("document.querySelectorAll('.toast').forEach(t=>t.remove())")
res={}
with sync_playwright() as p:
    b=p.chromium.launch()
    for W,H in ((1180,820),(390,844)):
        c=b.new_context(viewport={'width':W,'height':H},color_scheme='dark',has_touch=W<1000,is_mobile=W<500,device_scale_factor=1)
        pg=c.new_page();pg.route('**/*',lambda r:r.abort() if r.request.url.startswith('http') else r.continue_())
        def snap(name):
            pg.wait_for_timeout(250);pg.screenshot(path=f'{out}/{W}-{name}.png');res[f'{W}-{name}']=pg.evaluate(COUNT)
        load(pg,0);snap('1-first-open')
        load(pg,3);snap('2-concept')
        load(pg,4);snap('3-check')
        pos=json.loads(open('/home/claude/design/ux/tools/pos.json').read())
        load(pg,pos['set']);snap('4-practice-slide')
        load(pg,3);pg.click('#qbBtn');snap('5-practice')
        load(pg,3);pg.click('#tutorBtn');snap('6-tutor')
        c.close()
    b.close()
for k,v in res.items(): print(k,v[0],v[1])
