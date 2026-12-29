"""Practice pages (home -> section -> one question per page), driven through the UI.
Answers every Ch4 / Ch6 book question correctly at 1180 and 390 and must print  NOT OK {}  and  ERRORS [].
Also checks: the number parser table, every navigation route (cards, strip, Next / Previous, keys, rail, phone sheet,
lesson-slide launcher, browser back), filters and empty states, saved answers surviving a reload and an old-format
store, no sideways overflow on any page, and 44 px touch targets on the phone.
Optional: python tests/test_qb.py ch3   runs the same walk on the big Chapter 3 deck as well."""
import os as _os
_B='/C:/Users/Asems/OneDrive/Desktop/University/ICS343-Claude-Handover/ICS343-Claude-Handover/04-source/_build'
_os.makedirs(_B[1:]+'/shots',exist_ok=True)
import sys,json,re
from playwright.sync_api import sync_playwright
deck={'ch4':_B+'/ics343-ch4-lans.html','ch6':_B+'/ics343-ch6-devices-vlans.html','ch3':_B+'/m3agent/ch3-full-m1agent.html'}
if 'ch3' in sys.argv[1:]: deck['ch3']=_B+'/ics343-ch3-datalink.html'
errs=[];res={}

# value typed, expected answer (None = no expected value), what numOf must return (None = NaN)
NUM=[('200000',None,200000),('200,000',None,200000),('200 000',None,200000),('51 200',None,51200),('51\u00a0200',None,51200),
 ('1,234.5',None,1234.5),('2 777 778',None,2777778),('0.96875',None,0.96875),('.5',None,0.5),('-3',None,-3),('\u22123',None,-3),
 ('31/32',None,0.96875),('1/2',None,0.5),('63 / 64',None,0.984375),('1/0',None,None),
 ('1-(1/2)^6',1,None),('1 - 1/64',1,None),('(1/2)^6',None,None),('2^10',None,None),('1/2/3',None,None),('3 4',None,None),
 ('12 34',None,None),('1,5',None,None),('0,5',None,None),('1.2.3',None,None),('',None,None),('abc',None,None),('about 5',None,None),
 ('22.5 \u03bcs',22.5,22.5),('22.5\u03bcs',22.5,22.5),('5120 m',5120,5120),('5 120 m',5120,5120),('1840 frames/s',1840,1840),
 ('0.5 bits/m',0.5,0.5),('10 km/h',None,10),('5.39 Mbps',5.39,5.39),('2 ms.',2,2),('= 400',400,400),('\u2248 0.135',0.135,0.135),
 ('2e8',None,2e8),('2 x 10^8',None,2e8),('2\u00d710^8',None,2e8),('5 x 3',None,None),
 ('96.875%',0.96875,0.96875),('13.5 %',0.135,0.135),('100%',1,1),('1%',1,0.01),('50%',50,50),('0.5%',0.5,0.005),('50%',None,None)]

def answer(pg,it,q):
  k=q['kind']
  if k=='mcq': it.locator(f'.opt[data-j="{q["a"]}"]').click()
  elif k=='tf':
    for r,s in enumerate(q['st']): it.locator(f'.qb-tf[data-k="{r}"] button[data-v="{1 if s["a"] else 0}"]').click()
  elif k=='multi':
    for j in q['a']: it.locator(f'.opt[data-j="{j}"]').click()
    it.locator('.qb-check').click()
  elif k in('fill','type'):
    parts=q.get('parts') or [{'ans':q.get('answers'),'num':q.get('num')} if q.get('num') is not None else {'ans':q.get('answers')}]
    ins=it.locator('.qb-part .in')
    for n,pp in enumerate(parts):
      if pp.get('sel'): ins.nth(n).select_option(str(pp['a']))
      elif pp.get('num') is not None: ins.nth(n).fill(str(pp['num']))
      else: ins.nth(n).fill(pp['ans'][0])
    it.locator('.qb-check').click()
  elif k=='order':
    for n in range(len(q['items'])): it.locator(f'.qb-oi[data-it="{n}"]').click()
    it.locator('.qb-check').click()
  elif k=='written':
    it.locator('textarea').fill('test answer');it.locator('.qb-grade').click();pg.wait_for_timeout(150)
    it.locator('[data-s="ok"]').click()
  elif k=='ports':
    for e in q['valid'][0]: it.locator(f'.qb-plist [data-e="{e}"]').click()
    it.locator('.qb-check').click()
  pg.wait_for_timeout(60)

