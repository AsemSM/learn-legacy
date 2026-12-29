"""Presses the controls of chapter 7 and checks what they say. python -P systems/db-nf/_verify/ui.py html outdir [width height light|dark]"""
import sys,os
from playwright.sync_api import sync_playwright
f,out=sys.argv[1:3];w,h=(int(sys.argv[3]),int(sys.argv[4])) if len(sys.argv)>4 else (1600,900);th=sys.argv[5] if len(sys.argv)>5 else 'light';os.makedirs(out,exist_ok=True);n=0
def ok(c,m):
    global n;n+=1
    if not c: print('FAIL',m)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':w,'height':h},color_scheme=th);er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]))
    pg.goto('file:///'+os.path.abspath(f).replace('\\','/'));pg.wait_for_timeout(700)
    def go(i): pg.evaluate("i=>{location.hash='#ch7-'+i}",i);pg.wait_for_timeout(350)
    def shot(k): pg.screenshot(path=f'{out}/{k}.png')
    L=pg.locator;txt=lambda s='.db-kit':L(s).last.inner_text().replace('\n',' ');wait=pg.wait_for_timeout
    def tab(t,i=None): L('.db-kit-tabs button',has_text=t).first.click();wait(120)
    def has(t,m=''): ok(t in txt(),m+' wants "'+t+'" in: '+txt()[-260:])
    go('start');L('.db-kit-btn').click();wait(300);ok(L('.db-nf-bad').count()==3,'three names disagree');has('two names');shot('change');L('.db-kit-btn').click();ok(L('.db-nf-bad').count()==0,'undo')
    go('depends');P=L('.db-nf-pick button');P.nth(2).click();wait(300);has('3 goes with Economy and Business');has('not depend on BoardingZoneNumber');shot('test');P.nth(0).click();has('promise')
    go('rows-cannot-prove');has('no rule promises');L('.db-nf-one .db-kit-btn').click();wait(300);has('Mary Hutcher goes with 444 and 910');shot('add')
    go('two-on-the-left');P=L('.db-nf-pick button');P.nth(1).click();has('222 goes with First, Economy and Business');P.nth(2).click();has('GC848 goes with');shot('two')
    go('why-repeated');L('.db-nf-pick button').nth(1).click();wait(300);has('The left side is unique');shot('cause')
    go('candidate');H=lambda c:L(f'.db-kit-kt th button[data-c="{c}"]');H('CourseName').click();has('MATH','rows');has('not unique');H('CourseName').click();H('DepartmentCode').click();has('Rows 1 and 2 share Discrete Mathematics')
    H('CourseCode').click();has('not minimal');shot('candidate');H('CourseName').click();has('CourseCode is unique in these rows');has('candidate key');H('DepartmentChair').click();H('CourseCode').click();H('CourseName').click();has('no rule promises it')
    go('find-keys');H('PostalCode').click();has('not unique');H('State').click();has('is unique');has('candidate key');H('EmployeeID').focus();pg.keyboard.press('Enter');wait(700);has('not minimal');ok(pg.evaluate("document.activeElement.dataset.c")=='EmployeeID','focus stays');shot('closure')
    go('non-key');tab('Employee');has('Non-key column: Name');shot('keyparts')
    go('third-formal');has('Third normal form: no');tab('(DepartmentCode');has('Third normal form: no');tab('Second');has('Second normal form with this primary key: no');shot('verdict');tab('CourseCode');has('yes')
    go('bcnf-employee');has('Third normal form: yes');tab('Boyce');has('Boyce-Codd normal form: no');shot('bcnf-no');L('.db-nf-one .db-kit-btn').click();wait(250);has('Boyce-Codd normal form: yes');shot('bcnf-out')
    go('ladder');W=L('.db-nf-sw button');T=lambda:L('.db-nf-l .db-nf-ok').count()
    ok(T()==4,'ladder clean');W.nth(0).click();ok(T()==1,'B -> D');shot('ladder1');W.nth(0).click();W.nth(1).click();ok(T()==2,'C -> D');W.nth(1).click();W.nth(2).click();ok(T()==3,'D -> B');W.nth(0).click();ok(T()==3,'both');has('(A, D)');shot('ladder3')
    for i,k in (('second','First'),('normalize','Second'),('lab','Third'),('two-causes','Two')):
        go(i);L('.db-kit-tabs button',has_text=k).first.click();wait(130);shot(i+'-mid');wait(450);shot(i+'-back');ok(L('.db-nf-ghost').count()==0,i+' ghosts gone')
        L('.db-kit-tabs button').last.click();wait(140);shot(i+'-fwd');B=L('.db-kit-tabs button')
        for j in range(B.count()*2): B.nth(j%B.count()).click();wait(40)
        wait(500);ok(L('.db-nf-ghost').count()==0,i+' ghosts after fast presses')
    go('denormalize');tab('Three');wait(150);shot('merge-mid');wait(400);shot('merge');has('Every fact is written once')
    if w>900:
        go('third');L('.lk[data-ln="fact:zone"]').hover();wait(800);ok(L('.db-kit .rd-hov').count()>=6,'the linked fact opens the table before the split');shot('link')
        go('lossy');L('.lk[data-ln="fact:false"]').hover();wait(500);ok(L('.db-kit td.rd-hov').count()==6,'false rows light');shot('lossy')
    pg.emulate_media(reduced_motion='reduce');go('second');L('.db-kit-tabs button').first.click();ok(L('.db-nf-ghost').count()==0,'reduced motion is instant')
    print('ui',w,th,n,'checks; errors',er[:4]);b.close()
