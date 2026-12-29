/* SWE 326 Chapter 12: models and hooks. The Thermostat trace panel (test-logic twin `thermostat`) is the centrepiece,
   opened three times on the book's own input sets. One-offs: rows refined into values (8.1.6), the duplicate-row table
   (8.1.6 GACC and Table 8.4, one tool used twice), the code pointer (predicate lines of turnHeaterOn), the clause-labelled
   predicate, the internal-variable chain, the reachability toggles, rows against nested rewrites (8.3.4, used twice) and
   the side-effect table. Values: _verify/keys.js. */
var ch12_TL=K.use('test-logic');
if(!document.getElementById('ch12-css')){var ch12_st=document.createElement('style');ch12_st.id='ch12-css';ch12_st.textContent=[
'.ch12-tab{font-size:14px;line-height:1.4;margin:0 0 12px}',
'.ch12-tab td,.ch12-tab th{padding:4px 8px;vertical-align:top}',
'.ch12-cap{font-size:13px;margin:-4px 0 12px}',
'.ch12-eq{font:15px/1.65 var(--f-mono,monospace);margin:8px 0 12px;padding:2px 0 2px 12px;border-left:3px solid var(--fk-hair,#ccc);white-space:pre-wrap}',
'.ch12-ol{margin:6px 0 10px 1.3em;padding:0}.ch12-ol li{margin:3px 0}',
'.ch12-sym{margin:8px 0 12px;padding:0;list-style:none;font-size:15.5px;line-height:1.45}.ch12-sym li{display:flex;gap:10px;margin:3px 0}.ch12-sym b{flex:0 0 1.6em;font-family:var(--f-mono,monospace)}',
'.ch12-st{margin:0 0 4px;font-size:15px;line-height:1.5}',
'.ch12-m{font:14px/1.6 var(--f-mono,monospace);white-space:pre-wrap;display:inline-block;padding:1px 8px;border-left:3px solid var(--fk-hair,#ccc);margin:2px 0 0}',
'.ch12-pre{font-size:12.5px;line-height:1.45;margin:0 0 10px;overflow-x:auto;white-space:pre}',
'.ch12-l{display:block}.ch12-l.on{background:var(--accent-subtle,rgba(47,111,176,.12));box-shadow:inset 3px 0 0 var(--fk-a,#2f6fb0)}',
'.ch12-n,.ch12-n *{display:inline-block;width:2.4em;padding-right:10px;text-align:right;color:var(--fk-ink2,#888)!important;user-select:none}',
/* the procedure as four boxes */
'.ch12-flow{list-style:none;counter-reset:ch12f;margin:0 0 8px;padding:0;display:grid;gap:10px}',
'.ch12-flow li{counter-increment:ch12f;border:1.25px solid var(--fk-hair,#ccc);border-radius:8px;padding:8px 12px 8px 44px;position:relative;line-height:1.4}',
'.ch12-flow li::before{content:counter(ch12f);position:absolute;left:12px;top:8px;width:22px;height:22px;border-radius:50%;background:var(--fk-ink,#222);color:var(--fk-paper,#fff);font:600 13px/22px var(--f-ui,system-ui,sans-serif);text-align:center}',
'.ch12-flow b{display:block}.ch12-flow span{display:block;font-size:14px;color:var(--fk-ink2,#666)}.ch12-flow code{display:inline-block;margin-top:3px;font-size:13px}',
/* chain */
'.ch12-chain{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px 4px;font-size:14px}',
'.ch12-chain span.bx{border:1.25px solid var(--fk-ink,#333);border-radius:6px;padding:6px 10px;background:var(--fk-paper,#fff);color:var(--fk-ink,#222);text-align:center;line-height:1.3}',
'.ch12-chain span.ar{color:var(--fk-ink2,#777);font-size:18px}',
'.ch12-chain .lab{display:block;font-size:12px;color:var(--fk-ink2,#777)}',
'.ch12-back{text-align:center;font-size:13px;color:var(--fk-ink2,#666);margin:8px 0 0}',
/* button bars, tables in one-offs */
'.ch12-bar.ch12-bar.sm{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:0 0 10px;grid-template-columns:none}',
'.ch12-bar.ch12-bar.sm>button{all:revert;min-height:44px;min-width:44px;padding:0 12px;font:600 14px/1  var(--f-ui,system-ui,sans-serif);border:1.5px solid var(--fk-hair,#bbb);border-radius:6px;background:var(--fk-paper,#fff);color:var(--fk-ink,#222);cursor:pointer}',
'.ch12-bar.ch12-bar.sm>button[aria-pressed=true]{background:var(--fk-ink,#222);color:var(--fk-paper,#fff);border-color:var(--fk-ink,#222)}',
'.ch12-scroll{overflow-x:auto;max-width:100%}',
'.ch12-mt.ch12-mt{border-collapse:collapse;font:14px var(--f-mono,monospace);margin:0 auto;width:auto}',
'.ch12-mt th,.ch12-mt td{padding:3px 8px;text-align:center;border-bottom:1px solid var(--fk-hair,#ddd);white-space:nowrap}',
'.ch12-mt td.l,.ch12-mt th.l{text-align:left;font-family:var(--f-ui,system-ui,sans-serif)}',
'.ch12-mt tr.on td{background:var(--fk-mark,#fbe6c8)}.ch12-mt tr.tw td{background:var(--accent-subtle,rgba(47,111,176,.12))}',
'.ch12-mt td.f{color:var(--fk-ink2,#888)}.ch12-mt .s{border-left:1px solid var(--fk-hair,#ccc)}',
'.ch12-note{text-align:center;font-size:14px;line-height:1.5;margin:10px 0 0;min-height:3em}',
'.ch12-work{font:14px/1.7 var(--f-mono,monospace);margin:10px auto 0;display:table}',
'.ch12-work div{white-space:nowrap}.ch12-work b{display:inline-block;width:1.6em}',
'.ch12-two{display:flex;flex-wrap:wrap;gap:12px 22px;justify-content:center;align-items:flex-start}',
'.ch12-two pre{margin:0}',
'.ch12-dim{opacity:.38}',
'.ch12-lab{font:600 13px var(--f-ui,system-ui,sans-serif);color:var(--fk-ink2,#666);margin:0 0 4px}',
/* clauses marked on the code */
'.ch12-cl{border-bottom:2px solid var(--fk-a,#2f6fb0);padding-bottom:1px}',
'.ch12-cl sub{font:700 12px/1 var(--f-ui,system-ui,sans-serif);color:var(--fk-paper,#fff);background:var(--fk-a,#2f6fb0);border-radius:3px;padding:1px 4px;margin-left:3px;vertical-align:-2px}'
].join('\n');document.head.appendChild(ch12_st)}

