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
'.ch11-wk th.s,.ch11-wk td.s{border-left:1.5px solid var(--fk-ink2,#888)}.ch11-wk th.g,.ch11-wk td.g{border-left:1.5px solid var(--fk-hair,#ccc)}',
'.ch11-wk td.hit{outline:2.5px solid var(--fk-a,#2f6fb0);outline-offset:-3px;font-weight:700}',
'.ch11-wk tr.on td{background:var(--fk-mark,#fbe6c8)}',
'.ch11-wbar{flex-direction:column;gap:6px}.ch11-wbar>span:first-child{font-size:13.5px;color:var(--fk-ink2,#666)}.ch11-wbar .ch11-rows{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}',
'.ch11-bar .ch11-rows.sm{display:flex;flex-wrap:wrap;gap:6px;margin:0;max-width:none;justify-content:center}.ch11-bar .ch11-rows.sm>button{padding:8px 14px;min-height:40px;text-align:center;border-radius:6px;font-weight:600}.ch11-bar .ch11-rows.sm>button[aria-pressed=true]{background:var(--fk-ink,#222);color:var(--fk-paper,#fff);border-color:var(--fk-ink,#222)}',
'.ch11-wn{font-size:14.5px;text-align:center;margin:8px 0 0;min-height:2.6em}',
'.ch11-scs{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}',
'.ch11-sc{border:1px solid var(--fk-hair,#ccc);border-radius:8px;padding:10px 12px;display:flex;flex-direction:column;gap:6px;font-size:14px;line-height:1.45}',
'.ch11-sc h4{margin:0;font-size:14.5px}.ch11-sb{min-height:96px;display:flex;align-items:center;justify-content:center}',
'.ch11-code{margin:0;font:12.5px var(--f-mono,monospace);white-space:pre;background:none}',
'.ch11-req1{margin:0;font-style:italic;text-align:center}.ch11-sw{margin:0;flex:1}',
'.ch11-sp{margin:0;padding-top:6px;border-top:1px solid var(--fk-hair,#ccc);font:600 13.5px var(--f-mono,monospace)}.ch11-sp>span:first-child{display:block;font:12px var(--f-sans,inherit);color:var(--fk-ink2,#666)}',
'.ch11-sym{margin:8px 0;padding:0;list-style:none;font-size:15.5px;line-height:1.55}.ch11-sym b{display:inline-block;min-width:2.6em}',
'@media (max-width:900px){.ch11-scs{grid-template-columns:1fr}}',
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

/* ---------- worked definition: press a test requirement, the rows (and the cell) that meet it light up ----------
   o.P predicate; o.tests [{n, in:{var:value}}] (tests with concrete values, clauses evaluated by the engine) or o.rows
   [row numbers] of the truth table (default all); o.inputs: input names shown in tests mode; o.trs [{k, rows, col, note}]
   (col: a clause or 'p', outlined in the lit rows); o.label for the button bar. Opens with the first requirement lit. */
function ch11_worked(id,o){
  var host=document.getElementById(id),cl=ch11_TL.clauses(o.P),data;
  if(o.tests)data=o.tests.map(function(t){var r=ch11_TL.evalClauses(o.P,t.in);return {n:t.n,inp:t.in,v:r.clauses,p:r.p}});
  else{var tb=ch11_TL.table(o.P).rows;data=(o.rows||tb.map(function(r){return r.n})).map(function(n){var r=tb[n-1];return {n:n,v:r.v,p:r.p}})}
  var ins=o.tests?(o.inputs||[]):[],sel=0;
  function iv(x){return x===true?'T':x===false?'F':ch11_esc(x)}
  var head='<tr><th>'+(o.tests?'Test':'Row')+'</th>'+ins.map(function(x,k){return '<th'+(k===0?' class="g"':'')+'>'+x+'</th>'}).join('')+
    cl.map(function(c,k){return '<th'+(k===0?' class="s"':'')+'>'+ch11_esc(c)+'</th>'}).join('')+'<th class="s">p</th></tr>';
  FIGK.figure(host,{max:o.max||560,html:'<div class="ch11-bar ch11-wbar"><span>'+(o.label||'Requirement')+'</span><span class="sm ch11-rows" role="group">'+
    o.trs.map(function(t,k){return '<button type="button" data-k="'+k+'" aria-pressed="false">'+t.k+'</button>'}).join('')+'</span></div>'+
    '<p class="ch11-st" style="text-align:center">p = '+ch11_esc(ch11_TL.parse(o.P).text)+'</p>'+
    '<table class="ch11-pt ch11-wk"><thead>'+head+'</thead><tbody></tbody></table><p class="ch11-wn" aria-live="polite"></p>',caption:o.caption||''});
  var tbody=host.querySelector('tbody'),grp=host.querySelector('.ch11-rows'),nt=host.querySelector('.ch11-wn');
  function draw(){var t=o.trs[sel];
    [].forEach.call(grp.querySelectorAll('button'),function(b){b.setAttribute('aria-pressed',String(+b.getAttribute('data-k')===sel))});
    tbody.innerHTML=data.map(function(r){var on=t.rows.indexOf(r.n)>=0;
      return '<tr'+(on?' class="on"':'')+'><td>'+r.n+'</td>'+ins.map(function(x,k){return '<td'+(k===0?' class="g"':'')+'>'+iv(r.inp[x])+'</td>'}).join('')+
        cl.map(function(c,k){return '<td class="'+(k===0?'s':'')+(on&&t.col===c?' hit':'')+'">'+ch11_TF(r.v[c])+'</td>'}).join('')+
        '<td class="s'+(on&&t.col==='p'?' hit':'')+'"><b>'+ch11_TF(r.p)+'</b></td></tr>'}).join('');
    nt.innerHTML=t.note||''}
  grp.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;sel=+b.getAttribute('data-k');draw()});
  draw();
}

