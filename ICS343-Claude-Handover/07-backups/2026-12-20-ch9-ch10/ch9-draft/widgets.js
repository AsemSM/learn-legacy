/* SWE 326 Chapter 9 (graphs from use cases): models and hooks. Plan: STORY.md.
   The ATM Withdraw Funds activity graph is drawn here at the slide's layout (rounded boxes for action states, diamonds for
   sequential branches, guards in brackets). The node numbers 1 to 23 are ours, in reading order, so that paths can be
   written; the counts and test paths are checked with test-graph in _verify/keys.js. Every figure opens complete. */
var ch9_TG=K.use('test-graph');
if(!document.getElementById('ch9-css')){var ch9_st=document.createElement('style');ch9_st.id='ch9-css';ch9_st.textContent=[
'.ch9-tab{font-size:14px;line-height:1.4;margin:0 0 12px}',
'.ch9-tab td,.ch9-tab th{padding:4px 8px;vertical-align:top}',
'.ch9-eq{text-align:center;font:600 15.5px var(--f-mono,monospace);margin:10px 0;letter-spacing:.01em;white-space:pre-wrap}',
'.ch9-def{border-left:3px solid var(--fk-a,#2f6fb0);padding:4px 0 4px 12px;margin:10px 0}',
'.ch9-dt{font-weight:700}',
'.ch9-sym{margin:8px 0;padding:0;list-style:none;line-height:1.5}.ch9-sym li{margin:0 0 4px}.ch9-sym .ch9-dt{display:inline-block;min-width:9em}',
'@media (max-width:520px){.ch9-sym .ch9-dt{display:block;min-width:0}}',
'.ch9-bar{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;justify-content:center;margin:0 0 8px}',
'.ch9-bar label{max-width:100%}',
'.ch9-bar select{min-height:44px;font-size:15px;max-width:100%}',
'.ch9-chips{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:0 0 8px}',
'.ch9-chips>button{min-height:36px;padding:4px 9px;font:500 13px var(--f-ui,inherit);border:1.5px solid var(--fk-hair,#bbb);border-radius:6px;background:none;color:inherit;cursor:pointer}',
'.ch9-chips>button[aria-pressed=true]{border-color:var(--fk-a,#2f6fb0);background:var(--fk-a-fill,#e8f0fa);font-weight:700}',
'.ch9-chips>button[aria-pressed=false]{color:var(--fk-ink2,#666);text-decoration:line-through;text-decoration-color:var(--fk-hair,#bbb)}',
'.ch9-say{font-size:14.5px;line-height:1.45;text-align:center;margin:6px 0 0;min-height:2.9em}',
'.ch9-say code{font-size:13px}',
'.ch9-quote{border-left:3px solid var(--fk-b,#9c6a06);margin:0 0 6px;padding:2px 0 2px 12px;font-size:14px;line-height:1.4}',
'.ch9-quote b{font-weight:700}',
'.ch9-quote .ch9-alt{color:var(--fk-ink2,#555)}',
'.ch9-uc{font-size:13.5px;line-height:1.4;border:1px solid var(--fk-hair,#ccc);border-radius:6px;padding:10px 14px;margin:0 0 8px}',
'.ch9-uc p{margin:0 0 4px}.ch9-uc ol{margin:2px 0 4px;padding-left:24px}.ch9-uc ul{margin:2px 0 4px;padding-left:18px}.ch9-uc li{margin:0 0 1px}',
'.ch9-uc .ch9-k{font-weight:700}',
'.ch9-uc li.ch9-shared{color:var(--fk-ink2,#555)}',
'.ch9-strip{font:500 13.5px var(--f-mono,monospace);text-align:center;line-height:1.7;margin:4px 0 0}',
'.ch9-strip span{display:inline-block;padding:0 3px}',
'.ch9-strip .on{color:var(--fk-b,#9c6a06);font-weight:700}',
'.ch9-strip .bad{color:var(--fk-hit,#c0391f);font-weight:700}',
'.ch9-ol{margin:6px 0 8px;padding-left:22px}.ch9-ol li{margin:0 0 3px}',
'@media (max-width:520px){.ch9-wide figure{overflow-x:auto;-webkit-overflow-scrolling:touch}.ch9-wide figure>svg{min-width:var(--ch9-minw,600px);max-width:none}.ch9-wide figure>figcaption{position:sticky;left:0;max-width:calc(100vw - 40px)}}',
'svg.ch9-ag.ch9-ag text.lb{font-size:18px}svg.ch9-ag.ch9-ag text.g{font-size:15.5px;fill:var(--fk-ink2)}svg.ch9-ag.ch9-ag text.nm{font-size:15px;font-weight:700;fill:var(--fk-ink2)}',
'svg.ch9-ag.ch9-ag text.g.on{fill:var(--fk-a);font-weight:700}svg.ch9-ag.ch9-ag text.g.onb{fill:var(--fk-ink);font-weight:700}'
].join('\n');document.head.appendChild(ch9_st)}

