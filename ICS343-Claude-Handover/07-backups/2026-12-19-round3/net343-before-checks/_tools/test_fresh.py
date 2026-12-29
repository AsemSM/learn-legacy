"""Draws many fresh mock papers and walks one through: start, answer, submit, review, new paper; then the questions that come back.
  python -P courses/net343/_tools/test_fresh.py [html] [shots folder]"""
import sys,os,time
from playwright.sync_api import sync_playwright
f=sys.argv[1] if len(sys.argv)>1 else '_build/net343/index.html';out=sys.argv[2] if len(sys.argv)>2 else None
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1500,'height':1000});er=[];g.on('pageerror',lambda e:er.append(str(e)[:200]))
    g.goto('file:///'+os.path.abspath(f).replace('\\','/')+'#practice');g.wait_for_timeout(1200)
    seen=[];bad=[]
    for k in range(12):
        g.evaluate("QBK.mock('mock-fresh')");g.click('[data-mk="read"]');g.wait_for_selector('.qp-mk-q')
        r=g.evaluate("""()=>{const c=[...document.querySelectorAll('.qp-mk-q')],w=c.filter(x=>x.querySelector('.np-i'));
          return {q:c.length-w.length,t:w.length,b:document.querySelectorAll('.qp-mk-q .np-i').length,ids:c.map(x=>x.dataset.id),
          fig:[...document.querySelectorAll('.qp-mk-qf')].filter(h=>h.getBoundingClientRect().height<20||![...h.querySelectorAll('svg,table,.net-code,div')].some(e=>e.getBoundingClientRect().width>60)).map(h=>h.closest('.qp-mk-q').dataset.id),
          wide:document.documentElement.scrollWidth}}""")
        if r['q']!=52 or r['b']!=35 or r['fig'] or r['wide']>1500: bad.append((k,r['q'],r['b'],r['fig'],r['wide']))
        m=[i for i in r['ids'] if i.startswith('F-Q') or i.startswith('F-G') or i.startswith('F-P')]; rep=len(set(m)&set(sum(seen[-5:],[]))); seen.append(m)
        if k==0:
            g.reload();g.wait_for_timeout(1200);g.evaluate("QBK.mock('mock-fresh')");same=g.evaluate("[...document.querySelectorAll('.qp-mk-q')].map(x=>x.dataset.id)")==r['ids'];print('same paper after reload',same)
            g.evaluate("document.querySelectorAll('.qp-mk-q .opts').forEach((o,i)=>i%3&&o.children[i%4].click())")
            i=g.locator('input.np-i').first;i.fill('x')
            if out:g.screenshot(path=out+'/fresh1.png')
        g.click('.qp-mk-bar [data-mk="submit"]');g.click('[data-mk="ok"]');g.wait_for_selector('.qp-mk-res')
        if k==0:
            print(g.inner_text('.qp-mk-res')[:420].replace('\n',' | '))
            if out:g.screenshot(path=out+'/fresh2.png')
        g.click('[data-mk="retake"]');g.click('[data-mk="ok"]');print(k,'questions',r['q'],'tables',r['t'],'blanks',r['b'],'repeated from the last papers',rep)
    # come back: miss one, pretend a day passed
    g.evaluate("QBK.openItem('Q7-140')");g.locator('.qb-item .opt').nth(0).click();g.wait_for_timeout(200)
    k=g.evaluate("Object.keys(localStorage).find(k=>/:qb$/.test(k))");print('record',g.evaluate("k=>JSON.parse(localStorage.getItem(k))['Q7-140']",k))
    g.evaluate("k=>{const R=JSON.parse(localStorage.getItem(k));R['Q7-140'].du=Date.now()-1;R['Q7-140'].t-=9e7;localStorage.setItem(k,JSON.stringify(R))}",k);g.reload();g.wait_for_timeout(1200);g.evaluate("QBK.home([])");g.wait_for_timeout(300)
    print('due line:',g.inner_text('.qp-due').replace('\n',' '))
    if out:g.screenshot(path=out+'/due.png')
    g.click('[data-mx="due"]');g.wait_for_timeout(400);print('asked again unanswered',g.evaluate("!document.querySelector('.qb-item .opt.right,.qb-item .opt.wrong')"))
    g.locator('.qb-item .opt').nth(2).click();g.wait_for_timeout(200);r=g.evaluate("k=>JSON.parse(localStorage.getItem(k))['Q7-140']",k);print('after a right answer: in days',round((r['du']-time.time()*1000)/864e5,1),'step',r['dn'])
    print('errors',er,'bad',bad);b.close()
