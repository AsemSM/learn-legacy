import json,re,glob,os,sys
base=os.path.dirname(__file__)+'/../courses/swe316'
want=set(sys.argv[1:])
for f in glob.glob(base+'/ch*/questions.js'):
    for ln in open(f,encoding='utf8'):
        s=ln.strip().rstrip(',')
        m=re.match(r'\{"id":\s*"([^"]+)"',s)
        if m and m.group(1) in want:
            s=re.sub(r'<svg.*?</svg>','[svg]',s,flags=re.S)
            print(m.group(1),len(s),s[:1500].replace('\\n',' '));print()
