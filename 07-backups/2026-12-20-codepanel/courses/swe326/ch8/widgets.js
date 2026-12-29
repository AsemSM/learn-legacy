/* SWE 326 Chapter 8 (graphs from specifications): models and hooks. Plan: STORY.md.
   Client CFGs and the tropical FSM use the test-graph system at the slides' layout; the FileADT call model, the elevator
   annotation, the Watch figures (combined CFGs, software structure, 9-state model) are one-off SVG drawn here at the
   slides' coordinates. Every figure opens complete on the professor's example. Keys checked in _verify/keys.js. */
var ch8_MOTION=!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
var ch8_TG=K.use('test-graph');
if(!document.getElementById('ch8-css')){var ch8_st=document.createElement('style');ch8_st.id='ch8-css';ch8_st.textContent=[
'.ch8-tab{font-size:14px;line-height:1.4;margin:0 0 12px}',
'.ch8-tab td,.ch8-tab th{padding:4px 8px;vertical-align:top}',
'.ch8-tab code{font-size:12.5px}',
'.ch8-pre{font-size:12.5px;margin:0 0 10px}',
'.ch8-bar{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;justify-content:center;margin:0 0 8px}',
'.ch8-bar label{max-width:100%}',
'.ch8-bar select{min-height:44px;font-size:15px;max-width:100%}',
'.ch8-bar button{min-height:44px;padding:0 16px;font-size:15px}',
'.ch8-say{font-size:14.5px;line-height:1.45;text-align:center;margin:8px 0 0;min-height:2.9em}',
'.ch8-say code{font-size:13px}',
/* call sequence model */
'.ch8-seq{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;align-items:center;margin:4px 0 10px;min-height:36px}',
'.ch8-seq span{font:600 13.5px var(--f-mono,monospace);padding:5px 8px;border:1.5px solid var(--fk-hair,#bbb);border-radius:6px;white-space:nowrap}',
'.ch8-seq span i{font-style:normal;color:var(--fk-ink2,#666);font-weight:400;margin-right:4px}',
'.ch8-seq span.bad{border-color:var(--fk-hit,#c0391f);color:var(--fk-hit,#c0391f)}',
'.ch8-seq span.warn{border-color:var(--fk-b,#9c6a06);color:var(--fk-b,#9c6a06)}',
'.ch8-rules{width:100%;border-collapse:collapse;font-size:13.5px;line-height:1.35}',
'.ch8-rules td{padding:5px 6px;border-top:1px solid var(--fk-hair,#ddd);vertical-align:top}',
'.ch8-rules td:first-child{font-weight:700;width:1.4em}',
'.ch8-rules td.st{white-space:nowrap;font-weight:600;text-align:right}',
'.ch8-rules tr.bad td.st{color:var(--fk-hit,#c0391f)}',
'.ch8-rules tr.warn td.st{color:var(--fk-b,#9c6a06)}',
'.ch8-rules tr.ok td.st{color:var(--fk-ok,#2b7149);font-weight:400}',
'@media (max-width:520px){.ch8-rules td.st{white-space:normal}}',
/* clickable states */
'.ch8-st{cursor:pointer}',
'.ch8-st:focus{outline:none}',
'.ch8-st:focus-visible rect{stroke:var(--fk-a);stroke-width:3}',
'@media (max-width:760px){.ch8-two{grid-template-columns:1fr!important}}',
'.ch8-two{display:grid;grid-template-columns:1fr 1fr;gap:10px 16px;align-items:start}',
'.ch8-two .fk{margin:0}',
'@media (max-width:520px){.ch8-wide figure.fk{overflow-x:auto;-webkit-overflow-scrolling:touch}.ch8-wide figure.fk>svg{min-width:var(--ch8-minw,600px);max-width:none}.ch8-wide figure.fk>figcaption{position:sticky;left:0;max-width:calc(100vw - 40px)}}',
'svg.ch8-big.ch8-big text{font-size:21px}svg.ch8-big.ch8-big text.s{font-size:19px}svg.ch8-big.ch8-big text.big{font-size:26px}',
/* prose helpers: display lines, definitions, symbol lists */
'.ch8-eq{text-align:center;font:600 16px var(--f-mono,monospace);margin:10px 0;letter-spacing:.01em}',
'.ch8-def{border-left:3px solid var(--fk-a,#2f6fb0);padding:4px 0 4px 12px;margin:10px 0}',
'.ch8-dt{font-weight:700}',
'.ch8-sym{margin:8px 0;padding:0;list-style:none;line-height:1.5}.ch8-sym li{margin:0 0 4px}.ch8-sym .ch8-dt{display:inline-block;min-width:9.5em}',
'@media (max-width:520px){.ch8-sym .ch8-dt{display:block;min-width:0}}',
/* Watch row stepper */
'.ch8-steps{display:flex;gap:10px;justify-content:center;align-items:center;margin:0 0 6px}',
'.ch8-steps button{min-height:44px;padding:0 16px;font-size:15px}',
'.ch8-steps{gap:6px;flex-wrap:wrap}.ch8-steps span{font-size:14px;color:var(--fk-ink2,#666);margin-right:4px}',
'.ch8-steps .ch8-num{min-width:44px;padding:0 10px}.ch8-steps .ch8-num[aria-pressed=true],.ch8-bar button[aria-pressed=true]{background:var(--fk-a-fill);border-color:var(--fk-a);font-weight:700}'
].join('\n');document.head.appendChild(ch8_st)}

/* ---------- small helpers ---------- */
function ch8_host(id){return document.getElementById(id)}
function ch8_esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function ch8_select(id,label,opts){return '<div class="ch8-bar"><label>'+label+' <select class="in" id="'+id+'">'+opts.map(function(o){return '<option value="'+o[0]+'">'+o[1]+'</option>'}).join('')+'</select></label></div>'}
var ch8_DEFS='<defs>'+[['ch8-ah','var(--fk-ink)'],['ch8-ahA','var(--fk-a)'],['ch8-ahH','var(--fk-hit)'],['ch8-ahB','var(--fk-b)']].map(function(m){
  return '<marker id="'+m[0]+'" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="'+m[1]+'"/></marker>'}).join('')+'</defs>';
