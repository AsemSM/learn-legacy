import json,re,glob,difflib,os,sys
base=os.path.join(os.path.dirname(__file__),'..','courses','swe316')
items=[]
for f in sorted(glob.glob(base+'/ch*/questions.js')):
    ch=f.split(os.sep)[-2]
    for ln in open(f,encoding='utf8'):
        s=ln.strip().rstrip(',')
        if not s.startswith('{"id"'): continue
        try:o=json.loads(s)
        except Exception as e: print('parse fail',ch,s[:60]);continue
        t=o.get('prompt','')+' '+' '.join(x.get('t','') if isinstance(x,dict) else str(x) for x in o.get('st',[]))+' '+' '.join(str(x.get('t',x) if isinstance(x,dict) else x) for x in o.get('opts',o.get('options',[])))
        t=re.sub(r'<svg.*?</svg>|<pre.*?</pre>','',t,flags=re.S);t=re.sub(r'<[^>]+>',' ',t)
        t=re.sub(r'[^a-z0-9 ]',' ',t.lower());t=' '.join(t.split())
        items.append((ch,o['id'],o.get('from'),o.get('imp'),t))
print(len(items))
thr=float(sys.argv[1]) if len(sys.argv)>1 else 0.7
for i in range(len(items)):
    for j in range(i+1,len(items)):
        a,b=items[i],items[j]
        if len(a[4])<20 or len(b[4])<20: continue
        r=difflib.SequenceMatcher(None,a[4],b[4]).ratio()
        if r>thr: print(round(r,2),a[:4],b[:4])
