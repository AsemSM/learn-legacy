# usage: build3.sh            -> full deck ../ch3/ics343-ch3-datalink.html
#        build3.sh N          -> test deck with only module N: /tmp/ch3-mN.html
set -e
cd /home/claude/ch3
if [ -n "$1" ]; then mods="$1"; out=/tmp/ch3-m$1.html; d=/tmp/ch3b-$1; else mods="0 1 2 3 4 5 6"; out=/home/claude/ch3/ics343-ch3-datalink.html; d=/tmp/ch3b-full; fi
mkdir -p $d; cp widgets.js widgets2.js questions.js $d/
{ cat head.js; for k in $mods; do [ -f parts/m$k.js ] && cat parts/m$k.js; done
  if [ -n "$1" ]; then echo "S.unshift({s:0,t:'Test',h:'Module $1 test deck',hero:true,idea:'<p>test</p>'});S.push({s:6,t:'Finish',finish:true});"; else cat tail.js 2>/dev/null || true; fi; } > $d/content.js
cd /home/claude/design
python3 merge.py ../ch3/ch3.tpl.html $d /tmp/ch3m-$$.html && python3 build.py /tmp/ch3m-$$.html $out
echo built $out