function ch8_t(x,y,s,cls,anchor){return '<text x="'+x+'" y="'+y+'"'+(cls?' class="'+cls+'"':'')+' text-anchor="'+(anchor||'middle')+'">'+s+'</text>'}
function ch8_path(d,o){o=o||{};var col=o.col||'var(--fk-ink)',mk=o.mk===false?'':' marker-end="url(#'+(o.m||'ch8-ah')+')"';
  return '<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="'+(o.w||1.5)+'"'+(o.dash?' stroke-dasharray="6 5"':'')+mk+(o.id?' data-k="'+o.id+'"':'')+'/>'}
function ch8_fig(id,o){var host=ch8_host(id);if(!host)return null;
  var f=FIGK.figure(host,{viewBox:o.vb,max:o.max||520,title:o.title,desc:o.desc,caption:o.caption||''});
  f.svg.innerHTML+=ch8_DEFS+o.svg;if(o.big)f.svg.classList.add('ch8-big');return f}

/* ================= Sequencing constraints: the FileADT call model ================= */
var ch8_RULES=[
 {n:1,t:'An open(f) must be executed before every write(t)',must:true},
 {n:2,t:'An open(f) must be executed before every close()',must:true},
 {n:3,t:'A write(t) must not be executed after a close() unless an open(f) appears in between',must:true},
 {n:4,t:'A write(t) should be executed before every close()',must:false},
 {n:5,t:'A close() must not be executed after a close() unless an open(f) appears in between',must:true},
 {n:6,t:'An open(f) must not be executed after an open(f) unless a close() appears in between',must:true}];
/* seq: ['open','write','close',...]; returns for each rule the index (from 1) of the first call that breaks it, or 0.
   Rule 4 is read as the static check reads it: between the last open() and a close() there is a write(). */
function ch8_checkSeq(seq){var br=[0,0,0,0,0,0],opened=false,everOpen=false,lastClose=false,wroteSinceOpen=false,openSinceClose=false;
  function hit(i,k){if(!br[i])br[i]=k}
  seq.forEach(function(c,i){var k=i+1;
    if(c==='write'){if(!everOpen)hit(0,k);if(lastClose&&!openSinceClose)hit(2,k);wroteSinceOpen=true}
    else if(c==='close'){if(!everOpen)hit(1,k);else if(!wroteSinceOpen)hit(3,k);if(lastClose&&!openSinceClose)hit(4,k);lastClose=true;openSinceClose=false;opened=false}
    else if(c==='open'){if(opened)hit(5,k);everOpen=true;opened=true;wroteSinceOpen=false;openSinceClose=true}});
  return br}
var ch8_CALLTXT={open:'open(f)',write:'write(t)',close:'close()'};
function ch8_seqModel(){var h=ch8_host('ch8-seq');if(!h)return;
  var seq=['open','close'];
  var F=FIGK.figure(h,{html:'<div class="ch8-bar"><label>Next call <select class="in" id="ch8-seq-s"><option value="open">open(f)</option><option value="write">write(t)</option><option value="close">close()</option><option value="reset">start over (empty)</option></select></label><button type="button" class="btn" id="ch8-seq-b">Call it</button></div>'+
    '<div class="ch8-seq" aria-live="polite"></div><table class="ch8-rules"><tbody></tbody></table>',caption:'Choose a call and press Call it to add it to the sequence a client runs. Each rule says whether it still holds.',max:560});
  var sel=ch8_host('ch8-seq-s'),btn=ch8_host('ch8-seq-b'),box=F.fig.querySelector('.ch8-seq'),tb=F.fig.querySelector('.ch8-rules tbody');
  function draw(){var br=ch8_checkSeq(seq);
    box.innerHTML=seq.length?seq.map(function(c,i){var bad=br.some(function(b,j){return b===i+1&&ch8_RULES[j].must}),warn=!bad&&br.some(function(b,j){return b===i+1});
      return '<span data-ln="call:'+(i+1)+'" class="'+(bad?'bad':warn?'warn':'')+'"><i>'+(i+1)+'</i>'+ch8_CALLTXT[c]+'</span>'}).join(''):'<span><i>(no calls yet)</i></span>';
    tb.innerHTML=ch8_RULES.map(function(r,j){var b=br[j];return '<tr class="'+(b?(r.must?'bad':'warn'):'ok')+'"><td>'+r.n+'</td><td>'+ch8_esc(r.t)+'</td><td class="st">'+
      (b?'broken at call '+b+(r.must?': a fault':': a potential fault'):'holds')+'</td></tr>'}).join('')}
  btn.onclick=function(){if(sel.value==='reset')seq=[];else if(seq.length<8)seq.push(sel.value);draw()};
  draw()}

/* ================= Static checking on the client graphs ================= */
var ch8_CG={
 a:{G:{nodes:[1,2,3,4,5,6],edges:[[1,2],[1,3],[2,4],[3,4],[3,5],[5,3],[4,6]],init:[1],final:[6]},
    L:{1:[241,345],2:[188,433],3:[299,425],4:[241,503],5:[299,503],6:[241,592]},calls:{1:'open',2:'write',5:'write',6:'close'},
    notes:{1:'open(f)',2:'write(t)',5:'write(t)',6:'close()'},side:{2:'left'}},
 b:{G:{nodes:[1,2,3,4,5,6,7,8],edges:[[1,2],[1,3],[2,4],[3,4],[3,5],[4,8],[5,6],[5,7],[6,3],[7,3]],init:[1],final:[8]},
    L:{1:[573,316],2:[522,400],3:[628,400],4:[572,476],5:[684,465],6:[638,530],7:[719,530],8:[572,563]},calls:{1:'open',4:'write',5:'write',7:'close',8:'close'},
    notes:{1:'open(f)',4:'write(t)',5:'write(t)',7:'close()',8:'close()'},side:{4:'left',8:'left'}}};
/* the slides' static questions; from/to/avoid name calls; 'start' = the initial node; avoidAll = the start node counts too */
var ch8_SQ=[
 {k:'q1',t:'A path to a write() that does not go through an open()?',from:'start',to:'write',avoid:'open',avoidAll:true,rule:1},
 {k:'q2',t:'A path to a close() that does not go through an open()?',from:'start',to:'close',avoid:'open',avoidAll:true,rule:2},
 {k:'q3',t:'A path from a close() to a write()?',from:'close',to:'write',avoid:'open',rule:3},
 {k:'q4',t:'A path from an open() to a close() with no write()?',from:'open',to:'close',avoid:'write',rule:4},
 {k:'q5',t:'A path from a close() to a close() with no open()?',from:'close',to:'close',avoid:'open',rule:5},
 {k:'q6',t:'A path from an open() to an open() with no close()?',from:'open',to:'open',avoid:'close',rule:6}];
