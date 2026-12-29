import json,re,math
from verdicts import V
A=json.load(open('audit.json',encoding='utf8'))
def est(x):
    c=x['buttons']+x['inputs']+x['ranges']+x['selects']
    if c==0 and not x['nsteps']:
        return 4+0.15*x['svgText']+0.05*x['words']
    t=6+1.6*min(c,25)+3*x['ctlRows']+0.18*x['words']+2.5*x['nsteps']+ (8 if x['box'] and x['box']['h']>800 else 0)
    return t
rows=[]
for x in A:
    c=x['buttons']+x['inputs']+x['ranges']+x['selects']
    t=est(x); t=int(5*round(t/5)) or 5
    chrome='yes' if c>0 else 'partly'
    idea,verd,plan=V.get(x["k"],("?","?","?"))
    h=re.sub('<[^>]+>','',x['h']).replace('|','/')
    x.update(ctl=c,secs=t,chrome=chrome,idea=idea,verdict=verd,plan=plan,hh=h)
    rows.append(x)
json.dump(rows,open('audit2.json','w',encoding='utf8'),ensure_ascii=False)
from collections import Counter
print(Counter(r['verdict'] for r in rows), Counter(r['ch'] for r in rows))
print(sum(1 for r in rows if r['chrome']=='yes'))
for r in sorted(rows,key=lambda r:-r['secs'])[:25]: print(r['secs'],r['k'],r['ch'],r['hh'][:40],r['ctl'],r['ctlRows'],r['words'],int(r['box']['h']))
