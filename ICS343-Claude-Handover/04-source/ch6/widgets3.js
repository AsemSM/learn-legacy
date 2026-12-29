/* ===================== LESSON WIDGETS 3 (exam drills) ===================== */
/* Pure generators and checkers live on DR.<drill>. The drillX(host) functions only draw. */
var DR=(typeof DR!=='undefined'&&DR)||{};
DR.rnd=function(n){return Math.floor(Math.random()*n)};
DR.pick=function(a){return a[DR.rnd(a.length)]};
DR.shuffle=function(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=DR.rnd(i+1),t=a[i];a[i]=a[j];a[j]=t}return a};
DR.V=function(ok){return ok?'<span class="ok-t">Right.</span> ':'<span class="no-t">Not quite.</span> '};
DR.int=function(s){var m=String(s==null?'':s).trim().match(/^(\d+)(\s*[a-z ]*)?$/i);return m?parseInt(m[1],10):NaN};
DR.shell=function(host){host.innerHTML='<div data-q></div><div class="ctl" style="margin-top:12px"><button data-new>New problem</button></div>';return {q:host.querySelector('[data-q]'),nb:host.querySelector('[data-new]')}};

/* ---------- 6. Count collision and broadcast domains ---------- */
/* A net is a tree under one router: nodes {id,t:'R'|'sw'|'hub'|'pc',name,vl(switch has VLANs),vlan(pc),kids:[ids]} */
DR.dom={
  build:function(spec){
    /* spec: array of sides; a side is a device {t:'sw'|'hub',vl?,pcs:n or [vlan,...],kids:[device...]} */
    var nodes=[{id:0,t:'R',name:'Router',kids:[]}],c={sw:0,hub:0};
    function add(dev,parent){var id=nodes.length,n={id:id,t:dev.t,name:(dev.t==='sw'?'Sw':'Hub')+(++c[dev.t]),vl:!!dev.vl,kids:[]};nodes.push(n);nodes[parent].kids.push(id);
      var pcs=typeof dev.pcs==='number'?new Array(dev.pcs+1).join('0').split('').map(function(){return 0}):(dev.pcs||[]);
      pcs.forEach(function(v){var pid=nodes.length;nodes.push({id:pid,t:'pc',name:'PC',vlan:v||0,kids:[]});n.kids.push(pid)});
      (dev.kids||[]).forEach(function(k){add(k,id)});return id}
    spec.forEach(function(sd){add(sd,0)});
    var edges=[];nodes.forEach(function(n){n.kids.forEach(function(k){edges.push([n.id,k])})});
    return {nodes:nodes,edges:edges,spec:spec};
  },
  gen:function(){
    var sides=Math.random()<.7?2:1,vside=Math.random()<.35?DR.rnd(sides):-1,spec=[];
    function child(){return Math.random()<.5?{t:'hub',pcs:2+DR.rnd(2)}:{t:'sw',pcs:2}}
    for(var s=0;s<sides;s++){
      if(s===vside){var n=3+DR.rnd(sides===1?3:2),v=[1,2];while(v.length<n)v.push(1+DR.rnd(2));spec.push({t:'sw',vl:true,pcs:DR.shuffle(v)});continue}
      var top=Math.random()<.62?'sw':'hub',d={t:top,kids:[]};
      if(top==='sw'){var nk=DR.rnd(3);for(var k=0;k<nk;k++)d.kids.push(child());d.pcs=nk===2?DR.rnd(2):1+DR.rnd(2)}
      else{d.pcs=2+DR.rnd(2);if(Math.random()<.5)d.kids.push(child())}
      spec.push(d);
    }
    if(sides===2&&Math.random()<.5)spec.reverse();
    return this.build(spec);
  },
  count:function(net){
    var N=net.nodes,E=net.edges,par=E.map(function(_,i){return i});
    function f(i){while(par[i]!==i){par[i]=par[par[i]];i=par[i]}return i}
    N.forEach(function(n){if(n.t!=='hub')return;var inc=[];E.forEach(function(e,i){if(e[0]===n.id||e[1]===n.id)inc.push(i)});for(var k=1;k<inc.length;k++)par[f(inc[k])]=f(inc[0])});
    var groups={};E.forEach(function(e,i){var r=f(i);(groups[r]=groups[r]||[]).push(e)});
    var cd=0,cdList=[],perSw={};
    Object.keys(groups).forEach(function(r){var g=groups[r];cd++;
      var hubs=[],pcs=0,others=[];g.forEach(function(e){[e[0],e[1]].forEach(function(id){var n=N[id];if(n.t==='hub'){if(hubs.indexOf(n.name)<0)hubs.push(n.name)}})});
      if(hubs.length){g.forEach(function(e){[e[0],e[1]].forEach(function(id){var n=N[id];if(n.t==='pc')pcs++;else if(n.t!=='hub'&&others.indexOf(n.name)<0)others.push(n.name)})});
        cdList.push({n:1,t:hubs.join(' + ')+' segment: '+(hubs.length>1?'both hubs':'the hub')+', its '+pcs+' station'+(pcs===1?'':'s')+(others.length?' and the link to '+others.join(' and '):'')+'. One shared medium.'});return}
      var a=N[g[0][0]],b=N[g[0][1]];
      if(b.t==='pc'){perSw[a.name]=(perSw[a.name]||0)+1;return}
      cdList.push({n:1,t:a.name+' to '+b.name+' link'+(a.t==='R'?' (router port)':' (switch port)')});
    });
    Object.keys(perSw).forEach(function(k){cdList.push({n:perSw[k],t:perSw[k]===1?k+' port to its station':k+' ports to '+perSw[k]+' stations, one each'})});
    var bd=0,bdList=[];
    N[0].kids.forEach(function(top){var st=[top],vl=null,names=[];while(st.length){var n=N[st.pop()];if(n.t!=='pc')names.push(n.name);if(n.vl){vl={}}if(n.t==='pc'&&n.vlan)(vl=vl||{})[n.vlan]=1;n.kids.forEach(function(k){st.push(k)})}
      var t=N[top];
      if(vl&&Object.keys(vl).length){var ks=Object.keys(vl).sort();bd+=ks.length;bdList.push({n:ks.length,t:t.name+' has VLANs '+ks.join(' and ')+': each VLAN is its own broadcast domain'})}
      else{bd++;bdList.push({n:1,t:'Router interface to '+t.name+': '+names.join(', ')+' and their stations'})}});
    return {cd:cd,bd:bd,cdList:cdList,bdList:bdList};
  },
  check:function(net,inp){
    var r=this.count(net),c=DR.int(inp.c),b=DR.int(inp.b),okc=c===r.cd,okb=b===r.bd,ok=okc&&okb,msg=[];
    if(!isFinite(c)||!isFinite(b))msg.push('Type a whole number in each box.');
    else{msg.push(okc?'Collision domains right.':'Collision domains: you said '+c+'.');msg.push(okb?'Broadcast domains right.':'Broadcast domains: you said '+b+'.')}
    var hasHubUnderSw=net.nodes.some(function(n){return n.t==='hub'}),tip='';
    if(!okc&&isFinite(c)&&hasHubUnderSw)tip='<br><span class="muted">A hub and everything on it, including its link up to a switch or router, is one collision domain.</span>';
    if(!okb&&isFinite(b)&&b===1&&r.bd>1)tip+='<br><span class="muted">Switches and hubs pass broadcasts, but a router stops them at each interface, and VLANs split a switch.</span>';
    var li=function(l){return l.map(function(x){return '<li>'+x.t+(x.n>1?' <b>('+x.n+')</b>':'')+'</li>'}).join('')};
    return {ok:ok,r:r,html:DR.V(ok)+msg.join(' ')+tip+'<p style="margin-top:8px"><b>'+r.cd+' collision domains</b></p><ol style="margin:4px 0 0 20px">'+li(r.cdList)+'</ol><p style="margin-top:8px"><b>'+r.bd+' broadcast domain'+(r.bd===1?'':'s')+'</b></p><ol style="margin:4px 0 0 20px">'+li(r.bdList)+'</ol>'};
  },
  svg:function(net){
    var N=net.nodes,VW=N[0].kids.length===1?440:600,Y=[40,120,204,278];
    function w(id){var n=N[id];if(!n.kids.length)return 1;return n.kids.reduce(function(s,k){return s+w(k)},0)}
    function place(id,x0,x1,d){var n=N[id];n.x=(x0+x1)/2;n.y=Y[d];var tot=w(id),x=x0;n.kids.forEach(function(k){var ww=(x1-x0)*w(k)/tot;place(k,x,x+ww,d+1);x+=ww})}
    var tops=N[0].kids;N[0].x=VW/2;N[0].y=Y[0];
    if(tops.length===1)place(tops[0],20,VW-20,1);else{place(tops[0],8,VW/2-8,1);place(tops[1],VW/2+8,VW-8,1)}
    var depth=function(id){return 1+Math.max.apply(null,[0].concat(N[id].kids.map(depth)))},H=Y[depth(0)-1]+48;
    var s='<svg viewBox="0 0 '+VW+' '+H+'" role="img" aria-label="network for counting domains">';
    net.edges.forEach(function(e){var a=N[e[0]],b=N[e[1]];s+='<line class="ln" x1="'+a.x+'" y1="'+a.y+'" x2="'+b.x+'" y2="'+b.y+'" style="stroke-width:1.8"/>';
      if(a.t==='R'&&b.vl){var mx=(a.x+b.x)/2,my=(a.y+b.y)/2;s+='<text x="'+(mx+(b.x<a.x?-8:8))+'" y="'+(my-4)+'" text-anchor="'+(b.x<a.x?'end':'start')+'" style="font-size:14px;fill:var(--muted)">trunk: all VLANs</text>'}});
    N.forEach(function(n){
      if(n.t==='R')s+='<circle cx="'+n.x+'" cy="'+n.y+'" r="24" style="fill:var(--card);stroke:var(--ink);stroke-width:2"/><text x="'+n.x+'" y="'+(n.y+5)+'" text-anchor="middle" style="font-size:16px;font-weight:700">R</text>';
      else if(n.t==='sw')s+='<rect class="hl" x="'+(n.x-34)+'" y="'+(n.y-16)+'" width="68" height="32" rx="5"/><text x="'+n.x+'" y="'+(n.y+6)+'" text-anchor="middle" style="font-size:16px;font-weight:700">'+n.name+'</text>'+(n.vl?'<text x="'+(n.x+40)+'" y="'+(n.y+5)+'" style="font-size:14px;fill:var(--accent)">VLAN switch</text>':'');
      else if(n.t==='hub')s+='<rect x="'+(n.x-34)+'" y="'+(n.y-16)+'" width="68" height="32" rx="16" style="fill:var(--card);stroke:var(--ink);stroke-width:1.5;stroke-dasharray:5 3"/><text x="'+n.x+'" y="'+(n.y+6)+'" text-anchor="middle" style="font-size:16px">'+n.name+'</text>';
      else{var v=n.vlan;s+='<rect class="bx" x="'+(n.x-18)+'" y="'+(n.y-13)+'" width="36" height="26" rx="4"'+(v===2?' style="fill:var(--mark)"':'')+'/>'+(v?'<text x="'+n.x+'" y="'+(n.y+5)+'" text-anchor="middle" style="font-size:15px;font-weight:700'+(v===2?';fill:var(--mark-ink)':'')+'">V'+v+'</text>':'')}
    });
    return s+'<text x="16" y="'+(H-6)+'" style="font-size:14px;fill:var(--muted)">R router · Sw switch · dashed = hub · boxes = stations</text></svg>';
  }
};
function drillDomains(host){
  var sh=DR.shell(host);
  function show(){var net=DR.dom.gen(),a=sh.q;
    a.innerHTML='<div class="body"><p>Count the <b>collision domains</b> and the <b>broadcast domains</b> in this network.</p></div><div class="dg" style="margin-top:6px">'+DR.dom.svg(net)+'</div>'+
      '<div class="ctl" style="margin-top:10px"><label class="lbl" style="min-width:150px">Collision domains</label><input class="in" data-f="c" inputmode="numeric" autocomplete="off" style="max-width:120px"></div>'+
      '<div class="ctl" style="margin-top:8px"><label class="lbl" style="min-width:150px">Broadcast domains</label><input class="in" data-f="b" inputmode="numeric" autocomplete="off" style="max-width:120px"></div>'+
      '<div class="ctl" style="margin-top:10px"><button data-chk>Check</button></div><div class="note" data-fb style="margin-top:12px"></div>';
    var fb=a.querySelector('[data-fb]');function chk(){fb.innerHTML=DR.dom.check(net,{c:a.querySelector('[data-f=c]').value,b:a.querySelector('[data-f=b]').value}).html}
    a.querySelector('[data-chk]').onclick=chk;a.querySelectorAll('[data-f]').forEach(function(i){i.onkeydown=function(e){if(e.key==='Enter')chk()}})}
  sh.nb.onclick=show;show();
}