/* every simple path (or cycle back to its first node) from a node in 'from' to a node in 'to' whose inner nodes avoid 'avoid' */
function ch8_find(cg,q){var G=cg.G,c=cg.calls,succ={},out=[];G.nodes.forEach(function(n){succ[n]=[]});G.edges.forEach(function(e){succ[e[0]].push(e[1])});
  var src=q.from==='start'?G.init:G.nodes.filter(function(n){return c[n]===q.from}),dst=function(n){return c[n]===q.to},av=function(n){return c[n]===q.avoid};
  src.forEach(function(s){if(q.avoidAll&&av(s))return;(function go(p){var last=p[p.length-1];succ[last].forEach(function(m){
      if(m===p[0]&&p.length>1){if(dst(m))out.push(p.concat([m]));return}
      if(p.indexOf(m)>=0)return;if(dst(m))out.push(p.concat([m]));if(!av(m))go(p.concat([m]))})})([s])});
  return out}
function ch8_fmt(p){return '['+p.join(', ')+']'}
function ch8_static(hostId,gk,first){var h=ch8_host(hostId);if(!h)return;var cg=ch8_CG[gk];
  h.innerHTML=ch8_select(hostId+'-s','Is there',ch8_SQ.map(function(q){return [q.k,q.t.replace(/^A /,'a ')]}))+'<div id="'+hostId+'-f"></div><p class="ch8-say" aria-live="polite"></p>';
  var F=ch8_TG.figure(hostId+'-f',{G:cg.G,layout:cg.L,notes:cg.notes,noteSide:cg.side,title:'Client graph ('+gk+')',max:gk==='a'?360:400,maxH:gk==='a'?340:340,
    caption:'Each node is labelled with the FileADT call it makes.'}),sel=ch8_host(hostId+'-s'),say=h.querySelector('.ch8-say');
  function draw(){var q=ch8_SQ.filter(function(x){return x.k===sel.value})[0],P=ch8_find(cg,q),r=ch8_RULES[q.rule-1];
    F.set(P.map(function(p){return {path:p,role:r.must?'hit':'b'}}));
    say.innerHTML=P.length?'Yes: '+P.map(ch8_fmt).join(', ')+'. Rule '+q.rule+(r.must?' is a must rule, so this path would be a fault.':' is a should rule, so this path is a potential fault.'):
      (q.avoidAll?'No: the only initial node, 1, is the open(f), so every path starts with an open.':'No such path: rule '+q.rule+' cannot be broken on this graph.')}
  sel.value=first;sel.onchange=draw;draw()}
function ch8_staticA(){ch8_static('ch8-sa','a','q4')}
function ch8_staticB(){ch8_static('ch8-sb','b','q3')}

/* ================= Dynamic checking: what the program allows at node 3 ================= */
function ch8_feas(){var h=ch8_host('ch8-feas');if(!h)return;var cg=ch8_CG.a;
  h.innerHTML=ch8_select('ch8-feas-s','At node 3 the program',[['skip','may leave the loop at once'],['must','runs the loop body at least once']])+'<div id="ch8-feas-f"></div><p class="ch8-say" aria-live="polite"></p>';
  var F=ch8_TG.figure('ch8-feas-f',{G:cg.G,layout:cg.L,notes:cg.notes,noteSide:cg.side,title:'Client graph (a) with the test requirement [1, 3, 4, 6]',max:360,maxH:340,
    caption:'Blue: the requirement. Dashed amber: the path a test can actually run.'}),sel=ch8_host('ch8-feas-s'),say=h.querySelector('.ch8-say');
  function draw(){if(sel.value==='skip'){F.set({path:[1,3,4,6],role:'a'});F.walk([1,3,4,6]);
      say.innerHTML='A test can run [1, 3, 4, 6]. It opens and closes the file with no write in between, so the test reveals the potential fault. The requirement is <b>feasible</b>.'}
    else{F.set({path:[1,3,4,6],role:'a'});F.walk([1,3,5,3,4,6]);
      say.innerHTML='Every run goes through 5 before it reaches 4, as in [1, 3, 5, 3, 4, 6], so a write always comes first. [1, 3, 4, 6] is <b>infeasible</b>: the static violation never happens.'}}
  sel.value='must';sel.onchange=draw;draw()}

/* ================= FSM: the tropical depression (reading to state) ================= */
var ch8_TROP=[
 {k:'TD',name:'Tropical Depression',v:['circulation = yes','windspeed &lt; 39mph'],x:410,y:268},
 {k:'TS',name:'Tropical Storm',v:['circulation = yes','windspeed = 39..73 mph'],x:836,y:268},
 {k:'SE',name:'Something Else',v:['circulation = no','windspeed = 0..38 mph'],x:628,y:413},
 {k:'MH',name:'Major Hurricane',v:['circulation = yes','windspeed &gt;= 110 mph'],x:411,y:565},
 {k:'H',name:'Hurricane',v:['circulation = yes','windspeed 74..109 mph'],x:838,y:565}];
/* edges as drawn on the slide: [from, to, path d] */
var ch8_TROPE=[['TD','TS','M512 222C560 150 680 150 740 218'],['TS','TD','M694 266L556 266'],['TD','SE','M512 324L528 358'],['TS','SE','M738 330L730 357'],
 ['TS','H','M985 270C1020 300 1020 520 982 562'],['H','TS','M838 491L838 342'],['H','SE','M740 520L730 470'],['MH','SE','M512 520L528 470'],['MH','H','M556 563L695 563'],['H','MH','M740 612C700 680 560 680 512 606']];
function ch8_tropSvg(on){var s='';ch8_TROPE.forEach(function(e){s+=ch8_path(e[2],{})});
  ch8_TROP.forEach(function(n){var a=on===n.k;s+='<g data-n="'+n.k+'"><ellipse cx="'+n.x+'" cy="'+n.y+'" rx="140" ry="62" fill="'+(a?'var(--fk-a-fill)':'var(--fk-paper)')+'" stroke="'+(a?'var(--fk-a)':'var(--fk-ink)')+'" stroke-width="'+(a?3:1.5)+'"/>'+
    ch8_t(n.x,n.y-18,n.name,'b')+ch8_t(n.x,n.y+8,n.v[0],'s')+ch8_t(n.x,n.y+32,n.v[1],'s')+'</g>'});return s}