STORE="JSON.parse(localStorage.getItem(Object.keys(localStorage).filter(k=>k.endsWith(':qb'))[0])||'{}')"
def run(p,name,path,W,H):
  b=p.chromium.launch()
  pg=b.new_page(viewport={'width':W,'height':H},color_scheme='dark',has_touch=(W<900))
  pg.route(re.compile(r'^https'),lambda r:r.abort())
  pg.on('pageerror',lambda e:errs.append((name,W,str(e))))
  T=(name,W)
  def bad(*a): errs.append(T+a)
  def route(): return pg.evaluate("(()=>{var r=QBK.route();return [document.body.classList.contains('practice')?r.p:'learn',r.p==='q'?r.id:r.p==='sec'?r.s:null]})()")
  def want(p_,v=None,why=''):
    pg.wait_for_timeout(120);r=route()
    if r[0]!=p_ or (v is not None and r[1]!=v): bad('route',why,'want',p_,v,'got',r)
  def overflow(tag):
    sw=pg.evaluate("document.documentElement.scrollWidth")
    bw=pg.evaluate("(()=>{var v=document.querySelector('.qbv');return v.scrollWidth-v.clientWidth})()")
    if sw>W or bw>2: bad('overflow',tag,sw,bw)
    if W<900:   # touch targets on the phone
      small=pg.evaluate("""[...document.querySelectorAll('.qbv button,.qbv select,.qbv summary,.qbv input,.qbv textarea,.qp-nav button')].filter(e=>e.offsetParent&&!e.disabled).map(e=>{var r=e.getBoundingClientRect();return [e.className||e.tagName,Math.round(r.width),Math.round(r.height)]}).filter(x=>x[2]<43.5||x[1]<43.5)""")
      if small: bad('small targets',tag,small[:6])
  pg.goto('file://'+path);pg.wait_for_timeout(400)
  pg.evaluate("localStorage.clear()");pg.reload();pg.wait_for_timeout(400)
  if W==1180 and name==list(deck)[0]:
    for v,exp,out in NUM:
      got=pg.evaluate("([v,e])=>{var x=QBK.numOf(v,e===null?undefined:e);return isNaN(x)?null:x}",[v,exp])
      if (out is None)!=(got is None) or (out is not None and abs(got-out)>1e-9*max(1,abs(out))): errs.append(('numOf',v,exp,'want',out,'got',got))
  Q={q['id']:q for q in pg.evaluate("window.__qbItems")}
  # ---- home
  pg.click('#qbBtn');want('home')
  secs=[int(x) for x in pg.eval_on_selector_all('.qp-sc','els=>els.map(e=>e.dataset.osec)')]
  if sorted(set(q['sec'] for q in Q.values()))!=secs: bad('home section cards',secs)
  if 'start here' not in pg.inner_text('.qp-cont').lower(): bad('start card',pg.inner_text('.qp-cont'))
  overflow('home');pg.screenshot(path=_B[1:]+f'/shots/{name}-home-{W}.png')
  # ---- every section: open its first question from its card, answer, move on with Next
  for n,si in enumerate(secs):
    if n==0: pg.click(f'.qp-sc[data-osec="{si}"]')
    want('sec',si,'section card / next section')
    ids=pg.eval_on_selector_all('.qp-qc','els=>els.map(e=>e.dataset.open)')
    if ids!=[q['id'] for q in Q.values() if q['sec']==si] and sorted(ids)!=sorted(q['id'] for q in Q.values() if q['sec']==si): bad('section cards',si,ids)
    if 'Start this section' not in pg.inner_text('.qp-acts .btn.primary'): bad('start button',si)
    overflow(f'sec{si}')
    if n==1: pg.click('.qp-acts [data-start]')           # the Start button
    else: pg.click(f'.qp-qc[data-open="{ids[0]}"]')        # the first card
    for j,qid in enumerate(ids):
      want('q',qid,'card or next')
      it=pg.locator(f'.qp-qcard .qb-item[data-qid="{qid}"]')
      if pg.inner_text('.qp-pos').split('·')[0].strip()!=f'{j+1} of {len(ids)}': bad('position',qid,pg.inner_text('.qp-pos'))
      if 'primary' in (pg.get_attribute('.qp-nav [data-onext]','class') or ''): bad('next is primary before an answer',qid)
      if j==0: overflow('q-'+qid)
      answer(pg,it,Q[qid])
      st=pg.evaluate(STORE);res[(name,W,qid)]=st.get(qid,{}).get('r')
      if 'ok' not in pg.get_attribute('.qp-sq.cur','class'): bad('strip box not marked right',qid)
      if 'primary' not in pg.get_attribute('.qp-nav [data-onext]','class'): bad('next not primary after an answer',qid)
      overflow('qa-'+qid)
      pg.click('.qp-nav [data-onext]')
    if n==len(secs)-1: want('sec',si,'back to the list after the last question')
  pg.screenshot(path=_B[1:]+f'/shots/{name}-bank-{W}.png',full_page=False)
  # ---- home again: totals, filters, empty states
  pg.click('.qp-back[data-ohome]');want('home')
  sub=pg.inner_text('.qp-home .qp-sub')
  if f'{len(Q)} done' not in sub or f'{len(Q)} right' not in sub: bad('home totals',sub)
  if pg.locator('.qp-sc .qp-sc-r.ok').count()!=len(secs): bad('section cards not all right')
  if 'all done' not in pg.inner_text('.qp-cont').lower(): bad('all done card')
  pg.click('.qp-chips [data-f="todo"]');pg.wait_for_timeout(80)
  if not pg.locator('.qp-empty').count(): bad('no empty state for Not tried')
  overflow('home-empty')
  pg.click('.qp-chips [data-f="key"]');pg.wait_for_timeout(80)
  nk=len([1 for q in Q.values() if q.get('imp')])
  if pg.locator('.qp-home .qp-qc').count()!=nk: bad('key filter on home',pg.locator('.qp-home .qp-qc').count(),nk)
  overflow('home-key')
  first_key=pg.get_attribute('.qp-home .qp-qc','data-open')
  pg.click('.qp-home .qp-qc');want('q',first_key,'card on filtered home')
  if f'of {nk}' not in pg.inner_text('.qp-pos'): bad('filtered sequence',pg.inner_text('.qp-pos'))
  pg.click('.qp-qtop [data-oup]');want('home',None,'back link of a filtered sequence')
  pg.click('.qp-chips [data-f="todo"]');pg.click('[data-oclear]');pg.wait_for_timeout(80)
  if pg.locator('.qp-sc').count()!=len(secs): bad('show all did not restore the section cards')
  # ---- one wrong answer shows as wrong everywhere, then Try again clears it
  mc=[q for q in Q.values() if q['kind']=='mcq'][0]
  pg.click(f'.qp-sc[data-osec="{mc["sec"]}"]');pg.click(f'.qp-qc[data-open="{mc["id"]}"]');want('q',mc['id'])
  pg.click('.qp-qcard .qb-again');pg.wait_for_timeout(80)
  if pg.locator('.qp-sq.cur.ok').count(): bad('try again did not clear the strip')
  pg.locator(f'.qp-qcard .opt[data-j="{(mc["a"]+1)%len(mc["o"])}"]').click();pg.wait_for_timeout(80)
  if not pg.locator('.qp-sq.cur.no').count(): bad('wrong answer not red in the strip')
  pg.screenshot(path=_B[1:]+f'/shots/{name}-wrong-{W}.png')
  pg.click('.qp-qcard .qb-mark');pg.wait_for_timeout(60)
  if not pg.locator('.qp-sq.cur.mk').count(): bad('mark not shown in the strip')
  pg.click('.qp-qtop [data-oup]');want('sec',mc['sec'])
  c=pg.locator(f'.qp-qc[data-open="{mc["id"]}"]')
  if 'Wrong' not in c.inner_text() or 'Marked' not in c.inner_text(): bad('card state',c.inner_text())
  pg.click('.qp-chips [data-f="wrong"]');pg.wait_for_timeout(80)
  if pg.eval_on_selector_all('.qp-qc','els=>els.map(e=>e.dataset.open)')!=[mc['id']]: bad('To review filter in a section')
  overflow('sec-review')
  pg.click('.qp-chips [data-f="all"]');pg.click(f'.qp-qc[data-open="{mc["id"]}"]');want('q',mc['id'])
  pg.click('.qp-qcard .qb-mark');pg.click('.qp-qcard .qb-again');pg.wait_for_timeout(60)
  pg.locator(f'.qp-qcard .opt[data-j="{mc["a"]}"]').click();pg.wait_for_timeout(80)
  res[(name,W,mc['id'])]=pg.evaluate(STORE).get(mc['id'],{}).get('r')
  # ---- ways to move: strip, Previous, go-to boxes, keys, rail or phone sheet, lesson and back, browser back
  si=max(secs,key=lambda s:len([1 for q in Q.values() if q['sec']==s]));ids=[q['id'] for q in Q.values() if q['sec']==si]
  pg.click('.qp-goto [data-ohome]');want('home',None,'go-to home')
  pg.click(f'.qp-sc[data-osec="{si}"]');pg.click(f'.qp-qc[data-open="{ids[1]}"]');want('q',ids[1])
  pg.click('.qp-sq >> nth=0');want('q',ids[0],'strip box')
  if not pg.is_disabled('.qp-nav [data-oprev]'): bad('Previous enabled on the first question')
  pg.click('.qp-nav [data-onext]');want('q',ids[1],'Next');pg.click('.qp-nav [data-oprev]');want('q',ids[0],'Previous')
  if W>=900:
    pg.keyboard.press('ArrowRight');want('q',ids[1],'right arrow');pg.keyboard.press('ArrowLeft');want('q',ids[0],'left arrow')
    pg.keyboard.press('Escape');want('sec',si,'Esc');pg.keyboard.press('Escape');want('home',None,'Esc');pg.keyboard.press('Escape');want('learn',None,'Esc')
    pg.click('#qbBtn');want('home',None,'Practice tab returns to the last practice page')
    pg.click(f'#side [data-osec="{si}"]');want('sec',si,'rail section')
    pg.click(f'#side .qr-q[data-open="{ids[-1]}"]');want('q',ids[-1],'rail question')
    pg.fill('#qfind',ids[0]);pg.wait_for_timeout(80);pg.keyboard.press('Enter');want('q',ids[0],'rail search')
    pg.click('#sideToggle');pg.wait_for_timeout(200);pg.click(f'#side .r-sec[data-osec="{secs[0]}"]');want('sec',secs[0],'collapsed rail')
    pg.screenshot(path=_B[1:]+f'/shots/{name}-rail-{W}.png')
    pg.click('#side .r-sec[data-ohome]');want('home',None,'collapsed rail home');pg.click('#sideToggle');pg.wait_for_timeout(200)
    pg.click('#side [data-olearn]');want('learn',None,'rail back to the lesson')
  else:
    pg.click('#openContents');pg.wait_for_timeout(120)
    if pg.inner_text('#sheet .sheet-h h2')!='Practice': bad('sheet title in practice')
    pg.click(f'#sheetBody [data-osec="{secs[0]}"]');want('sec',secs[0],'sheet section')
    if not pg.is_hidden('#sheet'): bad('sheet stayed open')
    pg.click('#openContents');pg.wait_for_timeout(120);pg.click('#sheetBody [data-olearn]');want('learn',None,'sheet back to the lesson')
    pg.click('#openContents');pg.wait_for_timeout(120)
    if pg.inner_text('#sheet .sheet-h h2')!='Lesson contents': bad('sheet title in learn')
    pg.click('#closeContents')
  pg.click('#qbBtn');pg.wait_for_timeout(100);pg.click('#qbBtn');want('home',None,'Practice pressed twice')
  pg.click(f'.qp-sc[data-osec="{si}"]');pg.click(f'.qp-qc[data-open="{ids[0]}"]');want('q',ids[0])
  pg.click('.qp-goto [data-olearn]');want('learn',None,'lesson slides box')
  pg.go_back();want('q',ids[0],'browser back from the lesson');pg.go_back();want('sec',si,'browser back');pg.go_back();want('home',None,'browser back')
  pg.go_forward();want('sec',si,'browser forward')
  # ---- the "Practice from the book" slide at the end of a section leads into the pages
  pg.click('#learnBtn');want('learn')
  if W>=900: pg.fill('#find','Practice from the book');pg.wait_for_timeout(250);pg.click('#side .item.prac >> nth=0')
  else: pg.click('#openContents');pg.fill('#find2','Practice from the book');pg.wait_for_timeout(250);pg.click('#sheetBody .item.prac >> nth=0')
  pg.wait_for_timeout(200)
  cards=pg.eval_on_selector_all('#slide .qb-launch .qp-qc','els=>els.map(e=>e.dataset.open)')
  if not cards or pg.locator('#slide .qb-item').count(): bad('practice slide is not a launcher',cards)
  if pg.evaluate("document.documentElement.scrollWidth")>W: bad('overflow','practice slide')
  pg.screenshot(path=_B[1:]+f'/shots/{name}-slide-{W}.png')
  pg.click('#slide .qb-launch .qp-qc >> nth=0');want('q',cards[0],'slide card')
  if f'1 of {len(cards)}' not in pg.inner_text('.qp-pos'): bad('slide sequence',pg.inner_text('.qp-pos'))
  pg.click('.qp-goto [data-olearn]');want('learn',None,'back to the slide')
  if not pg.locator('#slide .qb-launch').count(): bad('did not return to the practice slide')
  # ---- saved answers survive a reload; a store written by the old list view still reads
  before=pg.evaluate(STORE);pg.reload();pg.wait_for_timeout(400)
  if pg.evaluate(STORE)!=before: bad('store changed on reload')
  pg.click('#qbBtn');want('home')
  if f'{len(Q)} done' not in pg.inner_text('.qp-home .qp-sub'): bad('progress lost on reload')
  old={ids[0]:{'r':'no','t':1,'x':'','v':0 if Q[ids[0]]['kind']=='mcq' else None,'m':1}}
  if old[ids[0]]['v'] is None: del old[ids[0]]['v']
  pg.evaluate("o=>{var k=Object.keys(localStorage).filter(k=>k.endsWith(':qb'))[0];localStorage.setItem(k,JSON.stringify(o))}",old);pg.reload();pg.wait_for_timeout(400)
  pg.click('#qbBtn');pg.click(f'.qp-sc[data-osec="{si}"]');pg.wait_for_timeout(100)
  t=pg.inner_text(f'.qp-qc[data-open="{ids[0]}"]')
  if 'Wrong' not in t or 'Marked' not in t: bad('old store not read',t)
  if 'Continue' not in pg.inner_text('.qp-acts .btn.primary') and 'Retry' not in pg.inner_text('.qp-acts .btn.primary'): bad('start label with progress',pg.inner_text('.qp-acts .btn.primary'))
  b.close()

with sync_playwright() as p:
  for name,path in deck.items():
    for W,H in [(1180,820),(390,844)]:
      try: run(p,name,path,W,H)
      except Exception as e: errs.append((name,W,'EXCEPTION',str(e)[:600]))
bad={k:v for k,v in res.items() if v!='ok'}
print('ITEMS',len(res),'NOT OK',bad)
print('ERRORS',errs)
