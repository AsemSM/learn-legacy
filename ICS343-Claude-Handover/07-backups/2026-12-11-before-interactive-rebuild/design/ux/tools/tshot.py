import re,json,sys
sys.argv=['x'];exec(open('/home/claude/test_tutor2.py').read().split('errs=[]')[0])
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
  b=p.chromium.launch()
  for W,H in ((1180,2600),(390,3400)):
    pg=b.new_page(viewport={'width':W,'height':H},color_scheme='dark')
    pg.route(re.compile(r'^https'),lambda r:r.abort())
    pg.add_init_script(MOCK%(json.dumps(REPLY),'{mac:1}','"P4-3"'))
    pg.goto('file:///home/claude/ch4/ics343-ch4-lans.html');pg.evaluate('localStorage.clear()');pg.reload();pg.wait_for_timeout(300)
    pg.click('#next');pg.click('#next');pg.click('#tutorBtn');pg.wait_for_timeout(200)
    pg.locator('#tBtns button').first.click();pg.wait_for_timeout(700)
    m=pg.locator('#tThread .msg.ai').last
    if m.locator('.t-more').count(): m.locator('.t-more').click()
    pg.wait_for_timeout(200);pg.locator('#tutor').screenshot(path=f'/home/claude/design/t2/{sys.argv[0] if 0 else "r1"}-{W}.png')
    pg.close()
  b.close()