/* ---------- 7. Which ports block? (slides 25-26, root S1) ---------- */
DR.ports={
  /* port key 'S3-2' → LAN, straight from the slide 25 figure */
  MAP:{'S1-1':'LAN1','S1-2':'LAN2','S2-1':'LAN1','S2-2':'LAN3','S3-1':'LAN2','S3-2':'LAN3','S3-3':'LAN4','S4-1':'LAN2','S4-2':'LAN4','S5-1':'LAN3','S5-2':'LAN4'},
  ANSWER:['S3-2','S3-3','S5-1'],
  WHY:{
    'S1-1':'S1 is the root. Every root port forwards.',
    'S1-2':'S1 is the root. Every root port forwards.',
    'S2-1':'S2\'s path to the root: LAN1 straight to S1.',
    'S2-2':'S2 carries LAN3 to the root (LAN3, S2, LAN1, S1).',
    'S3-1':'S3\'s path to the root: LAN2 straight to S1.',
    'S3-2':'LAN3 already reaches the root through S2. A second way in would close a loop.',
    'S3-3':'LAN4 already reaches the root through S4. A second way in would close a loop.',
    'S4-1':'S4\'s path to the root: LAN2 straight to S1.',
    'S4-2':'S4 carries LAN4 to the root (LAN4, S4, LAN2, S1).',
    'S5-1':'S5 already reaches the root through port 2, and S2 serves LAN3. This port would close a loop.',
    'S5-2':'S5\'s path to the root: LAN4, S4, LAN2, S1.'
  },
  check:function(sel){
    var A=this.ANSWER,S=(sel||[]).filter(function(k,i,a){return a.indexOf(k)===i});
    var r={correct:S.filter(function(k){return A.indexOf(k)>=0}),wrong:S.filter(function(k){return A.indexOf(k)<0}),missed:A.filter(function(k){return S.indexOf(k)<0})};
    r.ok=!r.wrong.length&&!r.missed.length;return r;
  },
  label:function(k){var p=k.split('-');return p[0]+' port '+p[1]+' (to '+this.MAP[k]+')'},
  html:function(r){var self=this,li=function(ks){return ks.map(function(k){return '<li><b>'+self.label(k)+'</b>: '+self.WHY[k]+'</li>'}).join('')},h=DR.V(r.ok);
    h+=r.ok?'Those are the three blocking ports. Every LAN now has exactly one path to the root.':'You found '+r.correct.length+' of 3'+(r.wrong.length?', with '+r.wrong.length+' extra':'')+'.';
    if(r.correct.length)h+='<p style="margin-top:8px"><span class="ok-t">Blocking, and you got it</span></p><ul style="margin:4px 0 0 20px">'+li(r.correct)+'</ul>';
    if(r.missed.length)h+='<p style="margin-top:8px"><span class="no-t">Missed</span>, these block too</p><ul style="margin:4px 0 0 20px">'+li(r.missed)+'</ul>';
    if(r.wrong.length)h+='<p style="margin-top:8px"><span class="no-t">Not blocking</span>, these forward</p><ul style="margin:4px 0 0 20px">'+li(r.wrong)+'</ul>';
    return h+'<p class="muted" style="margin-top:8px;font-size:15px">LAN3, LAN4 and S5 each have two equal-length paths to S1. This follows the slide\'s tree, which uses S2 for LAN3 and S4 for LAN4.</p>';
  },
  SW:{S1:[70,48],S2:[490,48],S3:[280,165],S4:[70,282],S5:[490,282]},
  LAN:{LAN1:[280,48],LAN2:[70,165],LAN3:[490,165],LAN4:[280,282]},
  svg:function(sel,res){
    var self=this,s='<svg viewBox="0 0 560 330" role="img" aria-label="Five switches and four LANs from the slide. Tap a port link to mark it blocking.">';
    Object.keys(this.MAP).forEach(function(k){var sw=self.SW[k.split('-')[0]],ln=self.LAN[self.MAP[k]],hz=sw[1]===ln[1],dir=hz?(ln[0]>sw[0]?1:-1):(ln[1]>sw[1]?1:-1);
      var x1=hz?sw[0]+dir*30:sw[0],y1=hz?sw[1]:sw[1]+dir*18,x2=hz?ln[0]-dir*44:ln[0],y2=hz?ln[1]:ln[1]-dir*15;
      var on=sel.indexOf(k)>=0,ans=self.ANSWER.indexOf(k)>=0,st;
      if(res){st=ans?'stroke:var(--bad);stroke-width:3;stroke-dasharray:8 6':'stroke:var(--ink);stroke-width:2.6'}
      else st=on?'stroke:var(--bad);stroke-width:3.2;stroke-dasharray:8 6':'stroke:var(--ink);stroke-width:2.4';
      s+='<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" style="'+st+'"/>';
      var cx=hz?x1+dir*20:x1,cy=hz?y1:y1+dir*20,chip='fill:var(--card);stroke:var(--ink)';
      if(res){if(ans&&on)chip='fill:var(--good-soft);stroke:var(--good);stroke-width:2.5';else if(ans)chip='fill:var(--bad-soft);stroke:var(--bad);stroke-width:2.5';else if(on)chip='fill:var(--mark);stroke:var(--bad);stroke-width:2.5'}
      else if(on)chip='fill:var(--bad-soft);stroke:var(--bad);stroke-width:2.5';
      s+='<circle cx="'+cx+'" cy="'+cy+'" r="13" style="'+chip+'"/><text x="'+cx+'" y="'+(cy+5)+'" text-anchor="middle" style="font-size:15px;font-weight:700'+(res&&on&&!ans?';fill:var(--mark-ink)':'')+'">'+k.split('-')[1]+'</text>';
      if((res&&ans)||(!res&&on)){var tx=hz?(x1+x2)/2:x1+12,ty=hz?y1-10:(y1+y2)/2+(dir>0?14:-4);s+='<text x="'+tx+'" y="'+ty+'" text-anchor="'+(hz?'middle':'start')+'" style="font-size:14px;font-weight:700;fill:var(--bad)">'+(res&&!on?'missed':'blocking')+'</text>'}
      s+='<line data-p="'+k+'" x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" style="stroke:transparent;stroke-width:30;cursor:'+(res?'default':'pointer')+'"><title>'+self.label(k)+'</title></line>'});
    Object.keys(this.LAN).forEach(function(n){var p=self.LAN[n];s+='<rect class="bx" x="'+(p[0]-44)+'" y="'+(p[1]-16)+'" width="88" height="32" rx="4" style="stroke-width:1.6"/><text x="'+p[0]+'" y="'+(p[1]+6)+'" text-anchor="middle" style="font-size:16px;font-weight:700">'+n+'</text>'});
    Object.keys(this.SW).forEach(function(n){var p=self.SW[n],root=n==='S1';s+='<rect x="'+(p[0]-30)+'" y="'+(p[1]-18)+'" width="60" height="36" rx="7" style="fill:'+(root?'var(--mark)':'var(--card)')+';stroke:var(--ink);stroke-width:1.6"/><text x="'+p[0]+'" y="'+(p[1]+5)+'" text-anchor="middle" style="font-size:17px;font-weight:700'+(root?';fill:var(--mark-ink)':'')+'">'+n+'</text>'});
    s+='<text x="'+(this.SW.S1[0])+'" y="'+(this.SW.S1[1]-26)+'" text-anchor="middle" style="font-size:14px;font-weight:700">root</text>';
    return s+'</svg>';
  }
};
function drillPorts(host){
  var sel=[],res=null;
  host.innerHTML='<div class="body"><p>Root is <b>S1</b>. Tap every port link you think is <b>blocking</b> after the spanning tree runs, then press Check. Tap again to undo.</p></div><div class="dg" data-o style="margin-top:6px"></div><p class="muted" data-c style="font-size:15px"></p><div class="ctl" style="margin-top:8px"><button data-chk>Check</button><button data-retry>Retry</button></div><div class="note" data-fb style="margin-top:12px"></div>';
  var o=host.querySelector('[data-o]'),fb=host.querySelector('[data-fb]'),cnt=host.querySelector('[data-c]'),chk=host.querySelector('[data-chk]');
  function draw(){o.innerHTML=DR.ports.svg(sel,res);cnt.textContent=res?'':(sel.length?'Marked: '+sel.map(function(k){return k.replace('-',' port ')}).join(', '):'Nothing marked yet.');chk.disabled=!!res;
    o.querySelectorAll('[data-p]').forEach(function(e){e.onclick=function(){if(res)return;var k=e.getAttribute('data-p'),i=sel.indexOf(k);if(i>=0)sel.splice(i,1);else sel.push(k);draw()}})}
  chk.onclick=function(){res=DR.ports.check(sel);fb.innerHTML=DR.ports.html(res);draw()};
  host.querySelector('[data-retry]').onclick=function(){sel=[];res=null;fb.innerHTML='';draw()};
  draw();
}

