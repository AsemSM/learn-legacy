#!/bin/bash
# bash courses/net343/_tools/ship.sh ch7,ch8,...   build the named chapters, run the ship tests and the leak scan; publish only if it ends with SHIP OK
export PYTHONIOENCODING=utf-8; O=_build/net343/index.html
python -P tools/build.py net343 --only $1 --out $O 2>&1 | grep "warning\|FAIL\|built" | cut -c1-220
(python -P tests/test_course.py net343 --no-build > _build/ship-course.txt 2>&1) & (python -P tests/test_layout.py net343 > _build/ship-layout.txt 2>&1) & wait
grep -h ERRORS _build/ship-course.txt _build/ship-layout.txt | cut -c1-1500
L=$(python -P - <<'P'
import re
t=open('_build/net343/index.html',encoding='utf-8').read(); bad=[]
for n,p in {'em dash':'\u2014','name':r'\b(As[ei]+m|Asems|Alaqsam)\b','id':r'\b(20[12]\d{6}|g20\d{7})\b','path':r'C:\\\\|/Users/|_src\b|OneDrive','mail':r'[\w.]+@(gmail|kfupm)','prof':r'\b(El-?Alfy|Mohair|Raharja)\b','slide word':r'\bslide \d+ of the (deck|lecture)|\bon the slides\b|\blecture \d'}.items():
    for m in list(re.finditer(p,t,re.I if n!='name' else 0))[:6]: bad.append(n+': '+t[max(0,m.start()-60):m.end()+50].replace('\n',' '))
print('\n'.join(bad))
P
)
echo "LEAK SCAN:"; echo "$L"; [ "$(grep -hc 'ERRORS \[\]' _build/ship-course.txt)" = 1 ] && [ "$(grep -hc 'ERRORS \[\]' _build/ship-layout.txt)" = 1 ] && echo "SHIP OK (read the leak lines)"
