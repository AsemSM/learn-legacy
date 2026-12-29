from playwright.sync_api import sync_playwright
import json,re,math,collections
p='file:///C:/Users/Asems/AppData/Local/Temp/claude/s/486648207717/scratchpad/build.html'
A=json.load(open('audit.json',encoding='utf8'))
with sync_playwright() as pw:
    b=pw.chromium.launch(); pg=b.new_page(); pg.goto(p); pg.wait_for_timeout(1200)
    txt=pg.evaluate("__S.map(s=>[s.h||'',s.t||'',(s.idea||'')+' '+(s.ex||'')+' '+(s.b||'')+' '+(s.key||'')].join(' ').replace(/<[^>]+>/g,' '))")
    b.close()
P=json.load(open('pdftext.json',encoding='utf8'))
tok=lambda s:[w for w in re.findall(r'[a-z0-9]+',s.lower()) if len(w)>2 and w not in {'the','and','for','that','this','with','are','from','one','two','its','can','not','has','have','each','every','only','but','you','your','into','all','when','what','was','they','their','then','out','which','how','who','frame','frames','station','stations','bit','bits','data'}]
docs=[];meta=[]
for f,pages in P.items():
    for i,t in enumerate(pages): docs.append(tok(t));meta.append((f,i+1,(t.strip().split('\n')[0] if t.strip() else '')[:60]))
df=collections.Counter(w for d in docs for w in set(d));N=len(docs)
def vec(ws):
    c=collections.Counter(ws);v={w:(1+math.log(n))*math.log(N/(1+df.get(w,0))) for w,n in c.items() if w in df};nrm=math.sqrt(sum(x*x for x in v.values())) or 1;return {w:x/nrm for w,x in v.items()}
DV=[vec(d) for d in docs]
chpdf={'ch3':'Ch03','ch4':'Ch04','ch6':'Chapter6'}
for x in A:
    v=vec(tok(txt[x['k']]))
    sc=[(sum(v.get(w,0)*y for w,y in DV[j].items()),j) for j in range(N) if chpdf[x['ch']] in meta[j][0]]
    sc.sort(reverse=True);j=sc[0][1]
    f=meta[j][0];short=f.replace('261-Ch03-','Ch3 ').replace('261-Ch04-LANs.pdf','Ch4 LANs').replace('Chapter6_Devices_VLANs.pdf','Ch6 Devices/VLANs').replace('.pdf','').replace('_1','')
    x['pdf']=f;x['pdfshort']=short;x['page']=meta[j][1];x['pagetitle']=meta[j][2];x['score']=round(sc[0][0],2)
json.dump(A,open('audit.json','w',encoding='utf8'),ensure_ascii=False,indent=0)
for x in A[:200]: print(x['k'],x['h'][:35],'->',x['pdfshort'][:30],x['page'],x['score'],'|',x['pagetitle'][:40])
