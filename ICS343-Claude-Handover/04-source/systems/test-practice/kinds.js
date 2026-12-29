/* kinds.js: the answer kinds of a problem-set part. Every kind runs in tpFrame (shell.js): paper mode, Check, the worked
   steps one at a time, the self-mark after the last step. The key is q.a (shapes in README.md). Every wrong answer gets
   a one-line reason with a miss tag; the tags feed "Mistakes you repeat". Any valid answer passes; when it differs from
   the key the feedback says "A different valid answer" and shows the key's. */
/* default reasons for the miss tags, phrased "That ..." so Practice home can say "You ..." in "Mistakes you repeat"
   (design/qbank.js reads a kind's tags); an item never needs its own miss map */
var TP_TAGS={'prime-subpath-kept':'That keeps a path that sits inside a longer simple path, so it is not prime.','prime-missed':'That leaves out a prime path.',
 'prime-cycle-missed':'That leaves out the cycles among the prime paths.','path-missing-edge':'That uses an edge the graph does not have.','path-not-simple':'That repeats a node in a path that must be simple.',
 'path-unknown-node':'That names a node the graph does not have.','path-extra':'That lists a path the answer does not have.','path-missed':'That leaves out a path the answer needs.',
 'trace-wrong-branch':'That takes the wrong branch when tracing a test through the code.','tour-misread':'That misreads which test paths tour a requirement.',
 'nc-node-missed':'That leaves a node uncovered.','ec-edge-missed':'That leaves an edge uncovered.','epc-pair-missed':'That leaves an edge pair uncovered.','ppc-path-missed':'That leaves a prime path uncovered.',
 'nc-not-ec':'That covers every node but not every edge.','not-minimal':'That keeps a test that can be dropped, so the set is not minimal.',
 'graph-missing-edge':'That leaves an edge out of the graph.','graph-extra-edge':'That draws an edge the code does not have.','graph-missing-node':'That leaves a node out of the graph.',
 'graph-extra-node':'That draws a node the graph does not have.','graph-initial-wrong':'That marks the wrong initial node.','graph-final-wrong':'That marks the wrong final nodes.','graph-names':'That names the nodes differently from the exercise.',
 'pc-not-equivalent':'That gives a determination formula that is not equivalent to the answer.','pc-is-p':'That gives the predicate itself instead of its determination condition.',
 'pc-negated':'That gives the opposite of the determination condition.','pc-has-major':'That leaves the major clause in its own determination condition.',
 'pair-major-same':'That pairs two rows with the same value of the major clause.','pair-not-determining':'That picks a row where the major clause does not determine p.',
 'cacc-p-same':'That accepts a pair where p does not change, which is GACC only.','racc-minors-differ':'That lets the minor clauses change under RACC.',
 'cacc-minors-fixed':'That keeps the minor clauses fixed under CACC; only RACC needs that.','pairs-missed':'That leaves out some of the pairs.',
 'input-wrong-branch':'That picks inputs that take a different branch from the one needed.'};
function tpSet(L){return '{'+L.join(', ')+'}'}
function tpList(a){return a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1]}
function tpTRText(q,crit){crit=String(crit).toUpperCase();if(q.length===1)return 'node '+q[0];if(q.length===2&&crit==='EC')return 'edge '+q[0]+' → '+q[1];return tpPathText(q)}
var TP_MISS={NC:'nc-node-missed',EC:'ec-edge-missed',EPC:'epc-pair-missed',PPC:'ppc-path-missed'};
var TP_CRIT={NC:'Node Coverage',EC:'Edge Coverage',EPC:'Edge-Pair Coverage',PPC:'Prime Path Coverage'};

/* ---------- tp-paths: one or more boxes of paths (a set of paths or TRs, or one path per test) ---------- */
function tpBoxes(q){var a=q.a||{};if(a.boxes)return a.boxes;
 if(a.tests){var T=tpTestsOf(q);return Object.keys(T).map(function(n){return {label:n,sub:tpTestCall(q,n),one:true,paths:[T[n]],why:(a.why||{})[n]||''}})}
 return [{label:a.label||'',paths:a.paths||[],crit:a.crit||'',one:!!a.one}]}
