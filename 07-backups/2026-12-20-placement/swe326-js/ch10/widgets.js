/* SWE 326 Chapter 10: figures and models. One-offs drawn here with the figure kit (FIGK): the path-explosion strip, the
   three kinds, the black-box loop with the deck's script, the random-input counter on parse, the grey-box loop, the
   instrumentation model on the deck's three-block graph, and the mutation bench. The coverage-guided stepper draws
   parse's graph with the test-graph system. Every figure opens complete. */
var ch10_MOTION=!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
if(!document.getElementById('ch10-css')){var ch10_st=document.createElement('style');ch10_st.id='ch10-css';ch10_st.textContent=[
'.ch10-tab{font-size:14px;line-height:1.4;margin:0 0 12px}',
'.ch10-tab td,.ch10-tab th{padding:4px 8px;vertical-align:top}',
'.ch10-seeds td:nth-child(2){font-family:var(--f-mono,monospace);font-size:13px;white-space:nowrap}',
'.ch10-pre{font-size:13px;line-height:1.5;margin:0 0 12px;padding:10px 0;overflow-x:auto}',
'.ch10-pre .ch10-l{display:block;padding:0 12px 0 0;white-space:pre}',
'.ch10-pre .ch10-l.on{background:var(--fk-mark,rgba(240,184,60,.5))}',
'.ch10-pre .ch10-n{display:inline-block;width:2.4em;padding-right:.8em;text-align:right;color:var(--fk-ink2,#777);user-select:none}',
'.ch10-pre.sm{font-size:12px}',
'.ch10-bar{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:8px 0 0}',
'.ch10-bar button{min-height:44px;padding:0 12px;font:600 13.5px var(--f-ui,system-ui,sans-serif);border:1.5px solid var(--fk-hair,#bbb);background:var(--fk-paper,#fff);color:var(--fk-ink,#222);border-radius:6px;cursor:pointer}',
'.ch10-bar button[aria-selected=true]{border-color:var(--fk-a,#2d6593);background:var(--fk-a-fill,#dfeaf3)}',
'.ch10-say{font-size:14.5px;line-height:1.45;text-align:center;margin:10px auto 0;max-width:520px;min-height:2.9em}',
'.ch10-say b.hit{color:var(--fk-hit,#c0391f)}.ch10-say b.ok{color:var(--fk-ok,#2b7149)}',
/* bytes */
'.ch10-bytes{display:flex;flex-wrap:wrap;gap:3px;justify-content:center;margin:4px 0}',
'.ch10-bytes span{display:inline-flex;flex-direction:column;align-items:center;min-width:2.3em;padding:3px 2px;border:1px solid var(--fk-hair,#ccc);border-radius:4px;font:600 14px var(--f-mono,monospace)}',
'.ch10-bytes span i{font:400 10.5px var(--f-ui,sans-serif);color:var(--fk-ink2,#777);font-style:normal}',
'.ch10-bytes span.chg{background:var(--fk-mark,rgba(240,184,60,.5));border-color:var(--fk-ink2,#888)}',
'.ch10-row-h{font-size:13px;color:var(--fk-ink2,#666);text-align:center;margin:8px 0 0}',
/* counter */
'.ch10-odds td:nth-child(2),.ch10-odds td:nth-child(3),.ch10-odds th:nth-child(2),.ch10-odds th:nth-child(3){text-align:right;font-variant-numeric:tabular-nums}',
/* kinds strip */
'.ch10-k3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}',
'.ch10-k3>div{border:1px solid var(--fk-hair,#ccc);border-radius:8px;padding:10px 8px;text-align:center;font-size:14px}',
'.ch10-k3 b{display:block;font-size:15px;margin:4px 0 2px}',
'.ch10-k3 svg{display:block;width:100%;max-width:120px;height:auto;margin:0 auto}',
/* map */
'.ch10-map{display:flex;gap:6px;justify-content:center;margin:8px 0 0}',
'.ch10-map span{min-width:5.2em;padding:5px 6px;border:1px solid var(--fk-hair,#ccc);border-radius:4px;text-align:center;font:600 14px var(--f-mono,monospace)}',
'.ch10-map span.on{background:var(--fk-ok-fill,rgba(43,113,73,.12));border-color:var(--fk-ok,#2b7149)}',
'.ch10-isvg .ch10-ctr{fill:var(--fk-ok-fill,rgba(43,113,73,.12));stroke:var(--fk-ok,#2b7149);stroke-width:1.2}',
'.ch10-isvg .on .ch10-ctr{fill:var(--fk-ok,#2b7149)}.ch10-isvg .on text.ch10-ct{fill:var(--fk-paper,#fff)}',
'.ch10-isvg g.on circle.dev{stroke:var(--fk-a,#2d6593);stroke-width:2.6;fill:var(--fk-a-fill,#dfeaf3)}',
'.ch10-isvg g.on path.ink{stroke:var(--fk-a,#2d6593);stroke-width:2.6}',
'.ch10-corpus{font-size:13.5px;margin:6px auto 0;max-width:520px}',
'.ch10-corpus td,.ch10-corpus th{padding:2px 6px;font-variant-numeric:tabular-nums}',
'.ch10-corpus td:nth-child(2){font-family:var(--f-mono,monospace);white-space:nowrap}',
'.ch10-split{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:10px;align-items:start}',
'@media (max-width:640px){.ch10-k3{grid-template-columns:1fr}.ch10-split{grid-template-columns:1fr}}'
].join('\n');document.head.appendChild(ch10_st)}