var ch8_READ=[
 {k:'r1',t:'circulation yes, wind 30 mph',st:'TD',say:'Circulation and wind under 39 mph: the Tropical Depression state.'},
 {k:'r2',t:'circulation yes, wind 55 mph',st:'TS',say:'Wind in 39..73 mph with circulation: Tropical Storm.'},
 {k:'r3',t:'circulation yes, wind 90 mph',st:'H',say:'74..109 mph: Hurricane.'},
 {k:'r4',t:'circulation yes, wind 120 mph',st:'MH',say:'110 mph or more: Major Hurricane.'},
 {k:'r5',t:'circulation no, wind 20 mph',st:'SE',say:'No circulation: Something Else, whatever the storm was before.'},
 {k:'r6',t:'circulation yes, wind 30 mph, pressure 1004 hPa',st:'TD',say:'Still Tropical Depression. Pressure is a variable too, but it is not one of the variables that define a state here.'}];
function ch8_trop(){var h=ch8_host('ch8-trop');if(!h)return;
  h.innerHTML=ch8_select('ch8-trop-s','Reading',ch8_READ.map(function(r){return [r.k,r.t]}))+'<div id="ch8-trop-f"></div><p class="ch8-say" aria-live="polite"></p>';
  var sel=ch8_host('ch8-trop-s'),say=h.querySelector('.ch8-say'),F=null;
  function draw(){var r=ch8_READ.filter(function(x){return x.k===sel.value})[0];
    F=ch8_fig('ch8-trop-f',{vb:'262 140 790 560',max:560,title:'Finite state machine with two variables: circulation and windspeed',big:true,caption:'Five states, each a set of values of circulation and windspeed; arrows are the transitions.',svg:ch8_tropSvg(r.st)});say.innerHTML=r.say}
  sel.value='r1';sel.onchange=draw;draw()}

/* ================= FSM annotations: the elevator door ================= */
function ch8_elev(){var s=
  '<g data-n="Closed"><ellipse cx="433" cy="331" rx="62" ry="31" fill="var(--fk-paper)" stroke="var(--fk-ink)" stroke-width="1.5"/>'+ch8_t(433,337,'Closed','b')+'</g>'+
  '<g data-n="Open"><ellipse cx="851" cy="331" rx="62" ry="31" fill="var(--fk-paper)" stroke="var(--fk-ink)" stroke-width="1.5"/>'+ch8_t(851,337,'Open','b')+'</g>'+
  '<g data-ln="tr">'+ch8_path('M478 306C560 230 730 230 808 304')+ch8_t(642,234,'open elevator door','b')+'</g>'+
  ch8_path('M484 316L520 388L548 388',{mk:false,w:1,col:'var(--fk-ink2)'})+ch8_path('M482 318L548 465',{mk:false,w:1,col:'var(--fk-ink2)'})+
  '<g data-ln="guard"><rect x="550" y="372" width="270" height="44" rx="4" fill="var(--fk-a-fill)" stroke="var(--fk-a)"/>'+ch8_t(562,400,'pre: elevSpeed = 0','b','start')+'</g>'+
  '<g data-ln="trigger"><rect x="552" y="450" width="378" height="44" rx="4" fill="var(--fk-b-fill)" stroke="var(--fk-b)"/>'+ch8_t(564,478,'trigger: openButton = pressed','b','start')+'</g>';
  ch8_fig('ch8-elev',{vb:'360 200 590 310',max:520,title:'A transition with a precondition and a triggering event',big:true,caption:'Pressing the button (the trigger) opens the door only if the elevator is not moving (the guard).',svg:s})}

/* ================= Covering an FSM: matrix on the tropical FSM ================= */
var ch8_TG_TROP={G:{nodes:['TD','TS','SE','MH','H'],edges:[['TD','TS'],['TS','TD'],['TD','SE'],['TS','SE'],['TS','H'],['H','TS'],['H','SE'],['MH','SE'],['MH','H'],['H','MH']],init:['TD'],final:['SE']},
  L:{TD:[410,268],TS:[836,268],SE:[628,413],MH:[411,565],H:[838,565]}};
var ch8_TROP_TESTS={
 NC:[['TD','TS','H','MH','SE']],
 EC:[['TD','TS','TD','SE'],['TD','TS','H','MH','H','TS','SE'],['TD','TS','H','SE'],['TD','TS','H','MH','SE']],
 EPC:[['TD','TS','TD','SE'],['TD','TS','SE'],['TD','TS','H','TS','TD','TS','H','SE'],['TD','TS','H','MH','H','MH','SE'],['TD','TS','H','MH','H','SE'],['TD','TS','H','MH','H','TS','H','TS','SE']]};
function ch8_cover(){var h=ch8_host('ch8-cov');if(!h)return;
  h.innerHTML=ch8_select('ch8-cov-s','Criterion',[['NC','State coverage (node coverage)'],['EC','Transition coverage (edge coverage)'],['EPC','Transition-pair coverage (edge-pair)']])+'<div id="ch8-cov-i" class="ch8-say"></div><div id="ch8-cov-m"></div>';
  var sel=ch8_host('ch8-cov-s'),info=ch8_host('ch8-cov-i');
  var ROWS={NC:'one row per state',EC:'one row per transition',EPC:'one row per pair of consecutive transitions'};
  function draw(){var c=sel.value;
    info.innerHTML='<p style="margin:.2em 0">Showing <b>'+sel.options[sel.selectedIndex].text+'</b>: '+ROWS[c]+'. Change the criterion above to change the rows. The tests, one column each:</p>'+
      '<p style="margin:.2em 0;font-family:var(--fk-mono,monospace);font-size:14px">'+ch8_TROP_TESTS[c].map(function(p,i){return 't'+(i+1)+' = ['+p.join(', ')+']'}).join('<br>')+'</p>'+
      '<p style="margin:.2em 0">A + in a cell means that test runs the row\'s requirement; +! or +d means it does so only with a sidetrip or detour. The # column counts the tests that run the row.</p>';ch8_TG.matrix('ch8-cov-m',{G:ch8_TG_TROP.G,layout:ch8_TG_TROP.L,tests:ch8_TROP_TESTS[c],crit:c,graphWidth:'34%',maxH:130,
    caption:c==='NC'?'One test visits all five states. The tester chose TD as initial state and SE as final state.':c==='EC'?'Four transitions enter the final state SE, and a test stops there, so at least four tests.':'Six transition pairs end in SE, so at least six tests.'})}
  sel.value='EC';sel.onchange=draw;draw()}