function ch9_host(id){return document.getElementById(id)}
function ch9_esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function ch9_fmt(p){return '['+p.join(', ')+']'}
var ch9_DEFS='<defs>'+[['ch9-ah','var(--fk-ink)'],['ch9-ahA','var(--fk-a)'],['ch9-ahH','var(--fk-hit)'],['ch9-ahB','var(--fk-b)'],['ch9-ahD','var(--fk-hair)']].map(function(m){
  return '<marker id="'+m[0]+'" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="'+m[1]+'"/></marker>'}).join('')+'</defs>';
function ch9_t(x,y,s,cls,anchor){var L=String(s).split('\n');return '<text x="'+x+'" y="'+y+'"'+(cls?' class="'+cls+'"':'')+' text-anchor="'+(anchor||'middle')+'">'+
  (L.length===1?L[0]:L.map(function(l,i){return '<tspan x="'+x+'" dy="'+(i?17:0)+'">'+l+'</tspan>'}).join(''))+'</text>'}

/* ================= The ATM Withdraw Funds activity graph (slide layout) ================= */
/* id: [x, y, kind 'a' action | 'b' branch, label] */
var ch9_N={1:[356,245,'a','Insert ATM Card'],2:[488,245,'b'],3:[488,330,'a','Eject Card'],4:[670,245,'a','Prompt for PIN'],5:[840,245,'a','Enter PIN'],
 6:[961,245,'b'],7:[961,397,'b'],8:[860,330,'a','Confiscate Card'],9:[815,397,'a','Check PIN'],10:[674,397,'b'],11:[674,330,'b'],
 12:[394,397,'a','Prompt for Transaction'],13:[368,487,'b'],14:[520,487,'a','Select Acct #'],15:[641,487,'b'],16:[740,487,'b'],17:[847,487,'b'],18:[940,487,'b'],
 19:[740,600,'a','Eject Card'],20:[912,679,'a','Dispense Cash'],21:[727,679,'a','Print Receipt'],22:[560,679,'a','Eject Card'],23:[395,679,'a','Print Welcome\nMessage']};
function ch9_box(id){var n=ch9_N[id],two=n[3].indexOf('\n')>=0,lw=Math.max.apply(null,n[3].split('\n').map(function(s){return s.length}));return {w:Math.round(lw*9.1+42),h:two?50:36}}
function ch9_port(id,side,off){var n=ch9_N[id],x=n[0],y=n[1];off=off||0;
  if(n[2]==='b')return side==='l'?[x-18,y]:side==='r'?[x+18,y]:side==='t'?[x,y-18]:[x,y+18];
  var b=ch9_box(id);return side==='l'?[x-b.w/2,y+off]:side==='r'?[x+b.w/2,y+off]:side==='t'?[x+off,y-b.h/2]:[x+off,y+b.h/2]}
