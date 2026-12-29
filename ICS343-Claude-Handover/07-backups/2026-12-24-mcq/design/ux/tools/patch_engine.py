# Applies the identical Learn|Practice engine edits to every template given. Idempotent guard: skips if already patched.
import sys
TUT_OLD_START='<button class="pill tutor" id="tutorBtn" aria-label="Open the AI tutor">'
for f in sys.argv[1:]:
    s=open(f).read()
    if 'id="modeSw"' in s: print('already',f);continue
    def R(a,b):
        global s
        assert s.count(a)==1,(f,a[:60],s.count(a));s=s.replace(a,b)
    # 1 top bar: Learn | Practice switch (equal rank), quiet icon tutor
    a=s.index(TUT_OLD_START);e=s.index('Tutor</button>',a)+len('Tutor</button>')
    tut=s[a:e]
    svg=tut[tut.index('<svg'):tut.index('</svg>')+6]
    s=s[:a]+('<div class="mode-sw" id="modeSw" role="group" aria-label="Learn or practice" hidden><button type="button" id="learnBtn" aria-pressed="true">Learn</button>'
      '<button type="button" id="qbBtn" aria-pressed="false" aria-label="Practice: the book\'s questions">Practice<span class="n" id="qbN"></span></button></div>\n  '
      '<button class="pill tutor" id="tutorBtn" aria-label="Open the AI tutor" title="AI tutor">'+svg+'<span class="wide">Tutor</span></button>')+s[e:]
    # 2 outline + rail know their section, so Practice can jump to it
    R('''<button class="sec-h" data-go="'+idx[0]+'"''','''<button class="sec-h" data-sec="'+si+'" data-go="'+idx[0]+'"''')
    R('''h+='<button class="r-sec'+(si===cur?' cur':'')+st+'" data-go=''','''h+='<button class="r-sec'+(si===cur?' cur':'')+st+'" data-sec="'+si+'" data-go=''')
    # 3 the practice slide in the outline shows its own progress
    R('''h+='<button class="item" data-go="'+k+'" aria-current="'+(k===i)+'">''','''var qp=s.qset&&typeof QBK!=='undefined'&&QBK&&QBK.frac?QBK.frac(s.qset):'';h+='<button class="item'+(s.qset?' prac':'')+'" data-go="'+k+'" aria-current="'+(k===i)+'">''')
    R('''+(s.q?(c==='ok'?''','''+(qp?qp:s.q?(c==='ok'?''')
    # 4 mark for review: icon only, label kept for screen readers and tooltip
    R('''function markBtn(){return '<button class="pill" id="markBtn" aria-pressed="'+!!marked[i]+'">''','''function markBtn(){return '<button class="pill mark-ic" id="markBtn" aria-pressed="'+!!marked[i]+'" title="'+(marked[i]?'Marked for review':'Mark for review')+'">''')
    R('''+(marked[i]?'Marked':'Mark for review')+'</button>'}''','''+'<span class="sr">'+(marked[i]?'Marked':'Mark for review')+'</span></button>'}''')
    # 5 tutor in context: Ask why after a quick-check answer
    R('''<div class="ctl"><button id="cont" class="go">Continue →</button>'+markBtn()+'</div>''','''<div class="ctl"><button id="cont" class="go">Continue →</button>'+($('tutorBtn')?'<button id="askWhy" class="ghost" type="button">Ask the tutor why</button>':'')+markBtn()+'</div>''')
    R('''  if($('cont'))$('cont').onclick=function(){go(i+1)};''','''  if($('cont'))$('cont').onclick=function(){go(i+1)};
  if($('askWhy'))$('askWhy').onclick=function(){$('tutorBtn').click();var t=$('tAsk');if(t){t.value=ans===s.a?'Why is '+L[s.a]+' right, and what would make the others right?':'Why is it '+L[s.a]+' and not '+L[ans]+'?';t.focus()}};''')
    # 6 moving to a slide always means Learn
    R('''function go(k){if(k<0||k>=S.length)return;''','''function go(k){if(k<0||k>=S.length)return;if(typeof QBK!=='undefined'&&QBK&&QBK.isOpen&&QBK.isOpen())QBK.close(true);''')
    open(f,'w').write(s);print('patched',f)