/* ---------- small SVG helpers ---------- */
var ch10_DEFS='<defs><marker id="ch10-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--fk-ink)"/></marker></defs>';
function ch10_t(x,y,s,cls,anchor){return '<text x="'+x+'" y="'+y+'"'+(cls?' class="'+cls+'"':'')+' text-anchor="'+(anchor||'middle')+'">'+s+'</text>'}
function ch10_ar(d,dash){return '<path d="'+d+'" class="ink" marker-end="url(#ch10-ah)"'+(dash?' stroke-dasharray="5 4"':'')+'/>'}
function ch10_box(k,x,y,w,h,lines){var cy=y+h/2-(lines.length-1)*9+5;return '<g data-ln="'+k+'"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="5" class="dev"/>'+
  lines.map(function(s,i){return ch10_t(x+w/2,cy+i*18,s)}).join('')+'</g>'}
function ch10_dia(k,cx,cy,rx,ry,lines){var cy0=cy-(lines.length-1)*9+5;return '<g data-ln="'+k+'"><path d="M'+cx+' '+(cy-ry)+'L'+(cx+rx)+' '+cy+'L'+cx+' '+(cy+ry)+'L'+(cx-rx)+' '+cy+'Z" class="dev"/>'+
  lines.map(function(s,i){return ch10_t(cx,cy0+i*18,s)}).join('')+'</g>'}
function ch10_fig(host,o){var f=FIGK.figure(host,{viewBox:o.vb,max:o.max||520,title:o.title,desc:o.desc,caption:o.caption||''});f.svg.innerHTML+=ch10_DEFS+o.svg;return f}
function ch10_host(id){return document.getElementById(id)}

/* parse, simulated: blocks of its graph (0, 1, 2 the checks, 3 the copy, 4 the return) and whether it crashes */
function ch10_run(b){var bl=[0];if(b[0]!==0xFF)return {blocks:[0,4],stop:3};bl.push(1);if(b[1]!==0xD8)return {blocks:[0,1,4],stop:4};bl.push(2);
  if(b[2]!==0xFF)return {blocks:[0,1,2,4],stop:5};var len=b[5];return len>16?{blocks:[0,1,2,3],crash:true,len:len}:{blocks:[0,1,2,3,4],len:len}}
