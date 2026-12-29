"""Practice pages (home -> section -> one question per page), driven through the UI.
Runs on the combined course (build first: python -P tools/build.py ics343). Answers every book question of every chapter
correctly at 1180 and 390 and must print  NOT OK {}  and  ERRORS [].
usage: python -P tests/test_qb.py [course.html]     (default _build/ics343/index.html)
Also checks: the number parser table, every navigation route (cards, strip, Next / Previous and Next into the next section, keys, rail, phone sheet,
lesson-slide launcher, browser back), filters and empty states, saved answers surviving a reload and an old-format
store, no sideways overflow on any page, and 44 px touch targets on the phone.
Practice opens on the chapter being read (chapter chips), so after the first Practice tap the walk chooses "All chapters"
(the choice is saved) and unfolds every chapter group, so every section card is on Practice home.
Until 2026-12-13 this ran on the standalone Ch4/Ch6 (and Ch3) decks from build_all.py; tests/run_legacy_on_course.py
patched it for the course. The standalone build is in 07-backups/2026-12-13-legacy-build/."""
import os as _os
_B='/'+_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))).replace('\\','/')+'/_build'
_os.makedirs(_B[1:]+'/shots',exist_ok=True)
import sys,json,re
from playwright.sync_api import sync_playwright
_P=next((a for a in sys.argv[1:] if a.lower().endswith('.html')),None)
deck={'ics343':'/'+_os.path.abspath(_P).replace('\\','/') if _P else _B+'/ics343/index.html'}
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
      if pp.get('sel'): ins.nth(n).select_option(index=pp['a']+1)   # by position (after "Choose"): a value or a label can match a number like "1"
      elif pp.get('num') is not None: ins.nth(n).fill(str(pp['num']))
      else: ins.nth(n).fill(pp['ans'][0])
    it.locator('.qb-check').click()
  elif k=='order':
    for n in range(len(q['items'])): it.locator(f'.qb-oi[data-it="{n}"]').click()
    it.locator('.qb-check').click()
  elif k=='written':
    it.locator('textarea').fill('test answer');it.locator('.qb-grade').click();pg.wait_for_timeout(150)
    it.locator('[data-s="ok"]').click()
  elif k=='fixit':   # find and fix: the line number and the fix for each mistake, then the self-grade
    for n,f in enumerate(q['fx']):
      it.locator('.qb-fxn').nth(n).fill(str(f['lines'][0]));it.locator('.qb-fxf').nth(n).fill(f.get('fix') or f.get('issue') or 'fix')
    it.locator('.qb-check').click();pg.wait_for_timeout(150)
    if it.locator('[data-s="1"]').count(): it.locator('[data-s="1"]').first.click()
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
  # Practice home has two layouts. Old (ICS 343): every chapter group unfolds into section cards. Wide (lay-wide, Practice v2):
  # All chapters shows chapter cards (.qp-pc[data-och]); a chapter card or the chapter rail shows that chapter's section cards.
  # A section card (.qp-sc) either toggles a panel (data-tsec) whose "Open section" link (.qp-sp-o[data-osec]) opens the
  # section page, or, for a one-question section, opens that question (data-open); its Back link then leads to the section.
  def v2(): return pg.evaluate("document.documentElement.classList.contains('lay-wide')")
  def rail(): return pg.locator('.qp-rail [data-och="all"]').count()>0
  def all_chs():
    if v2():
      if rail(): pg.click('.qp-rail [data-och="all"]');pg.wait_for_timeout(100)
    else:
      pg.click('.qp-scope-b');pg.wait_for_timeout(80);pg.click('.qp-chs [data-chs="all"]');pg.wait_for_timeout(100)
      pg.evaluate("document.querySelectorAll('.qp-chh[aria-expanded=false]').forEach(function(b){b.click()})")       # unfold every chapter group
  def card_secs(): return pg.evaluate("ids=>[...document.querySelectorAll('.qp-home .qp-sc')].map(e=>e.dataset.tsec!=null?+e.dataset.tsec:ids[e.dataset.open])",{k:v['sec'] for k,v in Q.items()})
  def sec_map():   # section -> chapter id (None on the old layout), in course order, read from the section cards on Practice home
    if not (v2() and rail()): return {si:None for si in card_secs()}
    m={}
    for c in pg.eval_on_selector_all('.qp-home .qp-pc[data-och]','els=>els.map(e=>e.dataset.och)'):
      pg.click(f'.qp-rail [data-och="{c}"]');pg.wait_for_timeout(100)
      for si in card_secs(): m[si]=c
    all_chs();return m
  def open_sec(si):   # from Practice home, open a section page through its card
    c=SM.get(si)
    if c: pg.click(f'.qp-rail [data-och="{c}"]');pg.wait_for_timeout(100)
    if pg.locator(f'.qp-sc[data-tsec="{si}"]').count():
      if pg.get_attribute(f'.qp-sc[data-tsec="{si}"]','aria-expanded')!='true': pg.click(f'.qp-sc[data-tsec="{si}"]');pg.wait_for_timeout(80)
      pg.click(f'.qp-sp-o[data-osec="{si}"]')
    else:
      one=[q for q in Q.values() if q['sec']==si]
      if len(one)!=1: bad('no card for section',si);return
      pg.click(f'.qp-sc[data-open="{one[0]["id"]}"]');pg.wait_for_timeout(100);pg.click('.qp-qtop [data-oup]')
    pg.wait_for_timeout(100)
  pg.goto('file://'+path);pg.wait_for_timeout(400)
  pg.evaluate("localStorage.clear()");pg.reload();pg.wait_for_timeout(400)
  if W==1180 and name==list(deck)[0]:
    for v,exp,out in NUM:
      got=pg.evaluate("([v,e])=>{var x=QBK.numOf(v,e===null?undefined:e);return isNaN(x)?null:x}",[v,exp])
      if (out is None)!=(got is None) or (out is not None and abs(got-out)>1e-9*max(1,abs(out))): errs.append(('numOf',v,exp,'want',out,'got',got))
  Q={q['id']:q for q in pg.evaluate("window.__qbItems")}
  # ---- home
  pg.click('#qbBtn');want('home')
  all_chs()   # All chapters
  SM=sec_map();secs=list(SM);NCH=pg.locator('.qp-home .qp-pc[data-och]').count()
  if sorted(set(q['sec'] for q in Q.values()))!=sorted(secs): bad('home section cards',secs)   # course order: a chapter's Class activities come after its own sections
  if not v2():
    if 'start here' not in pg.inner_text('.qp-cont').lower(): bad('start card',pg.inner_text('.qp-cont'))
  elif rail() and not pg.locator('.qp-home .qp-mx').count(): bad('no revision set card on All chapters')
  overflow('home');pg.screenshot(path=_B[1:]+f'/shots/{name}-home-{W}.png')
  # ---- every section: open its first question from its card, answer, move on with Next
  for n,si in enumerate(secs):
    if n==0: open_sec(si)
    want('sec',si,'section card / next section')
    ids=pg.eval_on_selector_all('.qp-qc','els=>els.map(e=>e.dataset.open)')
    own=[q['id'] for q in Q.values() if q['sec']==si]
    if not set(own)<=set(ids): bad('section cards',si,ids)   # a Class activities section also lists the book items its activities use
    if 'Start this section' not in pg.inner_text('.qp-acts .btn.primary') and not (set(ids)-set(own) and 'Continue with' in pg.inner_text('.qp-acts .btn.primary')): bad('start button',si)   # Class activities may hold book items answered earlier
    overflow(f'sec{si}')
    if n==1: pg.click('.qp-acts [data-start]')           # the Start button
    else: pg.click(f'.qp-qc[data-open="{ids[0]}"]')        # the first card
    for j,qid in enumerate(ids):
      want('q',qid,'card or next')
      it=pg.locator(f'.qp-qcard .qb-item[data-qid="{qid}"]')
      if pg.inner_text('.qp-pos').split('·')[0].strip()!=f'{j+1} of {len(ids)}': bad('position',qid,pg.inner_text('.qp-pos'))
      if pg.evaluate(STORE).get(qid,{}).get('r')!='ok' and 'primary' in (pg.get_attribute('.qp-nav [data-onext]','class') or ''): bad('next is primary before an answer',qid)
      if j==0: overflow('q-'+qid)
      if pg.evaluate(STORE).get(qid,{}).get('r')!='ok': answer(pg,it,Q[qid])   # a book item listed again under Class activities is already answered
      st=pg.evaluate(STORE);res[(name,W,qid)]=st.get(qid,{}).get('r')
      if len(ids)>1 and 'ok' not in pg.get_attribute('.qp-sq.cur','class'): bad('strip box not marked right',qid)
      if len(ids)==1 and pg.locator('.qp-strip').count(): bad('strip shown for a single question',qid)
      if 'primary' not in pg.get_attribute('.qp-nav [data-onext]','class'): bad('next not primary after an answer',qid)
      overflow('qa-'+qid)
      pg.click('.qp-nav [data-onext]')
    if n==len(secs)-1: want('sec',si,'back to the list after the last question')
    elif SM[secs[n+1]]!=SM[si]:   # wide layout: a section page belongs to one chapter, so its last Next leads back to the list
      want('sec',si,'back to the list at the end of a chapter');pg.click('.qp-back[data-ohome]');pg.wait_for_timeout(100);open_sec(secs[n+1])
    else:   # Next carries on into the next section's first question; go up to that section's page for the next round
      pg.wait_for_timeout(120)
      if pg.evaluate("(()=>{var r=QBK.route();return [r.p,r.sc&&r.sc.s]})()")!=['q',secs[n+1]]: bad('Next carries into the next section',secs[n+1],route())
      pg.click('.qp-qtop [data-oup]')
  pg.screenshot(path=_B[1:]+f'/shots/{name}-bank-{W}.png',full_page=False)
  # ---- home again: totals, filters, empty states
  pg.click('.qp-back[data-ohome]');want('home');all_chs()
  sub=pg.inner_text('.qp-home .qp-sub')
  if f'{len(Q)} of {len(Q)} done' not in sub: bad('home totals',sub)
  if SM and SM[secs[0]]:   # wide layout, several chapters: chapter cards
    if pg.locator('.qp-pc[data-och] .qp-sc-r.ok').count()!=NCH: bad('chapter cards not all answered')
  elif pg.locator('.qp-sc .qp-sc-r.ok').count()!=len(secs): bad('section cards not all right')
  if v2():
    if 'all right' not in sub: bad('all right line',sub)
  elif 'all done' not in pg.inner_text('.qp-cont').lower(): bad('all done card')
  LS='.qp-lenses' if v2() else '.qp-lists'
  if pg.locator(LS+' [data-f="wrong"]').count(): bad('a To review card with nothing to review')
  pg.click(LS+' [data-f="key"]');pg.wait_for_timeout(80)
  nk=len([1 for q in Q.values() if q.get('imp')])
  if pg.locator('.qp-home .qp-qc').count()!=nk: bad('key filter on home',pg.locator('.qp-home .qp-qc').count(),nk)
  overflow('home-key')
  first_key=pg.get_attribute('.qp-home .qp-qc','data-open')
  pg.click('.qp-home .qp-qc');want('q',first_key,'card on filtered home')
  if f'of {nk}' not in pg.inner_text('.qp-pos'): bad('filtered sequence',pg.inner_text('.qp-pos'))
  pg.click('.qp-qtop [data-oup]');want('home',None,'back link of a filtered sequence')
  pg.click('[data-oclear] >> nth=0');pg.wait_for_timeout(80)
  if (pg.locator('.qp-home .qp-pc[data-och]').count()!=NCH) if SM and SM[secs[0]] else (pg.locator('.qp-sc').count()!=len(secs)): bad('show all did not restore the home cards')
  # ---- one wrong answer shows as wrong everywhere, then Try again clears it
  mc=[q for q in Q.values() if q['kind']=='mcq'][0]
  open_sec(mc['sec']);pg.click(f'.qp-qc[data-open="{mc["id"]}"]');want('q',mc['id'])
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
  if pg.locator('.qp-seg [data-f="wrong"]').count():   # the section filter shows only on long sections
    pg.click('.qp-seg [data-f="wrong"]');pg.wait_for_timeout(80)
    if pg.eval_on_selector_all('.qp-qc','els=>els.map(e=>e.dataset.open)')!=[mc['id']]: bad('To review filter in a section')
    overflow('sec-review')
    pg.click('.qp-seg [data-f="all"]')
  pg.click(f'.qp-qc[data-open="{mc["id"]}"]');want('q',mc['id'])
  pg.click('.qp-qcard .qb-mark');pg.click('.qp-qcard .qb-again');pg.wait_for_timeout(60)
  pg.locator(f'.qp-qcard .opt[data-j="{mc["a"]}"]').click();pg.wait_for_timeout(80)
  res[(name,W,mc['id'])]=pg.evaluate(STORE).get(mc['id'],{}).get('r')
  # ---- ways to move: strip, Previous, go-to boxes, keys, rail or phone sheet, lesson and back, browser back
  si=max(secs,key=lambda s:len([1 for q in Q.values() if q['sec']==s]));ids=[q['id'] for q in Q.values() if q['sec']==si]
  s0=si if SM.get(si) else secs[0]   # the outline shows the sections of the open chapter only, so on the wide layout use si's own chapter
  pg.click('.qp-qtop [data-oup]');want('sec',mc['sec'],'back link');pg.click('.qp-back[data-ohome]');want('home',None,'back to Practice')
  open_sec(si);pg.click(f'.qp-qc[data-open="{ids[1]}"]');want('q',ids[1])
  pg.click('.qp-sq >> nth=0');want('q',ids[0],'strip box')
  if not pg.is_disabled('.qp-nav [data-oprev]'): bad('Previous enabled on the first question')
  pg.click('.qp-nav [data-onext]');want('q',ids[1],'Next');pg.click('.qp-nav [data-oprev]');want('q',ids[0],'Previous')
  if W>=900:
    pg.keyboard.press('ArrowRight');want('q',ids[1],'right arrow');pg.keyboard.press('ArrowLeft');want('q',ids[0],'left arrow')
    pg.keyboard.press('Escape');want('sec',si,'Esc');pg.keyboard.press('Escape');want('home',None,'Esc');pg.keyboard.press('Escape');want('learn',None,'Esc')
    pg.click('#qbBtn');want('home',None,'Practice tab returns to the last practice page')
    if SM.get(si): pg.click(f'#side [data-och="{SM[si]}"]');want('home',None,'rail chapter row')
    pg.click(f'#side [data-osec="{si}"]');want('sec',si,'rail section')
    pg.click(f'#side .qr-q[data-open="{ids[-1]}"]');want('q',ids[-1],'rail question')
    pg.fill('#qfind',ids[0]);pg.wait_for_timeout(80);pg.keyboard.press('Enter');want('q',ids[0],'rail search')
    pg.click('#sideToggle');pg.wait_for_timeout(200);pg.click(f'#side .r-sec[data-osec="{s0}"]');want('sec',s0,'collapsed rail')
    pg.screenshot(path=_B[1:]+f'/shots/{name}-rail-{W}.png')
    pg.click('#side .r-sec[data-ohome]');want('home',None,'collapsed rail home');pg.click('#sideToggle');pg.wait_for_timeout(200)
    pg.click('#side [data-olearn]');want('learn',None,'rail back to the lesson')
  else:
    pg.click('#openContents');pg.wait_for_timeout(120)
    if pg.inner_text('#sheet .sheet-h h2')!='Practice': bad('sheet title in practice')
    pg.click(f'#sheetBody [data-osec="{s0}"]');want('sec',s0,'sheet section')
    if not pg.is_hidden('#sheet'): bad('sheet stayed open')
    pg.click('#openContents');pg.wait_for_timeout(120);pg.click('#sheetBody [data-olearn]');want('learn',None,'sheet back to the lesson')
    pg.click('#openContents');pg.wait_for_timeout(120)
    if pg.inner_text('#sheet .sheet-h h2')!='Lesson contents': bad('sheet title in learn')
    pg.click('#closeContents')
  pg.click('#qbBtn');pg.wait_for_timeout(100);pg.click('#qbBtn');want('home',None,'Practice pressed twice')
  open_sec(si);pg.click(f'.qp-qc[data-open="{ids[0]}"]');want('q',ids[0])
  pg.click('.qp-qcard [data-olearn]');want('learn',None,'lesson slides link')
  pg.go_back();want('q',ids[0],'browser back from the lesson');pg.go_back();want('sec',si,'browser back');pg.go_back();want('home',None,'browser back')
  pg.go_forward();want('sec',si,'browser forward')
  # ---- the "Practice from the book" slide at the end of a section leads into the pages
  pg.click('#learnBtn');want('learn')
  PT='Practice questions' if v2() else 'Practice from the book'   # the launcher slide's heading on each layout
  if W>=900: pg.fill('#find',PT);pg.wait_for_timeout(250);pg.click('#side .item.prac >> nth=0')
  else: pg.click('#openContents');pg.fill('#find2',PT);pg.wait_for_timeout(250);pg.click('#sheetBody .item.prac >> nth=0')
  pg.wait_for_timeout(200)
  cards=pg.eval_on_selector_all('#slide .qb-launch .qp-qc','els=>els.map(e=>e.dataset.open)')
  if not cards or pg.locator('#slide .qb-item').count(): bad('practice slide is not a launcher',cards)
  if pg.evaluate("document.documentElement.scrollWidth")>W: bad('overflow','practice slide')
  pg.screenshot(path=_B[1:]+f'/shots/{name}-slide-{W}.png')
  pg.click('#slide .qb-launch .qp-qc >> nth=0');want('q',cards[0],'slide card')
  if f'1 of {len(cards)}' not in pg.inner_text('.qp-pos'): bad('slide sequence',pg.inner_text('.qp-pos'))
  pg.click('.qp-qcard [data-olearn]');want('learn',None,'back to the slide')
  if not pg.locator('#slide .qb-launch').count(): bad('did not return to the practice slide')
  # ---- saved answers survive a reload; a store written by the old list view still reads
  before=pg.evaluate(STORE);pg.reload();pg.wait_for_timeout(400)
  if pg.evaluate(STORE)!=before: bad('store changed on reload')
  pg.click('#qbBtn');want('home');all_chs()   # Practice opens on the chapter being read; the totals are on All chapters
  if f'{len(Q)} done' not in pg.inner_text('.qp-home .qp-sub'): bad('progress lost on reload')
  old={ids[0]:{'r':'no','t':1,'x':'','v':0 if Q[ids[0]]['kind']=='mcq' else None,'m':1}}
  if old[ids[0]]['v'] is None: del old[ids[0]]['v']
  pg.evaluate("o=>{var k=Object.keys(localStorage).filter(k=>k.endsWith(':qb'))[0];localStorage.setItem(k,JSON.stringify(o))}",old);pg.reload();pg.wait_for_timeout(400)
  pg.click('#qbBtn');pg.wait_for_timeout(100)
  if route()[0]!='home': pg.click('.qp-back[data-ohome]');pg.wait_for_timeout(100)
  open_sec(si)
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
