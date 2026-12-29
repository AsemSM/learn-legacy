import json,re
p='design/qbank.js';t=open(p,encoding='utf-8').read()
def sub(a,b,n=1):
    global t
    assert t.count(a)==n,(t.count(a),a[:80]);t=t.replace(a,b)
sub(" function outTag(q,c){"," /* optional: \"qb\".gen = {word, pre, why} tags the questions written by us. It goes by the id prefix, because the public build strips q.from */\n var GENX=QBC.gen||null;\n function genQ(q){return !!GENX&&String(q.id).indexOf(GENX.pre)===0}\n function genTag(q,c){return genQ(q)?'<span class=\"'+c+'\" title=\"'+E(GENX.why||'')+'\">'+E(GENX.word)+'</span>':''}\n function outTag(q,c){")
sub(" function keyHTML(q){if(outQ(q))"," function keyHTML(q){var g=genTag(q,'qb-gen'),k=keyHTML0(q);return g?(k?k.replace('<span class=\"qb-keyg\">','<span class=\"qb-keyg\">'+g):'<span class=\"qb-keyg\">'+g+'</span>'):k}\n function keyHTML0(q){if(outQ(q))")
sub("'</span>'+outTag(q,'qb-out')+(q.imp?","'</span>'+genTag(q,'qb-gen')+outTag(q,'qb-out')+(q.imp?")
sub("outTag(q,'pg-k out')+","(GENX?'<span class=\"pg-tg\">'+genTag(q,'pg-k gen')+outTag(q,'pg-k out')+'</span>':outTag(q,'pg-k out'))+")
sub("out:(OUTX&&OUTX.word)||'Not in scope'}","out:(OUTX&&OUTX.word)||'Not in scope',gen:(GENX&&GENX.word)||'Generated',book:'From the book'}")
sub("if(f==='out')return outQ(q);","if(f==='out')return outQ(q);if(f==='gen')return genQ(q);if(f==='book')return !genQ(q);")
sub("in:nO?c.n-nO:0,out:nO}","in:nO?c.n-nO:0,out:nO,gen:nG,book:nG?c.n-nG:0}")
sub("nO=L.filter(outQ).length,","nO=L.filter(outQ).length,nG=L.filter(genQ).length,")
sub("['todo','wrong','key','marked','in','out'].filter","['todo','wrong','key','marked','in','out','book','gen'].filter")
open(p,'w',encoding='utf-8',newline='').write(t)
p='courses/db321/course.json';s=open(p,encoding='utf-8').read();c=json.loads(s)
a='"out": {' if '"out": {' in s else '"out":{'
assert s.count(a)==1
s=s.replace(a,'"gen": {"word": "Generated", "pre": "X", "why": "Written for this deck. It is not from the book."},\n  '+a)
m=c['qb']['mockLine'];assert s.count(m)==1;s=s.replace(m,m+' All of its questions are generated, none is from the book.')
json.loads(s);open(p,'w',encoding='utf-8',newline='').write(s)
