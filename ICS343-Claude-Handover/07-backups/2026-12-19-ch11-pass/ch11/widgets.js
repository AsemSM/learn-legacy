/* SWE 326 Chapter 11: models and hooks. Most figures are test-logic figures opened on the slides' predicates; the
   one-offs here are the a ∨ b row picker (PC vs CC), the XOR reference (deck s24 plus the identities used), the
   subsumption graph (deck s22 redrawn, click to light what a criterion subsumes), a predicate select feeding one XOR
   stepper (deck s27), and the whole-procedure step player on a ∧ (b ∨ c). */
var ch11_TL=K.use('test-logic');
if(!document.getElementById('ch11-css')){var ch11_st=document.createElement('style');ch11_st.id='ch11-css';ch11_st.textContent=[
'.ch11-tab{font-size:14px;line-height:1.4;margin:0 0 12px}',
'.ch11-tab td,.ch11-tab th{padding:4px 8px;vertical-align:top}',
'.ch11-tab code{font-size:12.5px}',
'.ch11-ops td:first-child{font-size:17px;text-align:center;width:3em}',
'.ch11-acc td{text-align:center}.ch11-acc td:first-child{text-align:left}',
'.ch11-cap{font-size:13px;margin:-4px 0 12px}',
'.ch11-def{border-left:3px solid var(--fk-a,#2f6fb0);padding:4px 0 4px 12px;margin:10px 0}',
'.ch11-eq{text-align:center;font-size:17px;margin:10px 0}',
'.ch11-ol{margin:6px 0 8px 1.2em;padding:0}.ch11-ol li{margin:3px 0}',
'.ch11-st{margin:0 0 8px;font-size:15px;line-height:1.5}',
/* row picker */
'.ch11-pick{display:flex;flex-wrap:wrap;gap:14px 26px;justify-content:center;align-items:flex-start}',
'.ch11-pt{border-collapse:collapse;font:15px var(--f-mono,monospace)}',
'.ch11-pt th,.ch11-pt td{padding:3px 10px;text-align:center;border-bottom:1px solid var(--fk-hair,#ddd)}',
'.ch11-rows button{min-height:44px;padding:0 12px;font:600 14.5px var(--f-sans,inherit);border:1.5px solid var(--fk-hair,#bbb);border-radius:6px;background:var(--fk-paper,#fff);color:var(--fk-ink,#222);cursor:pointer}',
'.ch11-rows button[aria-pressed=true]{background:var(--fk-ink,#222);color:var(--fk-paper,#fff);border-color:var(--fk-ink,#222)}',
'.ch11-pt tr.on td{background:var(--fk-mark,#fbe6c8)}',
'.ch11-req{font-size:14.5px;line-height:1.5;min-width:220px}',
'.ch11-req h4{font-size:14.5px;margin:0 0 2px}.ch11-req p{margin:0 0 10px}',
'.ch11-ok{color:var(--fk-ok,#2b7149);font-weight:600}.ch11-no{color:var(--fk-hit,#c0391f);font-weight:600}',
/* xor reference */
'.ch11-xref{display:flex;flex-wrap:wrap;gap:12px 26px;justify-content:center;align-items:flex-start}',
'.ch11-xt{border-collapse:collapse;font:15px var(--f-mono,monospace)}',
'.ch11-xt th,.ch11-xt td{padding:3px 12px;text-align:center;border-bottom:1px solid var(--fk-hair,#ddd)}',
'.ch11-laws{font-size:14.5px;line-height:1.65;margin:0;padding:0;list-style:none}',
'.ch11-laws b{font-weight:600}',
/* stepper select */
'.ch11-bar{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;justify-content:center;margin:0 0 8px}',
'.ch11-bar select{min-height:44px;font-size:15px;max-width:100%}',
/* subsumption graph */
'.ch11-subs svg{display:block;width:100%;max-width:460px;margin:0 auto}',
'.ch11-subs .bx rect{fill:var(--fk-paper,#fff);stroke:var(--fk-ink,#222);stroke-width:1.6}',
'.ch11-subs .bx text{font-size:19px;font-weight:700;fill:var(--fk-ink,#222)}',
'.ch11-subs .bx{cursor:pointer}.ch11-subs .bx:focus{outline:none}.ch11-subs .bx:focus rect{stroke-width:3}',
'.ch11-subs .bx.on rect{fill:var(--fk-a-fill,#dbe8f6);stroke:var(--fk-a,#2f6fb0)}',
'.ch11-subs .bx.sel rect{fill:var(--fk-a,#2f6fb0)}.ch11-subs .bx.sel text{fill:var(--fk-paper,#fff)}',
'.ch11-subs path.ed{stroke:var(--fk-ink2,#666);stroke-width:1.6;fill:none}',
'.ch11-subs path.ed.on{stroke:var(--fk-a,#2f6fb0);stroke-width:2.6}',
'.ch11-subs .ch11-slg{font-size:13.5px;line-height:1.5;margin:8px 0 0;columns:2;column-gap:20px}',
'.ch11-subs .ch11-slg span{display:block}',
'.ch11-subs .ch11-snote{font-size:14.5px;text-align:center;margin:8px 0 0;min-height:2.6em}',
/* procedure table */
'.ch11-pt2{border-collapse:collapse;font:14px var(--f-mono,monospace);margin:0 auto 8px}',
'.ch11-pt2 th,.ch11-pt2 td{padding:2px 8px;text-align:center;border-bottom:1px solid var(--fk-hair,#ddd)}',
'.ch11-pt2 th.s,.ch11-pt2 td.s{border-left:1.5px solid var(--fk-ink2,#888)}',
'.ch11-pt2 .sub{font-size:.72em;vertical-align:-.3em;line-height:0}',
'@media (max-width:520px){.ch11-tab{font-size:13.5px}.ch11-pt2{font-size:13px}.ch11-pt2 th,.ch11-pt2 td{padding:2px 5px}.ch11-subs .ch11-slg{columns:1}}'
].join('\n');document.head.appendChild(ch11_st)}