/* ---------- where predicates come from (reading-system demo): three cards, each the artifact and the predicate it
   gives, and nothing else. Every clause carries the same data-ln key in the artifact and in the predicate, so pointing
   at either lights both; the words of the beats light them too. ---------- */
function ch11_src(){
  var host=document.getElementById('ch11-src');
  function L(k,h){return '<span data-ln="'+k+'">'+h+'</span>'}
  var fsm='<svg viewBox="0 0 230 92" role="img" aria-label="A transition from state to next, labelled button2 = true (when gear = park)" style="width:100%;max-width:240px;display:block;margin:0 auto">'+
    '<defs><marker id="ch11-sa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--fk-ink,#222)"/></marker></defs>'+
    '<rect x="2" y="54" width="54" height="34" rx="10" fill="var(--fk-paper,#fff)" stroke="var(--fk-ink,#222)" stroke-width="1.6"/><text x="29" y="76" text-anchor="middle" font-size="14" fill="var(--fk-ink,#222)">state</text>'+
    '<rect x="174" y="54" width="54" height="34" rx="10" fill="var(--fk-paper,#fff)" stroke="var(--fk-ink,#222)" stroke-width="1.6"/><text x="201" y="76" text-anchor="middle" font-size="14" fill="var(--fk-ink,#222)">next</text>'+
    '<g data-ln="fsm:guard"><path d="M58 71L170 71" stroke="var(--fk-ink,#222)" stroke-width="1.6" marker-end="url(#ch11-sa)"/></g>'+
    '<text data-ln="cl:button2 fsm:guard" x="115" y="20" text-anchor="middle" font-size="15" fill="var(--fk-ink,#222)">button2 = true</text><text data-ln="cl:gear fsm:guard" x="115" y="42" text-anchor="middle" font-size="15" fill="var(--fk-ink,#222)">(when gear = park)</text></svg>';
  function card(k,t,body,pred){return '<div class="ch11-sc" data-ln="card:'+k+'"><h4>'+t+'</h4><div class="ch11-sb">'+body+'</div><p class="ch11-sp" data-ln="pred:'+k+'"><span>predicate</span>'+pred+'</p></div>'}
  FIGK.figure(host,{max:640,html:'<div class="ch11-scs">'+
    card('code','In code','<pre class="ch11-code"><span data-ln="code:cond">if (('+L('cl:a>b','(a &gt; b)')+' '+L('op:or','||')+' '+L('cl:C','C')+') '+L('op:and','&amp;&amp;')+' '+L('cl:x<y','(x &lt; y)')+')</span>\n    '+L('code:then','o.m();')+'\nelse\n    '+L('code:else','o.n();')+'</pre>',
      '('+L('cl:a>b','(a &gt; b)')+' '+L('op:or','∨')+' '+L('cl:C','C')+') '+L('op:and','∧')+' '+L('cl:x<y','(x &lt; y)'))+
    card('fsm','In a state machine',fsm,L('cl:gear','gear = park')+' ∧ '+L('cl:button2','button2 = true'))+
    card('req','In a requirement','<p class="ch11-req1">pre: '+L('cl:full','stack not full')+' AND '+L('cl:null','object reference parameter not null')+'</p>',L('cl:full','¬stackFull()')+' ∧ '+L('cl:null','newObj ≠ null'))+'</div>',
    caption:''});
}