function ch12_host(id){return document.getElementById(id)}
function ch12_TF(v){return v?'T':'F'}
function ch12_press(root,attr,cur){[].forEach.call(root.querySelectorAll('.ch12-bar button'),function(b){b.setAttribute('aria-pressed',String(b.getAttribute(attr)===String(cur)))})}
function ch12_bar(label,items){return '<div class="ch12-bar sm" role="group" aria-label="'+label+'">'+items.map(function(x){return '<button type="button" data-k="'+x[0]+'">'+x[1]+'</button>'}).join('')+'</div>'}

/* ---------- 8.1.6: two rows refined into values for x, y, done, list, str ---------- */
var ch12_V816=[
 {n:'Test 1',want:'p true',v:{x:3,y:5,done:true,list:['Rat','Cat','Dog'],str:'Cat'}},
 {n:'Test 2',want:'p false',v:{x:0,y:7,done:true,list:['Red','White'],str:'Blue'}}];
function ch12_c816(v){return {a:v.x<v.y,b:v.done,c:v.list.indexOf(v.str)>=0}}
function ch12_p816(){
  var host=ch12_host('ch12-p816'),cur=0;
  FIGK.figure(host,{html:'<div class="ch12-rf">'+ch12_bar('Tests',ch12_V816.map(function(t,k){return [k,t.n+': '+t.want]}))+
    '<div class="ch12-scroll"><table class="ch12-mt"><thead><tr><th></th><th>x</th><th>y</th><th>done</th><th>list</th><th>str</th><th class="s">a</th><th>b</th><th>c</th><th class="s">p</th></tr></thead><tbody></tbody></table></div><div class="ch12-work" aria-live="polite"></div></div>',
    caption:'p = (x &lt; y ∨ done) ∧ list.contains(str). Each clause, worked out for the chosen test.'});
  var root=host.querySelector('.ch12-rf');
  function draw(){ch12_press(root,'data-k',cur);
    root.querySelector('tbody').innerHTML=ch12_V816.map(function(t,k){var v=t.v,c=ch12_c816(v),p=(c.a||c.b)&&c.c;
      return '<tr class="'+(k===cur?'on':'')+'"><td class="l">'+t.n+'</td><td>'+v.x+'</td><td>'+v.y+'</td><td>'+v.done+'</td><td>['+v.list.join(', ')+']</td><td>'+v.str+'</td>'+
        ['a','b','c'].map(function(q,j){return '<td class="'+(j?'':'s ')+(c[q]?'':'f')+'">'+ch12_TF(c[q])+'</td>'}).join('')+'<td class="s">'+ch12_TF(p)+'</td></tr>'}).join('');
    var v=ch12_V816[cur].v,c=ch12_c816(v),p=(c.a||c.b)&&c.c;
    root.querySelector('.ch12-work').innerHTML='<div><b>a</b>x &lt; y &nbsp;→ '+v.x+' &lt; '+v.y+' &nbsp;→ '+c.a+'</div><div><b>b</b>done &nbsp;→ '+c.b+'</div>'+
      '<div><b>c</b>[' +v.list.join(', ')+'] contains '+v.str+' &nbsp;→ '+c.c+'</div><div><b>p</b>('+c.a+' ∨ '+c.b+') ∧ '+c.c+' &nbsp;→ '+p+'</div>'}
  root.querySelector('.ch12-bar').addEventListener('click',function(e){var b=e.target.closest('button');if(b){cur=+b.getAttribute('data-k');draw()}});
  draw();
}

