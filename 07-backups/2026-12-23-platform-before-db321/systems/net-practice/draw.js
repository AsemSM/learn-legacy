/* questions that are answered by drawing (2026-12-22).
   np-wave  a:{bits:'011010', codes:['ami','dmanchester','nrzl']}: tap the height of every bit (or half bit) and the wave appears. Any
            honest starting level passes: NRZ-I and Differential Manchester may start high or low, the first AMI pulse may be + or -.
   np-tree  a:{root:'A', nodes:{A:[x,y]}, edges:[['A','B',4]], grids:[{t:'title', a:<np-grid table>}]}: tap the links of the tree, then
            fill the tables. Every shortest path tree passes, so ties are fine. Both draw the finished answer as the last worked step. */
var ND_CSS=['.nd-r{margin:0 0 14px}.nd-r b{display:block;font:600 15px/1.4 var(--f-ui);color:var(--ink);margin:0 0 2px}.nd-r p{margin:0 0 4px;font:400 14px/1.45 var(--f-ui);color:var(--muted)}',
'.nd-s{display:block;width:100%;max-width:620px;height:auto;color:var(--ink);touch-action:manipulation}.nd-s text{fill:currentColor;font:600 15px var(--f-ui)}.nd-s .nd-m{fill:var(--muted);font-weight:500;font-size:13px}',
'.nd-g{stroke:var(--line-2,var(--line));stroke-width:1;stroke-dasharray:3 4}.nd-z{stroke:var(--muted);stroke-width:1}.nd-w{fill:none;stroke:var(--accent);stroke-width:3.5;stroke-linejoin:round;stroke-linecap:round}',
'.nd-h{fill:transparent;cursor:pointer}.nd-h:hover{fill:var(--accent-soft)}.nd-h:focus-visible,.nd-l:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}.nd-off .nd-h,.nd-off .nd-l{pointer-events:none}',
'.nd-bad{fill:var(--bad-soft);stroke:var(--bad-line)}.nd-e{stroke:var(--muted);stroke-width:1.6}.nd-l{cursor:pointer}.nd-l .nd-t{stroke:transparent;stroke-width:34}.nd-l:hover .nd-e{stroke:var(--accent);stroke-width:4}',
'.nd-l.on .nd-e{stroke:var(--accent);stroke-width:6}.nd-l.on text{fill:var(--accent)}.nd-n{fill:var(--card);stroke:currentColor;stroke-width:1.6}.nd-n.nd-src{stroke:var(--accent);stroke-width:3.5}.nd-hint{font:400 14.5px/1.5 var(--f-ui);color:var(--muted);margin:0 0 6px}'];
function ndCss(){npCss();if(document.getElementById('nd-css'))return;var s=document.createElement('style');s.id='nd-css';s.textContent=ND_CSS.join('\n');document.head.appendChild(s)}
function ndNL(){var x=K.use('net-line');return x.engine||x}
/* ---- waves ---- */
var ND_FREE={dmanchester:'Any starting level is accepted. Tap both halves of each bit.',nrzi:'Any starting level is accepted.',ami:'The first 1 may go up or down.',pseudo:'The first 0 may go up or down.',manchester:'Tap both halves of each bit.',rz:'Tap both halves of each bit.'};
function ndRows(c){var L=ndNL().CODES[c].levels;return L.length===3?[1,0,-1]:L.slice().sort(function(a,b){return b-a})}
function ndY(v){return 84-v*40}
function ndWave(a,c,V,o){o=o||{};var C=ndNL().CODES[c],n=a.bits.length,x0=30,u=(620-x0-8)/n,s='',i,p=null,d='',rows=ndRows(c),hs=C.half?2:1;V=V||[];
 if(o.bad!=null)s+='<rect class="nd-bad" x="'+(x0+o.bad*u)+'" y="26" width="'+u+'" height="116" rx="6"/>';
 for(i=0;i<=n;i++)s+='<path class="nd-g" d="M'+(x0+i*u)+' 26V142"/>';
 rows.forEach(function(v){s+='<path class="'+(v===0?'nd-z':'nd-g')+'" d="M'+x0+' '+ndY(v)+'H'+(x0+n*u)+'"/><text class="nd-m" x="'+(x0-8)+'" y="'+(ndY(v)+5)+'" text-anchor="end">'+(v>0?'+':v<0?'−':'0')+'</text>'});
 if(rows.indexOf(0)<0)s+='<path class="nd-z" d="M'+x0+' 84H'+(x0+n*u)+'"/>';
 a.bits.split('').forEach(function(b,k){s+='<text x="'+(x0+(k+.5)*u)+'" y="18" text-anchor="middle">'+b+'</text>'});
 for(i=0;i<2*n;i++){var v=V[i];if(v==null){p=null;continue}d+=(p===null?'M'+(x0+i*u/2)+' '+ndY(v):p!==v?'V'+ndY(v):'')+'H'+(x0+(i+1)*u/2);p=v}
 if(d)s+='<path class="nd-w" d="'+d+'"/>';
 if(!o.still){var hh=116/rows.length;for(i=0;i<n*hs;i++)rows.forEach(function(v,k){var on=V[C.half?i:2*i]===v;
  s+='<rect class="nd-h" data-c="'+c+'" data-i="'+i+'" data-v="'+v+'" x="'+(x0+i*u/hs)+'" y="'+(26+k*hh)+'" width="'+u/hs+'" height="'+hh+'" role="button" tabindex="'+(k?-1:0)+'" aria-pressed="'+on+'" aria-label="'+esc(C.name)+', bit '+(Math.floor(i/hs)+1)+(hs>1?(i%2?', second half':', first half'):'')+', '+(v>0?'positive':v<0?'negative':'zero')+'"/>'})}
 return '<svg class="nd-s'+(o.locked?' nd-off':'')+'" viewBox="0 0 620 148" role="group" aria-label="'+esc(C.name)+' for '+a.bits+'">'+s+'</svg>'}
