"""Question bank converter.
  python -P courses/net343/_tools/bank.py draft        read the extracted bank, write _bank/bank.json and one readable _bank/<ch>.md per chapter
  python -P courses/net343/_tools/bank.py ch7          read ch7/bank_map.json, write ch7/bank.js (list it in chapter.json "files" after questions.js)
bank_map.json (every key optional, numbers are the bank's own question numbers):
 {"take":"1-40,44",                         which questions this chapter takes (default: all in its .md)
  "sec":{"1-12":1,"13-40":2},               the chapter section each belongs to (1-based; default 1)
  "drop":{"17":"out of scope: HDLC"},       left out, with the reason
  "imp":"3,9",                              key questions (put the evidence in fix.N.keyWhy)
  "fix":{"7":{"prompt":"<p>..</p>","o":[..],"a":2,"why":"..","miss":{"0":{"why":"..","tag":".."}},"keyWhy":"..","figjs":"{sys:'net-addr',...}"}}}
An optional <ch>/bank_miss.json, {"7":{"0":{"why":"..","tag":".."}}}, gives miss reasons to items whose fix has none (option numbers as shown after the fix).
A fix replaces only the fields it gives. prompt and why are HTML; figjs is a raw JavaScript expression (it may use globals of the chapter's files)."""
import sys, os, re, json, html
C=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); B=os.path.join(C,'_bank')
T=os.path.abspath(os.path.join(C,*['..']*4,'ICS343-question-bank','text'))
SETS={'ch3a':('p1','1-26'),'ch3b':('p1','27-119'),'ch3c':('p2','1-111'),'ch4':('p46','1-65,68,212-226'),'ch6':('p46','66-67,69-122'),'ch8':('p8','1-88'),'ch7':('q7',None),'rev':('mid','1-52')}
FILES={'p1':'Chapter03-Practice_MCQ_Part1_Sections_3.1-3.2 (1).txt','p2':'Chapter03-Practice_MCQ_Part2_Sections_3.3-3.4.txt','p46':'Chap04-06_PQ.txt','p8':'Chapter8.1-8.3_Practice_Questions_v1.txt'}
SRC={'p1':'Practice MCQs, Ch. 3 part 1','p2':'Practice MCQs, Ch. 3 part 2','p46':'Practice MCQs, Ch. 4 and 6','p8':'Practice MCQs, Ch. 8','q7':'Practice quiz, Ch. 7','mid':'Midterm, term 252'}
PRE={'ch3a':'Q3A','ch3b':'Q3B','ch3c':'Q3C','ch4':'Q4','ch6':'Q6','ch8':'Q8','ch7':'Q7','rev':'QM'}
def rng(s):
    o=[]
    for p in str(s).split(','):
        p=p.strip()
        if not p: continue
        a,_,b=p.partition('-'); o+=range(int(a),int(b or a)+1)
    return o
def clean(s): return re.sub(r'\s+',' ',s.replace('\ufffe','').replace('￾','').replace('\u2014',', ').replace(' ,',',')).strip()
def join(ls):
    s=''
    for l in ls: s+=l[:-1] if l.endswith('￾') else l+' '
    return clean(s)
def parse(fn):
    L=[l.rstrip('\n') for l in open(os.path.join(T,fn),encoding='utf-8')]
    k=next(i for i,l in enumerate(L) if l.strip()=='Answer Key'); Q={}; cur=None; n=0; op=None
    junk=lambda l: re.match(r'--- page|Page \d+ of|Part [A-Z]:',l)
    for l in L[:k]:
        if junk(l): continue
        m=re.match(r'(\d+)\. ?(.*)',l)
        if m and int(m[1])==n+1: n+=1; cur=Q[n]={'q':[m[2]],'o':[]}; op=None; continue
        if not cur: continue
        m=re.match(r'([a-e])\) ?(.*)',l)
        if m and ord(m[1])-97==len(cur['o']): cur['o'].append([m[2]]); op=cur['o'][-1]; continue
        (op if op is not None else cur['q']).append(l)
    i=0; rows=None
    for l in L[k:]:
        if junk(l) or re.match(r'(Q|No\.) Key|correct choice$|Explanation Source|Key distribution',l): continue
        m=re.match(r'(\d+) ([a-e]) (.*)',l)
        if m and int(m[1])==i+1 and i<n: i+=1; Q[i]['a']=ord(m[2])-97; Q[i]['e']=[m[3]]; continue
        if i: Q[i]['e'].append(l)
    for j,q in Q.items():
        q['q']=join(q['q']); q['o']=[join(o) for o in q['o']]; e=join(q.get('e',[''])); ref=''
        m=re.search(r'\s*((?:Q8-|P8-|Fig\.? ?|8\.)\d[\w.\-, ]*)$',e)
        if fn.startswith('Chapter8') and m: ref=m[1]; e=e[:m.start()]
        w=q['o'][q['a']].split() if q['o'] and 'a' in q and q['a']<len(q['o']) else []
        for c in range(min(6,len(w)),0,-1):
            p=' '.join(w[:c])
            if e.startswith(p): e=e[len(p):].strip(); break
        q['e']=e; q['ref']=ref
    return Q