/* ---------- requirement rows with duplicates: 8.1.6 GACC and Thermostat Table 8.4 (one tool, two uses) ----------
   spec: {names, P(vals), rows:[{lab, major, v:'TFT' (major letter's position in capitals in the display)}], ins:{row: 'inputs'}, open, caption} */
function ch12_row(names,v){var r=1;for(var i=0;i<names.length;i++)if(!v[i])r+=1<<(names.length-1-i);return r}
function ch12_dups(id,spec){
  var host=ch12_host(id),cur=spec.open,N=spec.names,tests={},order=[];
  var vals=function(r){return r.v.split('').map(function(s){return s.toUpperCase()==='T'})};
  spec.rows.forEach(function(r){var n=ch12_row(N,vals(r));r.n=n;if(!(n in tests)){order.push(n);tests[n]=order.length}});
  FIGK.figure(host,{html:'<div class="ch12-dp">'+ch12_bar('Requirements',spec.rows.map(function(r,k){return [k,r.lab]}))+
    '<div class="ch12-scroll"><table class="ch12-mt"><thead><tr><th class="l">Major</th>'+N.map(function(x){return '<th>'+x+'</th>'}).join('')+'<th class="s">p</th><th class="s">Row</th><th>Test</th></tr></thead><tbody></tbody></table></div><p class="ch12-note" aria-live="polite"></p></div>',
    caption:spec.caption});
  var root=host.querySelector('.ch12-dp');
  function draw(){var r=spec.rows[cur],tw=-1;spec.rows.forEach(function(x,k){if(k!==cur&&x.n===r.n)tw=k});ch12_press(root,'data-k',cur);
    root.querySelector('tbody').innerHTML=spec.rows.map(function(x,k){var v=vals(x);
      return '<tr class="'+(k===cur?'on':k===tw?'tw':'')+'"><td class="l">'+x.lab+'</td>'+x.v.split('').map(function(s,j){var M=N[j]===x.major;
        return '<td'+(v[j]?'':' class="f"')+'>'+(M?'<b>'+s.toUpperCase()+'</b>':s.toLowerCase())+'</td>'}).join('')+'<td class="s">'+ch12_TF(spec.P(v))+'</td><td class="s">'+x.n+'</td><td>'+tests[x.n]+'</td></tr>'}).join('');
    root.querySelector('.ch12-note').innerHTML=(tw>=0?'Same row as <b>'+spec.rows[tw].lab+'</b>: one test serves both. ':'No other requirement uses row '+r.n+'. ')+
      'Test '+tests[r.n]+' (row '+r.n+'): '+spec.ins[r.n]+'.'}
  root.querySelector('.ch12-bar').addEventListener('click',function(e){var b=e.target.closest('button');if(b){cur=+b.getAttribute('data-k');draw()}});
  draw();
}