/* the honest drawing that agrees longest with the student's */
function ndBest(a,c,V){var E=ndNL(),b=null;[1,-1].forEach(function(st){[-1,1].forEach(function(la){var e=E.encode({code:c,bits:a.bits,start:st,last:la}),k=0;while(k<a.bits.length&&V[2*k]===e.levels[2*k]&&V[2*k+1]===e.levels[2*k+1])k++;if(!b||k>b.k)b={k:k,e:e}})});return b}
function ndKey(a,c){return ndNL().encode({code:c,bits:a.bits,start:(a.start||{})[c]||-1,last:-1})}
function ndWaves(a){return a.codes.map(function(c){return '<div class="nd-r"><b>'+esc(ndNL().CODES[c].name)+'</b>'+ndWave(a,c,ndKey(a,c).levels,{still:true})+'</div>'}).join('')}
function ndSay(v){return v===1?'+':v===0?'0':v===-1?'−':'?'}
K.kind('np-wave',{label:'Draw the wave',tags:{'wave-empty':'That leaves part of the wave undrawn.','wave-middle':'That misses the change in the middle of the bit.'},
 render:function(w,q,r,done,H){ndCss();var a=q.a,V={},box,bad={},lk=false,q2=Object.create(q),n=a.bits.length;q2.steps=(q.steps||[]).concat([{html:'<p>The finished drawing:</p>'+ndWaves(a)}]);
  function draw(f){box.innerHTML=a.codes.map(function(c){return '<div class="nd-r"><b>'+esc(ndNL().CODES[c].name)+'</b>'+(ND_FREE[c]?'<p>'+ND_FREE[c]+'</p>':'')+ndWave(a,c,V[c],{bad:bad[c],locked:lk})+'</div>'}).join('');
   if(f){var x=box.querySelector('[data-c="'+f.c+'"][data-i="'+f.i+'"][data-v="'+f.v+'"]');if(x)x.focus({preventScroll:true})}}
  function put(x,key){var c=x.dataset.c,i=+x.dataset.i,v=+x.dataset.v;if(lk)return;if(ndNL().CODES[c].half)V[c][i]=v;else V[c][2*i]=V[c][2*i+1]=v;delete bad[c];r.v.a=V;H.save();draw(key?x.dataset:null)}
  K.use('test-practice').frame(w,q2,r,done,H,{checkLabel:'Check my drawing',
   input:function(h,v,locked){lk=!!locked;a.codes.forEach(function(c){V[c]=v&&v[c]?v[c].slice():[]});h.innerHTML='<p class="nd-hint">Tap the height you want in every bit.</p><div></div>';box=h.lastChild;draw();
    box.addEventListener('pointerdown',function(e){var x=e.target.closest('.nd-h');if(x){e.preventDefault();put(x)}});
    box.addEventListener('pointerover',function(e){if(e.buttons&1&&e.pointerType==='mouse'){var x=e.target.closest('.nd-h');if(x)put(x)}});
    box.addEventListener('keydown',function(e){var x=e.target.closest('.nd-h');if(!x)return;var R=ndRows(x.dataset.c),k=R.indexOf(+x.dataset.v);
     if(e.key==='Enter'||e.key===' '){e.preventDefault();put(x,true)}else if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();var y=box.querySelector('[data-c="'+x.dataset.c+'"][data-i="'+x.dataset.i+'"][data-v="'+R[Math.max(0,Math.min(R.length-1,k+(e.key==='ArrowUp'?-1:1)))]+'"]');if(y)y.focus()}})},
   value:function(){return V},empty:function(v){return a.codes.every(function(c){return !v[c].some(function(x){return x!=null})})},emptyMsg:'Draw at least one wave, then check.',
   check:function(v){var L=[],ok=0;bad={};a.codes.forEach(function(c){var nm='<b>'+esc(ndNL().CODES[c].name)+'</b>',b=ndBest(a,c,v[c]),k=b.k;if(k===n){ok++;L.push({good:true,why:nm+' is right.'});return}bad[c]=k;
      var x=v[c][2*k],y=v[c][2*k+1],why,tag='';if(x==null||y==null){why='bit '+(k+1)+' is not drawn yet.';tag='wave-empty'}
      else if(ndNL().CODES[c].fam==='biphase'&&x===y){why='bit '+(k+1)+' has no change in the middle, and this code always has one.';tag='wave-middle'}
      else why='look at bit '+(k+1)+'. '+b.e.steps[k].why;L.push({good:false,why:nm+': '+why,tag:tag})});
    return ok===a.codes.length?{ok:true,score:'All '+ok+' waves are right.'}:{ok:false,head:ok+' of '+a.codes.length+' waves right.',lines:L}},
   marked:function(){draw()},lock:function(){lk=true;bad={};draw()}})},
 answerText:function(q,v){v=v&&v.a||{};return q.a.codes.map(function(c){return ndNL().CODES[c].name+': '+(v[c]&&v[c].length?Array.from({length:2*q.a.bits.length},function(z,i){return ndSay(v[c][i])}).join(' '):'(not drawn)')+' (two halves for each bit)'}).join('; ')},
 keyText:function(q){return q.a.codes.map(function(c){return ndNL().CODES[c].name+': '+ndKey(q.a,c).levels.map(ndSay).join(' ')+' (two halves for each bit'+(ND_FREE[c]?', other starting level also right':'')+')'}).join('; ')}});
