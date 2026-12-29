/* SWE 326 Chapter 12: models and hooks. The Thermostat trace panel (test-logic twin `thermostat`) is the centrepiece,
   opened three times on the book's own input sets; a small twin here for the 8.1.6 predicate; truth tables and step
   players; one-offs: the internal-variable chain, the reachability toggles, Table 8.4 with its duplicates, the
   transformation figure (rows to branches of the nested code) and the side-effect table. Values: _verify/keys.js. */
var ch12_TL=K.use('test-logic');
if(!document.getElementById('ch12-css')){var ch12_st=document.createElement('style');ch12_st.id='ch12-css';ch12_st.textContent=[
'.ch12-tab{font-size:14px;line-height:1.4;margin:0 0 12px}',
'.ch12-tab td,.ch12-tab th{padding:4px 8px;vertical-align:top}',
'.ch12-req td{text-align:center}.ch12-req td:first-child{text-align:left}',
'.ch12-cap{font-size:13px;margin:-4px 0 12px}',
'.ch12-eq{font:15px/1.7 var(--f-mono,monospace);margin:8px 0 10px;padding-left:12px;border-left:3px solid var(--fk-hair,#ccc)}',
'.ch12-st{margin:0 0 8px;font-size:15px;line-height:1.5}',
'.ch12-pre{font-size:12.5px;line-height:1.45;margin:0 0 10px;overflow-x:auto;white-space:pre}',
'.ch12-l{display:block}.ch12-l.on{background:var(--accent-subtle,rgba(47,111,176,.12));box-shadow:inset 3px 0 0 var(--fk-a,#2f6fb0)}',
'.ch12-n,.ch12-n *{display:inline-block;width:2.4em;padding-right:10px;text-align:right;color:var(--fk-ink2,#888)!important;user-select:none}',
/* chain */
'.ch12-chain{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px 4px;font-size:14px}',
'.ch12-chain span.bx{border:1.25px solid var(--fk-ink,#333);border-radius:6px;padding:6px 10px;background:var(--fk-paper,#fff);color:var(--fk-ink,#222);text-align:center;line-height:1.3}',
'.ch12-chain span.ar{color:var(--fk-ink2,#777);font-size:18px}',
'.ch12-chain .lab{display:block;font-size:12px;color:var(--fk-ink2,#777)}',
'.ch12-back{text-align:center;font-size:13px;color:var(--fk-ink2,#666);margin:8px 0 0}',
/* toggles, rows, tables in one-offs */
'.ch12-bar{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:0 0 10px}',
'.ch12-bar button{min-height:44px;min-width:44px;padding:0 12px;font:600 14.5px var(--f-sans,inherit);border:1.5px solid var(--fk-hair,#bbb);border-radius:6px;background:var(--fk-paper,#fff);color:var(--fk-ink,#222);cursor:pointer}',
'.ch12-bar button[aria-pressed=true]{background:var(--fk-ink,#222);color:var(--fk-paper,#fff);border-color:var(--fk-ink,#222)}',
'.ch12-mt{border-collapse:collapse;font:14.5px var(--f-mono,monospace);margin:0 auto}',
'.ch12-mt th,.ch12-mt td{padding:3px 9px;text-align:center;border-bottom:1px solid var(--fk-hair,#ddd)}',
'.ch12-mt td.l,.ch12-mt th.l{text-align:left;font-family:var(--f-sans,inherit)}',
'.ch12-mt tr.on td{background:var(--fk-mark,#fbe6c8)}.ch12-mt tr.tw td{background:var(--accent-subtle,rgba(47,111,176,.12))}',
'.ch12-mt td.f{color:var(--fk-ink2,#888)}.ch12-mt .s{border-left:1px solid var(--fk-hair,#ccc)}',
'.ch12-note{text-align:center;font-size:14px;line-height:1.5;margin:10px 0 0;min-height:3em}',
'.ch12-two{display:flex;flex-wrap:wrap;gap:12px 22px;justify-content:center;align-items:flex-start}',
'.ch12-two pre{margin:0}',
'.ch12-dim{opacity:.38}'
].join('\n');document.head.appendChild(ch12_st)}

function ch12_host(id){return document.getElementById(id)}
function ch12_TF(v){return v?'T':'F'}