/* ---------- turnHeaterOn: press a label to light its lines ---------- */
var ch12_TH_MARKS=[
 ['26','line 26',[26],'Line 26 decides nothing, but it sets dTemp, the programmed temperature that the first clause reads.'],
 ['28','lines 28 to 30',[28,29,30],'The first predicate: four clauses joined by || and &amp;&amp;. Every run reaches it.'],
 ['34','line 34',[34],'The second predicate, override. It sits inside the if block, so only runs where lines 28 to 30 are true reach it.'],
 ['40','line 40',[40,41,42,43,44],'The else has no predicate of its own. It runs when lines 28 to 30 are false.']];
function ch12_lines(){
  var host=ch12_host('ch12-lines'),cur='28';
  FIGK.figure(host,{html:'<div class="ch12-ln">'+ch12_bar('Lines',ch12_TH_MARKS.map(function(m){return [m[0],m[1]]}))+'<p class="ch12-note" aria-live="polite" style="margin:0 0 8px;min-height:0"></p><div class="ch12-lc"></div></div>',
    caption:'Thermostat.turnHeaterOn(), lines 24 to 44 of the class.'});
  var root=host.querySelector('.ch12-ln');
  function draw(){var m=ch12_TH_MARKS.filter(function(x){return x[0]===cur})[0];ch12_press(root,'data-k',cur);
    root.querySelector('.ch12-lc').innerHTML=ch12_code(ch12_TH.slice(1,22),24,m[2]);root.querySelector('.ch12-note').innerHTML=m[3]}
  root.querySelector('.ch12-bar').addEventListener('click',function(e){var b=e.target.closest('button');if(b){cur=b.getAttribute('data-k');draw()}});
  draw();
}

/* ---------- lines 28 to 30 with each clause marked by its letter ---------- */
function ch12_abc(){
  var C=function(k,t){return '<span class="ch12-cl" data-ln="cl:'+k+'">'+ch12_esc(t)+'<sub>'+k+'</sub></span>'},n=function(x){return '<span class="ch12-n">'+x+'</span>'};
  var pre='<pre class="code ch12-pre"><span class="ch12-l" data-ln="line:28">'+n(28)+'      if ((('+C('a','curTemp < dTemp - thresholdDiff')+') ||</span>'+
    '<span class="ch12-l" data-ln="line:29">'+n(29)+'           ('+C('b','override')+' &amp;&amp; '+C('c','curTemp < overTemp - thresholdDiff')+')) &amp;&amp;</span>'+
    '<span class="ch12-l" data-ln="line:30">'+n(30)+'           ('+C('d','timeSinceLastRun > minLag')+'))</span>'+
    '<span class="ch12-l"><span class="ch12-n"></span>         ⋮</span><span class="ch12-l" data-ln="line:34">'+n(34)+'         if ('+C('b','override')+')</span></pre>';
  FIGK.figure(ch12_host('ch12-abc'),{html:pre+'<p class="ch12-eq" style="text-align:center;border:0">28 to 30: (a || (b &amp;&amp; c)) &amp;&amp; d &nbsp;&nbsp;&nbsp; 34: b</p>',
    caption:'Each clause is underlined and tagged with its letter. Some printings write clause d as timeSinceLastRun.greaterThan(minLag); the code uses &gt;.'});
}