/* edges: [from, to, fromSide, toSide, via, guard, [lx, ly, anchor], toOffset, fromOffset] */
var ch9_E=[
 [1,2,'r','l'],[2,4,'r','l',null,'[card\nrecognized]',[544,220]],[2,3,'b','t',null,'[card not\nrecognized]',[436,276]],
 [4,5,'r','l'],[5,6,'r','l'],
 [6,8,'b','r',[[961,322]],'[card\nexpired]',[926,284],-8],[6,7,'r','r',[[1018,245],[1018,397]],'[card not\nexpired]',[1024,312,'start']],
 [7,8,'t','r',[[961,340]],'[card\nlost]',[967,356,'start'],10],[7,9,'l','r',null,'[card not\nlost]',[911,371]],
 [9,10,'l','r'],[10,12,'l','r',null,'[valid PIN]',[584,418]],[10,11,'t','b',null,'[invalid PIN]',[664,372,'end']],
 [11,4,'t','b',null,'[< 3 tries]',[664,296,'end'],4],[11,8,'r','l',null,'[>= 3 tries]',[726,316]],
 [12,13,'b','t',null,null,null,0,-26],[13,14,'r','l',null,'[select\nwithdraw]',[414,447]],
 [14,15,'r','l'],[15,16,'r','l',null,'[valid\naccount]',[690,450]],[16,17,'r','l',null,'[not\nexceeded]',[793,450]],[17,18,'r','l',null,'[sufficient\nfunds]',[893,450]],
 [15,19,'b','l',[[641,600]],'[invalid\naccount]',[634,530,'end']],[16,19,'b','t',null,'[daily\namount\nexceeded]',[734,524,'end']],
 [17,19,'b','r',[[847,594]],'[insufficient\nfunds]',[841,530,'end'],-6],[18,19,'b','r',[[940,606]],'[ATM out\nof funds]',[934,530,'end'],6],
 [18,20,'r','r',[[1005,487],[1005,679]],'[not out\nof funds]',[1012,584,'start']],
 [20,21,'l','r'],[21,22,'l','r'],[22,23,'l','r']];
var ch9_EDGES=ch9_E.map(function(e){return [e[0],e[1]]});
var ch9_FINAL=[3,8,19,23];
function ch9_key(a,b){return a+','+b}
function ch9_edgeD(e){var a=ch9_port(e[0],e[2],e[8]||0),b=ch9_port(e[1],e[3],e[7]||0),pts=[a].concat(e[4]||[]).concat([b]);
  return 'M'+pts.map(function(p){return p[0]+' '+p[1]}).join('L')}
/* draw: o = {nodes: list shown (default all), edge: {key: role}, node: {id: role}, newN, newE (keys), lit guards, dimRest, out: show dashed exit} */
function ch9_agSvg(o){o=o||{};var show=o.nodes?o.nodes.reduce(function(m,k){m[k]=1;return m},{}):null,vis=function(id){return !show||show[id]},s='';
  var col={a:'var(--fk-a)',b:'var(--fk-b)',hit:'var(--fk-hit)',ok:'var(--fk-a)'},mk={a:'ch9-ahA',b:'ch9-ahB',hit:'ch9-ahH',ok:'ch9-ahA'};
  if(vis(1))s+='<circle cx="356" cy="181" r="11" fill="var(--fk-ink)"/><path d="M356 192L356 '+(ch9_port(1,'t')[1]-1)+'" stroke="var(--fk-ink)" stroke-width="1.5" marker-end="url(#ch9-ah)"/>';
  if(vis(23))s+='<circle cx="283" cy="679" r="15" fill="none" stroke="var(--fk-ink)" stroke-width="2"/><circle cx="283" cy="679" r="9.5" fill="var(--fk-ink)"/><path d="M'+ch9_port(23,'l')[0]+' 679L299 679" stroke="var(--fk-ink)" stroke-width="1.5" marker-end="url(#ch9-ah)"/>';
  if(vis(13)&&o.out!==false)s+='<path d="M368 505L368 566" stroke="var(--fk-ink2)" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#ch9-ah)"/>'+ch9_t(368,588,'[select balance\nor transfer]','g');
  ch9_E.forEach(function(e){if(!vis(e[0])||!vis(e[1]))return;var k=ch9_key(e[0],e[1]),r=o.edge&&o.edge[k],isNew=o.newE&&o.newE.indexOf(k)>=0;
    var c=r?col[r]:isNew?'var(--fk-a)':(o.dimRest?'var(--fk-hair)':'var(--fk-ink)'),m=r?mk[r]:isNew?'ch9-ahA':(o.dimRest?'ch9-ahD':'ch9-ah');
    s+='<g data-e="'+k+'"><path d="'+ch9_edgeD(e)+'" fill="none" stroke="'+c+'" stroke-width="'+(r||isNew?2.6:1.5)+'"'+(r==='hit'?' stroke-dasharray="7 5"':'')+' marker-end="url(#'+m+')"/>';
    if(e[5]){var L=e[6];s+=ch9_t(L[0],L[1],e[5],'g ko'+((r==='a'||r==='ok')||isNew||(o.lit&&o.lit.indexOf(k)>=0)?' on':r==='b'?' onb':''),L[2]||'middle')}s+='</g>'});
  Object.keys(ch9_N).forEach(function(id){if(!vis(id))return;var n=ch9_N[id],r=o.node&&o.node[id],isNew=o.newN&&o.newN.indexOf(+id)>=0;
    var st=r?col[r]:isNew?'var(--fk-a)':(o.dimRest?'var(--fk-hair)':'var(--fk-ink)'),fill=r==='hit'?'var(--fk-paper)':(r||isNew)?'var(--fk-a-fill)':'var(--fk-paper)';
    if(r==='b')fill='var(--fk-b-fill,var(--fk-paper))';var sw=r||isNew?2.6:1.5;s+='<g data-n="'+id+'">';
    if(n[2]==='b'){s+='<path d="M'+n[0]+' '+(n[1]-18)+'L'+(n[0]+18)+' '+n[1]+'L'+n[0]+' '+(n[1]+18)+'L'+(n[0]-18)+' '+n[1]+'Z" fill="'+fill+'" stroke="'+st+'" stroke-width="'+sw+'"'+(r==='hit'?' stroke-dasharray="5 3"':'')+'/>'+
      ch9_t(n[0],n[1]+5,id,'nm')}
    else{var b=ch9_box(id),x0=n[0]-b.w/2;s+='<rect x="'+x0+'" y="'+(n[1]-b.h/2)+'" width="'+b.w+'" height="'+b.h+'" rx="12" fill="'+fill+'" stroke="'+st+'" stroke-width="'+sw+'"'+(r==='hit'?' stroke-dasharray="5 3"':'')+'/>'+
      ch9_t(x0+14,n[1]+(n[3].indexOf('\n')>=0?-3:5),id,'nm')+ch9_t(n[0]+10,n[1]+(n[3].indexOf('\n')>=0?-3:6),n[3],'lb'+(o.dimRest&&!r&&!isNew?' s':''))}s+='</g>'});
  return s}