/* ---------- 8.1.6: a one-line twin for p = (x < y || done) && list.contains(str) ---------- */
var ch12_R816=null;function ch12_r816(){return ch12_R816||(ch12_R816=ch12_TL.trace.define({name:'p816',title:'(x < y || done) && list.contains (str)',numbered:false,
  src:['boolean p = (x < y || done) && list.contains (str);'],
  inputs:[{name:'x',type:'int'},{name:'y',type:'int'},{name:'done',type:'boolean'},{name:'list',type:'string',label:'list (words)'},{name:'str',type:'string'}],
  defaults:{x:3,y:5,done:true,list:'Rat Cat Dog',str:'Cat'},
  clauses:{a:'x < y',b:'done',c:'list.contains(str)'},preds:{'1':'(a || b) && c'},
  run:function(inp,T){T.at(1);var a=T.clause('a',inp.x<inp.y,true),b=T.clause('b',inp.done,!a);
    var c=T.clause('c',String(inp.list).split(/[\s,]+/).filter(Boolean).indexOf(inp.str)>=0,a||b);T.pred('1',(a||b)&&c)}}))}

/* ---------- the internal-variable chain (8.3 intro: a table lookup) ---------- */
function ch12_chain(){
  var b=function(t,l){return '<span class="bx">'+t+(l?'<span class="lab">'+l+'</span>':'')+'</span>'},a='<span class="ar" aria-hidden="true">→</span>';
  FIGK.figure(ch12_host('ch12-chain'),{html:'<div class="ch12-chain">'+b('program inputs','what the test sets')+a+b('a complex function','computes an index')+a+b('table[index]','a lookup')+a+b('X','internal variable')+a+b('if (X &gt; 10 ...)','the decision')+'</div>'+
    '<p class="ch12-back">The program runs left to right. The tester works <b>right to left</b>: from the value X must have, to the table entry, to the index, to an input that produces it.</p>',
    caption:'Why internal variables are hard: the clause is written in X, but only the inputs can be chosen.'});
}

/* ---------- reachability toggles for Thermostat ---------- */
function ch12_reach(){
  var host=ch12_host('ch12-reach'),v={a:true,b:true,c:true,d:true},L={a:'curTemp &lt; dTemp − thresholdDiff',b:'override',c:'curTemp &lt; overTemp − thresholdDiff',d:'timeSinceLastRun &gt; minLag'};
  FIGK.figure(host,{html:'<div class="ch12-rch"><div class="ch12-bar sm" role="group" aria-label="Clause values">'+'abcd'.split('').map(function(k){return '<button type="button" data-k="'+k+'"></button>'}).join('')+'</div><table class="ch12-mt"><tr><th class="l">Line</th><th class="l">Reachability condition</th><th>value</th><th>reached?</th></tr><tbody></tbody></table><p class="ch12-note" aria-live="polite"></p></div>',
    caption:'Press a clause to flip it. Each line lists the condition for reaching it, its value now, and whether a run gets there.'});
  var root=host.querySelector('.ch12-rch');
  function draw(){
    [].forEach.call(root.querySelectorAll('button'),function(bt){var k=bt.getAttribute('data-k');bt.innerHTML=k+' = '+ch12_TF(v[k]);bt.setAttribute('aria-pressed',String(v[k]));bt.title=L[k].replace(/&lt;/g,'<').replace(/&gt;/g,'>')});
    var p=(v.a||(v.b&&v.c))&&v.d,R=[['28 to 30','True',true],['34','(a || (b &amp;&amp; c)) &amp;&amp; d',p],['35','((a || (b &amp;&amp; c)) &amp;&amp; d) &amp;&amp; b',p&&v.b],['42 (else)','¬d ∨ (¬a ∧ (¬b ∨ ¬c))',!p]];
    root.querySelector('tbody').innerHTML=R.map(function(r){return '<tr class="'+(r[2]?'on':'')+'"><td class="l">'+r[0]+'</td><td class="l">'+r[1]+'</td><td>'+ch12_TF(r[2])+'</td><td class="l">'+(r[2]?'reached':'<span class="ch12-dim">not reached</span>')+'</td></tr>'}).join('');
    root.querySelector('.ch12-note').innerHTML=p?(v.b?'The predicate is true and b is true: lines 34 and 35 run.':'The predicate is true with b false: line 34 is reached and its test of b is false, the second PC test for line 34.'):'The predicate is false, so line 34 is never reached: no test of b happens in this run.';
  }
  root.querySelector('.ch12-bar').addEventListener('click',function(e){var bt=e.target.closest('button');if(!bt)return;var k=bt.getAttribute('data-k');v[k]=!v[k];draw();var nb=root.querySelector('[data-k='+k+']');if(nb)nb.focus()});
  draw();
}