function tpCheckBox(G,b,text,q){var lines=[],P=tpParsePaths(text),key=(b.paths||(String(b.crit).toLowerCase()==='prime'&&G?tpPrimes(G):[])).map(function(p){return p.map(String)}),nm=b.label?b.label+': ':'';
 P.bad.forEach(function(x){lines.push({why:nm+'I could not read "'+esc(x)+'". Write each path in square brackets, like [1, 2, 3].'})});
 var mine=[];P.list.forEach(function(e){if(!mine.some(function(m){return tpEq(m,e.path)}))mine.push(e.path)});
 if(b.one){var p=mine[0];if(!p)return {ok:false,lines:[{why:nm+'Write the path.'}]};
  if(mine.length>1)lines.push({why:nm+'one path only.'});
  if(key.some(function(k){return tpEq(k,p)}))return {ok:!lines.length,lines:lines};
  var er=G&&tpPathErr(G,p);if(er)return {ok:false,lines:lines.concat([{why:nm+er.why,tag:er.tag}])};
  if(b.uncovered){var T1=tpTestsOf(q),by1=Object.keys(T1).filter(function(n){return tpTours(T1[n],p)});if(by1.length)return {ok:false,lines:lines.concat([{why:nm+tpPathText(p)+' is covered: '+tpList(by1)+(by1.length>1?' follow it.':' follows it.'),tag:'tour-misread'}])}}
  var k0=key[0],j=0;while(j<p.length&&j<k0.length&&p[j]===k0[j])j++;
  var why=j===0?'it starts at '+k0[0]+', not '+p[0]+'.':j>=k0.length?'the path ends at '+k0[k0.length-1]+'.':j>=p.length?'the path goes on after '+p[p.length-1]+' to '+k0[j]+'.':'after '+p[j-1]+' it goes to '+k0[j]+', not '+p[j]+'.';
  return {ok:false,lines:lines.concat([{why:nm+why+(b.why?' '+b.why:''),tag:b.tag||'trace-wrong-branch'}])}}
 var crit=String(b.crit||'').toLowerCase(),T=b.uncovered?tpTestsOf(q):null;
 var extra=mine.filter(function(m){return !key.some(function(k){return tpEq(k,m)})}),miss=key.filter(function(k){return !mine.some(function(m){return tpEq(k,m)})});
 extra.forEach(function(p){var er=G&&tpPathErr(G,p,crit==='prime'||crit==='simple');
  if(er){lines.push({why:nm+tpPathText(p)+': '+er.why,tag:er.tag});return}
  if(crit==='prime'){var sup=key.filter(function(k){return k.length>p.length&&tpSub(p,k)>=0})[0];if(sup){lines.push({why:nm+tpPathText(p)+' is not prime: it sits inside '+tpPathText(sup)+'.',tag:'prime-subpath-kept'});return}}
  if(T){var by=Object.keys(T).filter(function(n){return tpTours(T[n],p)});if(by.length){lines.push({why:nm+tpPathText(p)+' is covered: '+tpList(by)+(by.length>1?' follow it.':' follows it.'),tag:'tour-misread'});return}}
  lines.push({why:nm+tpPathText(p)+' is not one of them.',tag:b.tagExtra||'path-extra'})});
 if(miss.length){var cyc=miss.filter(function(p){return p.length>1&&p[0]===p[p.length-1]});
  lines.push({why:nm+(miss.length===1?'one is missing: '+tpPathText(miss[0])+'.':miss.length+' are missing, for example '+tpPathText(miss[0])+'.')+(crit==='prime'&&cyc.length?' Prime paths include cycles like '+tpPathText(cyc[0])+'.':''),tag:b.tagMiss||(crit==='prime'?(cyc.length?'prime-cycle-missed':'prime-missed'):'path-missed')})}
 /* test-graph's checkPaths has the last word on a prime path list (its first mistake in plain words is added if it differs) */
 if(G&&crit==='prime'&&!b.paths&&!P.bad.length){var tg=tpCheckPathsTG(G,mine,'PPC');if(tg&&!tg.ok&&!lines.length)lines.push({why:nm+esc(tg.text),tag:'prime-missed'});if(tg&&tg.ok)lines=[]}
 return {ok:!lines.length,lines:lines,right:key.length-miss.length,n:key.length}}