function ch11_TF(b){return b?'T':'F'}

/* ---------- a ∨ b row picker: which PC and CC requirements does a set of rows meet? ---------- */
function ch11_pick(){
  var host=document.getElementById('ch11-pick'),P='a ∨ b',t=ch11_TL.table(P),sel=[2,3];
  FIGK.figure(host,{html:'<div class="ch11-bar"><span>Test set</span><span class="sm ch11-rows" role="group">'+t.rows.map(function(r){return '<button type="button" data-n="'+r.n+'" aria-pressed="false">Row '+r.n+'</button>'}).join('')+'</span></div><div class="ch11-pick"><div><p class="ch11-st" style="text-align:center">p = a ∨ b</p><table class="ch11-pt"><thead><tr><th>Row</th><th>a</th><th>b</th><th>p</th></tr></thead><tbody></tbody></table></div><div class="ch11-req" aria-live="polite"></div></div>',
    caption:'Press a row to put that test in the set or take it out. The set opens as {2, 3}.'});
  var tb=host.querySelector('tbody'),req=host.querySelector('.ch11-req'),grp=host.querySelector('.ch11-rows');
  function line(tr){return '<span class="'+(tr.ok?'ch11-ok':'ch11-no')+'">'+(tr.ok?'✓':'✗')+'</span> '+tr.text+(tr.ok?' (row '+tr.by[0]+')':'')}
  function draw(){
    [].forEach.call(grp.querySelectorAll('button'),function(b){b.setAttribute('aria-pressed',String(sel.indexOf(+b.getAttribute('data-n'))>=0))});
    tb.innerHTML=t.rows.map(function(r){var on=sel.indexOf(r.n)>=0;return '<tr'+(on?' class="on"':'')+'><td>'+r.n+'</td><td>'+ch11_TF(r.v.a)+'</td><td>'+ch11_TF(r.v.b)+'</td><td>'+ch11_TF(r.p)+'</td></tr>'}).join('');
    var c=ch11_TL.criteria(P,sel.slice().sort(),['PC','CC']);
    var s=sel.slice().sort();
    req.innerHTML='<p><b>Test set {'+s.join(', ')+'}</b></p><h4>Predicate coverage: <span class="'+(c.PC.ok?'ch11-ok">met':'ch11-no">not met')+'</span></h4><p>'+c.PC.trs.map(line).join('<br>')+'</p>'+
      '<h4>Clause coverage: <span class="'+(c.CC.ok?'ch11-ok">met':'ch11-no">not met')+'</span></h4><p>'+c.CC.trs.map(line).join('<br>')+'</p>';
  }
  grp.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var n=+b.getAttribute('data-n'),k=sel.indexOf(n);if(k>=0)sel.splice(k,1);else sel.push(n);draw()});
  draw();
}

