/* ===================== LESSON WIDGETS ===================== */
var SW={
  learn:function(o){var hosts={A:1,B:2,C:3,D:4};if(o.hosts)hosts=o.hosts;var fr=o.frames;if(typeof fr==='string')fr=fr.split(/[,;\s]+/).filter(Boolean);
    var t={},out=[];(fr||[]).forEach(function(f){var m=String(f).toUpperCase().match(/^([A-Z])\s*(?:-|>|→|TO)+\s*([A-Z])$/);if(!m)throw new Error('frame like "A>B"');var s=m[1],d=m[2];if(!hosts[s]||!hosts[d])throw new Error('unknown host');
      var inP=hosts[s],act=t[d]?(t[d]===inP?'filter (same port)':'forward port '+t[d]):'flood ports '+Object.keys(hosts).map(function(h){return hosts[h]}).filter(function(p,i,a){return p!==inP&&a.indexOf(p)===i}).sort().join(', ');
      var learned=t[s]?null:s+' -> port '+inP;t[s]=inP;out.push({frame:s+'->'+d,action:act,learned:learned,table:JSON.parse(JSON.stringify(t))})});return out},
  stp:function(o){var ids=o.nodes||{},links=o.links||[],names=Object.keys(ids);if(!names.length)throw new Error('nodes {S1:42,...}');
    var root=names.reduce(function(a,b){return ids[b]<ids[a]?b:a});var adj={};names.forEach(function(n){adj[n]=[]});links.forEach(function(l){adj[l[0]].push(l[1]);adj[l[1]].push(l[0])});
    var dist={},q=[root];dist[root]=0;while(q.length){var u=q.shift();adj[u].forEach(function(v){if(!(v in dist)){dist[v]=dist[u]+1;q.push(v)}})}
    var tree=[],ambiguous=false;names.forEach(function(n){if(n===root)return;var ps=adj[n].filter(function(v){return dist[v]===dist[n]-1});if(ps.length>1)ambiguous=true;var p=ps.sort(function(a,b){return ids[a]-ids[b]})[0];tree.push([p,n].sort().join('-'))});
    var blocked=links.map(function(l){return l.slice().sort().join('-')}).filter(function(k){return tree.indexOf(k)<0});
    return {root:root,root_id:ids[root],hops:dist,tree:tree,blocked:blocked,ambiguous_tie:ambiguous}}
};

