import os as _os
_B='/'+_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))).replace('\\','/')+'/_build'
_os.makedirs(_B[1:]+'/shots',exist_ok=True)
import re,json
from playwright.sync_api import sync_playwright
# Runs on the combined course (build first: python -P tools/build.py ics343). Must print  ERRORS [].
# usage: python -P tests/test_tutor2.py [course.html]     (default _build/ics343/index.html)
# The mock calls the calc tool with 'help' (the course's calc tool lists every namespace). The course opens on Ch3, so the
# mock reply's [[book:P4-3]] chip leads to a Ch4 question; in Practice the walk chooses "All chapters" and unfolds every group.
# Until 2026-12-13 this ran on the standalone Ch4/Ch6 decks from build_all.py (now in 07-backups/2026-12-13-legacy-build/);
# tests/run_legacy_on_course.py patched it for the course.
import sys
_P=next((a for a in sys.argv[1:] if a.lower().endswith('.html')),None)
COURSE='/'+_os.path.abspath(_P).replace('\\','/') if _P else _B+'/ics343/index.html'
REPLY=r'''>> A switch floods a frame when it does not know the destination yet.
:: This is the learning step.
The table starts ==empty==, so you got {{bad:forward}} but it is {{ok:flood}}.
### How it plays out
| Frame | Action |
|---|---|
| A to D | flood |
:::steps
1. A sends to D.
2. The switch learns A on port 1.
3. It floods to ports 2, 3, 4.
:::
```calc
dmax = 5120 m
```
```viz
{"type":"animate","nodes":[{"id":"A","kind":"host","x":0.1,"y":0.2},{"id":"S1","kind":"switch","x":0.5,"y":0.5},{"id":"B","kind":"host","x":0.9,"y":0.2},{"id":"D","kind":"host","x":0.9,"y":0.8}],"links":[{"from":"A","to":"S1","label":"1"},{"from":"S1","to":"B","label":"2"},{"from":"S1","to":"D","label":"3"}],"events":[{"from":"A","to":"S1","label":"A>D","caption":"A sends."},{"table":{"node":"S1","rows":[["A","1"]]},"caption":"Learns A."},{"from":"S1","to":["B","D"],"tone":"act","caption":"Floods."},{"highlight":"D","caption":"D keeps it."}]}
```
```viz
{"type":"frame","highlight":["CRC"],"caption":"The CRC is the trailer."}
```
```viz
{"type":"bits","rows":[{"label":"1A","bits":"00011010","hl":[7]},{"label":"wire","bits":"01011000","hl":[0]}]}
```
```viz
{"type":"sequence","parties":["A","Hub","B"],"messages":[{"from":0,"to":2,"label":"ARP request"},{"from":2,"to":0,"label":"reply","tone":"ok"},{"from":0,"to":2,"label":"frame","lost":true},{"note":"collision","at":1}]}
```
```viz
{"type":"net","nodes":[{"id":"S1","kind":"switch","sub":"root"},{"id":"LAN 1","kind":"lan"},{"id":"S2","kind":"switch"}],"links":[{"from":"S1","to":"LAN 1"},{"from":"LAN 1","to":"S2","state":"blocked"}],"tables":[{"node":"S1","rows":[["A","1"]]}]}
```
```viz
{"type":"values","rows":[{"label":"Frame time","yours":"0.08 ms","right":"0.8 ms"}]}
```
```quiz
{"q":"What does a switch do with an unknown destination?","opts":["Drop","Flood","Ask ARP","Forward to port 1"],"ans":"B","why":"It floods."}
```
!! Unknown destination means flood.
[[save:Unknown destination: flood to all other ports.]]
[[go:3]]
[[book:P4-3]]
[[verdict:partly]]
[[ask:What about broadcast?]]
[[ask:Show a loop]]'''
MOCK="""window.__calls=[];window.__tools=[];window.claude={use:function(n){var REPLY=%s;
 var s=function(turns,opts){window.__calls.push(turns[turns.length-1].content);var t=opts.tools||[];window.__tools=t.map(function(x){return x.name});
   var out=[];try{out.push(t[0].execute({op:Object.keys(%s)[0],args:{}}))}catch(e){out.push('calcerr:'+e.message)}
   try{out.push(t[1].execute({op:'search',query:'collision'}));out.push(t[1].execute({op:'slide',n:3}));out.push(t[1].execute({op:'outline'}))}catch(e){out.push('lessonerr:'+e.message)}
   try{out.push(t[2].execute({op:'progress'}));out.push(t[2].execute({op:'book',id:%s}));out.push(t[2].execute({op:'notes'}))}catch(e){out.push('studerr:'+e.message)}
   window.__toolout=out;opts.onText&&opts.onText({text:REPLY.slice(0,300)});return new Promise(function(r){setTimeout(function(){r({text:REPLY})},60)})};
 s.json=function(){return Promise.resolve({verdict:'partial',hit:[1],wrong:'',note:'Close.'})};s.limits=function(){return Promise.resolve({tools:{maxCount:4}})};return Promise.resolve(s)}};"""