/* ---------- XOR reference: the deck's xor table plus the identities the derivations use ---------- */
function ch11_xref(){
  var host=document.getElementById('ch11-xref');
  var rows=[[0,0],[0,1],[1,0],[1,1]].map(function(r){return '<tr><td>'+ch11_TF(r[0])+'</td><td>'+ch11_TF(r[1])+'</td><td><b>'+ch11_TF(r[0]!==r[1])+'</b></td></tr>'}).join('');
  FIGK.figure(host,{html:'<div class="ch11-xref"><table class="ch11-xt"><thead><tr><th>x</th><th>y</th><th>x ⊕ y</th></tr></thead><tbody>'+rows+'</tbody></table>'+
    '<ul class="ch11-laws"><li><b>false ⊕ x = x</b> &nbsp; <b>true ⊕ x = ¬x</b></li><li><b>x ⊕ x = false</b> &nbsp; <b>x ⊕ ¬x = true</b></li>'+
    '<li>x ⊕ y = (x ∧ ¬y) ∨ (¬x ∧ y)</li><li>true ∧ x = x &nbsp; false ∧ x = false</li><li>true ∨ x = true &nbsp; false ∨ x = x</li>'+
    '<li>¬(x ∧ y) = ¬x ∨ ¬y &nbsp; ¬(x ∨ y) = ¬x ∧ ¬y</li></ul></div>',
    caption:'Exclusive or: x or y is true, but not both. The XOR identities (bold) and the and, or and De Morgan laws do almost every simplification in this section.'});
}

/* ---------- subsumption graph (deck s22 redrawn): click a criterion to light what it subsumes ---------- */
var ch11_SUBS={nodes:{CoC:[290,8],RACC:[200,76],CACC:[110,144],GACC:[20,212],CC:[110,282],PC:[300,282]},
  edges:[['CoC','RACC'],['RACC','CACC'],['CACC','GACC'],['GACC','CC'],['CACC','PC']],
  names:{CoC:'Combinatorial Coverage',RACC:'Restricted Active Clause Coverage',CACC:'Correlated Active Clause Coverage',GACC:'General Active Clause Coverage',CC:'Clause Coverage',PC:'Predicate Coverage'}};