K.kind('tp-paths',{label:'Paths',tags:TP_TAGS,
 render:function(w,q,r,done,H){var B=tpBoxes(q),G=tpGraphOf(q),ins=[];
  var F=tpFrame(w,q,r,done,H,{live:true,
   input:function(h,v,locked){v=v||[];var one=B.every(function(b){return b.one});
    h.innerHTML=one?'<div class="tp-rows">'+B.map(function(b,k){return '<label class="tp-rl" for="tpi-'+esc(q.id)+'-'+k+'">'+esc(b.label)+(b.sub?'<small>'+esc(b.sub)+'</small>':'')+'</label><input class="tp-in" id="tpi-'+esc(q.id)+'-'+k+'" autocomplete="off" spellcheck="false" placeholder="'+esc(b.ph||'[1, 2, 3]')+'"'+(locked?' disabled':'')+'>'}).join('')+'</div>':
     B.map(function(b,k){return '<div class="tp-box"><label for="tpi-'+esc(q.id)+'-'+k+'">'+esc(b.label||'Your answer')+(b.sub?' <span class="tp-sub">'+esc(b.sub)+'</span>':'')+'</label>'+
      (b.one?'<input class="tp-in" id="tpi-'+esc(q.id)+'-'+k+'" autocomplete="off" spellcheck="false" placeholder="'+esc(b.ph||'[1, 2, 3]')+'"'+(locked?' disabled':'')+'>':'<textarea class="tp-ta" id="tpi-'+esc(q.id)+'-'+k+'" rows="'+(b.rows||4)+'" spellcheck="false" placeholder="'+esc(b.ph||'[1, 2, 3]\n[2, 3, 2]')+'"'+(locked?' disabled':'')+'></textarea>')+'</div>'}).join('');
    ins=[].slice.call(h.querySelectorAll('.tp-in,.tp-ta'));ins.forEach(function(x,k){x.value=v[k]||'';var t;x.oninput=function(){x.classList.remove('tp-bad','tp-good');clearTimeout(t);t=setTimeout(F.live,600)}})},
   value:function(){return ins.map(function(x){return x.value})},
   empty:function(v){return v.every(function(x){return !String(x).trim()})},
   check:function(v){var lines=[],okN=0;B.forEach(function(b,k){var c=tpCheckBox(G,b,v[k]||'',q);if(c.ok)okN++;lines=lines.concat(c.lines);if(ins[k])ins[k].classList.toggle('tp-bad',!c.ok)});
    return {ok:okN===B.length,lines:lines,head:B.length>1?(okN+' of '+B.length+' right.'):'Not yet.',score:B.length>1?B.length+' of '+B.length+' right':''}},
   lock:function(){ins.forEach(function(x){x.disabled=true})}});
  },
 answerText:function(q,v){var B=tpBoxes(q);return (v||[]).map(function(x,k){return (B[k]&&B[k].label?B[k].label+': ':'')+String(x||'').replace(/\s+/g,' ')}).join('; ')||'(nothing yet)'},
 keyText:function(q){return tpBoxes(q).map(function(b){return (b.label?b.label+': ':'')+(b.paths||[]).map(tpPathText).join(' ')}).join('; ')}});

/* ---------- tp-tests: pick tests that meet a criterion, minimal where asked ---------- */
K.kind('tp-tests',{label:'Test set',tags:TP_TAGS,
 render:function(w,q,r,done,H){var a=q.a||{},G=tpGraphOf(q),T=tpTestsOf(q),names=a.pool||Object.keys(T),crit=String(a.crit||'NC').toUpperCase(),pick=[],chips=[];
  var F=tpFrame(w,q,r,done,H,{live:true,emptyMsg:'Pick the tests first.',
   input:function(h,v,locked){pick=(v||[]).slice();h.innerHTML='<div class="tp-box"><span class="tp-lab">Your test set <span class="tp-sub">(pick the tests)</span></span><div class="tp-chips" role="group" aria-label="Tests">'+names.map(function(n){
     return '<button type="button" class="tp-chip" data-t="'+esc(n)+'" aria-pressed="'+(pick.indexOf(n)>=0)+'"'+(locked?' disabled':'')+'>'+esc(n)+'<small>'+esc(tpPathText(T[n]||[]))+'</small></button>'}).join('')+'</div></div>';
    chips=[].slice.call(h.querySelectorAll('.tp-chip'));chips.forEach(function(c){c.onclick=function(){var n=c.dataset.t,k=pick.indexOf(n);if(k>=0)pick.splice(k,1);else pick.push(n);c.setAttribute('aria-pressed',k<0);F.live()}})},
   value:function(){return names.filter(function(n){return pick.indexOf(n)>=0})},
   empty:function(v){return !v.length},
   check:function(v){var t={};v.forEach(function(n){t[n]=T[n]});var s=tpSatisfies(G,t,crit,{tour:a.tour}),all=tpSatisfies(G,T,crit,{tour:a.tour}),lines=[];
    if(!s.ok){if(crit==='EC'&&tpSatisfies(G,t,'NC').ok)lines.push({why:'That covers every node but not every edge: '+tpTRText(s.missing[0],crit)+' is on '+(tpList(all.by[tpKey(s.missing[0])]||[])||'no test')+' only.',tag:'nc-not-ec'});
     else s.missing.slice(0,3).forEach(function(m){var by=all.by[tpKey(m)]||[];lines.push({why:tpTRText(m,crit).replace(/^./,function(c){return c.toUpperCase()})+' is not covered'+(by.length?': only '+tpList(by)+(by.length>1?' cover it.':' covers it.'):', and no test here covers it.'),tag:TP_MISS[crit]||'tr-missed'})});
     return {ok:false,lines:lines}}
    if(a.minimal){var dr=tpDroppable(G,t,crit,{tour:a.tour});if(dr.length)return {ok:false,head:'Not minimal.',lines:[{why:'Drop '+dr[0]+' and '+(crit==='NC'?'every node':crit==='EC'?'every edge':'every requirement')+' is still covered, so the set is not minimal.',tag:'not-minimal'}]}}
    var keys=(a.keys||[]).map(function(k){return k.slice().sort().join()}),mine=v.slice().sort().join(),inKey=keys.indexOf(mine)>=0,mn=a.minimal?tpMinimum(G,T,crit,{tour:a.tour}):null;
    var note=mn&&v.length>mn.length?'<p>It is minimal but not minimum: '+tpSet(mn)+' does it with '+mn.length+' tests.</p>':'';
    if(inKey||!keys.length)return {ok:true,note:(keys.length>1?'<p>One of the '+keys.length+' answers in the key.</p>':'')+note};
    return {ok:true,score:'A different valid answer',note:'<p>The worked solution gives '+a.keys.map(tpSet).join(' or ')+'. Yours also meets '+(TP_CRIT[crit]||crit)+(a.minimal?' and no test can be dropped':'')+', so it counts.</p>'+note}},
   lock:function(){chips.forEach(function(c){c.disabled=true})}});
  },
 answerText:function(q,v){return v&&v.length?tpSet(v):'(no tests picked)'},
 keyText:function(q){var a=q.a||{};return (TP_CRIT[String(a.crit).toUpperCase()]||a.crit)+(a.minimal?', minimal':'')+': '+(a.keys||[]).map(tpSet).join(' or ')+'; tests: '+Object.keys(tpTestsOf(q)).map(function(n){return n+' '+tpPathText(tpTestsOf(q)[n])}).join(', ')}});