function ch9_agFig(hostId,o){var host=ch9_host(hostId);if(!host)return null;
  var f=FIGK.figure(host,{viewBox:o.vb||'262 160 842 552',max:o.max||760,title:o.title||'Activity graph for ATM Withdraw Funds',desc:o.desc||'',caption:o.caption||''});
  f.svg.innerHTML+=ch9_DEFS+ch9_agSvg(o);f.svg.classList.add('ch9-ag');return f}
/* the static full graph (used by the rules slide and checks) */
function ch9_full(){var h=ch9_host('ch9-full');if(!h)return;
  h.innerHTML='<div class="ch9-bar"><label>Show <select class="in" id="ch9-full-s"><option value="loop">the only loop</option><option value="pred">the branches\' predicates</option></select></label></div><div id="ch9-full-f" class="ch9-wide" style="--ch9-minw:620px"></div>';
  var sel=ch9_host('ch9-full-s');
  function draw(){var loop=sel.value==='loop',o={};
    if(loop){o.edge={};['4,5','5,6','6,7','7,9','9,10','10,11','11,4'].forEach(function(k){o.edge[k]='a'});o.node={};[4,5,6,7,9,10,11].forEach(function(n){o.node[n]='a'});
      o.caption='The one loop: a wrong PIN goes back from branch 11 to Prompt for PIN. The guard [&lt; 3 tries] lets it run at most three times.'}
    else{o.node={};[2,6,7,10,11,13,15,16,17,18].forEach(function(n){o.node[n]='a'});o.lit=ch9_E.filter(function(e){return e[5]}).map(function(e){return ch9_key(e[0],e[1])});
      o.caption='Ten branches, each with a guard in brackets on every edge out. Each guard is one condition in the users\' words, such as [card expired].'}
    ch9_agFig('ch9-full-f',o)}
  sel.onchange=draw;draw()}

function ch9_mini(){if(!ch9_host('ch9-mini'))return;ch9_agFig('ch9-mini',{nodes:[1,2,3,4],vb:'262 160 500 196',max:460,title:'The first two sentences as a graph',
  caption:'Step 1 gives the box; step 2 and its alternative give the diamond and its two guarded edges.'})}