function ch10_hex(n){return (n<16?'0':'')+n.toString(16).toUpperCase()}
function ch10_bytes(arr,chg,lk){chg=chg||[];return '<div class="ch10-bytes"'+(lk?' data-ln="'+lk+'"':'')+'>'+arr.map(function(n,i){return '<span'+(chg.indexOf(i)>=0?' class="chg"':'')+'><i>'+i+'</i>'+ch10_hex(n)+'</span>'}).join('')+'</div>'}
function ch10_says(r){return r.crash?'<b class="hit">len = '+r.len+': line 7 writes past buf, and parse crashes.</b>':r.stop?'parse stops at the check on line '+r.stop+' and returns.':'parse reaches line 7, copies '+r.len+' bytes into buf, and returns.'}
function ch10_buttons(labels,cur,keys){return '<div class="ch10-bar" role="tablist">'+labels.map(function(l,i){return '<button type="button" role="tab" data-i="'+i+'" aria-selected="'+(i===cur)+'"'+(keys&&keys[i]?' data-ln="'+keys[i]+'"':'')+'>'+l+'</button>'}).join('')+'</div>'}
function ch10_wire(host,draw){[].forEach.call(host.querySelectorAll('.ch10-bar button'),function(b){b.onclick=function(){[].forEach.call(host.querySelectorAll('.ch10-bar button'),function(x){x.setAttribute('aria-selected',x===b?'true':'false')});draw(+b.dataset.i)}})}

/* ---------- why: paths multiply ---------- */
function ch10_why(){var h=ch10_host('ch10-why');if(!h)return;
  var svg='',X=[30,120,210,300];
  X.forEach(function(x,i){svg+='<circle cx="'+x+'" cy="50" r="13" class="dev"/>';if(i<3){svg+='<path d="M'+(x+12)+' 44Q'+(x+45)+' 8 '+(X[i+1]-12)+' 44" class="ink" marker-end="url(#ch10-ah)"/><path d="M'+(x+12)+' 56Q'+(x+45)+' 92 '+(X[i+1]-12)+' 56" class="ink" marker-end="url(#ch10-ah)"/>'}});
  svg+=ch10_t(165,116,'3 decisions in a row: 2 × 2 × 2 = 8 paths','s');
  var f=FIGK.figure(h,{html:'<div data-ln="why:paths"><svg viewBox="0 0 330 126" role="img" aria-label="Three decisions in a row, each with two branches that meet again: eight paths">'+ch10_DEFS+svg+'</svg>'+
    ch10_tab(['Decisions in a row','Paths'],[['3','8'],['10','1,024'],['20','1,048,576'],['30','1,073,741,824']],'ch10-paths')+'</div>'+
    '<div data-ln="why:cond"><p class="ch10-row-h">A condition no one solves at a glance (an illustration):</p><pre class="code ch10-pre sm"><span class="ch10-l">if (h.ver == 3 &amp;&amp; len % 4 == 0 &amp;&amp; crc == crc32 (data))</span></pre></div>'+
    '<div data-ln="why:xpdf"><p class="ch10-row-h">XPDF: over 65,000 lines. Which PDF file reaches one chosen function?</p></div>',max:440})}

/* ---------- the three kinds ---------- */
function ch10_kinds(){var h=ch10_host('ch10-kinds');if(!h)return;
  function icon(kind){var s='<svg viewBox="0 0 120 70" aria-hidden="true">'+ch10_DEFS+ch10_ar('M2 35H26')+ch10_ar('M94 35H118');
    if(kind==='black')s+='<rect x="28" y="8" width="64" height="54" rx="5" fill="var(--fk-ink)"/>';
    if(kind==='grey')s+='<rect x="28" y="8" width="64" height="54" rx="5" fill="var(--fk-hair)" stroke="var(--fk-ink2)"/>'+[0,1,2,3].map(function(i){return '<rect x="'+(36+i*13)+'" y="40" width="10" height="12" fill="'+(i%2?'var(--fk-ok)':'var(--fk-paper)')+'" stroke="var(--fk-ok)"/>'}).join('')+'<path d="M60 8V-6" class="lead"/>';
    if(kind==='white')s+='<rect x="28" y="8" width="64" height="54" rx="5" class="dev"/>'+[0,1,2,3].map(function(i){return '<path d="M'+(36+(i%2)*8)+' '+(20+i*10)+'H'+(80-(i%3)*8)+'" class="lead"/>'}).join('');
    return s+'</svg>'}
  FIGK.figure(h,{html:'<div class="ch10-k3">'+
    '<div data-ln="kind:black">'+icon('black')+'<b>Black box</b>sees nothing inside</div>'+
    '<div data-ln="kind:grey">'+icon('grey')+'<b>Grey box</b>sees the coverage of each run</div>'+
    '<div data-ln="kind:white">'+icon('white')+'<b>White box</b>sees the code itself</div></div>',max:520})}