/* ---------- tp-sketch: draw the graph; the check compares structure and marks it on the sketch ---------- */
function tpSketchKey(q){var a=q.a||{},G=a.graph&&a.graph!=='set'?tpGraph(a.graph):tpGraphOf(q);return G}
function tpSketchLines(r,K0,o){var L=[],lb=function(x){return (K0.label&&K0.label[x])||x};
 if(r.missNodes.length)L.push({why:(r.missNodes.length===1?'Node '+lb(r.missNodes[0])+' is missing.':'Nodes '+tpList(r.missNodes.map(lb))+' are missing.'),tag:'graph-missing-node'});
 if(r.extraNodes.length)L.push({why:(r.extraNodes.length===1?'Node '+r.extraNodes[0]+' is not in the graph.':'Nodes '+tpList(r.extraNodes)+' are not in the graph.')+(o.numbered!==false?' Name nodes as the exercise does.':''),tag:'graph-extra-node'});
 if(r.missEdges.length)L.push({why:(r.missEdges.length===1?'An edge is missing: ':r.missEdges.length+' edges are missing: ')+r.missEdges.slice(0,4).map(function(e){return tpEdgeShow(e,K0.label)}).join(', ')+(r.missEdges.length>4?' and more':'')+'.',tag:'graph-missing-edge'});
 if(r.extraEdges.length)L.push({why:(r.extraEdges.length===1?'One edge should not be there: ':r.extraEdges.length+' edges should not be there: ')+r.extraEdges.slice(0,4).map(function(e){return tpEdgeShow(e)}).join(', ')+'.',tag:'graph-extra-edge'});
 if(o.marks!==false){if(r.ini.miss.length||r.ini.extra.length)L.push({why:'Initial node'+(K0.initial.length>1?'s are ':' is ')+tpList(K0.initial.map(lb))+'.'+(r.ini.miss.length&&!r.ini.extra.length?' Mark it with the Initial and final tool.':''),tag:'graph-initial-wrong'});
  if(r.fin.miss.length||r.fin.extra.length)L.push({why:'Final node'+(K0.final.length>1?'s are ':' is ')+tpList(K0.final.map(lb))+'.'+(o.finalWhy?' '+o.finalWhy:''),tag:'graph-final-wrong'})}
 return L}