/* ================= Watch: the code, one method at a time ================= */
function ch8_watchCode(){var h=ch8_host('ch8-wcode');if(!h)return;
  var V=[['fields','Fields and constructor',ch8_W_FIELDS],['do','doTransition()',ch8_W_DO],['ct','changeTime() in class Time',ch8_W_CT]];
  h.innerHTML=ch8_select('ch8-wcode-s','Show',V.map(function(v){return [v[0],v[1]]}))+'<div id="ch8-wcode-c"></div>';var sel=ch8_host('ch8-wcode-s');
  function draw(){var v=V.filter(function(x){return x[0]===sel.value})[0];FIGK.figure(ch8_host('ch8-wcode-c'),{html:'<div style="max-height:380px;overflow:auto"><pre class="code ch8-pre">'+ch8_esc(v[2].join('\n'))+'</pre></div>',caption:v[0]==='ct'?'Some printings roll the hour with <code>if (hour &gt;= 12) hour = 0;</code>, which would show hour 0 on a 12-hour watch; this code uses <code>if (hour &gt; 12) hour = 1;</code>.':'Class Watch keeps three times; the inner class Time holds hour and minute.',max:520})}
  sel.value='do';sel.onchange=draw;draw()}

/* ================= Watch 1: combined CFGs, with the return edges ================= */
var ch8_CFGN={d1:[447,245,'1'],d2:[285,338,'2'],d3:[451,338,'3'],d4:[609,338,'4'],d5:[242,437,'5'],d6:[323,437,'6'],d7:[406,437,'7'],d8:[487,437,'8'],d9:[568,437,'9'],d10:[649,437,'10'],
  d11:[285,537,'11'],d12:[447,537,'12'],d13:[609,537,'13'],d14:[447,655,'14'],
  c1:[966,217,'1'],l2:[889,289,'2'],r2:[1073,289,'2'],l4:[838,361,'4'],r4:[1020,361,'4'],l6:[784,431,'6'],r6:[966,431,'6'],l8:[838,499,'8'],r8:[1020,499,'8'],l10:[889,570,'10'],r10:[1073,570,'10'],c12:[966,640,'12']};
var ch8_CFGE=[['d1','d2'],['d1','d3'],['d1','d4'],['d2','d5'],['d2','d6'],['d3','d7'],['d3','d8'],['d4','d9'],['d4','d10'],['d5','d11'],['d6','d11'],['d7','d12'],['d8','d12'],['d9','d13'],['d10','d13'],['d11','d14'],['d12','d14'],['d13','d14'],
  ['c1','l2'],['c1','r2'],['l2','l4'],['l2','l10'],['l4','l6'],['l4','l8'],['l6','l8'],['l8','l10'],['l10','c12'],['r2','r4'],['r2','r10'],['r4','r6'],['r4','r8'],['r6','r8'],['r8','r10'],['r10','c12']];
var ch8_CALLS={d6:{call:'M345 452Q700 120 944 210',ret:'M946 655Q560 790 330 462'},d8:{call:'M505 422Q760 140 948 228',ret:'M944 650Q660 640 497 462'},d10:{call:'M672 437Q860 380 946 234',ret:'M942 640Q760 600 662 460'}};
function ch8_line(a,b){var A=ch8_CFGN[a],B=ch8_CFGN[b],dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy),r=22;return 'M'+Math.round(A[0]+dx/L*r)+' '+Math.round(A[1]+dy/L*r)+'L'+Math.round(B[0]-dx/L*(r+1))+' '+Math.round(B[1]-dy/L*(r+1))}
function ch8_cfgSvg(pick){var s='<rect x="220" y="180" width="466" height="516" fill="none" stroke="var(--fk-ink2)"/><rect x="748" y="160" width="360" height="528" fill="none" stroke="var(--fk-ink2)"/>'+
  ch8_t(232,204,'doTransition()','b','start')+ch8_t(748,150,'changeTime()','b','start')+ch8_path('M447 196L447 220')+ch8_path('M966 168L966 192');
  ch8_CFGE.forEach(function(e){s+=ch8_path(ch8_line(e[0],e[1]))});
  Object.keys(ch8_CALLS).forEach(function(k){var on=k===pick,c=ch8_CALLS[k];
    s+='<g data-ln="call">'+ch8_path(c.call,{dash:true,col:on?'var(--fk-a)':'var(--fk-ink2)',m:on?'ch8-ahA':'ch8-ah',w:on?2.4:1.5})+'</g>';
    s+='<g data-ln="ret">'+ch8_path(c.ret,{dash:true,col:pick?(on?'var(--fk-a)':'var(--fk-hit)'):'var(--fk-ink2)',m:pick?(on?'ch8-ahA':'ch8-ahH'):'ch8-ah',w:pick?2.4:1.5})+'</g>'});
  Object.keys(ch8_CFGN).forEach(function(k){var n=ch8_CFGN[k],hl=pick&&(k===pick||k==='c1'||k==='c12');
    s+='<g data-ln="cfg:'+k+'"><circle cx="'+n[0]+'" cy="'+n[1]+'" r="22" fill="'+(hl?'var(--fk-a-fill)':'var(--fk-paper)')+'" stroke="'+(hl?'var(--fk-a)':'var(--fk-ink)')+'" stroke-width="'+(k==='d14'||k==='c12'?3:1.5)+'"/>'+ch8_t(n[0],n[1]+5,n[2],'b')+'</g>'});
  return s}