/* ---------- the internal-variable chain (8.3 intro: a table lookup) ---------- */
function ch12_chain(){
  var b=function(t,l){return '<span class="bx">'+t+(l?'<span class="lab">'+l+'</span>':'')+'</span>'},a='<span class="ar" aria-hidden="true">→</span>';
  FIGK.figure(ch12_host('ch12-chain'),{html:'<div class="ch12-chain" data-ln="chain">'+b('program inputs','what the test sets')+a+b('a complex function','computes an index')+a+b('table[index]','a lookup')+a+b('X','internal variable')+a+b('if (X &gt; 10 ...)','the decision')+'</div>'+
    '<p class="ch12-back">The program runs left to right. The tester works <b>right to left</b>: from the value X must have, to the table entry, to the index, to an input that produces it.</p>',
    caption:'An illustration of why internal variables are hard: the clause is written in X, but only the inputs can be chosen.'});
}

/* ---------- reachability toggles for Thermostat ---------- */
function ch12_reach(){
  var host=ch12_host('ch12-reach'),v={a:true,b:false,c:true,d:true},L={a:'curTemp &lt; dTemp − thresholdDiff',b:'override',c:'curTemp &lt; overTemp − thresholdDiff',d:'timeSinceLastRun &gt; minLag'};
  FIGK.figure(host,{html:'<div class="ch12-rch">'+ch12_bar('Clause values','abcd'.split('').map(function(k){return [k,'']}))+'<div class="ch12-scroll"><table class="ch12-mt"><thead><tr><th class="l">Line</th><th class="l">Reachability condition</th><th>value</th><th class="l">this run</th></tr></thead><tbody></tbody></table></div><p class="ch12-note" aria-live="polite"></p></div>',
    caption:'Press a clause to flip it. Each line lists the condition for reaching it, its value now, and whether this run gets there.'});
  var root=host.querySelector('.ch12-rch');
  function draw(){
    [].forEach.call(root.querySelectorAll('.ch12-bar button'),function(bt){var k=bt.getAttribute('data-k');bt.innerHTML=k+' = '+ch12_TF(v[k]);bt.setAttribute('aria-pressed',String(v[k]));bt.title=L[k].replace(/&lt;/g,'<').replace(/&gt;/g,'>')});
    var p=(v.a||(v.b&&v.c))&&v.d,R=[['28 to 30','True',true],['34','(a ∨ (b ∧ c)) ∧ d',p],['35','((a ∨ (b ∧ c)) ∧ d) ∧ b',p&&v.b],['40 (else)','¬d ∨ (¬a ∧ (¬b ∨ ¬c))',!p]];
    root.querySelector('tbody').innerHTML=R.map(function(r){return '<tr class="'+(r[2]?'on':'')+'"><td class="l">'+r[0]+'</td><td class="l">'+r[1]+'</td><td>'+ch12_TF(r[2])+'</td><td class="l">'+(r[2]?'reached':'<span class="ch12-dim">not reached</span>')+'</td></tr>'}).join('');
    root.querySelector('.ch12-note').innerHTML=p?(v.b?'p is true and b is true: lines 34 and 35 run.':'p is true with b false: line 34 is reached and its test of b comes out false, the second PC test for line 34.'):'p is false, so line 34 is never reached: this run cannot test b at all.';
  }
  root.querySelector('.ch12-bar').addEventListener('click',function(e){var bt=e.target.closest('button');if(!bt)return;var k=bt.getAttribute('data-k');v[k]=!v[k];draw();var nb=root.querySelector('[data-k='+k+']');if(nb)nb.focus()});
  draw();
}

/* ---------- dTemp: the setup calls and where the value goes ---------- */
function ch12_dt(){
  var code='<pre class="code ch12-pre">// Setting internal variable dTemp\n<span data-ln="calls">settings.setSetting (Period.MORNING, DayType.WEEKDAY, 69);\nthermo.setPeriod (Period.MORNING);\nthermo.setDay (DayType.WEEKDAY);</span>\n...\nthermo.turnHeaterOn (settings);</pre>';
  var b=function(t,l){return '<span class="bx">'+t+(l?'<span class="lab">'+l+'</span>':'')+'</span>'},a='<span class="ar" aria-hidden="true">→</span>';
  FIGK.figure(ch12_host('ch12-dt'),{html:code+'<div class="ch12-chain" style="margin-top:12px">'+b('setSetting (..., 69)','stores 69')+a+b('getSetting (period, day)','line 26').replace('class="bx"','class="bx" data-ln="line:26"')+a+b('dTemp = 69','internal')+a+b('clause a','curTemp &lt; 69 − thresholdDiff')+'</div>',
    caption:'The test stores 69 for weekday mornings and tells the thermostat it is a weekday morning; line 26 then reads 69 into dTemp.'});
}

