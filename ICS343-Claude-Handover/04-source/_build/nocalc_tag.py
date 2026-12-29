import json,re
p='design/qbank.js';t=open(p,encoding='utf-8').read()
def r(a,b,n=1):
    global t
    assert t.count(a)==n,(t.count(a),a[:80]); t=t.replace(a,b)
r(" function itemWord(q){"," /* questions the exam will not ask (course.json qb.out = {ids, word, why}): they stay in their lists with a tag, and Continue, Next and mixed sets pass over them */\n var OUTX=QBC.out||null,OUTS={};if(OUTX)(OUTX.ids||[]).forEach(function(i){OUTS[i]=1});\n function outQ(q){return !!OUTS[q.id]}\n function inQ(q){return !OUTS[q.id]}\n function outTag(q,c){return outQ(q)?'<span class=\"'+c+'\" title=\"'+E(OUTX.why||'')+'\">'+E(OUTX.word||'Not in scope')+'</span>':''}\n function firstOpen(l){function un(q){return !status(q)}function bad(q){return isBad(status(q))}return l.filter(function(q){return inQ(q)&&un(q)})[0]||l.filter(function(q){return inQ(q)&&bad(q)})[0]||l.filter(un)[0]||l.filter(bad)[0]}\n function itemWord(q){")
r(" function keyHTML(q){if(q.exam)"," function keyHTML(q){if(outQ(q))return '<span class=\"qb-keyg\">'+outTag(q,'qb-out')+(OUTX.why?'<span class=\"qb-kwhy\">'+E(OUTX.why)+'</span>':'')+'</span>';if(q.exam)")
r("key:'Key'};","key:'Key',in:'In scope',out:(OUTX&&OUTX.word)||'Not in scope'};")
r("if(f==='key')return !!q.imp;return true}","if(f==='key')return !!q.imp;if(f==='in')return inQ(q);if(f==='out')return outQ(q);return true}")
r("'<span class=\"qp-id\">'+E(label(q))+'</span>'+(q.imp?","'<span class=\"qp-id\">'+E(label(q))+'</span>'+outTag(q,'qb-out')+(q.imp?")
r("+pgTell(q)+'</span>'+(q.imp?'<span class=\"pg-k\">","+pgTell(q)+'</span>'+outTag(q,'pg-k out')+(q.imp?'<span class=\"pg-k\">")
r("if(q.id!==id&&test(status(q)))return q}return null}","if(q.id!==id&&inQ(q)&&test(status(q)))return q}return null}")
r("L.filter(function(q){return !status(q)})[0];if(q)return {q:q};","L.filter(function(q){return inQ(q)&&!status(q)})[0];if(q)return {q:q};")
r("  q=L.filter(function(q){return isBad(status(q))})[0];return q?","  q=L.filter(function(q){return inQ(q)&&isBad(status(q))})[0];return q?")
r("return r&&r.du&&n>=r.du}).sort","return inQ(q)&&r&&r.du&&n>=r.du}).sort")
r("var l=secList(si).filter(ok),","var l=secList(si).filter(inQ).filter(ok),")
r("var pool=o?mxPool(o):POOL(),N=","var pool=o?mxPool(o):POOL().filter(inQ),N=")
r("function mxOk(o){return function(q){return o.src===''||(","function mxOk(o){return function(q){return inQ(q)&&(o.src===''||(")
r("o.src==='key'?!!q.imp:q.from===o.src)}}","o.src==='key'?!!q.imp:q.from===o.src))}}")
r("nx=list.filter(function(q){return !status(q)})[0]||list.filter(function(q){return isBad(status(q))})[0]||list[0];","nx=firstOpen(list)||list[0];")
r("var nx=list.filter(function(q){return !status(q)})[0]||list.filter(function(q){return isBad(status(q))})[0];if(!nx)return '';","var nx=firstOpen(list);if(!nx)return '';")
r("nx=list.filter(function(q){return !status(q)})[0]||list.filter(function(q){return isBad(status(q))})[0],nt=","nx=firstOpen(list),nt=")
r("var c=tally(pgPool()),n={todo:c.n-c.d,wrong:c.bad,marked:c.mk,key:c.key};","var L=pgPool(),c=tally(L),nO=L.filter(outQ).length,n={todo:c.n-c.d,wrong:c.bad,marked:c.mk,key:c.key,in:nO?c.n-nO:0,out:nO};")
r("   ['todo','wrong','key','marked'].filter","   ['todo','wrong','key','marked','in','out'].filter")
open(p,'w',encoding='utf-8',newline='').write(t)
p='design/tutor2.js';t=open(p,encoding='utf-8').read()
r("tSecName(q.sec)+')\\n'+(q.orig?'ORIGINAL","tSecName(q.sec)+')\\n'+(typeof COURSE!=='undefined'&&COURSE&&COURSE.qb&&COURSE.qb.out&&(COURSE.qb.out.ids||[]).indexOf(q.id)>=0?'TAGGED FOR THE STUDENT AS: '+COURSE.qb.out.word+'. '+COURSE.qb.out.why+'\\n':'')+(q.orig?'ORIGINAL")
open(p,'w',encoding='utf-8',newline='').write(t)
ids=['B8-1-3-1','B8-1-6-1','B8-1-8-1','B8-1-8-2','B8-2-6-1','B8-2-6-2','B8-2-6-3','B8-3-2-3','B8-3-6-1','B8-3-6-2','B8-4-3-1','B8-4-3-2','B8-4-3-3']
ids+=['X8A-%d'%i for i in (1,2,4,6,7,9,10,11,16,18,19,20,21,23,26,28,32,33,34,36,44,45,46,47)]+['X8B-%d'%i for i in (1,2,3,4,5,6,8,9,11,22,33,43,44,45,46)]+['X6-27','X6-40','X7-36','X9B-15','X9B-17']
p='courses/db321/course.json';t=open(p,encoding='utf-8').read()
r('"hideSkipped": true,','"out": {"word": "Not in scope", "why": "A calculation question. The exam has none.", "ids": '+json.dumps(ids)+'}, "hideSkipped": true,')
json.loads(t);open(p,'w',encoding='utf-8',newline='').write(t);print(len(ids))
p='systems/db-store/fig-storage.js';t=open(p,encoding='utf-8').read()
r("P(num(o.blockBytes)+' ÷ '+num(r)+' gives <b>'+pl(f.rows,'whole row')+'</b>.","P('A block of '+num(o.blockBytes)+' bytes has room for <b>'+pl(f.rows,'whole row')+'</b> of '+num(r)+' bytes.")
open(p,'w',encoding='utf-8',newline='').write(t)
open('courses/db321/course.css','a',encoding='utf-8',newline='').write("""
/* 26. Questions the exam will not ask: a quiet outlined tag, and the row steps back a little without losing contrast */
.pg-k.out,.qb-out{flex:none;display:inline-block;font:600 13px/1 var(--f-ui);padding:4px 8px;border-radius:5px;background:none;border:1px dashed var(--line-ctl);color:var(--muted);white-space:nowrap}
@media (max-width:640px){.pg-k.out{font-size:12px;padding:3px 6px}}
""")
