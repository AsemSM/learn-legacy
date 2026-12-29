import os,sys
from playwright.sync_api import sync_playwright
D=sys.argv[1]; url='file:///'+os.path.abspath('_build/swe363/only-ch4.html').replace('\\','/')
CSS='''
.xm-lead{margin:4px 0 28px;color:var(--muted);font-size:17px;line-height:1.5;max-width:72ch}
.u1-cp-top{align-items:start}
.u1-hero{gap:8px}
.xm-nx{color:var(--muted);font-size:15px}.xm-nx b{color:var(--ink);font-weight:600}
.xm-ex{display:flex;flex-direction:column;padding:18px 0 4px;text-align:left}
.xm-ex .u1-pt{padding:0 22px 8px}
.xm-row{display:grid;grid-template-columns:1fr auto;gap:2px 12px;padding:12px 22px 14px;border-top:1px solid var(--line);align-items:baseline}
.xm-row b{font-weight:600;color:var(--ink)} .xm-row span{color:var(--muted);font-size:14px;grid-column:1}
.xm-row em{font-style:normal;grid-row:1/3;grid-column:2;align-self:center;font-variant-numeric:tabular-nums;color:var(--ink);font-weight:600;font-size:18px}
html.lay-wide .u1-cc-n,html.lay-wide .u1-cc-l,html.lay-wide .u1-cc-nx span{text-transform:none;letter-spacing:0;font:500 13px/1.2 var(--f-ui)}
html.lay-wide .u1-cc-here{background:none;color:var(--accent);padding:0;font:600 13px/1.2 var(--f-ui);letter-spacing:0}
html.lay-wide .u1-cc-here::before{content:"";display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--accent);margin-right:6px;vertical-align:2px}
'''
JS='''(function(){var h=document.querySelector('.u1-cp-top');
var p=document.createElement('p');p.className='xm-lead';p.textContent='The final is 50 multiple-choice questions about one web app: 15 minutes to read its screens, sequence diagram and code, then the questions.';
h.parentElement.insertBefore(p,h);
var u=__u1,k=u.cur!=null?u.cur:u.CH[0].first,nx=u.S[k+1];
var t=document.querySelector('.u1-hero .u1-t');var n=document.createElement('span');n.className='xm-nx';n.innerHTML='Next: <b>Declaring values</b>, the first slide of Values and conversions';t.after(n);
document.querySelector('.u1-hero .u1-hf .u1-s').textContent='Section 1 of 6, the opening';
var c=document.querySelector('.u1-prac');c.className='u1-card xm-ex';
c.innerHTML='<span class="u1-pt">Exam practice</span>'+
'<span class="xm-row"><b>By chapter</b><span>Exam-style questions written for each chapter</span><em>0 of 27</em></span>';})()'''
with sync_playwright() as p:
  b=p.chromium.launch()
  for th in ('light','dark'):
    pg=b.new_page(viewport={'width':1600,'height':900},color_scheme=th);pg.goto(url);pg.wait_for_timeout(600)
    pg.evaluate("__u1.route('#home')");pg.wait_for_timeout(400)
    pg.screenshot(path=os.path.join(D,'home-before-%s.png'%th))
    pg.add_style_tag(content=CSS);pg.evaluate(JS);pg.wait_for_timeout(200)
    pg.screenshot(path=os.path.join(D,'home-after-%s.png'%th))
    pg.close()
  b.close()
