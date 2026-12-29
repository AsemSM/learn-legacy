"""Presses every kind of control and checks the result. python -P systems/db-kit/_verify/ui.py html outdir [width height light|dark]"""
import sys,os
from playwright.sync_api import sync_playwright
f,out=sys.argv[1:3];w,h=(int(sys.argv[3]),int(sys.argv[4])) if len(sys.argv)>4 else (1600,900);th=sys.argv[5] if len(sys.argv)>5 else 'light';os.makedirs(out,exist_ok=True);n=0
def ok(c,m):
    global n;n+=1
    if not c: print('FAIL',m)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':w,'height':h},color_scheme=th);er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]))
    pg.goto('file:///'+os.path.abspath(f).replace('\\','/'));pg.wait_for_timeout(700)
    def go(i): pg.evaluate("i=>{location.hash='#ch6-'+i}",i);pg.wait_for_timeout(350)
    def shot(k): pg.screenshot(path=f'{out}/{k}.png')
    T=lambda:pg.evaluate("[...document.querySelectorAll('.db-kit-pane:nth-child(3) .db-kit-t:not(.db-kit-gone):not(.db-kit-fly)')].map(b=>b.innerText.replace(/\\n+/g,' '))")
    say=lambda:pg.inner_text('.db-kit-say')
    go('same-boxes');m=lambda k:pg.locator(f'[data-m="WorksIn.{k}"]');shot('same0')
    m('bm').scroll_into_view_if_needed();m('bm').click();pg.wait_for_timeout(110);shot('same1mid');pg.wait_for_timeout(500);shot('same1');ok(any('DoctorClinic' in t for t in T()),'many-many table');ok('DoctorClinic opens' in say(),say())
    m('am').click();pg.wait_for_timeout(120);shot('same2mid');pg.wait_for_timeout(500);shot('same2');ok(len(T())==2 and any('WorkDoctorID' in t for t in T()),'key in Clinic '+str(T()))
    m('br').click();pg.wait_for_timeout(500);ok('Nothing changes' in say(),say());shot('same3')
    for k in ['bm','am','ar','bm','am','br','bm']: m(k).click();pg.wait_for_timeout(40)
    pg.wait_for_timeout(600);ok(pg.locator('.db-kit-fly,.db-kit-gone,.db-kit-hide,.db-kit-clip').count()==0,'leftovers after fast presses');shot('fast')
    m('am').focus();pg.keyboard.press('Enter');pg.wait_for_timeout(500);ok(pg.evaluate("document.activeElement.dataset.m")=='WorksIn.am','focus stays on the mark')
    go('weak-one');pg.locator('.db-kit-mb').click();pg.wait_for_timeout(500);ok('TaskNumber joins' in say(),say());shot('weakone')
    go('line-marks');pg.locator('.db-kit-rd').first.click();ok('each aircraft has no flights or many' in pg.inner_text('.db-kit-line'),'read');shot('read')
    go('part-key');pg.locator('.db-kit-kt th button').nth(3).click();ok('nothing in these rows rules out (PartCode, PartSize)' in pg.inner_text('.db-kit-kt >> xpath=../../div[2]'),'keytest')
    go('cascade');B=pg.locator('.db-kit-try button')
    for i,t in enumerate(['2 rows follow','deleted with it','there is no project P5','there is no project P5']): B.nth(i).click();pg.wait_for_timeout(700);ok(t in pg.inner_text('.db-kit-res'),t+' / '+pg.inner_text('.db-kit-res'));shot('act%d'%i)
    B.nth(4).click();ok('exists' in pg.inner_text('.db-kit-res'),'undo')
    go('artificial');pg.locator('.db-kit-nav button').first.click();pg.wait_for_timeout(500);shot('steps1');pg.locator('.db-kit-nav button').nth(1).click();pg.wait_for_timeout(100);shot('steps2mid')
    go('person');pg.locator('.db-kit-nav button').first.click();pg.wait_for_timeout(500);shot('person1');pg.locator('.db-kit-nav button').nth(1).click();pg.wait_for_timeout(120);shot('person2mid')
    if w>900:
        go('fk-required');pg.locator('.lk[data-ln="m:ArrivesAt.b"]').hover();pg.wait_for_timeout(500);shot('hover-mark');ok(pg.locator('.db-kit-mk.rd-hov').count()>0,'linked mark')
        go('table-words');pg.locator('.lk[data-ln="fk:Flight.ArrivalAirportCode"]').hover();pg.wait_for_timeout(500);shot('hover-fk')
        go('many-one');pg.locator('.lk[data-ln="c:Airport.FlightNumber"]').hover();pg.wait_for_timeout(700);shot('hover-tab')
    pg.emulate_media(reduced_motion='reduce');go('same-boxes');m('bm').click();ok(pg.locator('.db-kit-fly').count()==0 and any('DoctorClinic' in t for t in T()),'reduced motion is instant')
    print('ui',w,th,n,'checks; errors',er[:4]);b.close()