/* ================= Sentence by sentence: the use case text becomes the graph ================= */
var ch9_BUILD=[
 {b:'1',n:[1],q:'<b>Step 1.</b> Customer inserts an ATM Card into the ATM Card Reader.',say:'A step the actor takes becomes an <b>action state</b>, a rounded box. It is the first step, so the start dot points at it.'},
 {b:'2',n:[2,3],q:'<b>Step 2.</b> If the system can recognize the card, it reads the card number.<br><span class="ch9-alt"><b>Alternative.</b> If the system cannot recognize the card, it is ejected and the welcome message is displayed.</span>',say:'"If" plus its alternative gives a <b>sequential branch</b>, a diamond, with one guard per way out. The failing way ends at Eject Card; the drawing stops there, so it is a final node.'},
 {b:'3, 4',n:[4,5],q:'<b>Step 3.</b> System prompts the customer for a PIN.<br><b>Step 4.</b> Customer enters PIN.',say:'Two plain steps, two action states in a row. The guard [card recognized] now leads into the first of them.'},
 {b:'5',n:[6,7,8],q:'<b>Step 5.</b> System checks the expiration date and whether the card has been stolen or lost.<br><span class="ch9-alt"><b>Alternatives.</b> Past the expiration date: confiscated. Reported lost or stolen: confiscated.</span>',say:'One step checks two things, and each has its own alternative, so it becomes two branches in a row. Both failures lead to one shared action, Confiscate Card.'},
 {b:'6',n:[9,10],q:'<b>Step 6.</b> If the card is valid, the system checks whether the PIN entered matches the card PIN.',say:'The check is an action, Check PIN; whether the PINs match is a branch with [valid PIN] and [invalid PIN].'},
 {b:'PIN',n:[11],q:'<span class="ch9-alt"><b>Alternatives.</b> If the PIN does not match, the system prompts for a new PIN. If the customer enters an incorrect PIN three times, the card is confiscated.</span>',say:'Two alternatives on a wrong PIN give one more branch. Fewer than 3 tries goes back up to Prompt for PIN: <b>this edge makes the loop</b>. The third wrong PIN goes to Confiscate Card.'},
 {b:'7, 8',n:[12,13],q:'<b>Step 7.</b> If the PINs match, the system finds out what accounts the card can access.<br><b>Step 8.</b> System displays customer accounts and prompts the customer to choose a type of transaction.',say:'Steps 7 and 8 merge into one box, Prompt for Transaction. The choice is a branch; balance or transfer leaves this use case (dashed), so it is not an edge of this graph.'},
 {b:'9',n:[14],q:'<b>Step 9.</b> Customer selects Withdraw Funds, selects the account number, and enters the amount.',say:'Three user actions, one box: Select Acct #. The graph keeps the steps users see, not every keystroke.'},
 {b:'10',n:[15,16,17,18,19],q:'<b>Step 10.</b> System checks that the account is valid, that the customer has enough funds, that the daily limit has not been exceeded, and that the ATM has enough funds.<br><span class="ch9-alt"><b>Alternatives.</b> Each failed check: a message, then the card is ejected.</span>',say:'Four checks, four alternatives: four branches in a row, each with a failing edge to one shared Eject Card.'},
 {b:'11 to 14',n:[20,21,22,23],q:'<b>Steps 11 to 14.</b> Dispenses the cash; prints a receipt; ejects the card; displays the idle welcome message.',say:'Four plain steps, four boxes in a row, then the end. Complete: 23 nodes and 28 edges. Cancel, which can happen at any step, is not drawn.'}];
function ch9_build(){var h=ch9_host('ch9-build');if(!h)return;var k=ch9_BUILD.length-1;
  h.innerHTML='<div class="ch9-chips sm" role="group" aria-label="Sentences of the use case">'+ch9_BUILD.map(function(s,i){return '<button type="button" data-i="'+i+'" aria-pressed="false">'+s.b+'</button>'}).join('')+'</div>'+
    '<div class="ch9-quote" aria-live="polite"></div><div id="ch9-build-f" class="ch9-wide" style="--ch9-minw:620px"></div><p class="ch9-say" aria-live="polite"></p>';
  var bs=[].slice.call(h.querySelectorAll('.ch9-chips>button'));
  function draw(){var shown=[],newN=ch9_BUILD[k].n;for(var i=0;i<=k;i++)shown=shown.concat(ch9_BUILD[i].n);
    var newE=ch9_E.filter(function(e){var a=shown.indexOf(e[0])>=0&&shown.indexOf(e[1])>=0;return a&&(newN.indexOf(e[0])>=0||newN.indexOf(e[1])>=0)}).map(function(e){return ch9_key(e[0],e[1])});
    ch9_agFig('ch9-build-f',{nodes:shown,newN:newN,newE:newE,out:shown.indexOf(13)>=0,
      caption:''});
    bs.forEach(function(b,i){b.setAttribute('aria-pressed',i===k?'true':'false');b.style.textDecoration='none'});
    h.querySelector('.ch9-quote').innerHTML=ch9_BUILD[k].q;h.querySelector('.ch9-say').innerHTML=ch9_BUILD[k].say}
  bs.forEach(function(b,i){b.onclick=function(){k=i;draw()}});draw()}