/* ---------- 8. Spanning tree steps in order ---------- */
DR.order={
  STEPS:['Elect the root: the switch with the smallest ID','Find the shortest path from the root to every switch and LAN','Combine the shortest paths into the tree','Mark ports: forwarding on the tree, blocking off it'],
  WHY:['You can\'t measure distances until you know where they start.','Shortest paths need a root to measure from.','The tree is just the shortest paths put together.','Ports can only be marked once you know which links are on the tree.'],
  gen:function(){var o;do{o=DR.shuffle([0,1,2,3])}while(o.join()==='0,1,2,3');return {shown:o}},
  check:function(seq){var pos=(seq||[]).map(function(s,i){return s===i});return {ok:seq.length===4&&pos.every(Boolean),pos:pos}}
};
function drillStpOrder(host){
  var sh=DR.shell(host);
  function show(){var p=DR.order.gen(),seq=[],a=sh.q,done=false;
    a.innerHTML='<div class="body"><p>Tap the four spanning tree steps <b>in the order they happen</b>.</p></div><div class="choice" data-b></div><ol data-s style="margin:4px 0 0 22px;font-size:17px;line-height:1.7"></ol><div class="ctl" style="margin-top:10px"><button data-undo>Undo</button><button data-chk>Check</button></div><div class="note" data-fb style="margin-top:12px"></div>';
    var B=a.querySelector('[data-b]'),Sq=a.querySelector('[data-s]'),fb=a.querySelector('[data-fb]');
    function draw(){B.innerHTML=p.shown.map(function(k){var used=seq.indexOf(k)>=0;return '<button data-k="'+k+'"'+(used||done?' disabled':'')+'>'+DR.order.STEPS[k]+'</button>'}).join('');
      Sq.innerHTML=seq.length?seq.map(function(k,i){var r=done?(k===i?' <span class="ok-t">✓</span>':' <span class="no-t">✗</span>'):'';return '<li>'+DR.order.STEPS[k]+r+'</li>'}).join(''):'<li class="muted" style="list-style:none;margin-left:-22px">Your order shows up here.</li>';
      a.querySelector('[data-undo]').disabled=done||!seq.length;a.querySelector('[data-chk]').disabled=done||seq.length<4;
      B.querySelectorAll('[data-k]').forEach(function(b){b.onclick=function(){seq.push(+b.dataset.k);draw()}})}
    a.querySelector('[data-undo]').onclick=function(){seq.pop();draw()};
    a.querySelector('[data-chk]').onclick=function(){var r=DR.order.check(seq);done=true;draw();
      fb.innerHTML=DR.V(r.ok)+(r.ok?'Root first, then distances, then the tree, then the ports.':r.pos.filter(Boolean).length+' of 4 in the right place. The order is:')+'<ol style="margin:6px 0 0 20px">'+DR.order.STEPS.map(function(s,i){return '<li><b>'+s+'</b>. <span class="muted">'+DR.order.WHY[i]+'</span></li>'}).join('')+'</ol>'};
    draw()}
  sh.nb.onclick=show;show();
}