function ch11_subs(){
  var host=document.getElementById('ch11-subs'),G=ch11_SUBS,W=130,H=44,NS='http://www.w3.org/2000/svg';
  var svg='<svg viewBox="0 0 450 332" style="width:100%;max-width:360px;height:auto" role="img" aria-label="Subsumption among the logic coverage criteria"><defs><marker id="ch11-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--fk-ink2,#666)"/></marker></defs>';
  G.edges.forEach(function(e,i){var a=G.nodes[e[0]],b=G.nodes[e[1]],x1=a[0]+W/2,y1=a[1]+H,x2=b[0]+W/2,y2=b[1];
    if(e[1]==='PC'){x1=a[0]+W-20;x2=b[0]+W/2}
    svg+='<path class="ed" data-e="'+i+'" d="M'+x1+' '+y1+'L'+x2+' '+(y2-2)+'" marker-end="url(#ch11-ah)"/>'});
  Object.keys(G.nodes).forEach(function(k){var p=G.nodes[k];
    svg+='<g class="bx" data-k="'+k+'" tabindex="0" role="button" aria-label="'+G.names[k]+'"><rect x="'+p[0]+'" y="'+p[1]+'" width="'+W+'" height="'+H+'" rx="4"/><text x="'+(p[0]+W/2)+'" y="'+(p[1]+H/2+6.5)+'" text-anchor="middle">'+k+'</text></g>'});
  svg+='</svg>';
  FIGK.figure(host,{html:'<div class="ch11-subs">'+svg+'<p class="ch11-snote" aria-live="polite"></p><div class="ch11-slg">'+Object.keys(G.names).map(function(k){return '<span><b>'+k+'</b>: '+G.names[k]+'</span>'}).join('')+'</div></div>',
    caption:'An arrow from one criterion to another means it subsumes it. CACC is lit with everything it subsumes; click any box to light its own.'});
  var root=host.querySelector('.ch11-subs'),nt=root.querySelector('.ch11-snote'),cur='CACC';
  function reach(k){var out=[k],i=0;while(i<out.length){var x=out[i++];G.edges.forEach(function(e){if(e[0]===x&&out.indexOf(e[1])<0)out.push(e[1])})}return out}
  function draw(){var r=cur?reach(cur):[];
    [].forEach.call(root.querySelectorAll('.bx'),function(g){var k=g.getAttribute('data-k');g.setAttribute('class','bx'+(k===cur?' sel':r.indexOf(k)>=0?' on':''));g.setAttribute('aria-pressed',String(k===cur))});
    [].forEach.call(root.querySelectorAll('path.ed'),function(p){var e=G.edges[+p.getAttribute('data-e')];p.setAttribute('class','ed'+(cur&&r.indexOf(e[0])>=0&&r.indexOf(e[1])>=0?' on':''))});
    if(!cur){nt.innerHTML='No criterion lit: the arrows alone.';return}
    var sub=r.slice(1);nt.innerHTML=sub.length?'A test set that satisfies <b>'+cur+'</b> also satisfies '+sub.map(function(x){return '<b>'+x+'</b>'}).join(', ').replace(/, ([^,]*)$/,' and $1')+'.':
      '<b>'+cur+'</b> subsumes none of the others.'}
  function pick(g){var k=g.getAttribute('data-k');cur=cur===k?null:k;draw()}
  root.addEventListener('click',function(e){var g=e.target.closest('.bx');if(g)pick(g)});
  root.addEventListener('keydown',function(e){var g=e.target.closest('.bx');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();pick(g)}});
  draw();
}

/* ---------- one XOR stepper fed by a select of the deck's s27 examples (and its a ↔ b question) ---------- */
var ch11_XEX=[{P:'a ∨ b',c:'a',label:'p = a ∨ b, clause a'},{P:'a ∧ b',c:'a',label:'p = a ∧ b, clause a'},
  {P:'a ∨ (b ∧ c)',c:'a',label:'p = a ∨ (b ∧ c), clause a'},{P:'a ↔ b',c:'a',label:'p = a ↔ b, clause a'}];
function ch11_xpick(){
  var host=document.getElementById('ch11-xpick');
  host.innerHTML='<div class="ch11-bar"><label for="ch11-xsel">Predicate</label><select id="ch11-xsel">'+ch11_XEX.map(function(x,i){return '<option value="'+i+'">'+x.label+'</option>'}).join('')+'</select></div><div id="ch11-xin"></div>';
  function show(i){var x=ch11_XEX[i];ch11_TL.xorStepper('ch11-xin',{P:x.P,c:x.c,caption:'Back and Next walk the derivation one line at a time; the law used on each line is named beside it.'})}
  host.querySelector('select').addEventListener('change',function(){show(+this.value)});
  show(0);
}

/* ---------- the whole procedure: truth table of a ∧ (b ∨ c) with p_a, p_b, p_c columns ---------- */
function ch11_procTable(){
  var t=ch11_TL.table('a ∧ (b ∨ c)'),cl=['a','b','c'];
  return '<table class="ch11-pt2"><thead><tr><th></th><th>a</th><th>b</th><th>c</th><th class="s">p</th>'+cl.map(function(c){return '<th class="s">p<span class="sub">'+c+'</span></th>'}).join('')+'</tr></thead><tbody>'+
    t.rows.map(function(r){return '<tr><td>'+r.n+'</td>'+cl.map(function(c){return '<td>'+ch11_TF(r.v[c])+'</td>'}).join('')+'<td class="s">'+ch11_TF(r.p)+'</td>'+cl.map(function(c){return '<td class="s">'+(r.det[c]?'T':'')+'</td>'}).join('')+'</tr>'}).join('')+'</tbody></table>';
}