/* ---------- black-box loop and the deck's script ---------- */
function ch10_bb(){var h=ch10_host('ch10-bb');if(!h)return;h.innerHTML='<div id="ch10-bb-f"></div><div id="ch10-bb-s"></div>';
  var svg=ch10_box('bb:rand',110,6,150,44,['Random input'])+ch10_ar('M185 50V86')+ch10_t(194,73,'feed','s','start')+
    ch10_box('bb:run',110,88,150,44,['Run the program'])+ch10_ar('M185 132V166')+ch10_t(194,155,'monitor','s','start')+
    ch10_dia('bb:crash',185,204,66,36,['Crash?'])+
    ch10_ar('M119 204H55V254')+ch10_t(92,196,'yes','s')+ch10_box('bb:save',10,256,90,42,['Save input'])+
    ch10_ar('M251 204H315V254')+ch10_t(278,196,'no','s')+ch10_box('bb:discard',270,256,90,42,['Discard'])+
    '<path d="M360 277H392V28H264" class="lead" stroke-dasharray="4 4" marker-end="url(#ch10-ah)"/>'+ch10_t(398,150,'next','s','start')+ch10_t(398,168,'input','s','start');
  ch10_fig(ch10_host('ch10-bb-f'),{vb:'0 0 440 304',max:360,title:'The black-box fuzzing loop',desc:'Random input, fed to the program; the run is monitored; if it crashed the input is saved, otherwise discarded; then the next random input.',svg:svg});
  ch10_host('ch10-bb-s').innerHTML=ch10_code(ch10_SCRIPT,'sh',[4,5,7,8],'sm')}

/* ---------- random inputs against parse ---------- */
function ch10_rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}}
function ch10_count(n){var r=ch10_rng(326),c=[0,0,0,0];for(var i=0;i<n;i++){var b0=r()*256|0,b1=r()*256|0,b2=r()*256|0,b5=r()*256|0;
  if(b0!==0xFF)continue;c[0]++;if(b1!==0xD8)continue;c[1]++;if(b2!==0xFF)continue;c[2]++;if(b5>16)c[3]++}return c}
function ch10_odds(){var h=ch10_host('ch10-odds');if(!h)return;var N=[1000,1000000],cur=1;
  FIGK.figure(h,{html:ch10_buttons(['1,000 inputs','1,000,000 inputs'],cur)+'<div class="ch10-o"></div><p class="ch10-say"></p>',max:480});
  function fmt(x){return x>=1?Math.round(x).toLocaleString('en-US'):x.toFixed(x<0.01?4:2)}
  function draw(i){var n=N[i],c=ch10_count(n);
    h.querySelector('.ch10-o').innerHTML='<table class="plain ch10-tab ch10-odds"><tr><th>Random inputs that</th><th>Counted</th><th>Expected</th></tr>'+
      '<tr data-ln="odds:3"><td>pass line 3 (byte 0 is FF)</td><td>'+c[0].toLocaleString('en-US')+'</td><td>'+fmt(n/256)+'</td></tr>'+
      '<tr data-ln="odds:4"><td>also pass line 4 (byte 1 is D8)</td><td>'+c[1].toLocaleString('en-US')+'</td><td>'+fmt(n/65536)+'</td></tr>'+
      '<tr data-ln="odds:7"><td>also pass line 5 and reach line 7</td><td>'+c[2].toLocaleString('en-US')+'</td><td>'+fmt(n/16777216)+'</td></tr></table>';
    h.querySelector('.ch10-say').innerHTML=c[2]?'Line 7 ran '+c[2]+' times.':'After '+n.toLocaleString('en-US')+' random inputs, <b>line 7 never ran</b>, so the crash was never seen.'}
  ch10_wire(h,draw);draw(cur)}