/* ---------- dTemp: the setup calls and where the value goes ---------- */
function ch12_dt(){
  var code='<pre class="code ch12-pre">// Setting internal variable dTemp\nsettings.setSetting (Period.MORNING, DayType.WEEKDAY, 69);\nthermo.setPeriod (Period.MORNING);\nthermo.setDay (DayType.WEEKDAY);\n...\nthermo.turnHeaterOn (settings);</pre>';
  var b=function(t,l){return '<span class="bx">'+t+(l?'<span class="lab">'+l+'</span>':'')+'</span>'},a='<span class="ar" aria-hidden="true">→</span>';
  FIGK.figure(ch12_host('ch12-dt'),{html:code+'<div class="ch12-chain" style="margin-top:12px">'+b('setSetting(..., 69)','stores 69')+a+b('getSetting(period, day)','line 26')+a+b('dTemp = 69','internal')+a+b('clause a','curTemp &lt; 69 − thresholdDiff')+'</div>',
    caption:'The test stores 69 for weekday mornings and tells the thermostat it is a weekday morning; line 26 then reads 69 into dTemp.'});
}

/* ---------- Table 8.4: CACC rows with duplicates ---------- */
var ch12_T84=[['a','T','t','f','t',1],['a','F','t','f','t',2],['b','f','T','t','t',3],['b','f','F','t','t',4],['c','f','t','T','t',3],['c','f','t','F','t',2],['d','t','t','t','T',5],['d','t','t','t','F',6]];
function ch12_t84(){
  var host=ch12_host('ch12-t84'),cur=4;
  var key=function(r){return r.slice(1,5).join('').toLowerCase()},P=function(r){var x=r.slice(1,5).map(function(s){return s.toLowerCase()==='t'});return (x[0]||(x[1]&&x[2]))&&x[3]};
  FIGK.figure(host,{html:'<div class="ch12-t84"><div class="ch12-bar sm" role="group" aria-label="Rows">'+ch12_T84.map(function(r,k){return '<button type="button" data-r="'+k+'">'+(k+1)+'</button>'}).join('')+'</div>'+
    '<table class="ch12-mt"><tr><th></th><th class="l">Major</th><th>a</th><th>b</th><th>c</th><th>d</th><th class="s">p</th><th class="s">Test</th></tr><tbody></tbody></table><p class="ch12-note" aria-live="polite"></p></div>',
    caption:'(a || (b &amp;&amp; c)) &amp;&amp; d. Major values in capitals. Choose a row: its twin is tinted, and the note names the test it becomes.'});
  var root=host.querySelector('.ch12-t84');
  function draw(){var r=ch12_T84[cur],tw=-1;ch12_T84.forEach(function(x,k){if(k!==cur&&key(x)===key(r))tw=k});
    [].forEach.call(root.querySelectorAll('.ch12-bar button'),function(b){b.setAttribute('aria-pressed',String(+b.getAttribute('data-r')===cur))});
    root.querySelector('tbody').innerHTML=ch12_T84.map(function(x,k){return '<tr class="'+(k===cur?'on':k===tw?'tw':'')+'"><td>'+(k+1)+'</td><td class="l">'+(k%2?'':x[0])+'</td>'+x.slice(1,5).map(function(s){return '<td'+(s==='f'||s==='F'?' class="f"':'')+'>'+(s===s.toUpperCase()?'<b>'+s+'</b>':s)+'</td>'}).join('')+'<td class="s">'+ch12_TF(P(x))+'</td><td class="s">'+x[5]+'</td></tr>'}).join('');
    root.querySelector('.ch12-note').innerHTML='Row '+(cur+1)+' ('+r.slice(1,5).join(' ')+') is the '+(cur%2?'false':'true')+' row for major clause '+r[0]+'. '+(tw>=0?'Row '+(tw+1)+' is the same truth assignment, so both are <b>test '+r[5]+'</b>.':'No other row repeats it: it is <b>test '+r[5]+'</b>.')+' Eight rows, six distinct tests.';
  }
  root.querySelector('.ch12-bar').addEventListener('click',function(e){var b=e.target.closest('button');if(b){cur=+b.getAttribute('data-r');draw()}});
  draw();
}

