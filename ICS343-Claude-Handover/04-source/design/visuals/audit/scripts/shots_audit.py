from playwright.sync_api import sync_playwright
import json
p='file:///C:/Users/Asems/AppData/Local/Temp/claude/s/486648207717/scratchpad/build.html'
OUT='C:/Users/Asems/OneDrive/Desktop/University/ICS343-Claude-Handover/ICS343-Claude-Handover/04-source/design/visuals/audit/'
A={x['k']:x for x in json.load(open('audit2.json',encoding='utf8'))}
sel=[175,211,274,195,248,52,21,166,280,282,303,302,267,155,120,311,142,241,313,163]
phone=[175,248,280,303,274]
HIDE="""for(const e of document.querySelectorAll('body *')){const s=getComputedStyle(e);if((s.position==='fixed'||s.position==='sticky')&&!e.closest('#slide'))e.style.visibility='hidden'}"""
with sync_playwright() as pw:
    b=pw.chromium.launch()
    for W,H,ks in ((1180,900,sel),(390,844,phone)):
        pg=b.new_page(viewport={'width':W,'height':H})
        pg.goto(p);pg.wait_for_timeout(1200)
        for k in ks:
            x=A[k]
            pg.evaluate(f"__go({k})");pg.wait_for_timeout(500);pg.evaluate(HIDE)
            el=pg.query_selector('#slide')
            fn=f"{OUT}{x['ch']}-{k:03d}-{x['after'][4:] or 'static'}-{W}.png"
            el.screenshot(path=fn)
            print(fn.split('/')[-1])
    b.close()
