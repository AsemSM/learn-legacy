import sys
from lib import *
mod=int(sys.argv[1]); slides=[int(x) for x in sys.argv[2].split(',')]
with sync_playwright() as p:
    d=Deck(p,mod)
    for n in slides:
        d.L(n)
        print('=====',n, txt(d.pg.locator('#slide'))[:int(sys.argv[3]) if len(sys.argv)>3 else 1500])
        sp=d.pg.locator('#slide .sp-ctl')
        if sp.count():
            host=sp.first.locator('xpath=..')
            k=0
            while True:
                print('  STEP',k, '|', txt(host.locator('[data-body]'))[-400:], '| WHY:', txt(host.locator('[data-why]')))
                b=host.locator('[data-a=step]')
                if b.is_disabled(): break
                b.click(); k+=1
    print(d.errs); d.close()