/* ---------- rows against a nested rewrite (8.3.4, used twice) ----------
   spec: {names, P(v), code, path(v) -> {l:[lines], s:'S1 (line 4)'}, CA:[rows], PR:[rows], prLab, open, caption} */
function ch12_txFig(id,spec){
  var host=ch12_host(id),cur=spec.open,N=spec.names,n=1<<N.length,rows=[];
  for(var r=1;r<=n;r++){var v=N.map(function(x,i){return !((r-1)&(1<<(N.length-1-i)))});rows.push({n:r,v:v,p:spec.P(v)})}
  FIGK.figure(host,{html:'<div class="ch12-tx">'+ch12_bar('Rows',rows.map(function(x){return [x.n,x.n]}))+'<div class="ch12-two"><div>'+(spec.orig?'<p class="ch12-lab">Original</p>'+ch12_code(spec.orig):'')+'<table class="ch12-mt"><thead><tr><th></th>'+N.map(function(x){return '<th>'+x+'</th>'}).join('')+'<th class="s">p</th><th class="s">CACC</th><th>'+spec.prLab+'</th></tr></thead><tbody></tbody></table></div><div><p class="ch12-lab">Nested rewrite</p><div class="ch12-txc"></div></div></div><p class="ch12-note" aria-live="polite"></p></div>',
    caption:spec.caption});
  var root=host.querySelector('.ch12-tx');
  function draw(){var x=rows[cur-1],pa=spec.path(x.v);ch12_press(root,'data-k',cur);
    root.querySelector('tbody').innerHTML=rows.map(function(y){return '<tr class="'+(y.n===cur?'on':'')+'"><td>'+y.n+'</td>'+y.v.map(function(b){return '<td'+(b?'':' class="f"')+'>'+ch12_TF(b)+'</td>'}).join('')+'<td class="s">'+ch12_TF(y.p)+'</td><td class="s">'+(spec.CA.indexOf(y.n)>=0?'X':'')+'</td><td>'+(spec.PR.indexOf(y.n)>=0?'X':'')+'</td></tr>'}).join('');
    root.querySelector('.ch12-txc').innerHTML=ch12_code(spec.code,1,pa.l);
    var inC=spec.CA.indexOf(cur)>=0,inP=spec.PR.indexOf(cur)>=0;
    root.querySelector('.ch12-note').innerHTML='Row '+cur+' reaches '+pa.s+'. '+(inC&&inP?'Both sets use it.':inC?'Only the CACC set uses it.':inP?'Only the '+spec.prLab.toLowerCase()+' set uses it.':'Neither set uses it.')+(spec.more?' '+spec.more(cur):'');
  }
  root.querySelector('.ch12-bar').addEventListener('click',function(e){var b=e.target.closest('button');if(b){cur=+b.getAttribute('data-k');draw()}});
  draw();
}
var ch12_TXC=['if (a)','   if (b)','      S1;','   else','      if (c)','         S1;','      else','         S2;','else','   if (c)','      S1;','   else','      S2;'];
var ch12_TAC=['if (a)','{','   if (b)','      S1;','   else','      S2;','}','else','   S2;'];

/* ---------- 8.3.5: A && (B || A) has the truth table of A ---------- */
function ch12_se(){
  var rows=[[true,true],[true,false],[false,true],[false,false]];
  FIGK.figure(ch12_host('ch12-se'),{html:'<div class="ch12-two"><table class="ch12-mt"><tr><th>A</th><th>B</th><th class="s">A &amp;&amp; (B || A)</th><th class="s">A</th></tr>'+rows.map(function(r){var v=r[0]&&(r[1]||r[0]);return '<tr><td'+(r[0]?'':' class="f"')+'>'+ch12_TF(r[0])+'</td><td'+(r[1]?'':' class="f"')+'>'+ch12_TF(r[1])+'</td><td class="s">'+ch12_TF(v)+'</td><td class="s">'+ch12_TF(r[0])+'</td></tr>'}).join('')+'</table>'+
    '<div data-ln="trace">'+ch12_code(['A && (B || A)','// 1. A is read:          true','// 2. B = changeVar (A):  A is now false','// 3. A is read again:    false'])+'</div>'+'</div>',
    caption:'Left: the two predicates agree on every row, so A alone is equivalent. Right: what a side effect in B does to one evaluation.'});
}