/* ---------- grey-box loop ---------- */
function ch10_gb(){var h=ch10_host('ch10-gb');if(!h)return;
  var svg=ch10_box('gb:corpus',8,30,132,54,['Corpus','(seed inputs)'])+ch10_ar('M140 57H196')+ch10_t(168,48,'pick','s')+
    ch10_box('gb:mutate',198,30,120,54,['Mutate it'])+ch10_ar('M318 57H376')+
    ch10_box('gb:run',378,30,160,54,['Run the','instrumented program'])+ch10_ar('M458 84V114')+ch10_t(466,104,'coverage map','s','start')+
    ch10_dia('gb:crash',458,150,64,34,['Crash?'])+ch10_ar('M522 150H548')+ch10_t(535,141,'yes','s')+ch10_box('gb:save',550,128,104,44,['Save to','crashes'])+
    ch10_ar('M458 184V214')+ch10_t(466,203,'no','s','start')+
    ch10_dia('gb:cov',458,254,84,38,['Coverage','increased?'])+
    ch10_ar('M374 254H264')+ch10_t(318,245,'yes','s')+ch10_box('gb:add',140,232,122,44,['Add to corpus'])+
    '<path d="M140 254H74V88" class="ink" marker-end="url(#ch10-ah)"/>'+
    ch10_ar('M542 254H566')+ch10_t(553,245,'no','s')+ch10_box('gb:discard',568,232,86,44,['Discard']);
  ch10_fig(h,{vb:'0 0 660 300',max:560,title:'The grey-box fuzzing loop',desc:'Pick an input from the corpus, mutate it, run the instrumented program and read its coverage map. A crash saves the input to the crash files. Otherwise, if coverage increased the mutant is added to the corpus; if not it is discarded.',svg:svg})}

/* ---------- instrumentation on the deck's three-block graph ---------- */
var ch10_RUNS=[{lab:'Input X',path:[0,1,2],map:[1,1,1]},{lab:'Input Y',path:[0,2],map:[1,0,1]}];
function ch10_instr(){var h=ch10_host('ch10-instr');if(!h)return;var cur=0;
  function node(k,x,y,n){return '<g data-ln="'+k+'" class="ch10-nd"><circle cx="'+x+'" cy="'+y+'" r="17" class="dev"/>'+ch10_t(x,y+5,n,'b')+'</g>'}
  function ctr(k,x,y,s){return '<g data-ln="'+k+'" class="ch10-c"><rect x="'+(x-38)+'" y="'+(y-13)+'" width="76" height="26" rx="3" class="ch10-ctr"/>'+ch10_t(x,y+5,s,'mono ch10-ct')+'</g>'}
  function edge(k,d){return '<g data-ln="'+k+'">'+ch10_ar(d)+'</g>'}
  var svg=
    /* before */
    '<path d="M90 44V70" class="ink" marker-end="url(#ch10-ah)"/>'+node('b:0',90,90,'0')+node('b:1',40,170,'1')+node('b:2',90,250,'2')+
    ch10_ar('M78 102L52 156')+ch10_ar('M52 182L78 236')+ch10_ar('M90 108V230')+
    ch10_t(70,322,'before','s')+
    /* after */
    edge('e:in','M330 6V24')+ctr('ctr:0',330,40,'cov[0]++')+edge('e:in2','M330 54V70')+node('blk:0',330,90,'0')+
    edge('e:01','M316 102L282 122')+ctr('ctr:1',262,138,'cov[1]++')+edge('e:01b','M262 152V170')+node('blk:1',262,190,'1')+
    edge('e:12','M262 208V230')+ctr('ctr:2a',262,246,'cov[2]++')+edge('e:12b','M276 260L318 286')+
    edge('e:02','M336 107V178')+ctr('ctr:2b',360,194,'cov[2]++')+edge('e:02b','M342 208V282')+node('blk:2',330,300,'2')+
    ch10_t(300,342,'after instrumentation','s');
  FIGK.figure(h,{html:'<svg class="ch10-isvg" viewBox="0 0 420 350" role="img" aria-label="The three-block graph before and after instrumentation: cov[0]++ on entry to block 0, cov[1]++ on the edge into block 1, and cov[2]++ on each of the two edges into block 2." style="max-width:400px">'+ch10_DEFS+svg+'</svg>'+
    ch10_buttons(ch10_RUNS.map(function(r){return r.lab+': ['+r.path.join(', ')+']'}),cur)+'<div class="ch10-map"></div><p class="ch10-say"></p>',max:440});
  var ON={0:['ctr:0','e:in','e:in2','blk:0','e:01','ctr:1','e:01b','blk:1','e:12','ctr:2a','e:12b','blk:2'],1:['ctr:0','e:in','e:in2','blk:0','e:02','ctr:2b','e:02b','blk:2']};
  function draw(i){var r=ch10_RUNS[i];[].forEach.call(h.querySelectorAll('svg [data-ln]'),function(g){g.classList.toggle('on',ON[i].indexOf(g.getAttribute('data-ln'))>=0)});
    h.querySelector('.ch10-map').innerHTML=r.map.map(function(v,k){return '<span data-ln="map:'+k+'"'+(v?' class="on"':'')+'>cov['+k+'] = '+v+'</span>'}).join('');
    h.querySelector('.ch10-say').innerHTML=i===0?'Blocks 0, 1 and 2 each ran once.':'Block 1 never ran; cov[2] still counts 1, through the other arrow.'}
  ch10_wire(h,draw);draw(cur)}