/* ---- trees ---- */
function ndDist(a,E){var D={},N=Object.keys(a.nodes),i;N.forEach(function(x){D[x]=Infinity});D[a.root]=0;for(i=0;i<N.length;i++)E.forEach(function(e){D[e[1]]=Math.min(D[e[1]],D[e[0]]+e[2]);D[e[0]]=Math.min(D[e[0]],D[e[1]]+e[2])});return D}
/* one shortest path tree: every node keeps the first link that gives its least cost */
function ndTree(a){var D=ndDist(a,a.edges),o=[];Object.keys(a.nodes).forEach(function(x){if(x===a.root)return;for(var k=0;k<a.edges.length;k++){var e=a.edges[k],y=e[0]===x?e[1]:e[1]===x?e[0]:null;if(y&&D[y]+e[2]===D[x]){o.push(k);return}}});return o}
function ndNet(a,on,o){o=o||{};var X=0,Y=0,s='';Object.keys(a.nodes).forEach(function(n){X=Math.max(X,a.nodes[n][0]);Y=Math.max(Y,a.nodes[n][1])});var D=o.cost?ndDist(a,a.edges):null;
 a.edges.forEach(function(e,k){var p=a.nodes[e[0]],q=a.nodes[e[1]],l=' x1="'+p[0]+'" y1="'+p[1]+'" x2="'+q[0]+'" y2="'+q[1]+'"',i=on.indexOf(k)>=0,mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2,v=Math.abs(p[0]-q[0])<20;
  s+='<g class="nd-l'+(i?' on':'')+'" data-k="'+k+'"'+(o.still?'':' role="button" tabindex="0" aria-pressed="'+i+'" aria-label="link '+e[0]+' to '+e[1]+', cost '+e[2]+'"')+'><line class="nd-t"'+l+'/><line class="nd-e"'+l+'/><text x="'+(mx+(v?13:0))+'" y="'+(my+(v?5:-9))+'" text-anchor="middle">'+e[2]+'</text></g>'});
 Object.keys(a.nodes).forEach(function(n){var p=a.nodes[n];s+='<g pointer-events="none"><circle class="nd-n'+(n===a.root?' nd-src':'')+'" cx="'+p[0]+'" cy="'+p[1]+'" r="16"/><text x="'+p[0]+'" y="'+(p[1]+5)+'" text-anchor="middle">'+n+'</text>'+(D?'<text x="'+(p[0]+20)+'" y="'+(p[1]-14)+'" style="fill:var(--good)">'+D[n]+'</text>':'')+'</g>'});
 return '<svg class="nd-s'+(o.still||o.locked?' nd-off':'')+'" style="max-width:'+(X+45)*1.15+'px" viewBox="0 0 '+(X+45)+' '+(Y+30)+'" role="group" aria-label="network, tap the links of the tree">'+s+'</svg>'}
