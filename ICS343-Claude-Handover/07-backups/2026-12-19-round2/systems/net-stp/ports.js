/* net-stp: spanning tree question kind 'ports' (build the tree by blocking ports).
   Moved out of design/qbank.js on 2026-12-12 unchanged. An item looks like
   {kind:'ports', graph:{w,h,nodes:[{id,x,y,t:'sw'|'lan'}],edges:[{id,sw,lan,p}]}, valid:[[edge ids],...]}
   valid[0] is the solutions file's (preferred) set; any listed set counts as a right tree.
   Its CSS (.qb-dg, .qb-e, .qb-port, .qb-plist ...) still lives in design/lesson.css. */
K.kind('ports',{
  label:'Build the tree',
  render:function(w,q,r,done,H){var E=H.esc;
   var G=q.graph,blk=(r.v||[]).slice(),tries=0,N={};G.nodes.forEach(function(n){N[n.id]=n});
   /* two drawings of the same graph: the book's landscape one, and a transposed portrait one for narrow screens (the container query picks) */
   var xs=G.nodes.map(function(n){return n.x}),ys=G.nodes.map(function(n){return n.y}),x0=Math.min.apply(0,xs),y0=Math.min.apply(0,ys);
   var TW=Math.round(100+(Math.max.apply(0,ys)-y0)*1.15),TH=Math.round(84+(Math.max.apply(0,xs)-x0)*.6);
   function at(n,tall){return tall?{x:50+(n.y-y0)*1.15,y:44+(n.x-x0)*.6}:{x:n.x,y:n.y}}
   function pt(e,tall){var a=at(N[e.sw],tall),b=at(N[e.lan],tall),dx=b.x-a.x,dy=b.y-a.y,len=Math.sqrt(dx*dx+dy*dy)||1,ux=Math.abs(dx/len),uy=Math.abs(dy/len);
    var clear=Math.min(ux?34/ux:1e9,uy?18/uy:1e9)+15,d=Math.max(len*.3,clear)/len;
    return {x1:a.x,y1:a.y,x2:b.x,y2:b.y,px:a.x+dx*d,py:a.y+dy*d}}
   function elab(e){return e.sw+' → '+e.lan+(e.p?' (port '+e.p+')':'')}
   function svg(show,tall){var pr=tall?13:11,s='<svg class="'+(tall?'qb-tall':'qb-wide')+'" viewBox="0 0 '+(tall?TW+' '+TH:G.w+' '+G.h)+'" role="img" aria-label="Switches and LANs; blocked ports are dashed">';
    G.edges.forEach(function(e){var p=pt(e,tall),b=blk.indexOf(e.id)>=0,ok=show&&q.valid[0].indexOf(e.id)>=0,c=pr*.55;
     s+='<g class="qb-e'+(b?' blk':'')+(ok?' sol':'')+'" data-e="'+e.id+'"><line class="ln" x1="'+p.x1+'" y1="'+p.y1+'" x2="'+p.x2+'" y2="'+p.y2+'"'+(b||ok?' stroke-dasharray="7 6"':'')+'/><line class="qb-hit" x1="'+p.x1+'" y1="'+p.y1+'" x2="'+p.x2+'" y2="'+p.y2+'"/>'+
      '<circle class="qb-port" cx="'+p.px+'" cy="'+p.py+'" r="'+pr+'"/>'+(e.p&&!b?'<text x="'+p.px+'" y="'+(p.py+4.5)+'" text-anchor="middle" class="qb-pn">'+e.p+'</text>':'')+(b?'<path class="qb-x" d="M'+(p.px-c)+' '+(p.py-c)+'L'+(p.px+c)+' '+(p.py+c)+'M'+(p.px+c)+' '+(p.py-c)+'L'+(p.px-c)+' '+(p.py+c)+'"/>':'')+'</g>'});
    G.nodes.forEach(function(n0){var n=at(n0,tall),root=n0.id==='S1';
     s+=n0.t==='sw'?'<rect class="'+(root?'hl':'bx')+'" x="'+(n.x-34)+'" y="'+(n.y-18)+'" width="68" height="36" rx="8"/><text x="'+n.x+'" y="'+(n.y+5)+'" text-anchor="middle" font-weight="700">'+n0.id+'</text>'+(root?'<text x="'+n.x+'" y="'+(n.y-26)+'" text-anchor="middle" class="lb">root</text>':''):
      '<rect class="bx qb-lan" x="'+(n.x-40)+'" y="'+(n.y-15)+'" width="80" height="30" rx="15"/><text x="'+n.x+'" y="'+(n.y+5)+'" text-anchor="middle">'+n0.id+'</text>'});
    return s+'</svg>'}
   function draw(locked,show){
    w.innerHTML='<div class="dg qb-dg">'+svg(show,false)+svg(show,true)+'</div><p class="qb-ins">Tap a port on the drawing, or its name below, to block it. Tap again to unblock.</p>'+
     '<div class="qb-plist" role="group" aria-label="Ports">'+G.edges.map(function(e){var b=blk.indexOf(e.id)>=0;return '<button type="button" class="chip" data-e="'+e.id+'" aria-pressed="'+b+'"'+(locked?' disabled':'')+'><b>'+E(e.sw)+'</b><span class="qb-arr" aria-hidden="true">→</span>'+E(e.lan)+(e.p?'<span class="qb-pp">port '+E(e.p)+'</span>':'')+'</button>'}).join('')+'</div>'+
     (locked?'':'<div class="ctl"><button type="button" class="go qb-check"'+(blk.length?'':' disabled')+'>Check</button><button type="button" class="ghost qb-show">Show the tree</button></div><p class="qb-pfb" aria-live="polite"></p>');
    if(locked)return;
    function tog(id){var k=blk.indexOf(id);if(k>=0)blk.splice(k,1);else blk.push(id);draw(false,false)}
    w.querySelectorAll('[data-e]').forEach(function(el){el.addEventListener('click',function(){tog(el.dataset.e)})});
    w.querySelector('.qb-show').onclick=function(){blk=q.valid[0].slice();r.v=blk;draw(true,true);done('no','<p>Blocked ports are dashed: '+q.valid[0].map(function(id){return elab(G.edges.filter(function(e){return e.id===id})[0])}).join(' and ')+'.</p>')};
    w.querySelector('.qb-check').onclick=function(){tries++;var mine=blk.slice().sort().join(),need=q.valid[0].length;
     var hit=q.valid.map(function(v){return v.slice().sort().join()}).indexOf(mine);
     if(hit>=0){r.v=blk.slice();draw(true,false);done(tries===1?'ok':'half',hit===0?'<p>That\'s exactly the solution\'s tree.</p>':'<p>That\'s a valid tree. The solution blocks '+q.valid[0].map(function(id){return elab(G.edges.filter(function(e){return e.id===id})[0])}).join(' and ')+' instead (a tie).</p>')}
     else w.querySelector('.qb-pfb').innerHTML='<span class="no-t">Not a valid tree yet.</span> '+(blk.length!==need?'A tree here blocks exactly <b>'+need+'</b> port'+(need>1?'s':'')+'. You have '+blk.length+'.':'Right number of ports, but this either leaves a loop, cuts a LAN off, or makes some path to the root longer than it needs to be.')}}
   draw(!!r.r,r.r==='no')},
  answerText:function(q,v){return 'blocked: '+(v.length?v.join(', '):'nothing')},
  keyText:function(q){return 'valid blocked sets: '+q.valid.map(function(v){return '['+v.join(', ')+']'}).join(' or ')+' (edge ids; first is the solutions file / preferred one). Edges: '+q.graph.edges.map(function(e){return e.id+' = '+e.sw+' to '+e.lan+(e.p?' port '+e.p:'')}).join('; ')}
});