function ch8_cfgs(){var h=ch8_host('ch8-cfgs');if(!h)return;
  h.innerHTML=ch8_select('ch8-cfgs-s','changeTime() was called from',[['d6','node 6: watch.changeTime'],['d8','node 8: stopwatch.changeTime'],['d10','node 10: alarm.changeTime']])+'<div id="ch8-cfgs-f"></div><p class="ch8-say" aria-live="polite"></p>'+
    '<table class="plain ch8-tab"><tr><th>doTransition node</th><th>Code</th></tr>'+
    [['1','switch (mode)'],['2, 3, 4','if (button == NEXT), in case TIME, STOPWATCH, ALARM'],['5, 7, 9','mode = STOPWATCH, ALARM, TIME'],['6, 8, 10','watch, stopwatch, alarm .changeTime (button)'],['11, 12, 13','break'],['14','end of doTransition']].map(function(r){return '<tr><td>'+r[0]+'</td><td><code>'+ch8_esc(r[1])+'</code></td></tr>'}).join('')+
    '<tr><td>changeTime 1 to 12</td><td>entry at 1, the minute and hour updates in between, exit (return) at 12</td></tr></table>';
  var sel=ch8_host('ch8-cfgs-s'),say=h.querySelector('.ch8-say');
  function draw(){var k=sel.value,n=ch8_CFGN[k][2];
    ch8_fig('ch8-cfgs-f',{vb:'210 136 910 570',max:620,title:'The control flow graphs of doTransition and changeTime, linked by calls and returns',caption:'Dashed: calls into changeTime and returns out of node 12.',svg:ch8_cfgSvg(k)});
    var oth=['6','8','10'].filter(function(x){return x!==n});
    say.innerHTML='Blue: the call from node '+n+' and the return it needs. Red: 12 → '+oth[0]+' and 12 → '+oth[1]+' are in the graph too. Nothing in the graph says which return to take, so node 12 is nondeterministic.'}
  sel.value='d6';sel.onchange=draw;draw()}

/* ================= Watch 2: software structure ================= */
function ch8_struct(){var bx=function(x,y,t){return '<g data-ln="m:'+t+'"><rect x="'+(x-111)+'" y="'+(y-46)+'" width="222" height="92" rx="10" fill="var(--fk-paper)" stroke="var(--fk-ink)" stroke-width="1.5"/>'+ch8_t(x,y+8,t,'big')+'</g>'};
  var s=bx(485,259,'inMain')+bx(485,480,'inDoTransition')+bx(855,480,'inChangeTime')+
  ch8_path('M485 306L485 432')+ch8_t(492,336,'button','','start')+
  ch8_path('M390 434C380 400 400 370 410 308')+ch8_t(380,362,'button==NEXT /','','end')+ch8_t(380,384,'change mode','','end')+
  ch8_path('M577 434C590 400 650 400 660 440C670 470 700 478 742 480')+ch8_t(600,372,'button==UP or','','start')+ch8_t(600,394,'button==DOWN','','start')+
  ch8_path('M765 528C760 560 690 568 680 540C670 500 640 490 598 488')+ch8_t(545,566,'??? Not clear what','','start')+ch8_t(545,588,'triggers this ...','','start')+
  ch8_path('M855 434C840 330 700 290 598 266')+ch8_t(615,220,'??? Should inChangeTime','','start')+ch8_t(615,243,'transit back to inMain???','','start')+
  ch8_path('M905 434C895 340 950 340 945 432')+ch8_t(842,323,'button==UP / change','','start')+ch8_t(842,346,'hour, minute','','start')+
  ch8_path('M908 528C898 620 950 620 945 530')+ch8_t(795,622,'button==DOWN /','','start')+ch8_t(795,645,'change hour, minute','','start');
  ch8_fig('ch8-struct',{vb:'225 196 850 465',max:600,title:'An FSM for Watch built from the structure of the software: one state per method',big:true,caption:'The question marks are on the original drawing: the structure does not say what triggers these transitions.',svg:s})}

/* ================= Watch 3: the state count, step by step ================= */
var ch8_COUNT=[
 {k:'raw',t:'1. Every value of every state variable',rows:[['mode','TIME, STOPWATCH, ALARM','3'],['watch::hour, watch::minute','any int','infinite'],['stopwatch::hour, ::minute','any int','infinite'],['alarm::hour, ::minute','any int','infinite']],
  f:'3 × ∞ × ∞ × ... = infinitely many states',say:'hour and minute are ints, so in theory each has infinitely many values.'},
 {k:'time',t:'2. Treat them as units of time',rows:[['mode','TIME, STOPWATCH, ALARM','3'],['watch','24 hours × 60 minutes','1440'],['stopwatch','24 hours × 60 minutes','1440'],['alarm','24 hours × 60 minutes','1440']],
  f:'1440 × 1440 × 1440 × 3 = 8,957,952,000 states',say:'The book lets an hour take 24 values and a minute 60, so each time has 24 × 60 = 1440 values, and the mode adds a factor of 3. Still far too many.'},
 {k:'group',t:'3. Group values that behave alike',rows:[['mode','TIME, STOPWATCH, ALARM','3'],['watch','12:00, 12:01..12:59, 01:00..11:59','3'],['stopwatch','12:00, 12:01..12:59, 01:00..11:59','3'],['alarm','12:00, 12:01..12:59, 01:00..11:59','3']],
  f:'3 × 3 × 3 × 3 = 81 states',say:'The rollovers at noon and midnight and from one hour to the next are the special cases, so 12:00 stands alone and the rest fall into two ranges.'},
 {k:'mode',t:'4. Only the current mode\'s time matters',rows:[['mode = TIME','watch: 12:00, 12:01..12:59, 01:00..11:59','3'],['mode = STOPWATCH','stopwatch: the same three groups','3'],['mode = ALARM','alarm: the same three groups','3']],
  f:'3 + 3 + 3 = 9 states',say:'In TIME mode only the watch is shown and changed, so a state pairs one mode with one group of its own time. Each mode gives 3 states and no state is in two modes, so the counts add instead of multiply.'}];
