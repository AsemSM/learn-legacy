import re,json,sys
Q={q['id']:q for q in json.load(open(sys.argv[2],encoding='utf8'))};M={}
for l in open(sys.argv[1],encoding='utf8'):
    if '|' not in l:continue
    a,*r=l.rstrip('\n').split('|');d={}
    for x in r:
        k,_,t=x.partition(' ')
        if t.strip():d[k]={"why":t.strip()}
    for i in a.split():M[i]=d
bad=[]
for i,d in M.items():
    q=Q[i];
    if str(q['a']) in d or any(int(k)>=len(q['o']) for k in d):bad.append((i,q['a'],list(d),len(q['o'])))
print('bad',bad)
left=[(i,[k for k in range(len(q['o'])) if k!=q['a'] and str(k) not in M.get(i,{})],[q['o'][k][:30] for k in range(len(q['o'])) if k!=q['a'] and str(k) not in M.get(i,{})]) for i,q in Q.items() if q['c']!='rev' and q['o'] and len(q['o'])>2]
print('uncovered',[x for x in left if x[1] and any('None' not in t for t in x[2])])
if bad:sys.exit(1)
n=0
for c in ['ch13','ch2','ch3a','ch3b','ch3c','ch6','ch7','ch8']:
    p=f'courses/net343/{c}/finals.js';s=open(p,encoding='utf8').read()
    s=re.sub(r', "miss": \{.*?\}\}, "kind"',', "kind"',s)
    def f(m):
        global n
        if m[1] not in M:return m[0]
        n+=1;return m[0][:-len('"kind"')]+'"miss": '+json.dumps(M[m[1]],ensure_ascii=False)+', "kind"'
    s=re.sub(r'\{"id": "([^"]+)"(?:(?!\{"id": ").)*?, "kind"',f,s,flags=re.S)
    open(p,'w',encoding='utf8',newline='\n').write(s)
print(n,'of',len(M))