/* ================= Coverage builder: tests on and off, covered and missed nodes or edges ================= */
var ch9_P=[1,2,4,5,6,7,9,10],ch9_T=[12,13,14,15];
var ch9_TESTS={
 notrec:{c:'not recognized',name:'card not recognized',p:[1,2,3]},
 expired:{c:'expired',name:'card expired',p:[1,2,4,5,6,8]},
 lost:{c:'lost',name:'card lost',p:[1,2,4,5,6,7,8]},
 pin3:{c:'3 wrong PINs',name:'three wrong PINs',p:ch9_P.concat([11,4,5,6,7,9,10,11,4,5,6,7,9,10,11,8])},
 badacct:{c:'bad account',name:'invalid account',p:ch9_P.concat(ch9_T,[19])},
 daily:{c:'daily limit',name:'daily limit exceeded',p:ch9_P.concat(ch9_T,[16,19])},
 funds:{c:'account funds',name:'not enough in the account',p:ch9_P.concat(ch9_T,[16,17,19])},
 atm:{c:'ATM empty',name:'ATM out of cash',p:ch9_P.concat(ch9_T,[16,17,18,19])},
 cash:{c:'cash',name:'cash, first PIN right',p:ch9_P.concat(ch9_T,[16,17,18,20,21,22,23])},
 pin1:{c:'cash after wrong PIN',name:'cash after one wrong PIN',p:ch9_P.concat([11,4,5,6,7,9,10],ch9_T,[16,17,18,20,21,22,23])}};
var ch9_SETS={
 NC:{unit:'node',ids:['notrec','expired','badacct','pin1'],on:[1,1,1,1]},
 EC:{unit:'edge',ids:['notrec','expired','lost','pin3','badacct','daily','funds','atm','cash'],on:[1,1,1,1,1,1,1,1,1]},
 SPC:{unit:'edge',ids:['cash','pin1','notrec','expired','lost','pin3','badacct','daily','funds','atm'],on:[1,1,1,0,0,0,0,0,0,0]}};
function ch9_cover(hostId,setKey,caption){var h=ch9_host(hostId);if(!h)return;var S=ch9_SETS[setKey],on=S.on.map(function(x){return !!x}),last=-1;
  h.innerHTML='<div class="ch9-chips sm" role="group" aria-label="Tests: press to leave one out or put it back">'+S.ids.map(function(id,i){return '<button type="button" aria-pressed="true" title="'+ch9_TESTS[id].name+'">t'+(i+1)+' '+ch9_TESTS[id].c+'</button>'}).join('')+'</div>'+
    '<div id="'+hostId+'-f" class="ch9-wide" style="--ch9-minw:620px" aria-live="polite"></div>';
  var bs=[].slice.call(h.querySelectorAll('.ch9-chips>button'));
  function draw(){var cov={},covN={};S.ids.forEach(function(id,i){if(!on[i])return;var p=ch9_TESTS[id].p;p.forEach(function(n){covN[n]=1});for(var j=1;j<p.length;j++)cov[ch9_key(p[j-1],p[j])]=1});
    var o={edge:{},node:{}},miss=[];
    if(S.unit==='edge'){ch9_EDGES.forEach(function(e){var k=ch9_key(e[0],e[1]);if(cov[k])o.edge[k]='a';else{o.edge[k]='hit';miss.push('('+e[0]+', '+e[1]+')')}})}
    else{Object.keys(ch9_N).forEach(function(n){if(covN[n])o.node[n]='a';else{o.node[n]='hit';miss.push(n)}})}
    bs.forEach(function(b,i){b.setAttribute('aria-pressed',on[i]?'true':'false')});
    var tot=S.unit==='edge'?28:23,got=tot-miss.length,n=on.filter(Boolean).length;
    var head=last>=0?'<b>t'+(last+1)+'</b>, '+ch9_TESTS[S.ids[last]].name+': <code>'+ch9_fmt(ch9_TESTS[S.ids[last]].p)+'</code><br>':'';
    o.caption=head+n+' test'+(n===1?'':'s')+' cover <b>'+got+' of '+tot+' '+S.unit+'s</b>'+(miss.length?'. Missed, in red: '+miss.join(' ')+'.':'. '+caption);ch9_agFig(hostId+'-f',o)}
  bs.forEach(function(b,i){b.onclick=function(){on[i]=!on[i];last=i;draw()}});draw()}