K.kind('tp-sketch',{label:'Draw the graph',tags:TP_TAGS,
 render:function(w,q,r,done,H){var a=q.a||{},K0=tpSketchKey(q),pad=null,o={numbered:a.numbered!==false,marks:a.marks!==false,finalWhy:a.finalWhy};
  var names=a.names==='set'||a.names===true?K0.nodes.map(function(n){return (K0.label&&K0.label[n])||n}):a.names||null;
  /* the list under the check: what is right (green) and what is wrong (red), one sentence each; the head counts edges */
  function report(res,L){var lb=function(x){return (K0.label&&K0.label[x])||x},good=[];
   if(!res.missNodes.length&&!res.extraNodes.length)good.push({why:'Nodes '+tpList(K0.nodes.map(lb))+', all there.',good:true});
   if(o.marks&&!res.ini.miss.length&&!res.ini.extra.length&&!res.fin.miss.length&&!res.fin.extra.length)good.push({why:'Initial node'+(K0.initial.length>1?'s ':' ')+tpList(K0.initial.map(lb))+' and final node'+(K0.final.length>1?'s ':' ')+tpList(K0.final.map(lb))+'.',good:true});
   return {ok:false,res:res,head:(K0.edges.length-res.missEdges.length)+' of '+K0.edges.length+' edges right'+(res.extraEdges.length?', '+res.extraEdges.length+' extra':''),
    lines:good.concat(L.map(function(l){l.good=false;return l})),foot:'Only structure is checked. Where you put the nodes never counts.'}}
  var F=tpFrame(w,q,r,done,H,{emptyMsg:'Draw the graph first.',checkLabel:'Check my graph',extra:(q.steps||[]).length?'<button type="button" class="tp-show">Show the worked graph</button>':'',
   input:function(h,v,locked,F0){pad=tpPad(h,{state:v,names:names,locked:locked,typeHint:a.typeHint,help:a.help,lit:function(){return !tpPaperOn(q)},onchange:function(s){F0.v.a=s;F0.fb.innerHTML='';H.save()}});TP.pad=pad;
    if(TP.bk&&TP.bk.pick)TP.bk.pick(!locked)},
   value:function(){return pad.state()},
   empty:function(v){return !v.n.length},
   check:function(){var G=pad.graph(),res=tpCompare(K0,G,o);
    if(!res.ok&&o.numbered){var hit=Object.keys(res.map).length;if(hit<K0.nodes.length/2&&G.nodes.length){var r2=tpCompare(K0,G,{numbered:false,marks:o.marks});
      return report(r2,[{why:'Name the nodes as the exercise does: '+tpList(K0.nodes.slice(0,3))+(K0.nodes.length>3?' and so on':'')+'. Select a node to rename it.',tag:'graph-names'}].concat(tpSketchLines(r2,K0,o).slice(0,3)))}}
    if(!res.ok)return report(res,tpSketchLines(res,K0,o));
    return {ok:true,res:res,lines:[],note:'<p>'+K0.nodes.length+' nodes and '+K0.edges.length+' edges, '+(o.marks?'initial and final nodes, ':'')+'all match.</p>'}},
   marked:function(res){if(res.res)pad.mark(res.res)},
   lock:function(){pad.lock();if(TP.bk&&TP.bk.pick)TP.bk.pick(false)}});
  var sh=w.querySelector('.tp-show');if(sh){sh.onclick=function(){F.showSteps((q.steps||[]).length);var last=w.querySelector('.tp-steps li:last-child');if(last&&last.scrollIntoView)last.scrollIntoView({block:'nearest',behavior:'smooth'})};
   if(F.v.s>=(q.steps||[]).length)sh.hidden=true;var nx=w.querySelector('.tp-next');if(nx){var o0=nx.onclick;nx.onclick=function(){o0();sh.hidden=F.v.s>=(q.steps||[]).length}}}},
 answerText:function(q,v){if(!v||!v.n)return '(nothing drawn)';var G=tpPadGraph(v);return 'nodes '+G.nodes.join(', ')+'; edges '+G.edges.map(function(e){return e[0]+'-'+e[1]}).join(', ')+'; initial '+(G.initial.join(', ')||'none')+'; final '+(G.final.join(', ')||'none')},
 keyText:function(q){var G=tpSketchKey(q);return 'nodes '+G.nodes.join(', ')+'; edges '+G.edges.map(function(e){return e[0]+'-'+e[1]}).join(', ')+'; initial '+G.initial.join(', ')+'; final '+G.final.join(', ')}});

/* ---------- tp-edges: an edge list typed with the given node numbers, like 1-2, 2-3, 3-2 ---------- */
K.kind('tp-edges',{label:'Edge list',tags:TP_TAGS,
 render:function(w,q,r,done,H){var a=q.a||{},K0=a.graph&&a.graph!=='set'?tpGraph(a.graph):a.edges?tpGraph({edges:a.edges}):tpGraphOf(q),inp=null;
  var F=tpFrame(w,q,r,done,H,{live:true,
   input:function(h,v,locked){h.innerHTML='<div class="tp-box"><label for="tpe-'+esc(q.id)+'">Edges <span class="tp-sub">like 1-2, 2-3, 3-2</span></label><textarea class="tp-ta" id="tpe-'+esc(q.id)+'" rows="3" spellcheck="false" placeholder="1-2, 2-3, 3-2"'+(locked?' disabled':'')+'></textarea></div>';
    inp=h.querySelector('textarea');inp.value=v||'';var t;inp.oninput=function(){clearTimeout(t);t=setTimeout(F.live,600)}},
   value:function(){return inp.value},empty:function(v){return !String(v).trim()},
   check:function(v){var p=tpEdgeText(v),lines=[];if(p.junk)lines.push({why:'I could not read "'+esc(p.junk.slice(0,24))+'". Write each edge as two node numbers joined by a dash.'});
    var res=tpCompare(K0,{nodes:[],edges:p.edges},{numbered:a.numbered!==false,marks:false});res.missNodes=[];res.extraNodes=[];
    lines=lines.concat(tpSketchLines(res,K0,{marks:false,numbered:a.numbered!==false}));return {ok:!lines.length,lines:lines,note:'<p>All '+K0.edges.length+' edges, none extra.</p>'}},
   lock:function(){inp.disabled=true}})},
 answerText:function(q,v){return String(v||'(nothing yet)')},
 keyText:function(q){var a=q.a||{},G=a.edges?tpGraph({edges:a.edges}):tpGraphOf(q);return G.edges.map(function(e){return e[0]+'-'+e[1]}).join(', ')}});

