# Screenshots of the live build's quick check (current layout), and dumps the check's data + computed styles.
import json, pathlib
from playwright.sync_api import sync_playwright
HERE=pathlib.Path(__file__).parent
BUILD=(HERE/'../../../../_build/ics343/index.html').resolve().as_uri()
FIND="(function(){var u=__u1;for(var k=u.CH[1].first;k<=u.CH[1].last;k++)if(u.S[k].q){u.go(k);return k}})()"
with sync_playwright() as p:
  b=p.chromium.launch()
  for W,H,tag in ((1280,860,'desk'),(390,844,'phone')):
    for cs in ('dark','light'):
      pg=b.new_page(viewport={'width':W,'height':H},color_scheme=cs)
      pg.goto(BUILD+'#ch4');pg.evaluate('localStorage.clear()');pg.reload();pg.wait_for_timeout(600)
      k=pg.evaluate(FIND);pg.wait_for_timeout(400)
      if W==1280 and cs=='dark':
        d=pg.evaluate("(function(k){var s=__u1.S[k];return {k:k,q:s.q,o:s.o,a:s.a,why:s.why,whyNot:s.whyNot,hint:s.hint,src:s.src,s:s.s}})(%d)"%k)
        (HERE/'check.json').write_text(json.dumps(d,indent=1),encoding='utf8')
        print(json.dumps(d)[:1500])
      pg.screenshot(path=str(HERE/f'shots/current-{tag}-{cs}-before.png'))
      s=pg.evaluate("__u1.S[%d].a"%k)
      wrong=(s+1)%4
      pg.click(f'.opt[data-j="{wrong}"]');pg.wait_for_timeout(300)
      pg.screenshot(path=str(HERE/f'shots/current-{tag}-{cs}-retry.png'))
      pg.click(f'.opt[data-j="{s}"]');pg.wait_for_timeout(400)
      pg.screenshot(path=str(HERE/f'shots/current-{tag}-{cs}-after.png'))
      if W==1280 and cs=='dark':
        print(pg.evaluate("document.querySelector('.qwrap').outerHTML.length"))
        print(pg.evaluate("""(function(){var o={};['.slide-top','.eyebrow','.dots','.qwrap','.qwrap h1','.opts','.opt','.fb','.fb p','.ctl','#cont','.q-src','.top','.nav','.slide'].forEach(function(s){var e=document.querySelector(s);if(!e)return;var c=getComputedStyle(e),r=e.getBoundingClientRect();o[s]=[Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height),c.fontFamily.slice(0,30),c.fontSize,c.fontWeight,c.color,c.backgroundColor,c.borderRadius,c.padding,c.gridTemplateColumns||'']});return JSON.stringify(o,null,0)})()"""))
      pg.close()
  b.close()
