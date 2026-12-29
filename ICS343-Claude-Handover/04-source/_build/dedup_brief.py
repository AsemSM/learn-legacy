import json,re,glob,os,sys
base=os.path.dirname(__file__)+'/../courses/swe316'
want=sys.argv[1:]
d={}
for f in glob.glob(base+'/ch*/questions.js'):
    for ln in open(f,encoding='utf8'):
        s=ln.strip().rstrip(',')
        m=re.match(r'\{"id":\s*"([^"]+)"',s)
        if m:
            try:d[m.group(1)]=json.loads(s)
            except: d[m.group(1)]={'prompt':s[:400]}
for w in want:
    o=d[w];p=re.sub(r'<pre.*?</pre>|<svg.*?</svg>','[code]',o.get('prompt',''),flags=re.S);p=re.sub(r'<[^>]+>','',p)
    ans=o.get('o') and (o['o'],o.get('a')) or o.get('st') or (o.get('model','')[:200],)
    print(w,o.get('from'),'imp' if o.get('imp') else '','|',p[:300],'|',str(ans)[:400]);print()