/* ---------- tp-formula: a formula such as p_a, graded by equivalence (test-logic equiv), so equivalent forms pass ---------- */
function tpTF(b){return b?'T':'F'}
function tpEq2(x,y){try{return tpLog.equiv(x,y).equal}catch(e){return false}}
K.kind('tp-formula',{label:'Formula',tags:TP_TAGS,
 render:function(w,q,r,done,H){var a=q.a||{},inp=null;
  var F=tpFrame(w,q,r,done,H,{live:true,
   input:function(h,v,locked){h.innerHTML='<div class="tp-box"><label for="tpf-'+esc(q.id)+'">'+(a.lhs?esc(a.lhs)+' =':'Your formula')+' <span class="tp-sub">and, or, not, xor (or \u2227 \u2228 \u00ac \u2295)</span></label><input class="tp-in" id="tpf-'+esc(q.id)+'" autocomplete="off" spellcheck="false" placeholder="'+esc(a.ph||'b or c')+'"'+(locked?' disabled':'')+'></div>';
    inp=h.querySelector('input');inp.value=v||'';var t;inp.oninput=function(){clearTimeout(t);t=setTimeout(F.live,700)}},
   value:function(){return inp.value},empty:function(v){return !String(v).trim()},
   check:function(v){var A;try{A=tpLog.parse(v)}catch(e){return {ok:false,lines:[{why:esc(e.message)}]}}
    var V=a.vars||tpLog.clauses(a.of||a.expr),unk=tpLog.clauses(A).filter(function(x){return V.map(tpNorm).indexOf(tpNorm(x))<0});
    if(unk.length)return {ok:false,lines:[{why:'There is no clause '+esc(unk[0])+' here; the clauses are '+esc(tpList(V))+'.'}]};
    var eq=tpLog.equiv(a.expr,v);if(eq.equal)return {ok:true,note:tpNorm(v)===tpNorm(a.expr)?'':'<p>Equivalent to the key, '+esc(a.show||a.expr)+'.</p>'};
    var tag='pc-not-equivalent',why='',lhs=a.lhs||'The answer';
    if(a.of&&tpEq2(a.of,v)){tag='pc-is-p';why='That is the predicate itself. '+esc(lhs)+' is where the major clause decides p: p with it true, xor p with it false.'}
    else if(tpEq2('not ('+a.expr+')',v)){tag='pc-negated';why='That is the opposite: it is true exactly where the major clause does not decide p.'}
    else if(a.major&&tpDep(v,a.major)){tag='pc-has-major';why=esc(lhs)+' cannot depend on '+esc(a.major)+' itself; simplify '+esc(a.major)+' out.'}
    if(!why){var c=eq.counter||{};why='Not equivalent: with '+Object.keys(c).map(function(x){return esc(x)+' = '+tpTF(c[x])}).join(', ')+' the answer is '+tpTF(eq.left)+' and yours is '+tpTF(eq.right)+'.'}
    return {ok:false,lines:[{why:why,tag:tag}]}},
   lock:function(){inp.disabled=true}})},
 answerText:function(q,v){return String(v||'(nothing yet)')},
 keyText:function(q){return (q.a.lhs||'formula')+' = '+(q.a.show||q.a.expr)+' (any equivalent form passes)'}});
