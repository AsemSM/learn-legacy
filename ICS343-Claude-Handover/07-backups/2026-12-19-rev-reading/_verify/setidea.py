# Replace idea / key / b of slides by id. Usage: python setidea.py patch.py  (patch.py defines P = {id: {'idea':..., 'key':..., 'b':...}})
import sys,re
P={};exec(open(sys.argv[1],encoding='utf8').read())
p='content.js';s=open(p,encoding='utf8').read()
def field_span(s,start,name):
    # find " name:'" after start within this slide; return (i,j) of the whole value incl. concatenations up to ",\n " or ",key"/",b:" etc
    m=re.compile(r"\b"+name+r":").search(s,start)
    return m
for sid,fields in P.items():
    a=s.index("{id:'"+sid+"'")
    b=s.index("\n{id:",a+5) if "\n{id:" in s[a+5:] else len(s)
    seg=s[a:b]
    for name,val in fields.items():
        # value runs from name: to the next top-level field marker in this slide
        m=re.search(r"(\n? ?)\b"+name+r":",seg)
        if not m: raise SystemExit('no field '+name+' in '+sid)
        st=m.end()
        nx=re.search(r",\n? ?(idea|b|after|key|q|o|a|why|miss|whyNot|hint|steps|ex):",seg[st:])
        en=st+nx.start() if nx else seg.rindex('}')
        seg=seg[:st]+val+seg[en:]
    s=s[:a]+seg+s[b:]
open(p,'w',encoding='utf8').write(s)
print('patched',len(P))