/* ---------- 9. VLAN scenarios: membership vs configuration ---------- */
DR.vlan={
  BANK:{
    mem:[
      function(){var a=1+DR.rnd(8),b=a+3+DR.rnd(10),va=1+DR.rnd(2),vb=va===1?2:1;return {q:'VLANs are set by <b>interface (port) numbers</b>. Port '+a+' is in VLAN '+va+', port '+b+' is in VLAN '+vb+'. A laptop moves from a desk on port '+a+' to a desk on port '+b+'. Which VLAN is it in now?',o:['VLAN '+va+', it keeps its VLAN','VLAN '+vb+', it takes the new port\'s VLAN','No VLAN until the admin re-adds it'],a:1,why:'With port-based membership the VLAN belongs to the port, not the computer. Plug into port '+b+' and you are in VLAN '+vb+'.'}},
      function(){var a=1+DR.rnd(8),b=a+3+DR.rnd(10),va=1+DR.rnd(2),vb=va===1?2:1;return {q:'VLANs are set by <b>MAC addresses</b>. A laptop in VLAN '+va+' moves from a desk on port '+a+' to a desk on port '+b+', which other people on VLAN '+vb+' use. Which VLAN is it in now?',o:['VLAN '+va+', it keeps its VLAN','VLAN '+vb+', it takes the new port\'s VLAN','Both VLANs'],a:0,why:'The MAC address is burned into the laptop\'s NIC and travels with it. The switch still maps that MAC to VLAN '+va+'.'}},
      function(){return {q:'VLANs are set by <b>port numbers</b>. Two engineers swap desks, and so they swap switch ports. What happens to their VLANs?',o:['Each keeps their own VLAN','They swap VLANs','Both drop out until the admin fixes it'],a:1,why:'Port-based: each person picks up the VLAN of the port they plug into, so they swap.'}},
      function(){return {q:'VLANs are set by <b>MAC addresses</b>. Two engineers swap desks, and so they swap switch ports. What happens to their VLANs?',o:['Each keeps their own VLAN','They swap VLANs','Both drop out until the admin fixes it'],a:0,why:'MAC-based: the VLAN follows each laptop\'s MAC address, so nothing changes.'}},
      function(){var p=1+DR.rnd(12),v=1+DR.rnd(3);return {q:'VLANs are set by <b>port numbers</b>, and port '+p+' is in VLAN '+v+'. A visitor plugs a brand-new laptop into port '+p+'. Which VLAN is it in?',o:['VLAN '+v,'None, its MAC is unknown','The default VLAN of its NIC'],a:0,why:'Port-based membership only looks at the port. Port '+p+' means VLAN '+v+', whatever the computer.'}},
      function(){return {q:'A company wants staff to keep their VLAN when they carry laptops between desks, with no admin work for each move. Which membership type fits?',o:['Interface (port) numbers','MAC addresses','Neither, VLANs need rewiring'],a:1,why:'MAC addresses go with the laptop, so the VLAN follows the person. With ports the admin would have to update the table on every move.'}},
      function(){return {q:'VLANs are set by <b>port numbers</b>. The admin wants to move a user to another VLAN, but the user stays at the same desk. What must happen?',o:['Run a new cable to another switch','Change that port\'s VLAN in the switch software','Change the laptop\'s MAC address'],a:1,why:'VLANs are logical. The admin edits the port\'s VLAN in software. No cables move.'}},
      function(){return {q:'Which one is <b>not</b> a VLAN membership characteristic from the slides?',o:['Interface (port) numbers','MAC addresses','A combination of characteristics','Cable colour'],a:3,why:'The slides list port numbers, MAC addresses, and combinations. Cable colour is physical; VLANs are about software.'}}
    ],
    cfg:[
      function(){return {q:'The admin assigns every station to a VLAN at setup, and moves each one <b>by hand</b> later.',o:['Manual','Semiautomatic','Automatic'],a:0,why:'All the work, at setup and on every move, is done by hand: manual.'}},
      function(){return {q:'The <b>initial setup</b> is done by hand, but later <b>migrations happen automatically</b>.',o:['Manual','Semiautomatic','Automatic'],a:1,why:'The setup is done by hand and the later moves happen automatically. That is semiautomatic.'}},
      function(){var n=10+DR.rnd(40);return {q:'The admin sets a rule: project number → VLAN. A user switches to project '+n+' and lands in the new VLAN with nobody touching anything.',o:['Manual','Semiautomatic','Automatic'],a:2,why:'Stations join and leave VLANs by criteria the admin defined. That\'s automatic.'}},
      function(){return {q:'Which configuration type needs the <b>most</b> admin work?',o:['Manual','Semiautomatic','Automatic'],a:0,why:'Manual, because the admin does the setup and every move by hand.'}},
      function(){return {q:'Which configuration type needs the <b>least</b> admin work?',o:['Manual','Semiautomatic','Automatic'],a:2,why:'Automatic: after the admin defines the criteria, stations join and leave by themselves.'}},
      function(){var n=20+DR.rnd(60);return {q:'For '+n+' new hires, the admin types port numbers into the VLAN software. After that, when people move, the switches update the VLANs on their own.',o:['Manual','Semiautomatic','Automatic'],a:1,why:'Manual setup plus automatic migrations is semiautomatic.'}},
      function(){return {q:'Every time someone changes desks, the admin opens the VLAN software and edits their entry.',o:['Manual','Semiautomatic','Automatic'],a:0,why:'The admin makes every move by hand, so this is manual.'}},
      function(){return {q:'No one assigns stations by hand, even at the start. Stations join a VLAN because they meet criteria the admin wrote.',o:['Manual','Semiautomatic','Automatic'],a:2,why:'Stations join and leave by the admin\'s criteria, with no setup by hand, so this is automatic.'}}
    ]
  },
  gen:function(cat,last){var B=this.BANK[cat],i;do{i=DR.rnd(B.length)}while(B.length>1&&i===last);var q=B[i]();q.cat=cat;q.idx=i;return q},
  check:function(q,j){var ok=+j===q.a;return {ok:ok,html:DR.V(ok)+(ok?'':'It\'s <b>'+q.o[q.a]+'</b>. ')+q.why}}
};
function drillVlanMove(host){
  var cat='mem',last=-1;
  host.innerHTML='<div class="ctl"><span class="lbl">Question type</span><button data-c="mem">Membership</button><button data-c="cfg">Configuration</button></div><div data-q style="margin-top:12px"></div><div class="ctl" style="margin-top:12px"><button data-new>New problem</button></div>';
  var a=host.querySelector('[data-q]');
  function show(){var q=DR.vlan.gen(cat,last);last=q.idx;
    host.querySelectorAll('[data-c]').forEach(function(b){var on=b.dataset.c===cat;b.setAttribute('aria-pressed',on);b.style.fontWeight=on?'700':'';b.style.borderColor=on?'var(--accent)':''});
    a.innerHTML='<p class="lbl" style="margin-bottom:6px">'+(cat==='mem'?'Membership: what decides the VLAN?':'Configuration: who does the assigning?')+'</p><div class="body"><p>'+q.q+'</p></div><div class="choice">'+q.o.map(function(o,j){return '<button data-j="'+j+'">'+o+'</button>'}).join('')+'</div><div class="note" data-fb></div>';
    a.querySelectorAll('[data-j]').forEach(function(b){b.onclick=function(){a.querySelectorAll('[data-j]').forEach(function(c){c.disabled=true;if(+c.dataset.j===q.a)c.classList.add('right');else if(c===b)c.classList.add('wrong')});a.querySelector('[data-fb]').innerHTML=DR.vlan.check(q,b.dataset.j).html}})}
  host.querySelectorAll('[data-c]').forEach(function(b){b.onclick=function(){if(cat!==b.dataset.c){cat=b.dataset.c;last=-1}show()}});
  host.querySelector('[data-new]').onclick=show;show();
}

/* the lesson script runs inside a strict IIFE, so hand the drills to window explicitly */
if(typeof window!=='undefined'){window.DR=DR;window.drillDomains=drillDomains;window.drillPorts=drillPorts;window.drillStpOrder=drillStpOrder;window.drillVlanMove=drillVlanMove}