/* does formula f change with clause x (some row where flipping x alone changes f) */
function tpDep(f,x){return !tpEq2(tpSubst(f,x,'true'),tpSubst(f,x,'false'))}
function tpSubst(f,x,val){return String(f).replace(new RegExp('\\b'+x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','g'),val)}

/* ---------- tp-pairs: row pairs for an active clause criterion (test-logic pairs, pairCheck); rows numbered all-true first ---------- */
function tpPairText(p){return '('+p[0]+', '+p[1]+')'}
K.kind('tp-pairs',{label:'Row pairs',tags:TP_TAGS,
 render:function(w,q,r,done,H){var a=q.a||{},inp=null,crit=String(a.crit||'CACC').toUpperCase(),c=a.clause,n=tpLog.rows(a.pred),V=tpLog.clauses(a.pred),ci=V.map(tpNorm).indexOf(tpNorm(c));
  var ok=tpLog.pairs(a.pred,c,crit),key=a.pairs||ok;
  function cTrue(k){return !(((k-1)>>(V.length-1-ci))&1)}
  var F=tpFrame(w,q,r,done,H,{live:true,
   input:function(h,v,locked){h.innerHTML='<div class="tp-box"><label for="tpp-'+esc(q.id)+'">'+(a.all===false?'A pair':'All the pairs')+' for '+esc(c)+' <span class="tp-sub">row numbers, like (1, 5), (2, 6)</span></label><input class="tp-in" id="tpp-'+esc(q.id)+'" autocomplete="off" spellcheck="false" placeholder="(1, 5)"'+(locked?' disabled':'')+'></div>';
    inp=h.querySelector('input');inp.value=v||'';var t;inp.oninput=function(){clearTimeout(t);t=setTimeout(F.live,700)}},
   value:function(){return inp.value},empty:function(v){return !String(v).trim()},
   check:function(v){var got=[],lines=[],TL=tpTL();
    if(TL&&TL.parseRows){var pr0=TL.parseRows(String(v));if(pr0.error)return {ok:false,lines:[{why:esc(pr0.error)}]};got=pr0.pairs}
    else{var m,re=/\(?\s*(\d+)\s*[,\s]\s*(\d+)\s*\)?/g;while((m=re.exec(String(v))))got.push([+m[1],+m[2]])}
    if(!got.length)return {ok:false,lines:[{why:'Write each pair as two row numbers, like (1, 5).'}]};
    var mine=[];got.forEach(function(g){var x=+g[0],y=+g[1];if(x<1||y<1||x>n||y>n){lines.push({why:'There are only '+n+' rows, numbered 1 to '+n+'.'});return}
     if(cTrue(x)===cTrue(y)){lines.push({why:'In rows '+x+' and '+y+' '+esc(c)+' has the same value; a pair needs '+esc(c)+' true in one row and false in the other.',tag:'pair-major-same'});return}
     if(!cTrue(x)){var s=x;x=y;y=s}if(mine.some(function(z){return z[0]===x&&z[1]===y}))return;mine.push([x,y]);
     var pc=tpLog.pairCheck(a.pred,c,x,y);if(pc[crit])return;
     if(!pc.determinesBoth)lines.push({why:'In row '+(pc.determinesA?y:x)+' '+esc(c)+' does not determine p: flipping it leaves p the same.',tag:'pair-not-determining'});
     else if(!pc.pDiffers&&crit!=='GACC')lines.push({why:'p has the same value in rows '+x+' and '+y+'. That pair is GACC only; '+crit+' needs p to change with '+esc(c)+'.',tag:'cacc-p-same'});
     else if(!pc.minorsEqual&&crit==='RACC')lines.push({why:'A minor clause changes between rows '+x+' and '+y+'. RACC keeps the minor clauses fixed; that pair is CACC only.',tag:'racc-minors-differ'})});
    if(lines.length)return {ok:false,lines:lines};
    if(a.all!==false){var miss=ok.filter(function(z){return !mine.some(function(y){return y[0]===z[0]&&y[1]===z[1]})});
     if(miss.length){var same=function(z){return tpLog.pairCheck(a.pred,c,z[0],z[1]).minorsEqual},fixed=crit==='CACC'&&mine.every(same)&&miss.some(function(z){return !same(z)});
      return {ok:false,lines:[{why:(miss.length===1?'One pair is missing: ':miss.length+' pairs are missing, for example ')+tpPairText(miss[0])+'.'+(fixed?' CACC lets the minor clauses differ between the two rows; only RACC fixes them.':''),tag:fixed?'cacc-minors-fixed':'pairs-missed'}]}}
     return {ok:true,note:'<p>All '+ok.length+' '+crit+' pairs for '+esc(c)+'.</p>'}}
    var inKey=mine.every(function(z){return key.some(function(k){return k[0]===z[0]&&k[1]===z[1]})});
    return inKey?{ok:true}:{ok:true,score:'A different valid answer',note:'<p>The worked solution gives '+key.map(tpPairText).join(', ')+'. Yours meets '+crit+' too.</p>'}},
   lock:function(){inp.disabled=true}})},
 answerText:function(q,v){return String(v||'(nothing yet)')},
 keyText:function(q){var a=q.a,crit=String(a.crit).toUpperCase(),k=a.pairs||tpLog.pairs(a.pred,a.clause,crit);return crit+' pairs for '+a.clause+' in '+a.pred+': '+k.map(tpPairText).join(', ')+' (rows numbered all-true first)'}});

/* ---------- tp-inputs: concrete inputs, checked by running the code's JS twin ---------- */
/* a.runner: a trace-kit twin (test-logic twins name, or a trace.define spec) checked with trace.check(R, inputs, goal);
   a.run: a small JS function returning {path, note} for goals that are paths in a graph (a call path, say) */
function tpRun(q,vals){var a=q.a||{},L=a.runner?tpTL():null;
 if(L&&L.trace){try{var R=typeof a.runner==='string'?L.twins[a.runner]:L.trace.define(a.runner),inp={};(a.params||[]).forEach(function(p,k){inp[p]=vals[k]});
   var r=L.trace.check(R,inp,a.goal||{});return {ok:!!r.ok,path:[],lines:r.result?r.result.lines:[],why:(r.fails||[])[0]||''}}catch(e){return {ok:false,path:[],why:esc(e.message)}}}
 if(typeof a.run!=='function')return {ok:false,path:[],why:'This part has no runner.'};
 var out=a.run.apply(null,vals)||{},path=(out.path||[]).map(String),g=a.goal||{},ok=typeof g==='function'?!!g(out):g.tours?tpSub(g.tours.map(String),path)>=0:false;
 return {ok:ok,path:path,why:out.note||''}}
K.kind('tp-inputs',{label:'Test inputs',tags:TP_TAGS,
 render:function(w,q,r,done,H){var a=q.a||{},ps=a.params||[],ins=[];
  var F=tpFrame(w,q,r,done,H,{
   input:function(h,v,locked){v=v||[];h.innerHTML='<div class="tp-box"><span class="tp-lab">'+esc(a.call||'Inputs')+'( '+ps.map(esc).join(', ')+' )</span><div class="tp-rows">'+ps.map(function(p,k){return '<label class="tp-rl" for="tpx-'+esc(q.id)+'-'+k+'">'+esc(p)+' =</label><input class="tp-in" id="tpx-'+esc(q.id)+'-'+k+'" inputmode="numeric" autocomplete="off" spellcheck="false"'+(locked?' disabled':'')+'>'}).join('')+'</div></div>';
    ins=[].slice.call(h.querySelectorAll('input'));ins.forEach(function(x,k){x.value=v[k]==null?'':v[k]})},
   value:function(){return ins.map(function(x){return x.value.trim()})},empty:function(v){return v.some(function(x){return x===''})},emptyMsg:'Give a value for every input.',
   check:function(v){var vals=[];for(var k=0;k<v.length;k++){var n=Number(v[k]);if(!/^-?\d+(\.\d+)?$/.test(v[k]))return {ok:false,lines:[{why:esc(ps[k])+' must be a number.'}]};vals.push(n)}
    var res=tpRun(q,vals),call=(a.call||'')+'('+vals.join(', ')+')';
    if(res.ok)return {ok:true,note:(res.path.length?'<p>'+esc(call)+' follows '+tpPathText(res.path)+'.</p>':'<p>'+esc(call)+' meets the goal.</p>')+(a.key&&a.key.join()!==vals.join()?'<p>The worked solution uses '+esc((a.call||'')+'('+a.key.join(', ')+')')+'; any input that tours the path counts.</p>':'')};
    if(!res.path.length)return {ok:false,lines:[{why:esc(call)+': '+res.why,tag:a.tag||'input-wrong-branch'}]};
    return {ok:false,lines:[{why:esc(call)+' follows '+tpPathText(res.path)+(a.goal&&a.goal.tours?', which does not tour '+tpPathText(a.goal.tours)+'.':'.')+(res.why?' '+res.why:''),tag:a.tag||'input-wrong-branch'}]}},
   lock:function(){ins.forEach(function(x){x.disabled=true})}})},
 answerText:function(q,v){return (q.a.call||'')+'('+(v||[]).join(', ')+')'},
 keyText:function(q){var a=q.a;return 'any input whose run tours '+(a.goal&&a.goal.tours?tpPathText(a.goal.tours):'the goal')+(a.key?'; for example '+(a.call||'')+'('+a.key.join(', ')+')':'')}});

/* ---------- tp-steps: worked on paper only; the steps and the self-mark ---------- */
K.kind('tp-steps',{label:'On paper',tags:TP_TAGS,
 render:function(w,q,r,done,H){tpFrame(w,q,r,done,H,{input:function(h){h.innerHTML=q.a&&q.a.note?'<p class="tp-tip">'+q.a.note+'</p>':''}})},
 answerText:function(){return '(worked on paper)'},
 keyText:function(q){return plain((q.steps||[]).map(function(s){return typeof s==='string'?s:s.html}).join(' '))}});