var ch12_BASE={setting:69,thresholdDiff:5,minLag:10};
function ch12_in(o){return Object.assign({},ch12_BASE,o)}
Object.assign(AFTER,{
  ch12_p816:function(){ch12_p816()},
  ch12_req:function(){ch12_dups('ch12-req',{names:['a','b','c'],P:function(v){return (v[0]||v[1])&&v[2]},open:0,
    rows:[{lab:'a = T',major:'a',v:'TFT'},{lab:'a = F',major:'a',v:'FFT'},{lab:'b = T',major:'b',v:'FTT'},{lab:'b = F',major:'b',v:'FFT'},{lab:'c = T',major:'c',v:'TFT'},{lab:'c = F',major:'c',v:'FTF'}],
    ins:{3:'x 3, y 5, done false, list [Rat, Cat, Dog], str Cat',7:'x 6, y 2, done false, list [Rat, Cat, Dog], str Cat',5:'x 6, y 2, done true, list [Rat, Cat, Dog], str Cat',6:'x 6, y 2, done true, list [Red, White], str Blue'},
    caption:'(a ∨ b) ∧ c. Major values in bold capitals, minor clauses from p<sub>a</sub>, p<sub>b</sub>, p<sub>c</sub>. Row is the truth-table row, all true first.'})},
  ch12_inf:function(){ch12_TL.truthTable('ch12-inf',{P:'(a ∨ b) ∧ c',major:'c',infeasible:[2,3,6],note:'Suppose the program can never produce rows 2, 3 and 6.',caption:'Struck rows cannot happen. With major clause c, every RACC pair used a struck row; the CACC pairs (1, 4) and (5, 4) remain.'})},
  ch12_chain:function(){ch12_chain()},
  ch12_lines:function(){ch12_lines()},
  ch12_abc:function(){ch12_abc()},
  ch12_reach:function(){ch12_reach()},
  ch12_dt:function(){ch12_dt()},
  ch12_pcb:function(){stepPlayer(ch12_host('ch12-pcb'),ch12_PCB)},
  ch12_pct:function(){ch12_TL.trace.panel('ch12-pct',{runner:ch12_TL.twins.thermostat,view:[26,44],
    sets:[{label:'PC, p true',inputs:ch12_in({curTemp:63,override:true,overTemp:70,timeSinceLastRun:12})},{label:'PC, p false',inputs:ch12_in({curTemp:63,override:true,overTemp:70,timeSinceLastRun:8})}],
    caption:'The two predicate coverage tests. Press a chip to change an input; boolean chips flip.'})},
  ch12_ccs:function(){ch12_TL.trace.panel('ch12-ccs',{runner:ch12_TL.twins.thermostat,view:[26,44],show:['lines','clauses'],
    sets:[{label:'Every clause true',inputs:ch12_in({curTemp:63,override:true,overTemp:70,timeSinceLastRun:12})},{label:'Every clause false',inputs:ch12_in({curTemp:66,override:false,overTemp:67,timeSinceLastRun:8})}],
    caption:'Two tests that satisfy clause coverage. Read the clause column: short circuit leaves some clauses not evaluated.'})},
  ch12_det:function(){ch12_TL.xorStepper('ch12-det',{P:'(a ∨ (b ∧ c)) ∧ d',c:'a',choose:true})},
  ch12_t84:function(){ch12_dups('ch12-t84',{names:['a','b','c','d'],P:function(v){return (v[0]||(v[1]&&v[2]))&&v[3]},open:4,
    rows:[{lab:'a = T',major:'a',v:'TTFT'},{lab:'a = F',major:'a',v:'FTFT'},{lab:'b = T',major:'b',v:'FTTT'},{lab:'b = F',major:'b',v:'FFTT'},{lab:'c = T',major:'c',v:'FTTT'},{lab:'c = F',major:'c',v:'FTFT'},{lab:'d = T',major:'d',v:'TTTT'},{lab:'d = F',major:'d',v:'TTTF'}],
    ins:{3:'curTemp 63, override true, overTemp 65, timeSinceLastRun 12; expected true',11:'curTemp 66, override true, overTemp 65, timeSinceLastRun 12; expected false',9:'curTemp 66, override true, overTemp 72, timeSinceLastRun 12; expected true',13:'curTemp 66, override false, overTemp 72, timeSinceLastRun 12; expected false',1:'curTemp 63, override true, overTemp 70, timeSinceLastRun 12; expected true',2:'curTemp 63, override true, overTemp 70, timeSinceLastRun 8; expected false'},
    caption:'(a ∨ (b ∧ c)) ∧ d, the CACC rows. Major values in bold capitals. Every test also sets dTemp 69, thresholdDiff 5, minLag 10.'})},
  ch12_cb:function(){stepPlayer(ch12_host('ch12-cb'),ch12_CB)},
  ch12_ct:function(){ch12_TL.trace.panel('ch12-ct',{runner:ch12_TL.twins.thermostat,view:[26,44],show:['lines','clauses'],
    sets:[{label:'Test 1: T t f t, expected true',inputs:ch12_in({curTemp:63,override:true,overTemp:65,timeSinceLastRun:12})},
      {label:'Test 2: F t f t, expected false',inputs:ch12_in({curTemp:66,override:true,overTemp:65,timeSinceLastRun:12})},
      {label:'Test 3: f T t t, expected true',inputs:ch12_in({curTemp:66,override:true,overTemp:72,timeSinceLastRun:12})},
      {label:'Test 4: f F t t, expected false',inputs:ch12_in({curTemp:66,override:false,overTemp:72,timeSinceLastRun:12})},
      {label:'Test 5: t t t T, expected true',inputs:ch12_in({curTemp:63,override:true,overTemp:70,timeSinceLastRun:12})},
      {label:'Test 6: t t t F, expected false',inputs:ch12_in({curTemp:63,override:true,overTemp:70,timeSinceLastRun:8})}],
    caption:'The six CACC tests. Every test sets dTemp to 69, thresholdDiff to 5 and minLag to 10.'})},
  ch12_tand:function(){ch12_txFig('ch12-tand',{names:['a','b'],P:function(v){return v[0]&&v[1]},code:ch12_TAC,orig:['if (a && b)','   S1;','else','   S2;'],open:4,CA:[1,2,3],PR:[1,2,4],prLab:'Branches',
    path:function(v){return v[0]?(v[1]?{l:[1,3,4],s:'S1 (line 4)'}:{l:[1,3,5,6],s:'the inner S2 (line 6)'}):{l:[1,8,9],s:'the outer S2 (line 9)'}},
    more:function(r){return r===4?'Here b is false, so a does not decide p.':r===3?'Here b is true, so a decides p.':''},
    caption:'The rows each set uses, and the branch the chosen row takes through the nested rewrite.'})},
  ch12_tx:function(){ch12_txFig('ch12-tx',{names:['a','b','c'],P:function(v){return (v[0]&&v[1])||v[2]},code:ch12_TXC,orig:['if ((a && b) || c)','   S1;','else','   S2;'],open:1,CA:[2,3,4,6],PR:[1,3,4,5,8],prLab:'Predicate',
    path:function(v){var a=v[0],b=v[1],c=v[2];if(a){if(b)return {l:[1,2,3],s:'S1 (line 3)'};return c?{l:[1,2,4,5,6],s:'S1 (line 6)'}:{l:[1,2,4,5,7,8],s:'S2 (line 8)'}}
      return c?{l:[9,10,11],s:'S1 (line 11)'}:{l:[9,10,12,13],s:'S2 (line 13)'}},
    caption:'The rows each criterion uses, and the branch the chosen row takes through the simplified rewrite.'})},
  ch12_se:function(){ch12_se()}
});