/* one button per step (the reading system's beats press them by label) */
var ch8_COUNTB={raw:'Every value',time:'Units of time',group:'Groups',mode:'Current mode'};
function ch8_count(){var h=ch8_host('ch8-count');if(!h)return;var cur='group';
  h.innerHTML='<div class="ch8-bar" role="group" aria-label="Step">'+ch8_COUNT.map(function(c){return '<button type="button" class="btn" data-k="'+c.k+'" title="'+ch8_esc(c.t)+'">'+ch8_COUNTB[c.k]+'</button>'}).join('')+'</div><div id="ch8-count-f"></div>';
  var bs=[].slice.call(h.querySelectorAll('.ch8-bar button'));bs.forEach(function(b){b.onclick=function(){cur=b.getAttribute('data-k');draw()}});
  function draw(){var c=ch8_COUNT.filter(function(x){return x.k===cur})[0];bs.forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-k')===cur))});
    FIGK.figure(ch8_host('ch8-count-f'),{html:'<table class="plain ch8-tab"><tr><th>State variable</th><th>Values</th><th>Count</th></tr>'+c.rows.map(function(r){return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td><td>'+r[2]+'</td></tr>'}).join('')+'</table>'+
      '<p class="ch8-say" style="font-size:16px"><b>'+c.t+': '+c.f+'</b></p><p class="ch8-say">'+c.say+'</p>',caption:'',max:560})}
  draw()}

/* ================= Watch 3: drawing one mode's transitions, button by button ================= */
var ch8_ROWSTEP=[
 {f:0,b:'up',t:1,d:'M262 205L321 205',lx:292,ly:197,say:'12:00 and press up. changeTime adds a minute: 12:01, which lies in 12:01..12:59. Draw <b>up</b> from 12:00 to 12:01..12:59.'},
 {f:0,b:'down',t:2,d:'M145 255C250 325 630 325 733 257',lx:440,ly:331,say:'12:00 and press down. minute becomes &minus;1, so it is set to 59 and hour drops to 11: 11:59, in 01:00..11:59. Draw <b>down</b> from 12:00 to 01:00..11:59.'},
 {f:1,b:'up',t:2,d:'M557 205L616 205',lx:587,ly:197,say:'12:01..12:59 and press up. Inside the range the time stays in the group (a self-loop, often left out). From 12:59: minute 60 becomes 0 and hour 13 becomes 1, so 01:00. Draw <b>up</b> to 01:00..11:59.'},
 {f:1,b:'down',t:0,d:'M323 227L264 227',lx:292,ly:249,say:'12:01..12:59 and press down. From 12:01, one minute less is 12:00. Draw <b>down</b> to 12:00.'},
 {f:2,b:'up',t:0,d:'M735 175C630 105 250 105 147 173',lx:440,ly:112,say:'01:00..11:59 and press up. From 11:59: minute 60 becomes 0 and hour 11 becomes 12, so 12:00. Draw <b>up</b> to 12:00.'},
 {f:2,b:'down',t:1,d:'M618 227L559 227',lx:587,ly:249,say:'01:00..11:59 and press down. From 01:00: minute 59, and hour 0 becomes 12, so 12:59. Draw <b>down</b> to 12:01..12:59. Six edges: every state has met every button.'}];
function ch8_rowSvg(k){var s='',cur=ch8_ROWSTEP[k];
  ch8_ROWSTEP.forEach(function(e,i){if(i>k)return;var on=i===k;
    s+=ch8_path(e.d,{col:on?'var(--fk-a)':'var(--fk-ink)',m:on?'ch8-ahA':'ch8-ah',w:on?2.6:1.5})+ch8_t(e.lx,e.ly,e.b,'s'+(on?' b':''))});
  for(var c=0;c<3;c++){var x=[145,440,735][c],y=215,on=c===cur.f,to=c===cur.t;
    s+='<g data-ln="w:0,'+c+'"><rect x="'+(x-115)+'" y="'+(y-38)+'" width="230" height="76" rx="6" fill="'+(on?'var(--fk-a-fill)':'var(--fk-paper)')+'" stroke="'+(on||to?'var(--fk-a)':'var(--fk-ink)')+'" stroke-width="'+(on?3:to?2.2:1.5)+'"'+(to&&!on?' stroke-dasharray="6 4"':'')+'/>'+
      ch8_t(x,y-8,'mode = TIME','b')+ch8_t(x,y+22,'watch = '+ch8_WVAL[c],'s')+'</g>'}
  return s}
function ch8_row(){var h=ch8_host('ch8-row');if(!h)return;var k=0;
  /* one button per step: the reading system's beats press them by label */
  h.innerHTML='<div class="ch8-steps" role="group" aria-label="Step"><span>Step</span>'+[0,1,2,3,4,5].map(function(i){return '<button type="button" class="btn ch8-num" data-i="'+i+'" aria-label="Step '+(i+1)+'">'+(i+1)+'</button>'}).join('')+'</div><div id="ch8-row-f"></div><p class="ch8-say" aria-live="polite"></p>';
  var say=h.querySelector('.ch8-say'),bs=[].slice.call(h.querySelectorAll('.ch8-num'));
  function draw(){ch8_fig('ch8-row-f',{vb:'15 88 850 254',max:680,big:true,title:'The TIME row of the Watch FSM, one transition per state and button',
      caption:'Filled: the state we start from. Dashed outline: where the button leads. Blue: the edge drawn in this step.',svg:ch8_rowSvg(k)});
    say.innerHTML='Step '+(k+1)+' of 6: '+ch8_ROWSTEP[k].say;bs.forEach(function(b,i){b.setAttribute('aria-pressed',String(i===k))})}
  bs.forEach(function(b,i){b.onclick=function(){k=i;draw()}});draw()}

/* ================= Watch 3: the 9-state model, next transitions for one state ================= */
var ch8_WX=[280,600,960],ch8_WY=[215,413,611],ch8_WMODE=['TIME','STOP','ALARM'],ch8_WVAR=['watch','stopw','alarm'],ch8_WVAL=['12:00','12:01..12:59','01:00..11:59'];
function ch8_box(r,c,on){var x=ch8_WX[c],y=ch8_WY[r];return '<g class="ch8-st" data-ln="w:'+r+','+c+' wm:'+r+'" tabindex="0" role="button" data-r="'+r+'" data-c="'+c+'" aria-label="mode '+ch8_WMODE[r]+', '+ch8_WVAR[r]+' '+ch8_WVAL[c]+'"><rect x="'+(x-118)+'" y="'+(y-34)+'" width="236" height="68" rx="6" fill="'+(on?'var(--fk-a-fill)':'var(--fk-paper)')+'" stroke="'+(on?'var(--fk-a)':'var(--fk-ink)')+'" stroke-width="'+(on?3:1.5)+'"/>'+
  ch8_t(x-106,y-7,'mode = '+ch8_WMODE[r],'b','start')+ch8_t(x-106,y+22,ch8_WVAR[r]+' = '+ch8_WVAL[c],'s','start')+'</g>'}
function ch8_nineSvg(sr,sc){var s='',lab=function(x,y,t){return ch8_t(x,y,t,'s ko')};
  for(var r=0;r<3;r++){var y=ch8_WY[r];
    s+=ch8_path('M398 '+(y-10)+'L480 '+(y-10))+lab(440,y-16,'up')+ch8_path('M482 '+(y+12)+'L400 '+(y+12))+lab(440,y+32,'down');
    s+=ch8_path('M718 '+(y-10)+'L840 '+(y-10))+lab(780,y-16,'up')+ch8_path('M842 '+(y+12)+'L720 '+(y+12))+lab(780,y+32,'down');
    s+=ch8_path('M280 '+(y+34)+'C380 '+(y+80)+' 860 '+(y+80)+' 950 '+(y+36))+lab(615,y+76,'down');
    s+=ch8_path('M960 '+(y-34)+'C860 '+(y-80)+' 380 '+(y-80)+' 290 '+(y-36))+lab(615,y-66,'up')}
  if(sr!=null){var nr=(sr+1)%3,x0=ch8_WX[sc],y0=ch8_WY[sr];
    for(var c=0;c<3;c++){var x1=ch8_WX[c],y1=ch8_WY[nr],d;
      if(nr>sr)d='M'+(x0+(c-1)*30)+' '+(y0+34)+'C'+(x0+(c-1)*30)+' '+(y0+100)+' '+(x1)+' '+(y1-100)+' '+(x1)+' '+(y1-36);
      else d='M'+(x0+(c-1)*30)+' '+(y0-34)+'C'+(x0+(c-1)*60)+' '+(y0-240)+' '+(1110)+' '+(y1-120)+' '+(x1+118*(c===2?0.6:0.9))+' '+(y1-36);
      s+=ch8_path(d,{dash:true,col:'var(--fk-a)',m:'ch8-ahA',w:2.2})}
    s+=lab(x0+40,nr>sr?y0+60:y0-60,'next ×3')}
  for(r=0;r<3;r++)for(c=0;c<3;c++)s+=ch8_box(r,c,r===sr&&c===sc);return s}
function ch8_nine(){var h=ch8_host('ch8-nine');if(!h)return;var cur=[0,0];
  h.innerHTML='<div id="ch8-nine-f"></div><p class="ch8-say" aria-live="polite"></p>';var say=h.querySelector('.ch8-say');
  function draw(){var f=ch8_fig('ch8-nine-f',{vb:'150 110 990 590',max:660,title:'The 9-state model of Watch built from its state variables',big:true,caption:'Click a state: its three next transitions are drawn dashed. Up and down are drawn for every state.',svg:ch8_nineSvg(cur[0],cur[1])});
    [].forEach.call(f.svg.querySelectorAll('.ch8-st'),function(g){var go=function(){cur=[+g.getAttribute('data-r'),+g.getAttribute('data-c')];draw();var n=ch8_host('ch8-nine-f').querySelector('.ch8-st[data-r="'+cur[0]+'"][data-c="'+cur[1]+'"]');if(n)n.focus()};
      g.onclick=go;g.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}}});
    var nm=ch8_WMODE[(cur[0]+1)%3],v=['watch','stopwatch','alarm'][(cur[0]+1)%3];
    say.innerHTML='From mode = '+ch8_WMODE[cur[0]]+', next goes to mode = '+nm+', but to which of its three states depends on the '+v+' value, which this state does not record. Three transitions on the same input: nondeterminism.'}
  draw()}