def esc(s): return html.escape(s,quote=False)
def draft():
    D={k:parse(f) for k,f in FILES.items()}
    J=json.load(open(os.path.join(T,'ch7-practice-quiz.json'),encoding='utf-8')); qs=J['questions']; qs=json.loads(qs) if isinstance(qs,str) else qs
    D['q7']={q['n']:{'q':q['q'],'o':q['o'],'a':q['a'],'e':q['e'],'ref':'','p':q.get('p')} for q in qs}
    json.dump(D,open(os.path.join(B,'bank.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=0)
    for n in list(D['p2']): D['p46'][200+n-100 if n>=100 else 900+n]=dict(D['p2'][n],p2=n)
    json.dump(D,open(os.path.join(B,'bank.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=0)
    D['mid']={int(n):q for n,q in json.load(open(os.path.join(B,'t252.json'),encoding='utf-8')).items()}
    json.dump(D,open(os.path.join(B,'bank.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=0)
    for ch,(k,r) in SETS.items():
        ns=rng(r) if r else [n for n,q in D[k].items() if str(q.get('p')) in '1234']
        out=[f'# {ch}: {len(ns)} bank questions ({SRC[k]}). * marks the key. Text came from a PDF: exponents are flattened (2 32, 106 = 10^6), figures are missing.']
        for n in ns:
            q=D[k].get(n)
            if not q: out.append(f'\n{n}. MISSING'); continue
            fl=[]
            if len(q['o'])!=4: fl.append('%d options'%len(q['o']))
            if any(not o for o in q['o']): fl.append('PICTURE OPTIONS')
            if re.search(r'figure|diagram|shown|below|table',q['q'],re.I): fl.append('FIGURE?')
            if 'a' not in q: fl.append('NO KEY')
            out.append(f"\n{n}. {q['q']}"+(f"  [{'; '.join(fl)}]" if fl else '')+(f" [topic {q['p']}]" if q.get('p') else ''))
            out+=[('  *' if i==q.get('a') else '   ')+chr(97+i)+') '+o for i,o in enumerate(q['o'])]; out.append('   why: '+str(q['e'])+(f" [{q['ref']}]" if q['ref'] else ''))
        open(os.path.join(B,ch+'.md'),'w',encoding='utf-8',newline='\n').write('\n'.join(out)+'\n'); print(ch,len(ns),'flags',sum('[' in l and ('FIGURE' in l or 'PICTURE' in l or 'options' in l) for l in out))
def js(v): return json.dumps(v,ensure_ascii=False)
def build(ch):
    k,r=SETS[ch]; D=json.load(open(os.path.join(B,'bank.json'),encoding='utf-8'))[k]; M=json.load(open(os.path.join(C,ch,'bank_map.json'),encoding='utf-8')); MF=os.path.join(C,ch,'bank_miss.json'); MS=json.load(open(MF,encoding='utf-8')) if os.path.isfile(MF) else {}
    ns=rng(M['take']) if M.get('take') else (rng(r) if r else [int(n) for n,q in D.items() if str(q.get('p')) in '1234'])
    sec={}; [sec.update({n:s for n in rng(a)}) for a,s in M.get('sec',{}).items()]; drop={n:w for a,w in M.get('drop',{}).items() for n in rng(a)}; imp=set(rng(M.get('imp',''))); out=[]; bad=[]
    for n in ns:
        if n in drop: continue
        q=D.get(str(n)); f=dict(M.get('fix',{}).get(str(n),{}))
        if not q: bad.append(f'{n}: missing'); continue
        it={'id':f"{PRE[ch]}-{n}",'from':'past' if k=='mid' else 'practice','sec':sec.get(n,1),'kind':'mcq','form':'Original: multiple choice','src':f"{SRC['p2']}, Q{q['p2']}" if q.get('p2') else f"{SRC[k]}, Q{n}",'ansFrom':f.pop('ansFrom','ours'),
            'prompt':'<p>'+(q['q'] if k=='q7' else esc(q['q']))+'</p>','o':[o if k=='q7' else esc(o) for o in q['o']],'a':q.get('a'),'why':q['e'] if k=='q7' else esc(q['e'])}
        if n in imp: it['imp']=1
        fj=f.pop('figjs',None); ms=f.pop('miss',None) or MS.get(str(n)); it.update(f)
        if ms: it['miss']={int(a):b for a,b in ms.items()}
        if it['a'] is None or any(not str(o).strip() for o in it['o']) or len(it['o'])<3 or len(set(it['o']))!=len(it['o']): bad.append(f'{n}: options or key broken'); continue
        s=js(it); s=re.sub(r'—',', ',s)
        out.append((s[:-1]+',"fig":'+fj+'}') if fj else s)
    open(os.path.join(C,ch,'bank.js'),'w',encoding='utf-8',newline='\n').write('/* generated by _tools/bank.py from bank_map.json; do not edit */\nQB.push(\n'+',\n'.join(out)+'\n);\n')
    print(f'{ch}: {len(out)} items, {len(drop)} dropped'+(', PROBLEMS: '+'; '.join(bad) if bad else ''))
if __name__=='__main__':
    a=sys.argv[1] if len(sys.argv)>1 else ''
    draft() if a=='draft' else build(a) if a in SETS else print(__doc__)