var ch11_P8T='((a < b) ∨ D) ∧ (m >= n*o)';
var ch11_T1={a:5,b:10,D:true,m:1,n:1,o:1},ch11_T2={a:10,b:5,D:false,m:1,n:1,o:1},ch11_T3={a:5,b:10,D:true,m:1,n:2,o:2},ch11_TC2={a:10,b:5,D:false,m:1,n:2,o:2};
Object.assign(AFTER,{
  ch11_src:function(){ch11_src()},
  ch11_wpc:function(){ch11_worked('ch11-wpc',{P:ch11_P8T,max:640,inputs:['a','b','m','n','o'],tests:[{n:1,in:ch11_T1},{n:2,in:ch11_T2},{n:3,in:ch11_T3}],
    trs:[{k:'p is true',rows:[1],col:'p',note:'Test 1 makes p true.'},{k:'p is false',rows:[2,3],col:'p',note:'Tests 2 and 3 both make p false, so tests 1 and 3 would satisfy PC too.'}],
    caption:''})},
  ch11_wcc:function(){ch11_worked('ch11-wcc',{P:ch11_P8T,max:640,inputs:['a','b','m','n','o'],tests:[{n:1,in:ch11_T1},{n:2,in:ch11_TC2}],
    trs:[{k:'a &lt; b true',rows:[1],col:'a < b',note:'a = 5, b = 10: 5 &lt; 10 is true.'},{k:'a &lt; b false',rows:[2],col:'a < b',note:'a = 10, b = 5: 10 &lt; 5 is false.'},
      {k:'D true',rows:[1],col:'D',note:'D is a boolean variable, simply set to true.'},{k:'D false',rows:[2],col:'D',note:'D is set to false.'},
      {k:'m &gt;= n*o true',rows:[1],col:'m >= n*o',note:'m = 1, n = 1, o = 1: 1 &gt;= 1 is true.'},{k:'m &gt;= n*o false',rows:[2],col:'m >= n*o',note:'m = 1, n = 2, o = 2: 1 &gt;= 4 is false.'}],
    caption:'Six requirements, two tests: test 1 makes every clause true, test 2 makes every clause false.'})},
  ch11_coc:function(){ch11_worked('ch11-coc',{P:ch11_P8T,label:'Show',trs:[{k:'CoC: every row',rows:[1,2,3,4,5,6,7,8],note:'Eight rows, eight requirements: one test for each.'},{k:'The two CC tests',rows:[1,8],note:'The clause coverage tests reach only rows 1 and 8.'}],
    caption:'Every combination of the three clauses, row 1 all true, counting down as in binary.'})},
  ch11_wacc:function(){ch11_worked('ch11-wacc',{P:'a ∨ b',label:'Requirement: the clause takes this value while it determines p',trs:[{k:'a = T',rows:[2],col:'a',note:'Row 2: b is false, so a decides p.'},{k:'a = F',rows:[4],col:'a',note:'Row 4: b is false, so a decides p.'},
      {k:'b = T',rows:[3],col:'b',note:'Row 3: a is false, so b decides p.'},{k:'b = F',rows:[4],col:'b',note:'Row 4 again: one test serves two requirements.'}],
    caption:'Four ACC requirements; rows 2, 3 and 4 meet them all. Row 1 meets none: with both true, neither clause decides p.'})},
  ch11_wgacc:function(){ch11_worked('ch11-wgacc',{P:'a ∧ (b ∨ c)',label:'Requirement: the clause takes this value while it determines p',trs:[{k:'a = T',rows:[1,2,3],col:'a',note:'a is true and b ∨ c is true: rows 1, 2, 3.'},{k:'a = F',rows:[5,6,7],col:'a',note:'a is false and b ∨ c is true: rows 5, 6, 7.'},
      {k:'b = T',rows:[2],col:'b',note:'b decides p only with a true and c false: row 2.'},{k:'b = F',rows:[4],col:'b',note:'Row 4: a true, c false.'},
      {k:'c = T',rows:[3],col:'c',note:'c decides p only with a true and b false: row 3.'},{k:'c = F',rows:[4],col:'c',note:'Row 4 again.'}],
    caption:'GACC for clause a takes one row lit for a = T and one lit for a = F: any of 3 × 3 = 9 pairs.'})},
  ch11_pick:function(){ch11_pick()},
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
