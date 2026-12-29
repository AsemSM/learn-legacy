# Takes the live build's page chrome (stylesheet, top bar, sidebar, bottom nav) at the first ch4 quick check,
# so every prototype sits in the identical shell. Writes shell.json. Read-only on the build.
import json, pathlib, re
from playwright.sync_api import sync_playwright
HERE=pathlib.Path(__file__).parent
SRC=(HERE/'../../../../_build/ics343/index.html').resolve()
FIND="(function(){var u=__u1;for(var k=u.CH[1].first;k<=u.CH[1].last;k++)if(u.S[k].q){u.go(k);return k}})()"
html=SRC.read_text(encoding='utf8')
style=re.findall(r'<style[^>]*>(.*?)</style>',html,re.S)[0]
fonts=re.search(r'<link rel="stylesheet" href="https://fonts.googleapis[^>]*>',html).group(0)
with sync_playwright() as p:
  b=p.chromium.launch();pg=b.new_page(viewport={'width':1280,'height':860})
  pg.goto(SRC.as_uri()+'#ch4');pg.evaluate('localStorage.clear()');pg.reload();pg.wait_for_timeout(600)
  pg.evaluate(FIND);pg.wait_for_timeout(300)
  d=pg.evaluate("""(function(){var q=function(s){var e=document.querySelector(s);return e?e.outerHTML:''};
    var notes=document.querySelector('.slide-top > :not(.eyebrow):not(.dots)');
    return {top:q('header.top'),side:q('.side-wrap'),nav:q('div.nav'),notes:notes?notes.outerHTML:'',
      htmlClass:document.documentElement.className,bodyClass:document.body.className,mainClass:document.querySelector('main.main').className}})()""")
  b.close()
d['style']=style;d['fonts']=fonts
(HERE/'shell.json').write_text(json.dumps(d),encoding='utf8')
print({k:len(v) for k,v in d.items()}, d['notes'][:300], d['htmlClass'], d['bodyClass'])
