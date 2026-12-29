f='design/qbank.js';t=open(f,encoding='utf-8',newline='').read()
def r(a,b):
    global t
    assert t.count(a)==1,(t.count(a),a[:80]);t=t.replace(a,b)
r(" function outTag(q,c){"," /* optional: \"qb\".pick = {ids, word, why}: a short set that covers every concept, with its own tag, filter and Start button */\n var PICKX=QBC.pick||null,PICKS={};if(PICKX)(PICKX.ids||[]).forEach(function(i){PICKS[i]=1});\n function pickQ(q){return !!PICKS[q.id]}\n function pickTag(q,c){return pickQ(q)?'<span class=\"'+c+'\" title=\"'+E(PICKX.why||'')+'\">'+E(PICKX.word)+'</span>':''}\n function outTag(q,c){")
r("function keyHTML(q){var g=genTag(q,'qb-gen'),","function keyHTML(q){var g=pickTag(q,'qb-pick')+genTag(q,'qb-gen'),")
r("book:'From the book'};","book:'From the book',pick:(PICKX&&PICKX.word)||'Short set'};")
r("'</span>'+genTag(q,'qb-gen')+outTag(q,'qb-out')+(q.imp","'</span>'+pickTag(q,'qb-pick')+genTag(q,'qb-gen')+outTag(q,'qb-out')+(q.imp")
r("if(f==='book')return !genQ(q);","if(f==='book')return !genQ(q);if(f==='pick')return pickQ(q);")
r("(GENX?'<span class=\"pg-tg\">'+genTag","(GENX||PICKX?'<span class=\"pg-tg\">'+pickTag(q,'pg-k pick')+genTag")
r("book:nG?c.n-nG:0};","book:nG?c.n-nG:0,pick:L.filter(pickQ).length};")
r("['todo','wrong','key','marked','in','out','book','gen'].filter","['pick','todo','wrong','key','marked','in','out','book','gen'].filter")
r("'<button type=\"button\" data-pf=\"'+f+'\" aria-pressed","'<button type=\"button\" data-pf=\"'+f+'\"'+(f==='pick'?' class=\"pg-fpick\"':'')+' aria-pressed")
r("  L.forEach(function(q){if(!by[q.sec])","  if(filt==='pick'&&!pgQ.trim()){var pt=tally(L);h+='<div class=\"pg-pick\"><div><p>'+E(PICKX.why||'')+'</p>'+pgProg(pt)+'</div>'+pgGo(L,'Start').replace(' data-cont=\"1\"','')+'</div>'}\n  L.forEach(function(q){if(!by[q.sec])")
open(f,'w',encoding='utf-8',newline='').write(t)
f='courses/db321/course.css';t=open(f,encoding='utf-8',newline='').read()
t+='''
/* 27. The short set: a filled tag, the first filter, and a line with Start above its list */
.pg-k.pick,.qb-pick{flex:none;display:inline-block;font:600 13px/1 var(--f-ui);padding:5px 9px;border-radius:5px;background:var(--text);color:var(--bg);white-space:nowrap}
.pg-fs button.pg-fpick{font-weight:700}
.pg-pick{display:flex;align-items:center;justify-content:space-between;gap:16px 24px;flex-wrap:wrap;margin:0 0 22px}.pg-pick>div{flex:1 1 260px;min-width:0}.pg-pick p{margin:0 0 8px}
@media (max-width:640px){.pg-k.pick{font-size:12px;padding:4px 7px}#qbank .qb-meta:has(.qb-pick),html.lay-wide .qp .qb-item .qb-meta:has(.qb-pick){flex-wrap:wrap;row-gap:10px}html.lay-wide .qp .qb-item .qb-meta>.qb-keyg:has(.qb-pick){order:9;flex:1 0 100%}}
'''
open(f,'w',encoding='utf-8',newline='').write(t)
