"""Assemble the self-contained prototype pages: src/pN-*.html + shared CSS/JS inlined -> pN-*.html.
Then take light/dark x desktop/phone screenshots into shots/.  Run: python make.py [--shots]"""
import glob,os,sys
H=os.path.dirname(os.path.abspath(__file__))
rd=lambda p:open(os.path.join(H,'src',p),encoding='utf8').read()
css,shell,js=rd('fig.css'),rd('shell.css'),rd('fig.js')
pages=[]
for f in sorted(glob.glob(os.path.join(H,'src','p*.html'))):
    s=open(f,encoding='utf8').read().replace('/*FIGCSS*/',css).replace('/*SHELLCSS*/',shell).replace('/*FIGJS*/',js)
    out=os.path.join(H,os.path.basename(f));open(out,'w',encoding='utf8').write(s);pages.append(out);print('wrote',os.path.basename(out))
if '--shots' in sys.argv:
    from playwright.sync_api import sync_playwright
    os.makedirs(os.path.join(H,'shots'),exist_ok=True)
    with sync_playwright() as pw:
        b=pw.chromium.launch()
        for out in pages:
            name=os.path.basename(out)[:-5]
            for theme in ('light','dark'):
                for W,Hh,tag in ((1440,1000,'desktop'),(390,844,'phone')):
                    pg=b.new_page(viewport={'width':W,'height':Hh},color_scheme=theme)
                    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
                    pg.goto('file:///'+out.replace('\\','/')+'?theme='+theme);pg.wait_for_timeout(500)
                    sw=pg.evaluate('document.documentElement.scrollWidth')
                    el=pg.query_selector('.side') if tag=='phone' else pg.query_selector('.page')
                    el.screenshot(path=os.path.join(H,'shots',f'{name}-{theme}-{tag}.png'))
                    if errs or sw>W:print('PROBLEM',name,theme,tag,errs,sw)
                    pg.close()
        b.close()
    print('shots done')