function ch9_nc(){ch9_cover('ch9-nc','NC','Press a test to leave it out.')}
function ch9_ec(){ch9_cover('ch9-ec','EC','Press a test to leave it out.')}
function ch9_spc(){ch9_cover('ch9-spc','SPC','')}

/* ================= The 3-PIN limit: a graph path the ATM never runs ================= */
var ch9_PIN={
 graph:{p:ch9_P.concat([11,8]),say:'The graph allows this test path: the first wrong PIN goes straight to Confiscate Card. But at node 11 the try count is 1, so the guard <b>[&gt;= 3 tries] is false</b>: the edge (11, 8) cannot be taken here. <b>Infeasible.</b>'},
 run:{p:ch9_P.concat([11,4,5,6,7,9,10,11,4,5,6,7,9,10,11,8]),say:'What the ATM really runs: the loop is taken twice with [&lt; 3 tries], and only the third visit to node 11 may take (11, 8). This path is <b>feasible</b>, and it is the test for the alternative.'}};
function ch9_pin(){var h=ch9_host('ch9-pin');if(!h)return;
  h.innerHTML='<div class="ch9-bar"><label>Path <select class="in" id="ch9-pin-s"><option value="graph">[1, 2, 4, 5, 6, 7, 9, 10, 11, 8] in the graph</option><option value="run">three wrong PINs, as the ATM runs</option></select></label></div><div id="ch9-pin-f" class="ch9-wide" style="--ch9-minw:620px"></div><p class="ch9-strip" aria-label="The path with the try count"></p><p class="ch9-say" aria-live="polite"></p>';
  var sel=ch9_host('ch9-pin-s');
  function draw(){var c=ch9_PIN[sel.value],p=c.p,o={edge:{},node:{},dimRest:true},tries=0,strip=[];
    p.forEach(function(n,i){o.node[n]='b';if(i){o.edge[ch9_key(p[i-1],n)]='b'}
      if(n===11){tries++;strip.push('<span class="on">11 (try '+tries+')</span>')}else strip.push('<span>'+n+'</span>')});
    if(sel.value==='graph'){o.edge['11,8']='hit';strip[strip.length-1]='<span class="bad">8: needs try 3</span>'}
    o.vb='262 160 842 262';o.nodes=[1,2,3,4,5,6,7,8,9,10,11,12];o.out=false;o.caption='Amber: the path. The try count is a variable inside the ATM; no node or edge of the graph records it.';
    ch9_agFig('ch9-pin-f',o);h.querySelector('.ch9-strip').innerHTML=strip.join('→');h.querySelector('.ch9-say').innerHTML=c.say}
  sel.onchange=draw;draw()}

/* ================= Use case diagram (s03) ================= */
function ch9_ucd(){var h=ch9_host('ch9-ucd');if(!h)return;
  var f=FIGK.figure(h,{viewBox:'0 0 560 330',max:520,title:'ATM use case diagram: one actor, three use cases',caption:'The actor (a stick figure) and the three use cases (ovals) it takes part in. As a graph: four nodes, three edges.'});
  var s='<circle cx="92" cy="122" r="15" fill="none" stroke="var(--fk-ink)" stroke-width="2"/><path d="M92 137V205M58 160H126M92 205L66 248M92 205L118 248" fill="none" stroke="var(--fk-ink)" stroke-width="2"/>'+
    ch9_t(92,280,'ATM User','b')+'<rect x="250" y="20" width="290" height="290" rx="4" fill="none" stroke="var(--fk-ink)" stroke-width="1.5"/>'+ch9_t(395,44,'ATM','s');
  [['Withdraw Funds',90],['Get Balance',170],['Transfer Funds',250]].forEach(function(u){s+='<path d="M136 160L'+(310)+' '+u[1]+'" stroke="var(--fk-ink)" stroke-width="1.3"/><ellipse cx="395" cy="'+u[1]+'" rx="105" ry="30" fill="var(--fk-paper)" stroke="var(--fk-ink)" stroke-width="1.5"/>'+ch9_t(395,u[1]+5,u[0],'')});
  f.svg.innerHTML+=s}