/* ---------- coverage-guided runs on parse ---------- */
var ch10_TG=K.use('test-graph');
var ch10_CLIMB=[
 {lab:'Run 1',from:'seed',b:[0x41,0x41,0x41,0x41,0x41,0x41],chg:[]},
 {lab:'Run 2',from:'run 1',b:[0x41,0x41,0x41,0x7F,0x41,0x41],chg:[3]},
 {lab:'Run 3',from:'run 1',b:[0xFF,0x41,0x41,0x41,0x41,0x41],chg:[0]},
 {lab:'Run 4',from:'run 3',b:[0xFF,0xD8,0x41,0x41,0x41,0x41],chg:[1]},
 {lab:'Run 5',from:'run 4',b:[0xFF,0xD8,0xFF,0x41,0x41,0x41],chg:[2]}];
function ch10_climb(){var h=ch10_host('ch10-climb');if(!h)return;var cur=4;
  h.innerHTML='<div class="fk"><div class="ch10-split"><div id="ch10-climb-g"></div><div><div class="ch10-cb"></div><p class="ch10-say"></p></div></div>'+ch10_buttons(ch10_CLIMB.map(function(r){return r.lab}),cur)+'<div class="ch10-cp"></div></div>';
  var F=ch10_TG.figure('ch10-climb-g',{G:{nodes:[0,1,2,3,4],edges:[[0,1],[0,4],[1,2],[1,4],[2,3],[2,4],[3,4]],init:[0],final:[4]},
    layout:{0:[0,0],1:[0,70],2:[0,140],3:[0,210],4:[110,105]},notes:{0:'byte 0 is FF?',1:'byte 1 is D8?',2:'byte 2 is FF?',3:'copy len bytes',4:'return 0'},noteSide:{0:'left',1:'left',2:'left',3:'left'},max:260,maxH:260,title:'The graph of parse'});
  function draw(i){var seen={},corpus=[],res;
    for(var k=0;k<=i;k++){var r=ch10_CLIMB[k],o=ch10_run(r.b),nw=o.blocks.filter(function(n){return !seen[n]});
      o.blocks.forEach(function(n){seen[n]=1});o.fresh=nw;o.verdict=o.crash?'Crash: saved to the crash files.':nw.length?'New coverage (block'+(nw.length>1?'s ':' ')+nw.join(', ')+'): added to the corpus.':'Nothing new: discarded.';
      if(!o.crash&&nw.length)corpus.push(r.lab);if(k===i)res=o}
    var r=ch10_CLIMB[i],path=res.crash?[0,1,2,3]:res.blocks.indexOf(3)>=0?[0,1,2,3,4]:res.blocks.slice();
    F.set([{path:path,role:'a'},{nodes:res.fresh,role:res.crash?'hit':'ok'}].concat(res.crash?[{nodes:[3],role:'hit'}]:[]));
    h.querySelector('.ch10-cb').innerHTML='<p class="ch10-row-h">'+r.lab+(r.chg.length?': byte '+r.chg[0]+' of '+r.from+' changed':': the seed')+'</p>'+ch10_bytes(r.b,r.chg);
    h.querySelector('.ch10-say').innerHTML=ch10_says(res)+'<br><b class="'+(res.crash?'hit':res.fresh.length?'ok':'')+'">'+res.verdict+'</b>';
    h.querySelector('.ch10-cp').innerHTML='<p class="ch10-row-h">Corpus after '+r.lab.toLowerCase()+': '+corpus.join(', ')+'</p>'}
  ch10_wire(h,draw);draw(cur)}

