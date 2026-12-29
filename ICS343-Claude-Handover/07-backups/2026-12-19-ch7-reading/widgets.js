/* SWE 326 Chapter 7: models and hooks. Graphs use the test-graph system at the slides' layout (A to F from deck 7 s03,
   f1 to f6 laid out as the exercise template draws it); the two s08 examples and the s06 call-site figure are redrawn
   one-offs at the slide's layout; the coupling trace panel runs the trash twin of the test-logic trace kit, so every
   value and every line it shows comes from running the code. Every figure opens complete on the professor's example. */
var ch7_TG=K.use('test-graph'),ch7_TL=K.use('test-logic');
if(!document.getElementById('ch7-css')){var ch7_st=document.createElement('style');ch7_st.id='ch7-css';ch7_st.textContent=[
'.ch7-tab{font-size:14px;line-height:1.4;margin:0 0 12px}',
/* prose: notation on its own display line, short lists, quantifiers */
'.ch7-eq{font:14px/1.6 var(--f-mono,ui-monospace,Consolas,monospace);margin:6px 0 12px;padding:2px 0 2px 12px;border-left:3px solid var(--fk-hair,#ccc);white-space:pre-wrap;overflow-wrap:anywhere}',
'.ch7-eq b{font-weight:600}',
'.ch7-ol{margin:4px 0 12px;padding-left:1.5em}.ch7-ol li{margin:3px 0}',
'.ch7-ol em{font-style:normal;text-decoration:underline;text-decoration-thickness:1.5px;text-underline-offset:3px}',
'.ch7-qpre{font-size:13.5px;line-height:1.45;margin:8px 0 0;font-weight:400}',
'.ch7-qfig{display:block;margin:8px 0 0;color:var(--ink,#222)}',
'.ch7-fk svg .ch7-dim{opacity:.28}',
'.ch7-tab td,.ch7-tab th{padding:4px 8px;vertical-align:top}',
'.ch7-tab code{font-size:12.5px}',
'.ch7-cap{font-size:13px;margin:-4px 0 12px}',
'.ch7-bar{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;justify-content:center;margin:0 0 10px}',
'.ch7-bar label{max-width:100%}.ch7-bar select{min-height:44px;font-size:15px;max-width:100%}',
'.ch7-say{font-size:14.5px;line-height:1.45;margin:8px 0 0;text-align:center}',
/* code listings: book numbers in a muted gutter that does not copy */
'.ch7-code{font:12.5px/1.55 var(--f-mono,ui-monospace,Consolas,monospace);border:1px solid var(--fk-hair,#ccc);border-radius:6px;padding:6px 0;overflow-x:auto;background:var(--fk-paper,#fff);color:var(--fk-ink,#222);margin:0}',
'.ch7-run .ch7-code{line-height:1.42}',
'.ch7-l{display:flex;white-space:pre;padding:0 10px 0 0;min-width:max-content;border-left:3px solid transparent}',
'.ch7-n{display:inline-block;width:2.2em;text-align:right;padding-right:.8em;color:var(--fk-ink2,#777);user-select:none;-webkit-user-select:none;flex:none}',
'.ch7-l.on{background:rgba(127,127,127,.13);border-left-color:var(--fk-ink2,#777)}',
'.ch7-l.ld .ch7-t{color:var(--fk-b);font-weight:600}.ch7-l.fu .ch7-t{color:var(--fk-a);font-weight:600}',
'.ch7-tag{margin-left:1.2em;font:600 12px var(--fk-f-label,system-ui);color:var(--fk-ink2,#666);align-self:center}',
'.ch7-l.ld .ch7-tag{color:var(--fk-b)}.ch7-l.fu .ch7-tag{color:var(--fk-a)}',
'.ch7-gapl{color:var(--fk-ink2,#777);padding-left:2.9em;line-height:1.1}',
'.ch7-two{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:10px;align-items:start}',
'.ch7-two svg text.test-graph-note{font-size:19px!important}',
'.ch7-two figure{margin:0}',
'.ch7-cf{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:10px;align-items:start}',
'.ch7-cf figure{margin:0}',
'.ch7-nav{display:flex;gap:6px;align-items:center;justify-content:center}',
'.ch7-nav button{min-height:44px;min-width:76px;font-size:15px}',
'.ch7-where{font-size:13.5px;color:var(--fk-ink2,#666);margin-left:6px}',
'.ch7-sm{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}',
'.ch7-fk .ch7-sm.sm{display:flex;max-width:none;margin:0 0 10px;justify-content:flex-start}',
'.ch7-fk .ch7-sm.sm>button,.ch7-sm>button{all:revert;min-height:44px;min-width:72px;font:600 15px var(--f-mono,monospace);border:1.5px solid var(--fk-hair,#bbb);background:var(--fk-paper,#fff);color:var(--fk-ink,#222);border-radius:6px;cursor:pointer;padding:0 10px}',
'.ch7-fk .ch7-sm.sm>button[aria-pressed=true],.ch7-sm>button[aria-pressed=true]{background:var(--fk-ink,#222);color:var(--fk-paper,#fff);border-color:var(--fk-ink,#222)}',
/* the coupling trace panel */
'.ch7-run{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:14px;align-items:start}',
'.ch7-run2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}',
'.ch7-unit{font:600 13px var(--fk-f-label,system-ui);color:var(--fk-ink2,#666);margin:0 0 4px}',
'.ch7-flow{font-size:14px;line-height:1.5;margin:0 0 10px}',
'.ch7-flow p{margin:0 0 4px}',
'.ch7-pt{font-size:13.5px;border-collapse:collapse;width:100%}',
'.ch7-pt td,.ch7-pt th{padding:4px 6px;border-bottom:1px solid var(--fk-hair,#ddd);text-align:center;white-space:nowrap}',
'.ch7-pt td:first-child,.ch7-pt th:first-child{text-align:left;font-family:var(--f-mono,monospace);font-size:12.5px}',
'.ch7-pt th.cur,.ch7-pt td.cur{background:rgba(127,127,127,.13)}',
'.ch7-pt td.y{color:var(--fk-ok);font-weight:700}',
'.ch7-pt tr.inf td{color:var(--fk-hit)}',
'.ch7-pt tr.inf td.why{white-space:normal;text-align:left;font-size:12.5px}',
'.ch7-scroll{overflow-x:auto}',
'@media (min-width:1000px){html.lay-wide .slide:has(>.panel .ch7-full){display:block!important}html.lay-wide .slide>.panel:has(.ch7-full){position:static!important;max-height:none!important;overflow:visible!important;margin-top:18px}html.lay-wide .slide:has(>.panel .ch7-full)>.card .body{max-width:75ch}}',
/* stack model */
'.ch7-steps{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin:6px 0 0}',
'.ch7-step{display:flex;flex-direction:column;align-items:center;gap:4px;min-width:74px}',
'.ch7-step code{font-size:13px}',
'.ch7-stk{display:flex;flex-direction:column-reverse;border:1.5px solid var(--fk-ink,#222);border-top:0;width:46px;height:78px;justify-content:flex-start}',
'.ch7-stk span{height:24px;border-top:1px solid var(--fk-hair,#ccc);font:600 13px/24px var(--f-mono,monospace);text-align:center}',
'.ch7-stk.bad{border-color:var(--fk-hit)}',
'.ch7-res{font-size:12.5px;color:var(--fk-ink2,#666);text-align:center;min-height:2.6em;max-width:92px;line-height:1.3}',
'.ch7-res.bad{color:var(--fk-hit);font-weight:600}',
'.ch7-units{display:flex;gap:14px;justify-content:center;margin:0 0 8px}',
'.ch7-units span{border:1.5px solid var(--fk-ink,#222);border-radius:999px;padding:4px 12px;font:600 14px var(--f-mono,monospace)}',
/* example 2 */
'.ch7-fk svg .ch7-nd{cursor:pointer}',
'.ch7-fk svg .ch7-nd rect{fill:var(--fk-paper);stroke:var(--fk-ink);stroke-width:1.5}',
'.ch7-fk svg .ch7-nd.ld rect{stroke:var(--fk-b);stroke-width:3;fill:var(--fk-b-fill)}',
'.ch7-fk svg .ch7-nd.fu rect{stroke:var(--fk-a);stroke-width:3;fill:var(--fk-a-fill)}',
'.ch7-fk svg .ch7-nd.out{opacity:.5}',
'.ch7-fk svg .ch7-nd.sel rect{stroke-width:3.6}',
'.ch7-fk svg .ch7-e{stroke:var(--fk-ink);stroke-width:1.4;fill:none}',
'.ch7-fk svg .ch7-e.a{stroke:var(--fk-a);stroke-width:3}.ch7-fk svg .ch7-e.b{stroke:var(--fk-b);stroke-width:3}.ch7-fk svg .ch7-e.hit{stroke:var(--fk-hit);stroke-width:3}',
'.ch7-fk svg .lab-a{fill:var(--fk-a);font-weight:600}.ch7-fk svg .lab-b{fill:var(--fk-b);font-weight:600}.ch7-fk svg .lab-h{fill:var(--fk-hit);font-weight:600}',
'@media (max-width:760px){.ch7-two,.ch7-cf,.ch7-run{grid-template-columns:minmax(0,1fr)}.ch7-run>div{min-width:0}}',
'@media (max-width:520px){.ch7-run2{grid-template-columns:minmax(0,1fr)}.ch7-tab{font-size:13.5px}}'
].join('\n');document.head.appendChild(ch7_st)}

