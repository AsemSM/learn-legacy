import re,json,sys
M={}
for l in open(sys.argv[1],encoding='utf8'):
    if '|' in l:
        a,b=l.rstrip('\n').split('|',1)
        for i in a.split():assert i not in M,i;M[i]=b
n=0;miss=[]
for c in ['ch13','ch2','ch3a','ch3b','ch3c','ch6','ch7','ch8']:
    p=f'courses/net343/{c}/finals.js';s=open(p,encoding='utf8').read()
    P=[(m.start(),m[1]) for m in re.finditer(r'\{"id": "([^"]+)"',s)];P.append((len(s),None))
    out=s[:P[0][0]]
    for (a,i),(b,_) in zip(P,P[1:]):
        t=s[a:b]
        t=re.sub(r'<br><br><span class=\\"idea\\">.*?</span>(?=")','',t)
        if i in M:
            add=json.dumps('<br><br><span class="idea">'+M[i]+'</span>',ensure_ascii=False)[1:-1]
            t2,k=re.subn(r'("why": "(?:\\.|[^"\\])*)"',lambda m:m[1]+add+'"',t,count=1);assert k==1,i;t=t2;n+=1;M[i]=M[i]
        else:miss.append(i)
        out+=t
    open(p,'w',encoding='utf8',newline='\n').write(out)
ids=set(re.findall(r'"id": "([^"]+)"',''.join(open(f'courses/net343/{c}/finals.js',encoding='utf8').read() for c in ['ch13','ch2','ch3a','ch3b','ch3c','ch6','ch7','ch8'])))
print(n,'done; no idea:',miss,'; unknown ids:',set(M)-ids)