/* ---------- mutation bench on the JPEG header ---------- */
var ch10_SEED=[0xFF,0xD8,0xFF,0xE0,0x00,0x10,0x4A,0x46];
var ch10_MUT=[
 {lab:'Bit flip',k:'mut:flip',b:[0xFF,0xD0,0xFF,0xE0,0x00,0x10,0x4A,0x46],chg:[1],how:'Byte 1: D8 is 1101 1000; flipping one bit gives 1101 0000, D0.'},
 {lab:'Insertion',k:'mut:ins',b:[0xFF,0xD8,0xFF,0xE0,0x00,0x00,0x10,0x4A,0x46],chg:[4],how:'A byte 00 inserted at position 4: every later byte moves one place right, so byte 5 is now 00.'},
 {lab:'Deletion',k:'mut:del',b:[0xFF,0xD8,0xFF,0x00,0x10,0x4A,0x46],chg:[3,4,5,6],how:'Byte 3 (E0) removed: every later byte moves one place left, so byte 5 is now 4A, 74.'},
 {lab:'Arithmetic',k:'mut:arith',b:[0xFF,0xD8,0xFF,0xE0,0x00,0x11,0x4A,0x46],chg:[5],how:'Byte 5 incremented: 10 becomes 11, so len goes from 16 to 17.'},
 {lab:'Duplication',k:'mut:dup',b:[0xFF,0xD8,0xFF,0xE0,0x00,0x10,0x4A,0x46,0x4A,0x46],chg:[8,9],how:'Bytes 6 and 7 (4A 46) repeated: the input grows; the header is unchanged.'}];
function ch10_mut(){var h=ch10_host('ch10-mut');if(!h)return;var cur=3;
  FIGK.figure(h,{html:'<p class="ch10-row-h">Seed</p>'+ch10_bytes(ch10_SEED)+'<p class="ch10-row-h" style="margin-top:0">'+ch10_says(ch10_run(ch10_SEED))+'</p>'+
    ch10_buttons(ch10_MUT.map(function(m){return m.lab}),cur,ch10_MUT.map(function(m){return m.k}))+'<p class="ch10-row-h">Mutant</p><div class="ch10-mb"></div><p class="ch10-say"></p>',max:480});
  function draw(i){var m=ch10_MUT[i];h.querySelector('.ch10-mb').innerHTML=ch10_bytes(m.b,m.chg,m.k);h.querySelector('.ch10-say').innerHTML=m.how+'<br>'+ch10_says(ch10_run(m.b))}
  ch10_wire(h,draw);draw(cur)}

Object.assign(AFTER,{
  ch10_why:function(){ch10_why()},
  ch10_kinds:function(){ch10_kinds()},
  ch10_bb:function(){ch10_bb()},
  ch10_odds:function(){ch10_odds()},
  ch10_gb:function(){ch10_gb()},
  ch10_instr:function(){ch10_instr()},
  ch10_climb:function(){ch10_climb()},
  ch10_mut:function(){ch10_mut()}
});