/* ================= The elaborated use case (s05 to s07) ================= */
var ch9_DESC=['Customer inserts an ATM Card into the ATM Card Reader.','If the system can recognize the card, it reads the card number.','System prompts the customer for a PIN.','Customer enters PIN.','System checks the card\'s expiration date and whether the card has been stolen or lost.','If the card is valid, the system checks whether the PIN entered matches the card PIN.','If the PINs match, the system finds out what accounts the card can access.','System displays customer accounts and prompts the customer to choose a type of transaction: Withdraw Funds, Get Balance or Transfer Funds.',
 'Customer selects Withdraw Funds, selects the account number, and enters the amount.','System checks that the account is valid, that the customer has enough funds in the account, that the daily limit has not been exceeded, and that the ATM has enough funds.','If all four checks are successful, the system dispenses the cash.','System prints a receipt with a transaction number, the transaction type, the amount withdrawn, and the new account balance.','System ejects card.','System displays the idle welcome message.'];
var ch9_ALT=['The system cannot recognize the card: it is ejected.','The current date is past the card\'s expiration date: the card is confiscated.','The card has been reported lost or stolen: it is confiscated.','The PIN entered does not match the card\'s PIN: the system prompts for a new PIN.','An incorrect PIN is entered three times: the card is confiscated.','The account number is invalid: an error message, the card is ejected.','The amount exceeds the daily withdrawal limit: an apology message, the card is ejected.','The amount exceeds the funds in the ATM: an apology message, the card is ejected.','The customer enters Cancel: the transaction is cancelled, the card is ejected.','The amount exceeds the funds in the account: an apology message, the transaction is cancelled, the card is ejected.'];
function ch9_uc(){var h=ch9_host('ch9-uc');if(!h)return;
  h.innerHTML='<div class="ch9-bar"><label>Show <select class="in" id="ch9-uc-s"><option value="d">Description (the steps)</option><option value="a">Alternatives</option></select></label></div><div id="ch9-uc-c"></div>';
  var sel=ch9_host('ch9-uc-s');
  function draw(){var d=sel.value==='d';
    FIGK.figure(ch9_host('ch9-uc-c'),{html:'<div class="ch9-uc"><p><span class="ch9-k">Use Case Name:</span> Withdraw Funds</p><p><span class="ch9-k">Summary:</span> Customer uses a valid card to withdraw funds from a valid bank account.</p><p><span class="ch9-k">Actor:</span> ATM Customer &emsp; <span class="ch9-k">Precondition:</span> ATM is displaying the idle welcome message</p>'+
      (d?'<p class="ch9-k">Description:</p><ol>'+ch9_DESC.map(function(x,i){return '<li'+(i<8?' class="ch9-shared"':'')+'>'+x+'</li>'}).join('')+'</ol>'
        :'<p class="ch9-k">Alternatives (each ends with the welcome message displayed):</p><ul>'+ch9_ALT.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>')+
      '<p><span class="ch9-k">Postcondition:</span> Funds have been withdrawn from the customer\'s account.</p></div>',
      caption:d?'Grey: steps 1 to 8, shared by all three ATM use cases. Steps 9 to 14 belong to Withdraw Funds only.':'Alternatives are the choices and conditions that take a run off the main steps.',max:620})}
  sel.onchange=draw;draw()}

Object.assign(AFTER,{
  ch9_ucd:function(){ch9_ucd()},
  ch9_mini:function(){ch9_mini()},
  ch9_uc:function(){ch9_uc()},
  ch9_build:function(){ch9_build()},
  ch9_full:function(){ch9_full()},
  ch9_nc:function(){ch9_nc()},
  ch9_ec:function(){ch9_ec()},
  ch9_pin:function(){ch9_pin()},
  ch9_spc:function(){ch9_spc()}
});