/* ---------- 8.3.4: rows against the simplified nested rewrite of ((a && b) || c) ---------- */
var ch12_TXC=['if (a)','   if (b)','      S1;','   else','      if (c)','         S1;','      else','         S2;','else','   if (c)','      S1;','   else','      S2;'];
function ch12_txPath(a,b,c){/* lines (1-based in ch12_TXC) a row runs, and the statement it reaches */
  if(a){if(b)return {l:[1,2,3],s:'S1 (line 3)'};return c?{l:[1,2,4,5,6],s:'S1 (line 6)'}:{l:[1,2,4,5,7,8],s:'S2 (line 8)'}}
  return c?{l:[9,10,11],s:'S1 (line 11)'}:{l:[9,10,12,13],s:'S2 (line 13)'}}
function ch12_tx(){
  var host=ch12_host('ch12-tx'),cur=1,CA=[2,3,4,6],PR=[1,3,4,5,8];
  FIGK.figure(host,{html:'<div class="ch12-tx"><div class="ch12-bar sm" role="group" aria-label="Rows">'+[1,2,3,4,5,6,7,8].map(function(n){return '<button type="button" data-r="'+n+'">'+n+'</button>'}).join('')+'</div><div class="ch12-two"><table class="ch12-mt"><tr><th></th><th>a</th><th>b</th><th>c</th><th class="s">p</th><th class="s">CACC</th><th>Predicate</th></tr><tbody></tbody></table><div class="ch12-txc"></div></div><p class="ch12-note" aria-live="polite"></p></div>',
    caption:'Left: ((a ∧ b) ∨ c) with the rows each criterion uses. Right: the simplified nested rewrite. Choose a row to light the branch it takes.'});
  var root=host.querySelector('.ch12-tx');
  function draw(){var rows=[];for(var n=1;n<=8;n++){var a=n<=4,b=(n-1)%4<2,c=n%2===1;rows.push({n:n,a:a,b:b,c:c,p:(a&&b)||c})}
    var r=rows[cur-1],pa=ch12_txPath(r.a,r.b,r.c);
    [].forEach.call(root.querySelectorAll('.ch12-bar button'),function(bt){bt.setAttribute('aria-pressed',String(+bt.getAttribute('data-r')===cur))});
    root.querySelector('tbody').innerHTML=rows.map(function(x){return '<tr class="'+(x.n===cur?'on':'')+'"><td>'+x.n+'</td>'+[x.a,x.b,x.c].map(function(v){return '<td'+(v?'':' class="f"')+'>'+ch12_TF(v)+'</td>'}).join('')+'<td class="s">'+ch12_TF(x.p)+'</td><td class="s">'+(CA.indexOf(x.n)>=0?'X':'')+'</td><td>'+(PR.indexOf(x.n)>=0?'X':'')+'</td></tr>'}).join('');
    root.querySelector('.ch12-txc').innerHTML=ch12_code(ch12_TXC,1,pa.l);
    var inC=CA.indexOf(cur)>=0,inP=PR.indexOf(cur)>=0;
    root.querySelector('.ch12-note').innerHTML='Row '+cur+' reaches '+pa.s+'. '+(inC&&inP?'Both test sets use it.':inC?'Only the CACC set uses it.':inP?'Only the predicate coverage set uses it.':'Neither set uses it.');
  }
  root.querySelector('.ch12-bar').addEventListener('click',function(e){var b=e.target.closest('button');if(b){cur=+b.getAttribute('data-r');draw()}});
  draw();
}

/* ---------- 8.3.5: A && (B || A) has the truth table of A ---------- */
function ch12_se(){
  var rows=[[true,true],[true,false],[false,true],[false,false]];
  FIGK.figure(ch12_host('ch12-se'),{html:'<div class="ch12-two"><table class="ch12-mt"><tr><th>A</th><th>B</th><th class="s">A &amp;&amp; (B || A)</th><th class="s">A</th></tr>'+rows.map(function(r){var v=r[0]&&(r[1]||r[0]);return '<tr><td'+(r[0]?'':' class="f"')+'>'+ch12_TF(r[0])+'</td><td'+(r[1]?'':' class="f"')+'>'+ch12_TF(r[1])+'</td><td class="s">'+ch12_TF(v)+'</td><td class="s">'+ch12_TF(r[0])+'</td></tr>'}).join('')+'</table>'+
    ch12_code(['A && (B || A)','// 1. A is read:          true','// 2. B = changeVar (A):  A is now false','// 3. A is read again:    false'])+'</div>',
    caption:'Left: the two predicates agree on every row, so A alone is equivalent. Right: what a side effect in B does to one evaluation.'});
}