var ch11_P8T='((a < b) ∨ D) ∧ (m >= n*o)';
Object.assign(AFTER,{
  ch11_pick:function(){ch11_pick()},
  ch11_coc:function(){ch11_TL.truthTable('ch11-coc',{P:ch11_P8T,choose:false,pc:false,caption:'Every combination of the three clauses: eight rows, so eight CoC test requirements.'})},
  ch11_flip8:function(){ch11_TL.flip('ch11-flip8',{P:ch11_P8T,major:'a < b',minors:{'D':true,'m >= n*o':true},caption:'The first clause coverage test has every clause true. Flip the minor clauses to find where a &lt; b decides p.'})},
  ch11_flip:function(){ch11_TL.flip('ch11-flip',{P:'a ∨ (b ∧ c)',major:'a',minors:{b:false,c:true},caption:'Major clause a. Set the minor clauses b and c; the two cards show p for a = true and a = false.'})},
  ch11_amb:function(){ch11_TL.comparator('ch11-amb',{P:'a ∨ (b ∧ c)',major:'a',rows:[3,8],caption:'a = true, b = false, c = true (row 3) against a = false, b = false, c = false (row 8). Choose other rows to compare.'})},
  ch11_gacc:function(){ch11_TL.comparator('ch11-gacc',{P:'a ↔ b',major:'a',rows:[1,4],caption:'TT and FF: a flips and decides p in both, but p is true in both, so the pair meets GACC only.'})},
  ch11_cacc:function(){ch11_TL.truthTable('ch11-cacc',{P:'a ∧ (b ∨ c)',major:'a',caption:'The p<sub>a</sub> column marks the rows where a determines p. Choose b or c to see theirs.'})},
  ch11_racc:function(){ch11_TL.comparator('ch11-racc',{P:'a ∧ (b ∨ c)',major:'a',rows:[2,6],caption:'Matching rows differ only in a. Choose row 7 instead of row 6 to see a pair that is CACC but not RACC.'})},
  ch11_pm:function(){ch11_TL.pairMatrix('ch11-pm',{P:'a ∧ (b ∨ c)',major:'a',alt:{P:'a ↔ (b ∧ c)',major:'a'},caption:'The first predicate is the running example; the second is our own, chosen to separate GACC, CACC and RACC.'})},
  ch11_valve:function(){ch11_TL.truthTable('ch11-valve',{P:'a ∧ (b ∨ c)',major:'a',infeasible:[1,2,5,7,8],constraint:'¬a ↔ b and ¬(b ∧ c)',caption:'Struck rows break a constraint. Of the rows where a determines p, only 3 (a true) and 6 (a false) can happen.'})},
  ch11_inf:function(){ch11_TL.truthTable('ch11-inf',{P:'((a > b) ∧ (b > c)) ∨ (c > a)',choose:true,infeasible:[1],note:'Row 1 would need a &gt; b &gt; c &gt; a, which no numbers allow.',caption:'Row 1 is struck as infeasible. Choose a clause to see where it determines p.'})},
  ch11_subs:function(){ch11_subs()},
  ch11_xref:function(){ch11_xref()},
  ch11_xpick:function(){ch11_xpick()},
  ch11_xsub:function(){ch11_TL.xorStepper('ch11-xsub',{P:'(a ∧ b) ∨ (a ∧ ¬b)',c:'b',choose:true,caption:'Opens on p<sub>b</sub>; choose a for p<sub>a</sub>.'})},
  ch11_xext:function(){ch11_TL.xorStepper('ch11-xext',{P:'a ∧ (b ∨ c)',c:'b',choose:true,caption:'Opens on p<sub>b</sub>, the derivation that needs the expansion of ⊕. Choose a or c for the others.'})},
  ch11_tab:function(){ch11_TL.truthTable('ch11-tab',{P:'a ∧ (b ∨ c)',major:'a',caption:'Choose a major clause; its p<sub>c</sub> column is T in the rows where it determines p.'})},
  ch11_steps:function(){stepPlayer(document.getElementById('ch11-steps'),ch11_STEPS)}
});