/* warm-up */
function warmup(host){
  var R=[['Shout across the open office','Hub','Everyone hears it, and only the target keeps it.'],['Ask a receptionist who knows every desk','Switch','It knows which port each station is on.'],['Post office to another building','Router','It connects separate networks.']];
  host.innerHTML=R.map(function(r,k){return '<div class="box" style="margin-bottom:10px" data-k="'+k+'"><span style="font-size:17px">'+r[0]+'</span><div class="choice" style="margin:8px 0 0">'+['Hub','Switch','Router'].map(function(t){return '<button data-t="'+t+'">'+t+'</button>'}).join('')+'</div><span data-f style="font-size:15px"></span></div>'}).join('');
  host.querySelectorAll('[data-k]').forEach(function(row){var r=R[+row.dataset.k];row.querySelectorAll('[data-t]').forEach(function(b){b.onclick=function(){row.querySelectorAll('[data-t]').forEach(function(c){c.disabled=true;if(c.dataset.t===r[1])c.classList.add('right');else if(c===b)c.classList.add('wrong')});row.querySelector('[data-f]').innerHTML=(b.dataset.t===r[1]?'<span class="ok-t">Right.</span> ':'<span class="no-t">It\'s the '+r[1].toLowerCase()+'.</span> ')+r[2]}})});
}
/* hub vs switch */
function hubVsSwitch(host){
  host.innerHTML='<div class="ctl"><span class="lbl">Device in the middle</span><button data-m="hub">Hub</button><button data-m="sw">Switch</button></div><div class="dg" data-o style="margin-top:10px"></div><p class="note" data-n></p>';
  function draw(m){host.querySelectorAll('[data-m]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.m===m);b.style.fontWeight=b.dataset.m===m?'700':''});
    var X=[70,210,350,490],L=['A','B','C','D'],s='<svg viewBox="0 0 560 210"><rect class="hl" x="230" y="20" width="100" height="36" rx="6"/><text x="280" y="43" text-anchor="middle">'+(m==='hub'?'Hub':'Switch')+'</text>';
    X.forEach(function(x,k){var on=k===0||k===1||(m==='hub');s+='<line x1="280" y1="56" x2="'+x+'" y2="150" style="stroke:'+(k===0?'var(--ink)':on?'var(--ink)':'var(--line)')+';stroke-width:'+(on?2.5:1.2)+';'+(on&&k>1?'stroke-dasharray:6 5':'')+'"/>';
      s+='<rect class="bx" x="'+(x-26)+'" y="150" width="52" height="34" rx="6"/><text x="'+x+'" y="172" text-anchor="middle" style="font-weight:700">'+L[k]+'</text>';
      var lab=k===0?'sent':k===1?'kept':m==='hub'?'discarded':'nothing';s+='<text x="'+x+'" y="202" text-anchor="middle" style="font-size:14px;fill:var(--muted)">'+lab+'</text>'});
    host.querySelector('[data-o]').innerHTML=s+'</svg>';
    host.querySelector('[data-n]').innerHTML=m==='hub'?'A sends to B. The hub has <b>no filtering</b>, so the frame reaches B, C and D. C and D look at the address and throw it away.':'A sends to B. The switch reads the destination MAC, looks up B\'s port and sends it <b>only to B</b>. C and D never see it.'}
  host.querySelectorAll('[data-m]').forEach(function(b){b.onclick=function(){draw(b.dataset.m)}});draw('hub');
}
/* be the switch (centerpiece) */
function beTheSwitch(host){
  var H=['A','B','C','D'],P={A:1,B:2,C:3,D:4},table={},src=null,dst=null,pick=[],log=[],score=[0,0],last=null,lastRx=[],lastIn=null;
  if(!document.getElementById('bts-css')){var st=document.createElement('style');st.id='bts-css';st.textContent='.bts-grid{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:16px;align-items:start;margin-top:12px}@media (max-width:760px){.bts-grid{grid-template-columns:1fr}}';document.head.appendChild(st)}
  host.innerHTML='<div class="ctl"><span class="lbl">Slide exercise</span><button data-q="A>B">A → B</button><button data-q="B>A">B → A</button><button data-q="C>A">C → A</button><button data-q="D>C">D → C</button></div>'+
   '<div class="ctl" style="margin-top:8px"><span class="lbl">Sender</span>'+H.map(function(h){return '<button data-s="'+h+'">'+h+'</button>'}).join('')+'</div>'+
   '<div class="ctl" style="margin-top:6px"><span class="lbl">Receiver</span>'+H.map(function(h){return '<button data-d="'+h+'">'+h+'</button>'}).join('')+'<button data-d="ALL">Broadcast</button></div>'+
   '<div class="bts-grid"><div class="dg" data-o></div><div data-t></div></div><div data-p style="margin-top:8px"></div><div class="ctl" style="margin-top:8px"><button data-r>Empty the table</button><span class="muted" data-sc></span></div>';
  function svg(){var X=[90,230,370,510],s='<svg viewBox="0 0 600 200"><rect class="hl" x="180" y="16" width="240" height="40" rx="8"/><text x="300" y="42" text-anchor="middle" style="font-size:20px;font-weight:700">Switch</text>';
    H.forEach(function(h,k){var x=X[k],hot=lastRx.indexOf(k+1)>=0||lastIn===k+1,pk=pick.indexOf(k+1)>=0;s+='<line x1="'+(210+k*60)+'" y1="56" x2="'+x+'" y2="130" style="stroke:'+(hot?'var(--ink)':'var(--line)')+';stroke-width:'+(hot?3:1.4)+'"/><circle cx="'+(210+k*60)+'" cy="62" r="14" style="fill:'+(pk?'var(--accent)':'var(--card)')+';stroke:var(--ink)"/><text x="'+(210+k*60)+'" y="68" text-anchor="middle" style="font-size:15px;font-weight:700;'+(pk?'fill:var(--card)':'')+'">'+(k+1)+'</text>';
      s+='<rect x="'+(x-28)+'" y="130" width="56" height="38" rx="8" style="fill:'+(h===src?'var(--ink)':h===dst||dst==='ALL'&&h!==src?'var(--mark)':'var(--card)')+';stroke:var(--ink)"/><text x="'+x+'" y="157" text-anchor="middle" style="font-size:20px;font-weight:700;fill:'+(h===src?'var(--card)':(h===dst||dst==='ALL'&&h!==src)?'var(--mark-ink)':'var(--ink)')+'">'+h+'</text>';
      if(lastRx.indexOf(k+1)>=0)s+='<text x="'+x+'" y="190" text-anchor="middle" style="font-size:16px;fill:var(--muted)">gets a copy</text>'});
    return s+'</svg>'}
  function expected(){var inP=P[src];if(dst!=='ALL'&&table[dst])return [table[dst]];return [1,2,3,4].filter(function(p){return p!==inP})}
  function draw(){host.querySelector('[data-o]').innerHTML=svg();
    host.querySelectorAll('[data-s]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.s===src);b.style.fontWeight=b.dataset.s===src?'700':''});
    host.querySelectorAll('[data-d]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.d===dst);b.style.fontWeight=b.dataset.d===dst?'700':''});
    var p=host.querySelector('[data-p]'),ready=src&&dst&&src!==dst;
    p.innerHTML=(last?'<p class="note">'+last+'</p>':'')+(ready?'<p class="body" style="font-size:17px;margin-top:10px"><b>'+src+' → '+(dst==='ALL'?'everyone (broadcast)':dst)+'</b>. Tap the port number'+'s the frame leaves on (on the diagram or here), then send.</p><div class="choice">'+[1,2,3,4].map(function(n){return '<button data-port="'+n+'" aria-pressed="'+(pick.indexOf(n)>=0)+'" style="'+(pick.indexOf(n)>=0?'font-weight:700;outline:2px solid var(--accent)':'')+'">Port '+n+'</button>'}).join('')+'<button data-go style="font-weight:700">Send</button></div>':'<p class="muted" style="margin-top:10px">'+(src&&src===dst?'Pick a different receiver.':'Pick a sender and a receiver, or tap one of the slide exercise frames.')+'</p>')+
      (log.length?'<details style="margin-top:8px"><summary class="muted">Earlier frames ('+log.length+')</summary><p class="muted" style="font-size:14px;margin-top:6px">'+log.slice().reverse().join('<br>')+'</p></details>':'');
    p.querySelectorAll('[data-port]').forEach(function(b){b.onclick=function(){var n=+b.dataset.port,i=pick.indexOf(n);if(i>=0)pick.splice(i,1);else pick.push(n);draw()}});
    var go=p.querySelector('[data-go]');if(go)go.onclick=send;
    var rows=H.filter(function(h){return table[h]}).map(function(h){return '<tr><td><b>'+h+'</b></td><td>port '+table[h]+'</td></tr>'}).join('');
    host.querySelector('[data-t]').innerHTML='<table class="plain"><tr><th>Switching table</th><th></th></tr>'+(rows||'<tr><td colspan="2" class="muted">empty</td></tr>')+'</table>';
    host.querySelector('[data-sc]').textContent=score[1]?score[0]+' of '+score[1]+' right':''}
  function send(){if(!pick.length){last='<span class="no-t">Pick at least one port first.</span>';draw();return}
    var exp=expected().sort(),got=pick.slice().sort(),ok=exp.join()===got.join(),known=dst!=='ALL'&&!!table[dst],inP=P[src];score[1]++;if(ok)score[0]++;
    lastIn=inP;lastRx=exp;var learned=!table[src];table[src]=inP;
    var why=dst==='ALL'?'A broadcast always goes out of every port except the one it came in on: ports '+exp.join(', ')+'.':known?dst+' is in the table, so it goes out of <mark>port '+exp[0]+' only</mark>.':dst+' isn\'t in the table yet, so the switch floods it out of every port except the one it came in on: <mark>ports '+exp.join(', ')+'</mark>.';
    if(!ok&&got.indexOf(inP)>=0)why+=' A switch never sends a frame back out of the port it arrived on.';
    var msg=(ok?'<span class="ok-t">Right.</span> ':'<span class="no-t">Not quite, you picked port'+(got.length>1?'s ':' ')+got.join(', ')+'.</span> ')+why+(learned?' It also learns <b>'+src+' → port '+inP+'</b> from the source address.':' '+src+' was already in the table.');
    if(last)log.push(last.replace(/<mark>|<\/mark>/g,''));last=msg;src=null;dst=null;pick=[];draw()}
  host.querySelectorAll('[data-s]').forEach(function(b){b.onclick=function(){src=b.dataset.s;pick=[];lastRx=[];lastIn=null;draw()}});
  host.querySelectorAll('[data-d]').forEach(function(b){b.onclick=function(){dst=b.dataset.d;pick=[];lastRx=[];lastIn=null;draw()}});
  host.querySelectorAll('[data-q]').forEach(function(b){b.onclick=function(){var q=b.dataset.q.split('>');src=q[0];dst=q[1];pick=[];lastRx=[];lastIn=null;draw()}});
  host.querySelector('[data-o]').addEventListener('click',function(e){var c=e.target.closest&&e.target.closest('circle');if(!c||!src||!dst)return;var n=Math.round((+c.getAttribute('cx')-210)/60)+1;if(n>=1&&n<=4){var i=pick.indexOf(n);if(i>=0)pick.splice(i,1);else pick.push(n);draw()}});
  host.querySelector('[data-r]').onclick=function(){table={};log=[];last=null;src=dst=null;pick=[];lastRx=[];lastIn=null;score=[0,0];draw()};draw();
}

/* loop */
function loopSvg(k){
  var c1=[0,0,2,2][k],c2=[0,2,0,2][k];
  var s='<div class="dg" style="border:0;padding:0"><svg viewBox="0 0 560 250"><rect class="bx" x="20" y="20" width="520" height="40" rx="6"/><text x="36" y="45" style="font-weight:700">LAN 1</text><text x="470" y="45" style="font-weight:700">A</text>';
  s+='<rect class="bx" x="20" y="190" width="520" height="40" rx="6"/><text x="36" y="215" style="font-weight:700">LAN 2</text><text x="470" y="215" style="font-weight:700">D</text>';
  [180,380].forEach(function(x,j){s+='<line class="ln" x1="'+x+'" y1="60" x2="'+x+'" y2="105"/><line class="ln" x1="'+x+'" y1="145" x2="'+x+'" y2="190"/><rect class="hl" x="'+(x-55)+'" y="105" width="110" height="40" rx="8"/><text x="'+x+'" y="130" text-anchor="middle">Switch '+(j+1)+'</text>';
    if(k===1||k===3)s+='<path d="M'+(x+18)+' 150 L'+(x+18)+' 184" style="stroke:var(--ink);stroke-width:3"/><polygon points="'+(x+12)+',182 '+(x+24)+',182 '+(x+18)+',190" style="fill:var(--ink)"/>';
    if(k===2||k===3)s+='<path d="M'+(x-18)+' 100 L'+(x-18)+' 66" style="stroke:var(--ink);stroke-width:3"/><polygon points="'+(x-24)+',68 '+(x-12)+',68 '+(x-18)+',60" style="fill:var(--ink)"/>'});
  if(k===0)s+='<text x="280" y="90" text-anchor="middle" style="fill:var(--muted);font-size:13px">A sends a frame for D</text>';
  if(c2)s+='<text x="280" y="246" text-anchor="middle" style="font-size:13px"><tspan style="font-weight:700">'+(k===3?'copies keep coming':'2 copies')+'</tspan> on LAN 2</text>';
  if(c1)s+='<text x="280" y="14" text-anchor="middle" style="font-size:13px"><tspan style="font-weight:700">'+(k===3?'copies keep coming':'2 copies')+'</tspan> back on LAN 1</text>';
  return s+'</svg></div>';
}
/* spanning tree game */
function stpGame(host){
  var POS=[[260,50],[110,160],[410,160],[410,270],[110,270]];
  var first={names:['S1','S2','S3','S4'],ids:{S1:42,S2:17,S3:8,S4:25},links:[['S1','S2'],['S1','S3'],['S2','S3'],['S3','S4']],pos:{S1:POS[0],S2:POS[1],S3:POS[2],S4:POS[3]}};
  var g=first,phase='root',pickRoot=null,pickLink=null,res=null,badRoots=[],badLinks=[],tries=0;
  function gen(){for(var tries=0;tries<200;tries++){var n=4+Math.floor(Math.random()*2),names=[],ids={},pos={},used={};
      for(var k=0;k<n;k++){var nm='S'+(k+1),id;do{id=2+Math.floor(Math.random()*60)}while(used[id]);used[id]=1;names.push(nm);ids[nm]=id;pos[nm]=POS[k]}
      var cand=[[0,1],[0,2],[1,2],[2,3],[1,4],[3,4],[1,3],[0,3],[2,4]].filter(function(e){return e[0]<n&&e[1]<n}).map(function(e){return [names[e[0]],names[e[1]]]});
      cand.sort(function(){return Math.random()-.5});var links=cand.slice(0,n+(Math.random()<.4?1:0));
      if(links.some(function(l){var a=pos[l[0]],b=pos[l[1]];return Math.abs(a[0]-b[0])>250&&Math.abs(a[1]-b[1])>150}))continue;
      try{var r=SW.stp({nodes:ids,links:links});}catch(e){continue}
      if(Object.keys(r.hops).length!==n||r.ambiguous_tie||r.blocked.length<1||r.blocked.length>2)continue;
      return {names:names,ids:ids,links:links,pos:pos}}return first}
  function key(l){return l.slice().sort().join('-')}
  function draw(){res=SW.stp({nodes:g.ids,links:g.links});var s='<svg viewBox="0 0 520 320">';
    g.links.forEach(function(l){var a=g.pos[l[0]],b=g.pos[l[1]],k=key(l),isB=phase==='done'&&res.blocked.indexOf(k)>=0,picked=pickLink===k,wrongL=badLinks.indexOf(k)>=0;
      s+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" style="stroke:'+(isB?'var(--bad)':wrongL?'var(--muted)':'var(--ink)')+';stroke-width:'+(picked&&phase==='done'?5:3)+';'+(isB?'stroke-dasharray:9 7':wrongL?'stroke-dasharray:3 6':'')+'"/>';
      s+='<line data-l="'+k+'" x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" style="stroke:transparent;stroke-width:26;cursor:'+(phase==='link'?'pointer':'default')+'"/>';
      if(isB)s+='<text x="'+((a[0]+b[0])/2)+'" y="'+((a[1]+b[1])/2-8)+'" text-anchor="middle" style="fill:var(--bad);font-size:14px;font-weight:700">blocked</text>'});
    g.names.forEach(function(n){var p=g.pos[n],isRoot=phase!=='root'&&n===res.root,wrongR=badRoots.indexOf(n)>=0;
      s+='<g data-n="'+n+'" style="cursor:'+(phase==='root'?'pointer':'default')+'"><circle cx="'+p[0]+'" cy="'+p[1]+'" r="30" style="fill:'+(isRoot?'var(--mark)':'var(--card)')+';stroke:'+(wrongR?'var(--bad)':'var(--ink)')+';stroke-width:'+(wrongR?3:1.6)+';'+(wrongR?'stroke-dasharray:5 4':'')+'"/><text x="'+p[0]+'" y="'+(p[1]-2)+'" text-anchor="middle" style="font-weight:700">'+n+'</text><text x="'+p[0]+'" y="'+(p[1]+14)+'" text-anchor="middle" style="font-size:14px">ID '+g.ids[n]+'</text></g>'});
    host.querySelector('[data-o]').innerHTML=s+'</svg>';
    var m=host.querySelector('[data-m]');
    if(phase==='root')m.innerHTML=badRoots.length?'<span class="no-t">'+badRoots[badRoots.length-1]+' isn\'t the root.</span> Look at the IDs again and tap the root.':'<b>Step 1.</b> Tap the switch that becomes the root.';
    else if(phase==='link')m.innerHTML=badLinks.length?'<span class="no-t">'+badLinks[badLinks.length-1]+' is on the tree.</span> It\'s some switch\'s shortest path to the root. Try another link.':'<span class="ok-t">Right, '+res.root+' is the root</span>, smallest ID ('+res.root_id+'). <br><b>Step 2.</b> Tap the link that gets blocked'+(res.blocked.length>1?' (there are '+res.blocked.length+', tap any one)':'')+'.';
    else{var clean=!badRoots.length&&!badLinks.length;m.innerHTML=(clean?'<span class="ok-t">Clean solve.</span> ':'<span class="ok-t">Got it.</span> ')+'Hops to the root: '+g.names.map(function(n){return n+' '+res.hops[n]}).join(', ')+'. The tree is <b>'+res.tree.join(', ')+'</b>, so <mark>'+res.blocked.join(' and ')+'</mark> '+(res.blocked.length>1?'are':'is')+' blocked: '+(res.blocked.length>1?'each':'it')+' would only close a loop.'}
    host.querySelectorAll('[data-n]').forEach(function(e){e.onclick=function(){if(phase!=='root')return;var n=e.dataset.n;if(n===res.root){pickRoot=n;phase='link'}else if(badRoots.indexOf(n)<0)badRoots.push(n);draw()}});
    host.querySelectorAll('[data-l]').forEach(function(e){e.onclick=function(){if(phase!=='link')return;var k=e.dataset.l;if(res.blocked.indexOf(k)>=0){pickLink=k;phase='done'}else if(badLinks.indexOf(k)<0)badLinks.push(k);draw()}});}
  host.innerHTML='<div class="dg" data-o></div><p class="note" data-m></p><div class="ctl"><button data-new>New network</button><button data-again>Restart this one</button></div>';
  host.querySelector('[data-new]').onclick=function(){g=gen();phase='root';pickRoot=pickLink=null;badRoots=[];badLinks=[];draw()};
  host.querySelector('[data-again]').onclick=function(){phase='root';pickRoot=pickLink=null;badRoots=[];badLinks=[];draw()};draw();
}
/* T/F */
function trueFalse(host){
  var Q=[['A switch changes the MAC addresses in a frame.',false,'Switches never change MACs.'],['A router changes the MAC addresses when it forwards a packet.',true,'MACs are local, so routers rewrite them.'],['A hub checks the destination MAC address.',false,'A hub is physical layer only.'],['A router has a network-layer address for each interface.',true,'One MAC and one IP address per interface.']];
  host.innerHTML=Q.map(function(q,k){return '<div class="box" style="margin-bottom:10px" data-k="'+k+'"><span style="font-size:17px">'+(k+1)+'. '+q[0]+'</span><div class="choice" style="margin:8px 0 0"><button data-v="1">True</button><button data-v="0">False</button></div><span data-f style="font-size:15px"></span></div>'}).join('');
  host.querySelectorAll('[data-k]').forEach(function(row){var q=Q[+row.dataset.k];row.querySelectorAll('[data-v]').forEach(function(b){b.onclick=function(){var v=b.dataset.v==='1';row.querySelectorAll('[data-v]').forEach(function(c){c.disabled=true;if((c.dataset.v==='1')===q[1])c.classList.add('right');else if(c===b)c.classList.add('wrong')});row.querySelector('[data-f]').innerHTML=(v===q[1]?'<span class="ok-t">Right.</span> ':'<span class="no-t">It\'s '+(q[1]?'true':'false')+'.</span> ')+q[2]}})});
}
/* VLAN broadcast */
function vlanSim(host){
  var v=[1,1,1,2,2,3,3,3,3],mode='bc',from=null;
  host.innerHTML='<div class="ctl"><span class="lbl">Tap a computer to</span><button data-m="bc">Send a broadcast</button><button data-m="mv">Change its VLAN</button></div><div class="ctl" style="margin-top:6px"><button data-x>Run the slide scenario: move 2 engineers to VLAN 3</button></div><div class="dg" data-o style="margin-top:10px"></div><p class="note" data-n></p>';
  function draw(){host.querySelectorAll('[data-m]').forEach(function(b){b.style.fontWeight=b.dataset.m===mode?'700':'';b.setAttribute('aria-pressed',b.dataset.m===mode)});
    var s='<svg viewBox="0 0 600 200"><rect class="hl" x="200" y="10" width="200" height="38" rx="8"/><text x="300" y="34" text-anchor="middle" style="font-weight:700">Switch + VLAN software</text>';
    v.forEach(function(g,k){var x=40+k*65,rx=from!==null&&k!==from&&v[k]===v[from],me=k===from;
      s+='<line x1="300" y1="48" x2="'+x+'" y2="120" style="stroke:'+(rx||me?'var(--ink)':'var(--line)')+';stroke-width:'+(rx||me?2.6:1.2)+'"/>';
      s+='<g data-k="'+k+'" style="cursor:pointer"><rect x="'+(x-26)+'" y="120" width="52" height="40" rx="8" style="fill:'+(me?'var(--ink)':rx?'var(--mark)':g===2?'var(--accent-soft)':g===3?'var(--soft)':'var(--card)')+';stroke:var(--ink);stroke-width:'+(g===2?2.4:1.3)+';'+(g===3?'stroke-dasharray:5 3':'')+'"/><text x="'+x+'" y="138" text-anchor="middle" style="font-size:14px;fill:'+(me?'var(--card)':'var(--ink)')+'">PC'+(k+1)+'</text><text x="'+x+'" y="153" text-anchor="middle" style="font-size:14px;font-weight:700;fill:'+(me?'var(--card)':'var(--ink)')+'">V'+g+'</text></g>';
      s+='<text x="'+x+'" y="182" text-anchor="middle" style="font-size:13px;fill:var(--muted)">'+(me?'sender':rx?'receives':from!==null?'no copy':'')+'</text>'});
    host.querySelector('[data-o]').innerHTML=s+'</svg>';
    var n=host.querySelector('[data-n]');
    if(from!==null){var got=v.map(function(g,k){return k}).filter(function(k){return k!==from&&v[k]===v[from]});n.innerHTML='PC'+(from+1)+' (VLAN '+v[from]+') broadcasts. <mark>'+(got.length?got.map(function(k){return 'PC'+(k+1)}).join(', '):'Nobody else')+'</mark> '+(got.length===1||!got.length?'receives':'receive')+' it. The other '+(8-got.length)+' stations get no copy, even on the same switch.'}
    else n.innerHTML=mode==='bc'?'Tap any computer to broadcast from it.':'Tap a computer to move it to the next VLAN. No cables change, only software.';
    host.querySelectorAll('[data-k]').forEach(function(e){e.onclick=function(){var k=+e.dataset.k;if(mode==='bc'){from=k}else{v[k]=v[k]%3+1;from=null}draw()}})}
  host.querySelectorAll('[data-m]').forEach(function(b){b.onclick=function(){mode=b.dataset.m;from=null;draw()}});
  host.querySelector('[data-x]').onclick=function(){v[0]=3;v[1]=3;from=null;mode='bc';draw();host.querySelector('[data-n]').innerHTML='PC1 and PC2 moved from VLAN 1 to VLAN 3 <b>by software only</b>, the slide\'s "next week" picture. Now broadcast from PC1 to see its new group.'};
  draw();
}
/* config match */
function configMatch(host){
  var Q=[['Admin types port numbers into the VLAN software and moves users by hand','Manual'],['A user changes projects and is moved to the new VLAN automatically','Automatic'],['Initial setup is manual; later moves happen on their own','Semiautomatic']];
  var O=['Manual','Semiautomatic','Automatic'];
  host.innerHTML='<p class="lbl" style="margin-bottom:8px">Match each scenario to its configuration type</p>'+Q.map(function(q,k){return '<div class="box" style="margin-bottom:10px" data-k="'+k+'"><span style="font-size:17px">'+q[0]+'</span><div class="choice" style="margin:8px 0 0">'+O.map(function(o){return '<button data-t="'+o+'">'+o+'</button>'}).join('')+'</div><span data-f style="font-size:15px"></span></div>'}).join('');
  host.querySelectorAll('[data-k]').forEach(function(row){var q=Q[+row.dataset.k];row.querySelectorAll('[data-t]').forEach(function(b){b.onclick=function(){row.querySelectorAll('[data-t]').forEach(function(c){c.disabled=true;if(c.dataset.t===q[1])c.classList.add('right');else if(c===b)c.classList.add('wrong')});row.querySelector('[data-f]').innerHTML=b.dataset.t===q[1]?'<span class="ok-t">Right.</span>':'<span class="no-t">It\'s '+q[1].toLowerCase()+'.</span>'}})});
}
/* exit ticket */
function exitTicket(host){
  var Q=[['A ______ sends every frame out of all other ports.',['hub','repeater','multiportrepeater'],'hub'],['A switch learns addresses from the ______ address.',['source','sourceaddress','src','sourcemac'],'source'],['The ______ algorithm removes loops.',['spanningtree','spanning','stp','spanningtreealgorithm'],'spanning tree'],['IEEE ______ defines VLAN frame tagging.',['802.1q','8021q'],'802.1Q']];
  host.innerHTML=Q.map(function(q,k){return '<div id="ex'+k+'" style="margin-bottom:16px"></div>'}).join('');
  Q.forEach(function(q,k){typeCheck(document.getElementById('ex'+k),{prompt:'<p>'+(k+1)+'. '+q[0]+'</p>',answers:[q[2]].concat(q[1]),norm:function(x){return String(x).toLowerCase().replace(/ieee|the|a |\s|-/g,'')},placeholder:'answer',hints:k===1?[{match:'dest',msg:'The destination decides where the frame goes. Learning comes from where the frame came from.'}]:k===0?[{match:'switch|bridge',msg:'A switch filters by MAC. Which device has no filtering at all?'}]:[]})});
}