/* ---------- small helpers ---------- */
function ch7_h(id){return document.getElementById(id)}
function ch7_sel(id,label,opts){return '<div class="ch7-bar"><label>'+label+' <select class="in" id="'+id+'">'+opts.map(function(o){return '<option value="'+o[0]+'">'+o[1]+'</option>'}).join('')+'</select></label></div>'}
var ch7_DEFS='<defs><marker id="ch7-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--fk-ink)"/></marker>'+
  '<marker id="ch7-ahh" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--fk-paper)" stroke="var(--fk-ink)" stroke-width="1.2"/></marker></defs>';
function ch7_t(x,y,s,cls,anchor){return '<text x="'+x+'" y="'+y+'"'+(cls?' class="'+cls+'"':'')+' text-anchor="'+(anchor||'middle')+'">'+s+'</text>'}
function ch7_box(x,y,w,h,txt,cls){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="4" class="'+(cls||'dev')+'"/>'+(txt?ch7_t(x+w/2,y+h/2+5,txt,'mono'):'')}
function ch7_ln(d,dash,cls){return '<path d="'+d+'" class="'+(cls||'ink')+'" marker-end="url(#ch7-ah)"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>'}
function ch7_fig(id,o){var host=ch7_h(id);if(!host)return null;host.classList.add('ch7-fk');
  var f=FIGK.figure(host,{viewBox:o.vb,max:o.max||520,title:o.title,desc:o.desc,caption:o.caption});
  f.svg.innerHTML+=ch7_DEFS+o.svg;return f}
/* a code listing: lines (array), o = {start, nums, on, ld, fu, tags:{line:html}, show:[lines] (null = all)} */
function ch7_list(lines,o){o=o||{};var st=o.start||1,h='<div class="ch7-code">',prev=null;
  lines.forEach(function(l,i){var n=st+i;if(o.show&&o.show.indexOf(n)<0)return;
    if(o.show&&prev!==null&&n!==prev+1)h+='<div class="ch7-gapl">⋮</div>';prev=n;
    var c=[];if(o.on&&o.on.indexOf(n)>=0)c.push('on');if(o.ld&&o.ld.indexOf(n)>=0)c.push('ld');if(o.fu&&o.fu.indexOf(n)>=0)c.push('fu');
    h+='<div class="ch7-l '+c.join(' ')+'"><span class="ch7-n">'+(o.nums===false?'':n)+'</span><span class="ch7-t">'+ch7_esc(l)+'</span>'+(o.tags&&o.tags[n]?'<span class="ch7-tag">'+o.tags[n]+'</span>':'')+'</div>'});
  return h+'</div>'}

/* ---------- the graphs ---------- */
var ch7_GR={
 af:{G:{nodes:['A','B','C','D','E','F'],edges:[['A','B'],['A','C'],['A','D'],['C','E'],['C','F'],['D','F']],init:['A'],final:['B','E','F']},
    L:{A:[379,413],B:[305,489],C:[379,489],D:[453,489],E:[334,572],F:[423,572]}},
 cg:{G:{nodes:['f1','f2','f3','f4','f5','f6'],edges:[['f1','f2'],['f1','f3'],['f2','f3'],['f3','f4'],['f3','f5'],['f4','f6'],['f5','f6']],init:['f1'],final:['f2','f6']},
    L:{f1:[70,0],f2:[0,70],f3:[70,140],f4:[0,210],f5:[140,210],f6:[70,280]}},
 tr:{G:{nodes:[1,5,6,7,8,9,11,12,13],edges:[[1,5],[5,6],[6,7],[6,8],[7,8],[8,9],[8,11],[9,12],[11,12],[12,13]],init:[1],final:[13],
    defs:{1:['x'],5:['m'],7:['m'],9:['n'],11:['n'],12:['o']},uses:{6:['x'],8:['x'],9:['m'],11:['m'],12:['m','n'],13:['o']}},
    L:{1:[70,0],5:[70,60],6:[70,120],7:[140,180],8:[70,240],9:[0,300],11:[140,300],12:[70,360],13:[70,420]},
    notes:{1:'x',5:'m = 0',6:'x > 0',7:'m = 4',8:'x > 5',9:'n = 3*m',11:'n = 4*m',12:'call',13:'print o'},side:{1:'left',5:'left',6:'left',8:'left',9:'left',12:'left',13:'left'}},
 to:{G:{nodes:[15,19,20,21,23,24],edges:[[15,19],[19,20],[20,21],[20,23],[21,24],[23,24]],init:[15],final:[24],
    defs:{15:['a','b'],19:['d'],21:['e'],23:['e']},uses:{19:['a'],20:['a'],21:['b','d'],23:['b','d'],24:['e']}},
    L:{15:[70,0],19:[70,60],20:[70,120],21:[0,180],23:[140,180],24:[70,240]},
    notes:{15:'a, b',19:'d = 42*a',20:'a > 0',21:'e = 2*b+d',23:'e = b+d',24:'return e'},side:{15:'left',19:'left',20:'left',21:'left'}}
};
var ch7_TESTS={t1:['f1','f3','f5','f6'],t2:['f1','f3','f4','f6'],t3:['f1','f2'],t4:['f1','f3','f4','f6'],t5:['f1','f2','f3','f4','f6']};

/* ---------- 1 Call graphs ---------- */
function ch7_gap(){var s='';
  function unit(cx,name){var N=[[cx,52],[cx-34,108],[cx+34,108],[cx,164]],o=ch7_t(cx,22,name,'b');
    N.forEach(function(p){o+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="13" class="dev"/>'});
    [[0,1],[0,2],[1,3],[2,3]].forEach(function(e){var a=N[e[0]],b=N[e[1]],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy);
      o+=ch7_ln('M'+(a[0]+dx/d*14)+' '+(a[1]+dy/d*14)+'L'+(b[0]-dx/d*15)+' '+(b[1]-dy/d*15))});
    return o+ch7_t(cx,200,'every edge covered','s')}
  s+=unit(80,'Unit A')+unit(440,'Unit B');
  s+=ch7_ln('M127 108 C 230 60, 320 40, 392 52','6 5')+ch7_t(260,52,'the call','s');
  s+='<rect x="205" y="146" width="110" height="36" rx="4" class="dev"/>'+ch7_t(260,169,'shared state','mono');
  s+='<path d="M95 166 L203 166" class="lead" stroke-dasharray="3 4"/><path d="M317 166 L425 166" class="lead" stroke-dasharray="3 4"/>';
  ch7_fig('ch7-gap',{vb:'0 0 520 215',max:500,title:'Two fully covered units',desc:'Two CFGs, each with every edge covered, joined by a dashed call and a shared variable that neither graph contains.',
   svg:s,caption:'Each CFG is fully covered on its own. The call and the shared state belong to neither graph.'})}

function ch7_cg(){var h=ch7_h('ch7-cg');if(!h)return;
  h.innerHTML=ch7_sel('ch7-cg-s','Criterion',[['EC','Edge Coverage (call coverage)'],['NC','Node Coverage (method coverage)']])+'<div id="ch7-cg-f"></div><p class="ch7-say" aria-live="polite"></p>';
  var g=ch7_GR.af,F=ch7_TG.figure('ch7-cg-f',{G:g.G,layout:g.L,title:'Example call graph',caption:'A calls B, C and D; C calls E and F; D also calls F.',max:330,maxH:260}),s=ch7_h('ch7-cg-s'),say=h.querySelector('.ch7-say');
  function draw(){if(s.value==='NC'){F.set({nodes:g.G.nodes,role:'a'});say.innerHTML='TR = {A, B, C, D, E, F}: six units, each called at least once. One call of F, from C or from D, is enough.'}
    else{F.set([{edges:g.G.edges,role:'a'},{nodes:['F'],edges:[['C','F'],['D','F']],role:'b'}]);say.innerHTML='TR = {(A, B), (A, C), (A, D), (C, E), (C, F), (D, F)}: six calls. F must be called at least twice, once from C and once from D.'}}
  s.value='EC';s.onchange=draw;draw()}

var ch7_DRAW=[
 {t:'Move 1: one node per method, f1 to f6.',ln:[1,5,9,13,14,15],edges:[]},
 {t:'Move 2, f1: it calls f2 when x &lt; y and f3 otherwise, so two edges, f1 → f2 and f1 → f3.',ln:[3],edges:[['f1','f2'],['f1','f3']]},
 {t:'f2 calls f3 when a is even: one edge, f2 → f3.',ln:[7],edges:[['f2','f3']]},
 {t:'f3 calls f4 when b &gt; 0 and f5 otherwise: f3 → f4 and f3 → f5.',ln:[11],edges:[['f3','f4'],['f3','f5']]},
 {t:'f4 and f5 each call f6, and f6 calls nothing: f4 → f6 and f5 → f6. Seven edges in all.',ln:[13,14,15],edges:[['f4','f6'],['f5','f6']]},
 {t:'Moves 3 and 4: every test enters at f1, the initial node (arrow in). A chain of calls can stop at f2, when a is odd, and at f6: the final nodes (heavy ring).',ln:[1,5,15],edges:[],nodes:['f1','f2','f6']}];
function ch7_draw(){var h=ch7_h('ch7-draw');if(!h)return;var g=ch7_GR.cg,k=ch7_DRAW.length-1;
  h.innerHTML='<div class="ch7-cf"><div class="ch7-drc"></div><div id="ch7-draw-f"></div></div><div class="ch7-bar"><span class="sm ch7-nav"><button type="button" data-k="back">Back</button><button type="button" data-k="next">Next</button></span><span class="ch7-where"></span></div><p class="ch7-say" aria-live="polite"></p>';
  var F=ch7_TG.figure('ch7-draw-f',{G:g.G,layout:g.L,title:'Call graph for f1 to f6',caption:'',max:220,maxH:300}),say=h.querySelector('.ch7-say'),fig=h.querySelector('#ch7-draw-f');
  function show(el,on){if(el)el.style.opacity=on?'':'.12'}
  function draw(){var st=ch7_DRAW[k],done=[];for(var j=0;j<k;j++)done=done.concat(ch7_DRAW[j].edges);
    h.querySelector('.ch7-drc').innerHTML=ch7_list(ch7_FRAG,{nums:false,on:st.ln});
    if(k===ch7_DRAW.length-1){F.set({nodes:st.nodes,role:'a'})}
    else{F.set({nodes:k===0?g.G.nodes:[],edges:st.edges,role:'a',dimRest:true});
      g.G.nodes.forEach(function(n){var e=fig.querySelector('[data-n="'+n+'"]');if(e)e.style.opacity=''});
      g.G.edges.forEach(function(e){var key=e[0]+','+e[1],el=fig.querySelector('[data-e="'+key+'"]');if(!el)return;
        var isDone=done.some(function(d){return d[0]===e[0]&&d[1]===e[1]}),isNew=st.edges.some(function(d){return d[0]===e[0]&&d[1]===e[1]});show(el,isDone||isNew)})}
    say.innerHTML=st.t;h.querySelector('.ch7-where').textContent='Move '+(k+1)+' of '+ch7_DRAW.length;
    h.querySelector('[data-k=back]').disabled=k===0;h.querySelector('[data-k=next]').disabled=k===ch7_DRAW.length-1}
  h.querySelector('[data-k=back]').onclick=function(){if(k>0){k--;draw()}};h.querySelector('[data-k=next]').onclick=function(){if(k<ch7_DRAW.length-1){k++;draw()}};
  draw()}

var ch7_TR={t1:'t1 = f1 (0, 0): 0 &lt; 0 is false, so f1 calls f3 (0). 0 &gt; 0 is false, so f3 calls f5, then f6.',
 t2:'t2 = f1 (1, 1): 1 &lt; 1 is false, so f1 calls f3 (1). 1 &gt; 0, so f4, then f6.',
 t3:'t3 = f1 (0, 1): 0 &lt; 1, so f1 calls f2 (1). a = 1 is odd, so f2 calls nothing and the path stops.',
 t4:'t4 = f1 (3, 2): 3 &lt; 2 is false, so f1 calls f3 (2). 2 &gt; 0, so f4, then f6: the same path as t2, with a different value.',
 t5:'t5 = f1 (3, 4): 3 &lt; 4, so f2 (4). 4 is even, so f3 (8). 8 &gt; 0, so f4, then f6.'};
function ch7_trace(){var h=ch7_h('ch7-trace');if(!h)return;
  h.innerHTML=ch7_sel('ch7-trace-s','Test',Object.keys(ch7_TESTS).map(function(n){return [n,n+' = f1 '+{t1:'(0, 0)',t2:'(1, 1)',t3:'(0, 1)',t4:'(3, 2)',t5:'(3, 4)'}[n]]}))+'<div id="ch7-trace-f"></div><p class="ch7-say" aria-live="polite"></p>';
  var g=ch7_GR.cg,F=ch7_TG.figure('ch7-trace-f',{G:g.G,layout:g.L,title:'Call graph for f1 to f6',caption:'',max:240,maxH:300}),s=ch7_h('ch7-trace-s'),say=h.querySelector('.ch7-say');
  function draw(){var p=ch7_TESTS[s.value];F.set({path:p,role:'b'});F.walk(p);say.innerHTML=ch7_TR[s.value]+' Path: '+ch7_TG.fmt(p)+'.'}
  s.value='t5';s.onchange=draw;draw()}

function ch7_mx(){var h=ch7_h('ch7-mx');if(!h)return;
  h.innerHTML=ch7_sel('ch7-mx-s','Criterion',[['NC','Node Coverage'],['EC','Edge Coverage'],['PPC','Prime Path Coverage']])+'<div id="ch7-mx-m"></div>';
  var s=ch7_h('ch7-mx-s'),g=ch7_GR.cg,names=Object.keys(ch7_TESTS),tests=names.map(function(n){return ch7_TESTS[n]});
  function draw(){ch7_TG.matrix('ch7-mx-m',{G:g.G,layout:g.L,tests:tests,names:names,crit:s.value,graphWidth:'30%',maxH:200,caption:''})}
  s.value='NC';s.onchange=draw;draw()}

function ch7_prime(){if(!ch7_h('ch7-prime'))return;var g=ch7_GR.cg;ch7_TG.primeStepper('ch7-prime',{G:g.G,layout:g.L,graphWidth:'30%',maxH:170})}

function ch7_lost(){var h=ch7_h('ch7-lost');if(!h)return;var g=ch7_GR.cg;
  h.innerHTML='<div class="ch7-cf"><div class="ch7-scroll">'+ch7_tab(['Test','f3 receives','Path'],[
    ['t1 = f1 (0, 0)','b = 0','[f1, f3, f5, f6]'],['t2 = f1 (1, 1)','b = 1','[f1, f3, f4, f6]'],['t3 = f1 (0, 1)','(f3 not called)','[f1, f2]'],
    ['t4 = f1 (3, 2)','b = 2','[f1, f3, f4, f6]'],['t5 = f1 (3, 4)','b = 8','[f1, f2, f3, f4, f6]'],['<b>f1 (-1, 0)</b>','<b>b = 0</b>','<b>[f1, f2, f3, f5, f6]</b>']],'ch7-lt')+'</div><div id="ch7-lost-f"></div></div>';
  var F=ch7_TG.figure('ch7-lost-f',{G:g.G,layout:g.L,title:'The prime path no test takes',caption:'f1 (-1, 0): -1 &lt; 0, a = 0 is even, b = 0 is not &gt; 0.',max:220,maxH:280,highlight:{path:['f1','f2','f3','f5','f6'],role:'b'}});F.walk(['f1','f2','f3','f5','f6'])}

var ch7_STACKS={
 s1:{calls:[['push (5)','push',5],['push (7)','push',7],['pop ()','pop'],['pop ()','pop']],t:'Each call works on the state the last one left. The two pops return 7, then 5: the order depends on the whole sequence, not on any one method.'},
 s2:{calls:[['pop ()','pop']],t:'Underflow: pop on a new, empty stack has nothing to return. Only the state before the call reveals this case.'},
 s3:{calls:[['push (1)','push',1],['push (2)','push',2],['push (3)','push',3],['push (4)','push',4]],t:'Overflow: on a stack of size 3, the fourth push has no room. Three earlier calls set up the failure.'},
 s4:{calls:[['push (5)','push',5],['pop ()','pop'],['isEmpty ()','isEmpty']],t:'isEmpty answers about state that push and pop left behind, although none of the three methods calls another.'}};
function ch7_stack(){var h=ch7_h('ch7-stack');if(!h)return;
  h.innerHTML=ch7_sel('ch7-stack-s','Call sequence',[['s1','push (5), push (7), pop (), pop ()'],['s2','pop () on a new stack'],['s3','four pushes on a stack of size 3'],['s4','push (5), pop (), isEmpty ()']])+'<div id="ch7-stack-f"></div>';
  var s=ch7_h('ch7-stack-s');
  function draw(){var Q=ch7_STACKS[s.value],st=[],out='';
    Q.calls.forEach(function(c){var res='',bad=false;
      if(c[1]==='push'){if(st.length>=3){res='overflow: no room';bad=true}else{st.push(c[2]);res='top = '+(st.length-1)}}
      else if(c[1]==='pop'){if(!st.length){res='underflow: empty';bad=true}else{res='returns '+st.pop()+', top = '+(st.length-1)}}
      else res='returns '+(st.length===0);
      out+='<div class="ch7-step"><code>'+c[0]+'</code><div class="ch7-stk'+(bad?' bad':'')+'">'+st.map(function(v){return '<span>'+v+'</span>'}).join('')+'</div><div class="ch7-res'+(bad?' bad':'')+'">'+res+'</div></div>'});
    FIGK.figure(ch7_h('ch7-stack-f'),{html:'<div class="ch7-units"><span>push</span><span>pop</span><span>isEmpty</span></div><p class="ch7-say" style="margin:0 0 6px">The call graph: three nodes, no edges.</p><div class="ch7-steps">'+out+'</div><p class="ch7-say">'+Q.t+'</p>',caption:'The stack after each call, top at the top; size 3.',max:560})}
  s.value='s1';s.onchange=draw;draw()}

function ch7_hard(){var s='';
  s+=ch7_t(130,22,'An indirect call','b')+ch7_box(70,40,120,36,'(*fp) ()')+ch7_box(10,150,90,36,'f ()')+ch7_box(160,150,90,36,'g ()');
  s+=ch7_ln('M110 77 L66 148','6 5')+ch7_ln('M150 77 L194 148','6 5');
  s+=ch7_t(400,22,'A call on an object','b')+ch7_box(335,40,130,36,'s.draw ()')+ch7_box(270,150,120,36,'Circle.draw')+ch7_box(410,150,120,36,'Square.draw');
  s+=ch7_ln('M380 77 L336 148','6 5')+ch7_ln('M420 77 L464 148','6 5');
  s+=ch7_t(130,212,'decided during execution','s')+ch7_t(400,212,'decided by the type of s','s');
  ch7_fig('ch7-hard',{vb:'0 0 540 222',max:520,title:'Calls with several possible targets',desc:'Two call sites, each with dashed edges to two possible targets.',svg:s,
   caption:'Dashed edges are possible targets; one run takes only one of them.'})}

/* ---------- 2 Data between units ---------- */
function ch7_three(){var s='';
  function unit(x,y,t){return ch7_box(x,y,56,32,t)}
  /* parameter */
  s+=ch7_t(90,20,'Parameter','b')+unit(20,40,'A')+unit(120,40,'B')+ch7_ln('M77 56 L118 56')+ch7_t(97,48,'x','s')+ch7_t(90,104,'B (x)','s mono');
  /* shared data */
  s+=ch7_t(270,20,'Shared data','b')+unit(200,40,'A')+unit(284,40,'B')+'<rect x="232" y="108" width="80" height="30" rx="15" class="dev"/>'+ch7_t(272,128,'global','mono');
  s+='<path d="M228 73 L258 106" class="lead"/><path d="M312 73 L286 106" class="lead"/>';
  /* external device */
  s+=ch7_t(450,20,'External device','b')+unit(380,40,'A')+unit(464,40,'B');
  s+='<path d="M424 108 h40 l12 10 v24 h-52 z" class="dev"/>'+ch7_t(450,134,'file','mono')+'<path d="M408 73 L438 106" class="lead"/><path d="M492 73 L462 106" class="lead"/>';
  ch7_fig('ch7-three',{vb:'0 0 540 150',max:520,title:'Three kinds of data flow coupling',desc:'Parameter coupling: A passes x to B. Shared data: A and B both access a global. External device: A and B both access a file.',svg:s,
   caption:'Parameter, shared data and external device coupling.'})}

function ch7_site(){var s='';
  s+='<rect x="150" y="10" width="104" height="338" class="dev"/>';
  var rows=[['A',36,168],['⋮',64,196],['B (x)',112,193],['⋮',138,196],['end A',188,183],['B (Y)',246,190],['⋮',272,196],['end B',322,183]];
  rows.forEach(function(r){s+=ch7_t(r[0]==='⋮'?168:162,r[1],r[0],'mono','start')});
  function lab(x,y,t,cls){return '<rect x="'+(x-4)+'" y="'+(y-20)+'" width="'+(t.length*8.4+16)+'" height="28" rx="3" class="dev"/>'+ch7_t(x+4,y-1,t,cls||'b','start')}
  s+='<path d="M175 31 L378 31" class="lead"/>'+lab(382,38,'Caller');
  s+='<path d="M210 107 L370 107" class="lead"/>'+lab(374,114,'Actual parameter');
  s+='<path d="M160 107 L110 107" class="lead"/>'+'<rect x="6" y="94" width="104" height="28" rx="3" class="dev"/>'+ch7_t(14,113,'Call site','b','start');
  s+='<path d="M200 214 L320 214" class="lead"/>'+lab(324,221,'Callee');
  s+='<path d="M210 241 L378 270" class="lead"/>'+lab(382,277,'Formal parameter');
  ch7_fig('ch7-site',{vb:'0 0 540 358',max:480,title:'A call from unit A to unit B',desc:'Unit A contains the call B (x); unit B begins with B (Y). Labels: caller at A, call site at the line B (x), actual parameter x, callee B, formal parameter Y.',svg:s,
   caption:'The value of the actual parameter x is assigned to the formal parameter Y.'})}

/* ---------- 3 Last-defs and first-uses ---------- */
function ch7_ex1(){ch7_ex1d('ch7-ex1','ld')}
function ch7_ex1b(){ch7_ex1d('ch7-ex1b','fu')}
/* Example 1; mode 'ld' lights the last-defs, 'fu' the first-uses (the other labels are dimmed) */
function ch7_ex1d(id,mode){var s='';
  s+=ch7_t(18,22,'Caller','b','start')+'<rect x="18" y="34" width="200" height="184" class="dev"/>'+ch7_t(36,60,'F','b','start');
  s+=ch7_t(156,62,'x = 14','mono')+ch7_t(156,88,'⋮','')+ch7_t(156,128,'y = G (x)','mono')+ch7_t(156,154,'⋮','')+ch7_t(156,192,'print (y)','mono');
  s+=ch7_t(18,286,'Callee','b','start')+'<rect x="18" y="298" width="200" height="186" class="dev"/>'+ch7_t(30,318,'G (a)','b mono','start');
  s+=ch7_t(156,334,'print (a)','mono')+ch7_t(156,360,'⋮','')+ch7_t(156,398,'b = 42','mono')+ch7_t(156,424,'⋮','')+ch7_t(156,462,'return (b)','mono');
  function lab(y,t,c){var k=t==='last-def'?'ld':t==='first-use'?'fu':'';return '<g'+(k&&k!==mode?' class="ch7-dim"':'')+'><path d="M206 '+(y-5)+' L268 '+(y-5)+'" class="lead"/>'+ch7_t(276,y,t,c,'start')+'</g>'}
  s+=lab(62,'last-def','lab-b')+lab(128,'call site','b')+lab(192,'first-use','lab-a')+lab(334,'first-use','lab-a')+lab(398,'last-def','lab-b');
  s+='<path d="M110 62 C 36 70, 36 320, 104 333" class="ch7-e b" stroke-dasharray="6 5" marker-end="url(#ch7-ah)"/>'+ch7_t(30,228,'x → a','s lab-b','start');
  s+='<path d="M112 396 C 80 384, 80 220, 104 196" class="ch7-e a" stroke-dasharray="6 5" marker-end="url(#ch7-ah)"/>'+ch7_t(90,268,'b → y','s lab-a','start');
  ch7_fig(id,{vb:'0 0 380 494',max:330,title:'Example 1: two du-pairs at one call site',desc:'Caller F: x = 14 (last-def), y = G (x) (call site), print (y) (first-use). Callee G (a): print (a) (first-use), b = 42 (last-def), return (b).',svg:s,
   caption:mode==='ld'?'Last-defs: x = 14 reaches the call; b = 42 reaches the return.':'First-uses: print (a) after the entry; print (y) after the call, since y = G (x) is the transfer.'})}

var ch7_E2={
 nodes:{1:{x:22,y:14,w:96,t:'x = 5',side:'A'},2:{x:22,y:100,w:96,t:'x = 4',side:'A'},3:{x:90,y:186,w:96,t:'x = 3',side:'A'},4:{x:22,y:268,w:96,t:'B (x)',side:'A'},
  10:{x:300,y:92,w:144,t:'B (int y)',side:'B'},11:{x:256,y:186,w:94,t:'Z = y',side:'B'},12:{x:392,y:186,w:94,t:'T = y',side:'B'},13:{x:300,y:274,w:144,t:'print (y)',side:'B'}},
 edges:[[1,2],[2,4],[2,3],[3,4],[10,11],[10,12],[11,13],[12,13]],
 say:{all:'Last-defs = {2, 3}; first-uses = {11, 12}. Nodes 1 and 13 are out.',
  1:'Node 1 sets x = 5, but its only way on is the edge to node 2, which sets x again. No def-clear path from 1 reaches the call: not a last-def.',
  2:'Node 2 sets x = 4, and [2, 4] reaches the call site with nothing in between: def-clear, so 2 is a last-def. ([2, 3, 4] is not def-clear: 3 sets x again.)',
  3:'Node 3 sets x = 3, and [3, 4] reaches the call site def-clear: a last-def.',
  4:'Node 4 is the call site. The value of the actual parameter x is passed, and arrives in B as the formal parameter y.',
  10:'Node 10 is the entry of B, where the formal parameter y receives its value. Each first-use is reached from here.',
  11:'Node 11 uses y in Z = y. [10, 11] has no node in between, so it is def-clear and use-clear: a first-use.',
  12:'Node 12 uses y in T = y. [10, 12] is def-clear and use-clear: a first-use.',
  13:'Node 13 uses y, but every path from 10 to 13 passes 11 or 12, which use y first. No use-clear path reaches it: not a first-use.'},
 hl:{1:{e:{'1,2':'hit'},n:{2:'hit'}},2:{e:{'2,4':'b'}},3:{e:{'3,4':'b'}},4:{call:true},10:{call:true},11:{e:{'10,11':'a'}},12:{e:{'10,12':'a'}},13:{e:{'11,13':'hit','12,13':'hit'}}}};
function ch7_ex2(){var host=ch7_h('ch7-ex2');if(!host)return;var D=ch7_E2,s='',H=34;
  function C(n){var b=D.nodes[n];return {cx:b.x+b.w/2,top:b.y,bot:b.y+H,l:b.x,r:b.x+b.w}}
  D.edges.forEach(function(e){var a=C(e[0]),b=C(e[1]),x1=a.cx,y1=a.bot,x2=b.cx,y2=b.top;
    if(e[0]===2&&e[1]===4){x1=a.cx-26;x2=b.cx-26}
    s+='<path data-e="'+e[0]+','+e[1]+'" class="ch7-e" d="M'+x1+' '+y1+' L'+x2+' '+(y2-2)+'" marker-end="url(#ch7-ah)"/>'});
  s+='<path data-call="1" class="ch7-e" stroke-dasharray="3 4" d="M70 306 C 90 380, 220 372, 232 250 C 242 120, 250 40, 368 88" marker-end="url(#ch7-ah)"/>';
  Object.keys(D.nodes).forEach(function(n){var b=D.nodes[n];
    s+='<g class="ch7-nd" data-n="'+n+'" role="button" tabindex="0" aria-label="Node '+n+', '+b.t+'"><rect x="'+b.x+'" y="'+b.y+'" width="'+b.w+'" height="'+H+'" rx="3"/>'+ch7_t(b.x+b.w/2,b.y+23,b.t,'mono')+'</g>'+
      ch7_t(b.x-6,b.y+23,n,'b','end')});
  s+='<g class="ch7-sum">'+ch7_t(372,352,'Last-defs: 2, 3','lab-b')+ch7_t(372,378,'First-uses: 11, 12','lab-a')+'</g>';
  var f=ch7_fig('ch7-ex2',{vb:'-12 0 520 392',max:520,title:'Example 2: last-defs and first-uses',desc:'Caller: 1 x = 5, 2 x = 4, 3 x = 3, 4 call B (x). Callee: 10 B (int y), 11 Z = y, 12 T = y, 13 print (y). Last-defs 2 and 3; first-uses 11 and 12.',svg:s,
    caption:'Click a node to check it; click it again for the whole answer.'});if(!f)return;
  var say=document.createElement('p');say.className='ch7-say';say.setAttribute('aria-live','polite');f.fig.appendChild(say);var cur='all';
  function paint(){var sv=f.svg;[].forEach.call(sv.querySelectorAll('.ch7-nd'),function(g){var n=g.getAttribute('data-n');g.setAttribute('class','ch7-nd'+
      (n==='2'||n==='3'?' ld':n==='11'||n==='12'?' fu':'')+(cur==='all'&&(n==='1'||n==='13')?' out':'')+(cur===n?' sel':''))});
    [].forEach.call(sv.querySelectorAll('.ch7-e'),function(e){e.setAttribute('class','ch7-e')});
    var H2=D.hl[cur];if(H2){Object.keys(H2.e||{}).forEach(function(k){var e=sv.querySelector('[data-e="'+k+'"]');if(e)e.setAttribute('class','ch7-e '+H2.e[k])});
      Object.keys(H2.n||{}).forEach(function(k){var g=sv.querySelector('.ch7-nd[data-n="'+k+'"] rect');if(g)g.style.stroke='var(--fk-hit)'});
      if(H2.call)sv.querySelector('[data-call]').setAttribute('class','ch7-e b')}
    if(!H2||!H2.n)[].forEach.call(sv.querySelectorAll('.ch7-nd rect'),function(r){r.style.stroke=''});
    say.innerHTML=D.say[cur]}
  [].forEach.call(f.svg.querySelectorAll('.ch7-nd'),function(g){function go(){var n=g.getAttribute('data-n');cur=cur===n?'all':n;paint()}
    g.addEventListener('click',go);g.addEventListener('keydown',function(ev){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();go()}})});
  paint()}

/* ---------- 4 Quadratic ---------- */
var ch7_QG={
 par:{show:[16,17,18,20,23,24,25,28,30,31,32,34,47],ld:[16,17,18,23,24,25,30,31,32],fu:[47],
   tags:{16:'last-def X',17:'last-def Y',18:'last-def Z',23:'last-def X',24:'last-def Y',25:'last-def Z',30:'last-def X',31:'last-def Y',32:'last-def Z',34:'call site: X, Y, Z → A, B, C',47:'first-use A, B, C'},
   pairs:['(main(), X, 16 | 23 | 30) → (Root(), A, 47)','(main(), Y, 17 | 24 | 31) → (Root(), B, 47)','(main(), Z, 18 | 25 | 32) → (Root(), C, 47)'],n:'9 pairs: each line stands for three, one per last-def.'},
 sh:{show:[6,8,34,35,36,37,43,47,53,54,55,56],ld:[53,54],fu:[37],tags:{6:'class variables',34:'call site',53:'last-def Root1',54:'last-def Root2',37:'first-use Root1, Root2'},
   pairs:['(Root(), Root1, 53) → (main(), Root1, 37)','(Root(), Root2, 54) → (main(), Root2, 37)'],n:'2 pairs of shared data coupling.'},
 ret:{show:[34,35,36,37,38,39,43,47,48,50,51,55,56],ld:[50,55],fu:[35],tags:{34:'transfer: ok gets the result',35:'first-use ok',50:'last-def Result',55:'last-def Result'},
   pairs:['(Root(), Result, 50) → (main(), ok, 35)','(Root(), Result, 55) → (main(), ok, 35)'],n:'2 pairs for the return value.'}};
function ch7_quadFig(id,first){var h=ch7_h(id);if(!h)return;
  h.innerHTML=ch7_sel(id+'-s','Coupling',[['par','X, Y, Z: parameters (9 pairs)'],['sh','Root1, Root2: shared data (2 pairs)'],['ret','Result: the return value (2 pairs)']])+'<div id="'+id+'-f"></div>';
  var s=ch7_h(id+'-s');
  function draw(){var q=ch7_QG[s.value];
    FIGK.figure(ch7_h(id+'-f'),{html:ch7_list(ch7_QUAD,{show:q.show,ld:q.ld,fu:q.fu,tags:q.tags})+'<div class="ch7-flow" style="margin-top:8px">'+q.pairs.map(function(p){return '<p><code>'+p+'</code></p>'}).join('')+'<p class="muted">'+q.n+'</p></div>',
      caption:'Last-defs in amber, first-uses in blue; ⋮ marks lines left out.',max:620})}
  s.value=first;s.onchange=draw;draw()}
function ch7_quad(){ch7_quadFig('ch7-quad','par')}
function ch7_quad2(){ch7_quadFig('ch7-quad2','sh')}

/* ---------- 5 trash and takeOut ---------- */
function ch7_tfigs(id,hlT,hlO){var h=ch7_h(id);if(!h)return null;var gt=ch7_GR.tr,go=ch7_GR.to;
  if(!h.querySelector('.ch7-two'))h.insertAdjacentHTML('beforeend','<div class="ch7-two"><div id="'+id+'-t"></div><div id="'+id+'-o"></div></div>');
  ch7_TG.figure(id+'-t',{G:gt.G,layout:gt.L,notes:gt.notes,noteSide:gt.side,title:'CFG of trash',caption:'trash (int x), lines 1 to 14',max:310,maxH:470,highlight:hlT});
  ch7_TG.figure(id+'-o',{G:go.G,layout:go.L,notes:go.notes,noteSide:go.side,title:'CFG of takeOut',caption:'takeOut (int a, int b), lines 15 to 25',max:310,maxH:300,highlight:hlO})}
/* code to CFG, done in full: the listing on the left, the two CFGs drawn one move at a time on the right */
var ch7_TD=[
 {t:'The code. trash calls takeOut at line 12, the only call site. Lines that only open or close a block, declare a variable or say else get no node.',ln:[12],tn:[],te:[],on:[],oe:[]},
 {t:'trash, nodes: one per line that does work, named by its line number. 1 is the entry, where x gets its value; then 5, 6, 7, 8, 9, 11, 12 and 13.',ln:[1,5,6,7,8,9,11,12,13],tn:[1,5,6,7,8,9,11,12,13],te:[],on:[],oe:[]},
 {t:'trash, the if at 6 has no else: 6 → 7 → 8 when x &gt; 0, and 6 → 8 straight when x &le; 0. Lines in a row join up: 1 → 5 → 6.',ln:[5,6,7,8],te:[[1,5],[5,6],[6,7],[7,8],[6,8]]},
 {t:'trash, the if-else at 8 splits into 9 and 11, and both join at the call site 12; then 12 → 13.',ln:[8,9,11,12,13],te:[[8,9],[8,11],[9,12],[11,12],[12,13]]},
 {t:'takeOut, nodes: 15 is the entry, where a and b receive their values; then 19, 20, 21, 23 and 24.',ln:[15,19,20,21,23,24],on:[15,19,20,21,23,24]},
 {t:'takeOut, edges: 15 → 19 → 20; the if-else at 20 splits into 21 and 23, and both reach the return at 24. Both CFGs are done.',ln:[19,20,21,23,24],oe:[[15,19],[19,20],[20,21],[20,23],[21,24],[23,24]]}];
function ch7_tcfg0(){var h=ch7_h('ch7-tcfg0');if(!h)return;var gt=ch7_GR.tr,go=ch7_GR.to,k=ch7_TD.length-1,src=ch7_TL.twins.trash.src;
  h.innerHTML='<div class="ch7-full"><div class="ch7-run"><div class="ch7-run2"><div><p class="ch7-unit">trash</p><div class="ch7-c1"></div></div><div><p class="ch7-unit">takeOut</p><div class="ch7-c2"></div></div></div>'+
    '<div><div class="ch7-two"><div id="ch7-tcfg0-t"></div><div id="ch7-tcfg0-o"></div></div><div class="ch7-bar"><span class="sm ch7-nav"><button type="button" data-k="back">Back</button><button type="button" data-k="next">Next</button></span><span class="ch7-where"></span></div><p class="ch7-say" aria-live="polite"></p></div></div></div>';
  ch7_TG.figure('ch7-tcfg0-t',{G:gt.G,layout:gt.L,notes:gt.notes,noteSide:gt.side,title:'CFG of trash',caption:'trash (int x), lines 1 to 14',max:300,maxH:440});
  ch7_TG.figure('ch7-tcfg0-o',{G:go.G,layout:go.L,notes:go.notes,noteSide:go.side,title:'CFG of takeOut',caption:'takeOut (int a, int b), lines 15 to 25',max:300,maxH:290});
  function acc(key,upto){var out=[];for(var j=0;j<=upto;j++)if(ch7_TD[j][key])out=out.concat(ch7_TD[j][key]);return out}
  function paint(fid,G,ns,es){var f=ch7_h(fid);if(!f)return;var notes=f.querySelectorAll('.test-graph-note');
    G.nodes.forEach(function(n,i){var on=ns.indexOf(n)>=0,e=f.querySelector('[data-n="'+n+'"]');if(e)e.style.opacity=on?'':'.1';if(notes[i])notes[i].style.opacity=on?'':'0'});
    G.edges.forEach(function(e){var on=es.some(function(d){return d[0]===e[0]&&d[1]===e[1]}),el=f.querySelector('[data-e="'+e[0]+','+e[1]+'"]');if(el)el.style.opacity=on?'':'0'})}
  function draw(){var st=ch7_TD[k];
    h.querySelector('.ch7-c1').innerHTML=ch7_list(src.slice(0,14),{start:1,on:st.ln,tags:{12:'call site'}});
    h.querySelector('.ch7-c2').innerHTML=ch7_list(src.slice(14),{start:15,on:st.ln,tags:{15:'entry',24:'return'}});
    paint('ch7-tcfg0-t',gt.G,acc('tn',k),acc('te',k));paint('ch7-tcfg0-o',go.G,acc('on',k),acc('oe',k));
    h.querySelector('.ch7-say').innerHTML=st.t;h.querySelector('.ch7-where').textContent='Move '+(k+1)+' of '+ch7_TD.length;
    h.querySelector('[data-k=back]').disabled=k===0;h.querySelector('[data-k=next]').disabled=k===ch7_TD.length-1}
  h.querySelector('[data-k=back]').onclick=function(){if(k>0){k--;draw()}};h.querySelector('[data-k=next]').onclick=function(){if(k<ch7_TD.length-1){k++;draw()}};
  draw()}
var ch7_TV={
 m:{t:{nodes:[5,7],role:'b'},o:{nodes:[19],role:'a'},say:'m: last-defs 5 and 7 (amber), first-use of a at 19 (blue). Pairs: (trash(), m, 5) → (takeOut(), a, 19) and (trash(), m, 7) → (takeOut(), a, 19).'},
 n:{t:{nodes:[9,11],role:'b'},o:{nodes:[21,23],role:'a'},say:'n: last-defs 9 and 11, first-uses of b at 21 and 23. Four pairs: 9 → 21, 9 → 23, 11 → 21, 11 → 23.'},
 e:{t:{nodes:[13],role:'a'},o:{nodes:[21,23],role:'b'},say:'The return value: e is last defined at 21 or 23 and returned at 24; in trash it lands in o at 12 (the transfer) and is first used at 13. Pairs: (takeOut(), e, 21) → (trash(), o, 13) and (takeOut(), e, 23) → (trash(), o, 13).'}};
function ch7_tcfg(){var h=ch7_h('ch7-tcfg');if(!h)return;
  h.innerHTML=ch7_sel('ch7-tcfg-s','Coupling variable',[['m','m → a'],['n','n → b'],['e','e returned → o']])+'<p class="ch7-say" aria-live="polite" style="margin:0 0 8px"></p>';
  var s=ch7_h('ch7-tcfg-s');function draw(){var v=ch7_TV[s.value];ch7_tfigs('ch7-tcfg',v.t,v.o);h.querySelector('.ch7-say').innerHTML=v.say}
  s.value='n';s.onchange=draw;draw()}

/* the coupling trace panel: runs the trash twin of the test-logic trace kit */
var ch7_PAIRS=[{id:'m5',t:'(m, 5) → (a, 19)'},{id:'m7',t:'(m, 7) → (a, 19)'},{id:'n9-21',t:'(n, 9) → (b, 21)'},{id:'n9-23',t:'(n, 9) → (b, 23)',inf:true},
  {id:'n11-21',t:'(n, 11) → (b, 21)'},{id:'n11-23',t:'(n, 11) → (b, 23)'},{id:'e21',t:'(e, 21) → (o, 13)'},{id:'e23',t:'(e, 23) → (o, 13)'}];
function ch7_toured(r){var L=r.lines,m=L.indexOf(7)>=0?7:5,n=L.indexOf(9)>=0?9:11,b=L.indexOf(21)>=0?21:23;return {ids:['m'+m,'n'+n+'-'+b,'e'+b],m:m,n:n,b:b}}
function ch7_runOf(x){return ch7_TL.trace.run(ch7_TL.twins.trash,{x:x})}
function ch7_run(){var h=ch7_h('ch7-run');if(!h)return;h.classList.add('ch7-fk');var XS=[0,4,6],R={},T={};
  XS.forEach(function(x){R[x]=ch7_runOf(x);T[x]=ch7_toured(R[x])});
  var cur=6,src=ch7_TL.twins.trash.src;
  FIGK.figure(h,{html:'<div class="ch7-full"><div class="ch7-run"><div class="ch7-run2"><div><p class="ch7-unit">trash</p><div class="ch7-c1"></div></div><div><p class="ch7-unit">takeOut</p><div class="ch7-c2"></div></div></div><div><span class="sm ch7-sm">'+XS.map(function(x){return '<button type="button" data-x="'+x+'" aria-pressed="false">x = '+x+'</button>'}).join('')+'</span><div class="ch7-flow"></div><div class="ch7-scroll"><table class="ch7-pt"></table></div></div></div></div>',
    caption:'Lit lines ran. Amber: the last-defs this run used; blue: the first-uses it reached. A dot marks each pair a test tours.',max:1080});
  function draw(){var r=R[cur],t=T[cur],v=r.vars,on=r.lines;
    h.querySelector('.ch7-c1').innerHTML=ch7_list(src.slice(0,14),{start:1,on:on,ld:[t.m,t.n],fu:[13],tags:(function(){var o={};o[t.m]='last-def m';o[t.n]='last-def n';o[12]='call site';o[13]='first-use o';return o})()});
    h.querySelector('.ch7-c2').innerHTML=ch7_list(src.slice(14),{start:15,on:on,ld:[t.b],fu:[19,t.b],tags:(function(){var o={};o[19]='first-use a';o[t.b]='first-use b, last-def e';return o})()});
    h.querySelector('.ch7-flow').innerHTML='<p><b>Into the call</b> (line 12): m = '+v.m.value+' (set at '+t.m+') becomes a; n = '+v.n.value+' (set at '+t.n+') becomes b.</p>'+
      '<p><b>In takeOut</b>: a is used at 19; a &gt; 0 is '+(v.a.value>0)+', so b is used at '+t.b+' and e = '+v.e.value+'.</p>'+
      '<p><b>Back</b>: e returns to o at 12 and is first used at 13, which prints <code>'+ch7_esc(r.out[0])+'</code>.</p>';
    h.querySelector('.ch7-pt').innerHTML='<tr><th>Last-def → first-use</th>'+XS.map(function(x){return '<th class="'+(x===cur?'cur':'')+'">x = '+x+'</th>'}).join('')+'</tr>'+
      ch7_PAIRS.map(function(p){if(p.inf)return '<tr class="inf"><td>'+p.t+'</td><td colspan="3" class="why">no input: x &gt; 5 forces a &gt; 0</td></tr>';
        return '<tr><td>'+p.t+'</td>'+XS.map(function(x){var y=T[x].ids.indexOf(p.id)>=0;return '<td class="'+(y?'y':'')+(x===cur?' cur':'')+'">'+(y?'●':'')+'</td>'}).join('')+'</tr>'}).join('');
    [].forEach.call(h.querySelectorAll('[data-x]'),function(b){b.setAttribute('aria-pressed',String(+b.getAttribute('data-x')===cur))})}
  [].forEach.call(h.querySelectorAll('[data-x]'),function(b){b.onclick=function(){cur=+b.getAttribute('data-x');draw()}});
  draw()}

function ch7_strip(){var h=ch7_h('ch7-strip');if(!h)return;var rows=[];
  [-1,0,1,3,5,6,8].forEach(function(x){var r=ch7_runOf(x),t=ch7_toured(r);
    rows.push('<tr'+(t.n===9?' class="n9"':'')+'><td>'+x+'</td><td>'+r.vars.m.value+' (line '+t.m+')</td><td>'+r.vars.n.value+' (line '+t.n+')</td><td>'+(r.vars.a.value>0)+'</td><td>'+t.b+'</td></tr>')});
  FIGK.figure(h,{html:'<div class="ch7-scroll"><table class="ch7-pt ch7-x"><tr><th>x</th><th>m at the call</th><th>n at the call</th><th>a &gt; 0</th><th>b used at</th></tr>'+rows.join('')+'</table></div>',
    caption:'Every row is a run of the code. When n comes from line 9 (x = 6, 8), b is used at line 21.',max:560});
  if(!document.getElementById('ch7-css2')){var st=document.createElement('style');st.id='ch7-css2';st.textContent='.ch7-x td{font-family:var(--f-mono,monospace);font-size:13px}.ch7-x tr.n9 td{color:var(--fk-b);font-weight:600}.ch7-x td:first-child{text-align:center}';document.head.appendChild(st)}}

/* ---------- 6 Objects ---------- */
function ch7_inh(){var s='';
  function cls(x,y,t){return ch7_box(x,y,70,34,t)}
  function obj(x,y,t){return '<rect x="'+x+'" y="'+y+'" width="46" height="28" rx="14" class="dev" stroke-dasharray="4 3"/>'+ch7_t(x+23,y+19,t,'mono')}
  s+=cls(145,10,'A')+cls(145,96,'B')+cls(65,182,'C')+cls(225,182,'D');
  s+='<path d="M180 96 L180 46" class="ink" marker-end="url(#ch7-ahh)"/><path d="M100 182 L168 132" class="ink" marker-end="url(#ch7-ahh)"/><path d="M260 182 L192 132" class="ink" marker-end="url(#ch7-ahh)"/>';
  s+=obj(240,13,'a')+obj(240,99,'b')+obj(5,240,'c')+obj(320,186,'d');
  s+='<path d="M216 27 L238 27" class="lead" stroke-dasharray="3 3"/><path d="M216 113 L238 113" class="lead" stroke-dasharray="3 3"/><path d="M75 216 L50 240" class="lead" stroke-dasharray="3 3"/><path d="M296 199 L318 199" class="lead" stroke-dasharray="3 3"/>';
  ch7_fig('ch7-inh',{vb:'0 0 380 280',max:400,title:'An inheritance hierarchy with one object per class',desc:'C and D inherit from B, B inherits from A; objects a, b, c, d, one of each class.',svg:s,
   caption:'Arrows point to the parent class; dashed ovals are objects. The arrows are not calls.'})}

Object.assign(AFTER,{
  ch7_gap:function(){ch7_gap()},ch7_cg:function(){ch7_cg()},ch7_draw:function(){ch7_draw()},ch7_trace:function(){ch7_trace()},
  ch7_mx:function(){ch7_mx()},ch7_prime:function(){ch7_prime()},ch7_lost:function(){ch7_lost()},ch7_stack:function(){ch7_stack()},
  ch7_hard:function(){ch7_hard()},ch7_three:function(){ch7_three()},ch7_site:function(){ch7_site()},ch7_ex1:function(){ch7_ex1()},ch7_ex1b:function(){ch7_ex1b()},
  ch7_ex2:function(){ch7_ex2()},ch7_quad:function(){ch7_quad()},ch7_quad2:function(){ch7_quad2()},ch7_tcfg0:function(){ch7_tcfg0()},
  ch7_tcfg:function(){ch7_tcfg()},ch7_run:function(){ch7_run()},ch7_strip:function(){ch7_strip()},ch7_inh:function(){ch7_inh()}
});