errs=[]
with sync_playwright() as p:
  b=p.chromium.launch()
  for name,path,obj,bid in [('ics343',COURSE,'{help:1}','"P4-3"')]:
   for W in (1180,390):
    pg=b.new_page(viewport={'width':W,'height':844},color_scheme='dark')
    pg.route(re.compile(r'^https'),lambda r:r.abort())
    pg.add_init_script(MOCK%(json.dumps(REPLY),obj,bid))
    pg.on('pageerror',lambda e,n=name:errs.append((n,str(e))))
    pg.goto('file://'+path);pg.evaluate('localStorage.clear()');pg.reload();pg.wait_for_timeout(300)
    if pg.is_visible('#next'): pg.click('#next');pg.click('#next')
    else: pg.evaluate('window.__u1.go(2)')   # a course deck opens on Home: go to its third slide
    pg.wait_for_timeout(100)
    pg.click('#tutorBtn');pg.wait_for_timeout(200)
    pg.fill('#tAsk','Why does this work?');pg.click('#tSend');pg.wait_for_timeout(600)
    m=pg.locator('#tThread .msg.ai').last
    got={k:m.locator(sel).count() for k,sel in [('lead','.t-lead'),('side','.t-side'),('table','.t-tbl'),('steps','.t-steps'),('calc','.t-calc'),('viz','.t-viz'),('quiz','.t-quiz'),('rule','.t-rule'),('save','.t-save'),('go','.t-go'),('asks','.t-asks button'),('verdict','.t-verdict'),('anim','[data-an="play"]'),('bad','.t-bad')]}
    print(name,W,got)
    print(' tools',pg.evaluate('window.__tools'),' outs',[o[:60] for o in pg.evaluate('window.__toolout')])
    m.locator('[data-st="next"]').click();m.locator('[data-an="step"]').click();pg.wait_for_timeout(1500);m.locator('[data-an="play"]').click();pg.wait_for_timeout(5000)
    print(' anim step label',m.locator('.t-anstep').text_content(),'cap',m.locator('.t-cap').text_content())
    m.locator('.t-quiz [data-j="1"]').click()
    # the save chip is now "Write a note on this": it opens an empty note (design/notes.js); the tutor never writes his notes
    if m.locator('.t-save').text_content()!='Write a note on this': errs.append((name,W,'save chip label',m.locator('.t-save').text_content()))
    m.locator('.t-save').click();pg.wait_for_timeout(200)
    if pg.is_hidden('#nPanel') or pg.input_value('#nF-text')!='': errs.append((name,W,'save chip did not open an empty note'))
    pg.click('#nClose');pg.wait_for_timeout(100)
    if pg.is_hidden('#tutor'): pg.click('#tutorBtn');pg.wait_for_timeout(300)
    m=pg.locator('#tThread .msg.ai').last
    if W==1180: pg.locator('#tutor').screenshot(path=_B[1:]+f'/shots/{name}-reply.png')
    m.locator('.t-go').first.click();pg.wait_for_timeout(200);print(' after go slide',pg.locator('#pnum').text_content())
    # the tutor's own "Open book question" chip leads to that question's page in Practice
    bk=m.locator('.t-go',has_text='Open book question')   # the mock reply names P4-3, a Ch4 book question in the course
    if not bk.count(): errs.append((name,W,'no Open book question chip'))
    if bk.count():
      bk.click();pg.wait_for_timeout(250)
      r=pg.evaluate('(()=>{var r=QBK.route();return [document.body.classList.contains("practice"),r.p,r.id]})()')
      if r!=[True,'q','P4-3']: errs.append((name,W,'tutor book chip did not open the question page',r))
      if W<900 and not pg.is_hidden('#tutor'): errs.append((name,W,'tutor still covers the question on the phone'))
    pg.evaluate('QBK.close()');pg.wait_for_timeout(100)
    if pg.is_hidden('#tutor'): pg.click('#tutorBtn');pg.wait_for_timeout(200)
    pg.click('#tMode [data-m="chapter"]');pg.wait_for_timeout(100);print(' chapter chips',pg.locator('#tBtns button').count())
    # book question mode via bank
    # book question mode through the practice pages: home -> section card -> question card -> Ask the tutor
    if pg.is_visible('#tClose'): pg.click('#tClose')
    pg.click('#qbBtn');pg.wait_for_timeout(150);pg.click('#qbBtn');pg.wait_for_timeout(150);pg.click('.qp-scope-b');pg.wait_for_timeout(80);pg.click('.qp-chs [data-chs="all"]');pg.wait_for_timeout(100);pg.evaluate("document.querySelectorAll('.qp-chh[aria-expanded=false]').forEach(function(b){b.click()})")
    sec=pg.evaluate(f'window.__qbItems.filter(q=>q.id==={bid})[0].sec')
    pg.click(f'.qp-sc[data-osec="{sec}"]');pg.wait_for_timeout(150)
    pg.locator(f'.qp-qc[data-open={bid}]').click();pg.wait_for_timeout(150)
    pg.click('#tutorBtn');pg.wait_for_timeout(200)   # the top-bar button, on a question page, means this question
    if json.loads(bid) not in (pg.locator('#tMode [data-m="q"]').text_content() or ''): errs.append((name,W,'top-bar tutor on a question page is not in question mode'))
    pg.click('#tClose')
    pg.locator('.qp-qcard .qb-ask').click();pg.wait_for_timeout(200)
    print(' q mode title',pg.locator('#tTitle').text_content(),'chips',[t for t in pg.locator('#tBtns button').all_text_contents()])
    pg.locator('#tBtns button').nth(1).click();pg.wait_for_timeout(500)
    print(' q ctx has CORRECT',('CORRECT (private)' in pg.evaluate('window.__calls[window.__calls.length-1]')))
    if W==390: pg.screenshot(path=_B[1:]+f'/shots/{name}-q-390.png')
    pg.close()
  b.close()
print('ERRORS',errs)