function ndGrids(a,cell){return (a.grids||[]).map(function(g,k){return '<div class="nd-r"><b>'+g.t+'</b>'+npTable(g.a,function(b,n){return cell(b,n,k)})+'</div>'}).join('')}
K.kind('np-tree',{label:'Draw the tree',tags:{'tree-count':'That tree has the wrong number of links.','tree-loop':'That has a loop and leaves a router out.','tree-long':'That reaches a router by a path that is not the cheapest.'},
 render:function(w,q,r,done,H){ndCss();var a=q.a,on=[],box,G,ins=[],lk=false,N=Object.keys(a.nodes),q2=Object.create(q);
  q2.steps=(q.steps||[]).concat([{html:'<p>The finished tree, with the total cost beside each router:</p>'+ndNet(a,ndTree(a),{still:true,cost:true})+ndGrids(a,function(b){return '<span class="np-k">'+esc(String(NPE.keys(b)[0]))+'</span>'})}]);
  function val(){return {e:on.slice(),g:(a.grids||[]).map(function(g,k){return ins.filter(function(x){return +x.dataset.g===k}).map(function(x){return x.value.trim()})})}}
  function draw(f){box.innerHTML=ndNet(a,on,{locked:lk});if(f!=null){var x=box.querySelector('[data-k="'+f+'"]');if(x)x.focus({preventScroll:true})}}
  function flip(x,key){if(lk)return;var k=+x.dataset.k,i=on.indexOf(k);if(i<0)on.push(k);else on.splice(i,1);r.v.a=val();H.save();draw(key?k:null)}
  function mark(){(a.grids||[]).forEach(function(g,k){var R=NPE.check(g.a,val().g[k]);ins.filter(function(x){return +x.dataset.g===k}).forEach(function(x,i){x.classList.remove('np-good','np-bad');if(R.state[i]!=='empty')x.classList.add(R.state[i]==='ok'?'np-good':'np-bad')})})}
  K.use('test-practice').frame(w,q2,r,done,H,{checkLabel:'Check my answer',
   input:function(h,v,locked){lk=!!locked;on=v&&v.e?v.e.slice():[];h.innerHTML='<div class="nd-r"><b>Draw the tree</b><p>Tap a link to put it in the tree. Tap it again to take it out.</p><div></div></div>'+ndGrids(a,function(b,n,k){return '<input class="np-i" data-g="'+k+'" data-n="'+n+'" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" style="width:'+(b.w||4)+'ch" aria-label="'+esc(plain(npWhere(NPE.blanks(a.grids[k].a)[n])))+'">'});
    box=h.querySelector('.nd-r div');draw();ins=[].slice.call(h.querySelectorAll('.np-i'));ins.forEach(function(x){var g=v&&v.g&&v.g[+x.dataset.g];x.value=g&&g[+x.dataset.n]||'';x.disabled=lk;x.addEventListener('input',function(){x.classList.remove('np-good','np-bad')})});if(lk)mark();
    box.addEventListener('click',function(e){var x=e.target.closest('.nd-l');if(x)flip(x)});box.addEventListener('keydown',function(e){var x=e.target.closest('.nd-l');if(x&&(e.key==='Enter'||e.key===' ')){e.preventDefault();flip(x,true)}})},
   value:val,empty:function(v){return !v.e.length&&v.g.every(function(g){return g.every(function(x){return !x})})},emptyMsg:'Tap the links of the tree first, then check.',
   check:function(v){var L=[],E=v.e.map(function(k){return a.edges[k]}),D=ndDist(a,a.edges),T=ndDist(a,E),out=N.filter(function(x){return T[x]===Infinity}),ok=0;
    if(E.length!==N.length-1)L.push({good:false,tag:'tree-count',why:'<b>Tree:</b> '+N.length+' routers need exactly '+(N.length-1)+' links, one for each router except '+a.root+'. You have '+E.length+'.'});
    else if(out.length)L.push({good:false,tag:'tree-loop',why:'<b>Tree:</b> there is no way to '+out.join(' or ')+' yet, and somewhere else the links make a loop.'});
    else{var b=N.filter(function(x){return T[x]>D[x]}).sort(function(x,y){return D[x]-D[y]})[0];if(b)L.push({good:false,tag:'tree-long',why:'<b>Tree:</b> your way from '+a.root+' to '+b+' costs '+T[b]+'. There is a cheaper one, so ask which router should come just before '+b+'.'});else{ok++;L.push({good:true,why:'<b>Tree:</b> right. Every router is reached at the least cost.'})}}
    (a.grids||[]).forEach(function(g,k){var R=NPE.check(g.a,v.g[k]);if(R.ok){ok++;L.push({good:true,why:'<b>'+g.t+'</b> Right.'})}else L.push({good:false,tag:R.slip&&R.slip.tag||'',why:'<b>'+g.t+'</b> '+R.right+' of '+R.total+' right. '+(R.state[R.first]==='empty'?'A blank is still empty.':'First one to fix: '+npWhere(NPE.blanks(g.a)[R.first])+'. '+(R.slip?R.slip.why:''))})});
    var all=1+(a.grids||[]).length;return ok===all?{ok:true,score:'The tree'+(all>1?' and the tables are':' is')+' right.'}:{ok:false,head:all>1?ok+' of '+all+' parts right.':'Not yet.',lines:L}},
   marked:mark,lock:function(){lk=true;ins.forEach(function(x){x.disabled=true});mark();draw()}})},
 answerText:function(q,v){v=v&&v.a||{};return 'Tree links: '+((v.e||[]).map(function(k){var e=q.a.edges[k];return e[0]+'-'+e[1]}).join(', ')||'(none)')+(q.a.grids||[]).map(function(g,k){return '; '+plain(g.t)+' '+NPE.blanks(g.a).map(function(x,i){return plain(npWhere(x))+': '+((v.g&&v.g[k]||[])[i]||'(empty)')}).join(', ')}).join('')},
 keyText:function(q){return 'Tree links: '+ndTree(q.a).map(function(k){var e=q.a.edges[k];return e[0]+'-'+e[1]}).join(', ')+(q.a.grids||[]).map(function(g){return '; '+plain(g.t)+' '+NPE.blanks(g.a).map(function(x){return plain(npWhere(x))+': '+NPE.keys(x.b)[0]}).join(', ')}).join('')}});
