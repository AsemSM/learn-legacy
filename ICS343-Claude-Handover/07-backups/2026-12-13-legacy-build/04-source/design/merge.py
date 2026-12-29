import sys,os
tpl,d,out=sys.argv[1:4]
s=open(tpl).read()
a=s.find('/* ===================== LESSON CONTENT');k=s.find('function stepPlayer(host,steps)')
assert 0<a<k
parts=[open(f'{d}/content.js').read(),open(f'{d}/widgets.js').read(),open(f'{d}/widgets2.js').read()]
if os.path.exists(f'{d}/widgets3.js'): parts.append(open(f'{d}/widgets3.js').read())
if os.path.exists(f'{d}/questions.js'):
    parts.append(open(f'{d}/questions.js').read()); parts.append(open('/home/claude/design/qbank.js').read())
s=s[:a]+'\n'.join(parts)+'\n'+s[k:]
s=s.replace('/*@@TUTOR2@@*/',open('/home/claude/design/tutor2.js').read())
open(out,'w').write(s)