var ch8_W_FIELDS=[
'public class Watch',
'{',
'   // Constant values for the button (inputs)',
'   private static final int NEXT = 0;',
'   private static final int UP   = 1;',
'   private static final int DOWN = 2;',
'   // Constant values for the state',
'   private static final int TIME      = 5;',
'   private static final int STOPWATCH = 6;',
'   private static final int ALARM     = 7;',
'   // Primary state variable',
'   private int mode = TIME;',
'   // Three separate times, one for each state',
'   private Time watch, stopwatch, alarm;',
'',
'   public Watch ()  // Constructor',
'   {',
'      watch = new Time();',
'      stopwatch = new Time();',
'      alarm = new Time();',
'   }',
'   // Inner class keeps track of hours and minutes',
'   public class Time',
'   {',
'      private int hour   = 0;',
'      private int minute = 0;',
'      ...'];
var ch8_W_DO=[
'public void doTransition (int button)  // Handles inputs',
'{',
'   switch (mode)',
'   {',
'      case TIME:',
'         if (button == NEXT)',
'            mode = STOPWATCH;',
'         else',
'            watch.changeTime (button);',
'         break;',
'      case STOPWATCH:',
'         if (button == NEXT)',
'            mode = ALARM;',
'         else',
'            stopwatch.changeTime (button);',
'         break;',
'      case ALARM:',
'         if (button == NEXT)',
'            mode = TIME;',
'         else',
'            alarm.changeTime (button);',
'         break;',
'      default:',
'         break;',
'   }',
'}  // end doTransition()'];
var ch8_W_CT=[
'// Increases or decreases the time.',
'// Rolls around when necessary.',
'public void changeTime (int button)',
'{',
'   if (button == UP)',
'   {',
'      minute += 1;',
'      if (minute >= 60)',
'      {',
'         minute = 0;',
'         hour += 1;',
'         if (hour > 12)',
'            hour = 1;',
'      }',
'   }',
'   else if (button == DOWN)',
'   {',
'      minute -= 1;',
'      if (minute < 0)',
'      {',
'         minute = 59;',
'         hour -= 1;',
'         if (hour <= 0)',
'            hour = 12;',
'      }',
'   }',
'}  // end changeTime()'];

Object.assign(AFTER,{
  ch8_seqModel:function(){ch8_seqModel()},
  ch8_staticA:function(){ch8_staticA()},
  ch8_staticB:function(){ch8_staticB()},
  ch8_feas:function(){ch8_feas()},
  ch8_trop:function(){ch8_trop()},
  ch8_elev:function(){ch8_elev()},
  ch8_cover:function(){ch8_cover()},
  ch8_watchCode:function(){ch8_watchCode()},
  ch8_cfgs:function(){ch8_cfgs()},
  ch8_struct:function(){ch8_struct()},
  ch8_count:function(){ch8_count()},
  ch8_row:function(){ch8_row()},
  ch8_nine:function(){ch8_nine()}
});