Object.assign(AFTER,{
  ch12_p816:function(){ch12_TL.trace.panel('ch12-p816',{runner:ch12_r816(),show:['clauses'],full:false,
    sets:[{label:'PC, p true: x 3, y 5, done, [Rat Cat Dog], Cat',inputs:{x:3,y:5,done:true,list:'Rat Cat Dog',str:'Cat'}},{label:'PC, p false: x 0, y 7, done, [Red White], Blue',inputs:{x:0,y:7,done:true,list:'Red White',str:'Blue'}}],
    caption:'The two predicate coverage tests. Press a chip to change a value; the clause values follow.'})},
  ch12_inf:function(){ch12_TL.truthTable('ch12-inf',{P:'(a ∨ b) ∧ c',major:'c',infeasible:[2,3,6],note:'Suppose the program can never produce rows 2, 3 and 6.',caption:'Struck rows cannot happen. With major clause c, every RACC pair used a struck row; the CACC pairs (1, 4) and (5, 4) remain.'})},
  ch12_chain:function(){ch12_chain()},
  ch12_reach:function(){ch12_reach()},
  ch12_dt:function(){ch12_dt()},
  ch12_pcb:function(){stepPlayer(ch12_host('ch12-pcb'),ch12_PCB)},
  ch12_pct:function(){ch12_TL.trace.panel('ch12-pct',{runner:ch12_TL.twins.thermostat,caption:'The predicate coverage test for p true. Press a chip to change an input; boolean chips flip.'})},
  ch12_ccs:function(){ch12_TL.trace.panel('ch12-ccs',{runner:ch12_TL.twins.thermostat,show:['lines','clauses'],
    sets:[{label:'Every clause true',inputs:{setting:69,curTemp:63,thresholdDiff:5,override:true,overTemp:70,minLag:10,timeSinceLastRun:12}},{label:'Every clause false',inputs:{setting:69,curTemp:66,thresholdDiff:5,override:false,overTemp:67,minLag:10,timeSinceLastRun:8}}],
    caption:'Two tests that satisfy clause coverage. Read the clause column: short circuit leaves some clauses not evaluated.'})},
  ch12_det:function(){ch12_TL.truthTable('ch12-det',{P:'(a ∨ (b ∧ c)) ∧ d',major:'a',caption:'Sixteen rows. The p<sub>c</sub> column marks where the chosen clause determines p; choose b, c or d for theirs.'})},
  ch12_t84:function(){ch12_t84()},
  ch12_cb:function(){stepPlayer(ch12_host('ch12-cb'),ch12_CB)},
  ch12_ct:function(){var base={setting:69,thresholdDiff:5,minLag:10};function t(o){return Object.assign({},base,o)}
    ch12_TL.trace.panel('ch12-ct',{runner:ch12_TL.twins.thermostat,show:['lines','clauses'],
    sets:[{label:'Test 1: T t f t, expected true',inputs:t({curTemp:63,override:true,overTemp:65,timeSinceLastRun:12})},
      {label:'Test 2: F t f t, expected false',inputs:t({curTemp:66,override:true,overTemp:65,timeSinceLastRun:12})},
      {label:'Test 3: f T t t, expected true',inputs:t({curTemp:66,override:true,overTemp:72,timeSinceLastRun:12})},
      {label:'Test 4: f F t t, expected false',inputs:t({curTemp:66,override:false,overTemp:72,timeSinceLastRun:12})},
      {label:'Test 5: t t t T, expected true',inputs:t({curTemp:63,override:true,overTemp:70,timeSinceLastRun:12})},
      {label:'Test 6: t t t F, expected false',inputs:t({curTemp:63,override:true,overTemp:70,timeSinceLastRun:8})}],
    caption:'The six CACC tests. Every test sets dTemp to 69, thresholdDiff to 5 and minLag to 10.'})},
  ch12_tx:function(){ch12_tx()},
  ch12_se:function(){ch12_se()}
});
