/* db-kit figures: er, tables, rows, sql, bridge, steps, stack, keytest, actions. README.md has the options.
   Boxes are HTML placed by layout(); lines and marks are an SVG at 1:1 over them, so nothing is ever scaled down: when a row
   of boxes does not fit, the same drawing is laid out as a column. */
var DBF=(function(){
var X=DBE,D=typeof document!=='undefined'?document:null,NS='http://www.w3.org/2000/svg';
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function fail(m){throw new Error('db-kit: '+m)}
function css(){if(D.getElementById('db-kit-css'))return;var s=D.createElement('style');s.id='db-kit-css';s.textContent=DB_CSS;D.head.appendChild(s);
  /* a look that does not set the --fk-* roles itself gets the figure kit's own */
  if(typeof FIGK!=='undefined'&&!getComputedStyle(D.documentElement).getPropertyValue('--fk-ink').trim())FIGK.css()}
function mk(tag,cls,p,html){var e=D.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;if(p)p.appendChild(e);return e}
function sv(tag,at,p){var e=D.createElementNS(NS,tag);for(var k in at)e.setAttribute(k,at[k]);if(p)p.appendChild(e);return e}
function calm(){return !window.requestAnimationFrame||window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches}
var CV=null;function tw(t,font){if(!CV)CV=D.createElement('canvas').getContext('2d');CV.font=font;return CV.measureText(t).width}
function ff(el,v){return getComputedStyle(el).getPropertyValue(v)||'sans-serif'}
function hump(s){return esc(s).replace(/([a-z0-9])([A-Z])/g,'$1<wbr>$2').replace(/_/g,'_<wbr>')}
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
/* the figure element; fit() runs again whenever the width changes or the fonts arrive */
function figure0(host,o){css();var h=typeof host==='string'?D.getElementById(host):host;if(!h)fail('no host');
  var p=h.closest&&h.closest('.panel');if(p)p.classList.add('fk-bare');h.innerHTML='';
  var f=mk('figure','db-kit',h),b=mk('div','db-kit-body',f);if(o.caption)mk('figcaption','db-kit-cap',f,o.caption);
  if(o.label)f.setAttribute('aria-label',o.label);return {fig:f,body:b}}
function watch(el,fit){var w=-1;function go(force){var n=el.clientWidth;if(n>0&&(force===true||Math.abs(n-w)>.5)){w=n;fit(n)}}
  go();if(window.ResizeObserver)new ResizeObserver(function(){go()}).observe(el);if(D.fonts&&D.fonts.addEventListener)LIVE.push({el:el,go:go});return go}
/* a web font that arrives later changes every width: measure again, once for the whole page */
var LIVE=[];if(D&&D.fonts&&D.fonts.addEventListener)D.fonts.addEventListener('loadingdone',function(){LIVE=LIVE.filter(function(x){return x.el.isConnected});LIVE.forEach(function(x){x.go(true)})});

/* ================= layout: sizes and links in, positions out ================= */
function columns(n,links){var adj=[],i;for(i=0;i<n;i++)adj.push([]);
  links.forEach(function(l){if(l.a!==l.b){adj[l.a].push(l.b);adj[l.b].push(l.a)}});
  function bfs(r){var d=[],q=[r];d[r]=0;while(q.length){var u=q.shift();adj[u].forEach(function(v){if(d[v]==null){d[v]=d[u]+1;q.push(v)}})}return d}
  var seen=[],last=null;for(i=0;i<n;i++){if(seen[i])continue;var d=bfs(i),mem=[];d.forEach(function(x,k){if(x!=null){seen[k]=1;mem.push(k)}});
    if(last!=null){var e=mem.slice().sort(function(a,b){return adj[a].length-adj[b].length||a-b})[0];adj[last].push(e);adj[e].push(last)}
    last=mem.slice().sort(function(a,b){return adj[a].length-adj[b].length||b-a})[0]}
  var out=[];for(i=0;i<n;i++){var q=bfs(i);if(links.every(function(l){return l.a===l.b||Math.abs(q[l.a]-q[l.b])===1})){var C=[];q.forEach(function(x,k){(C[x]=C[x]||[]).push(k)});out.push(C)}}return out}
function layout(N,L,W,kind,level){var best=null,VG=kind==='e'?26:22;
  L.forEach(function(l,i){l.n=0;l.k=0;L.forEach(function(m,j){if(Math.min(l.a,l.b)===Math.min(m.a,m.b)&&Math.max(l.a,l.b)===Math.max(m.a,m.b)){if(j<i)l.k++;l.n++}})});
  function H(i){return N[i].h+(N[i].self&&kind==='e'?54:0)}function w(i){return N[i].w+(N[i].self&&kind==='t'?34:0)}
  columns(N.length,L).forEach(function(C){var at=[],cw=C.map(function(c){return Math.max.apply(0,c.map(w))}),gap=C.slice(1).map(function(c,i){var g=N.length>1?34:0;L.forEach(function(l){var x=C[i].indexOf(l.a)>=0&&c.indexOf(l.b)>=0||C[i].indexOf(l.b)>=0&&c.indexOf(l.a)>=0;if(x)g=Math.max(g,l.gap)});return g});
    var tot=cw.concat(gap).reduce(function(a,b){return a+b},0);if(tot>W+.5)return;
    if(gap.length){var more=Math.min((W-tot)/gap.length,kind==='e'?46:26);gap=gap.map(function(g){return g+more});tot+=more*gap.length}
    var x=(W-tot)/2,y=[],P=[];
    C.forEach(function(c,ci){c=c.slice();var want={};
      c.forEach(function(i){var v=[];if(ci&&kind==='t')L.forEach(function(l){if(l.a===i&&y[l.b]!=null)v.push(y[l.b]+l.by-l.ay);if(l.b===i&&y[l.a]!=null)v.push(y[l.a]+l.ay-l.by)});want[i]=v.length?v.reduce(function(a,b){return a+b},0)/v.length:null});
      c.sort(function(a,b){return (want[a]==null?0:want[a])-(want[b]==null?0:want[b])||a-b});
      var run=null;c.forEach(function(i){var t=want[i]==null?(run==null?0:run):want[i];if(run!=null)t=Math.max(t,run);y[i]=t;run=t+H(i)+VG;at[i]=ci});
      if(kind==='e'){var sum=c.reduce(function(a,i){return a+H(i)},0)+VG*(c.length-1),t=-sum/2;c.forEach(function(i){y[i]=t;t+=H(i)+VG})}
      c.forEach(function(i){P[i]={x:x+(cw[ci]-w(i))/2}});x+=cw[ci]+(gap[ci]||0)});
    var hs=N.map(function(_,i){return H(i)}),mh=Math.max.apply(0,hs),lo=Math.min.apply(0,y),hi=Math.max.apply(0,y.map(function(v,i){return v+hs[i]}));
    if(kind==='t'&&C.every(function(c){return c.length===1})&&hi-lo>mh+(level?26:120)){y=y.map(function(){return 0});lo=0;hi=mh}
    var inv=0;for(var i=0;i<N.length;i++)for(var j=i+1;j<N.length;j++)if(at[i]>at[j])inv++;
    var sc=hi-lo+inv*8+tot*.02;if(!best||sc<best.sc)best={sc:sc,mode:'row',H:hi-lo,nat:tot,P:P.map(function(p,i){return {x:p.x,y:y[i]-lo}})}});
  if(best)return best;
  /* one column: keep linked boxes next to each other */
  var idx=N.map(function(_,i){return i}),ord=idx;
  if(N.length<=6){var bc=1e9;(function perm(a,rest){if(!rest.length){var pos=[];a.forEach(function(v,i){pos[v]=i});var c=0;L.forEach(function(l){var d=Math.abs(pos[l.a]-pos[l.b]);if(d>1)c+=20*(d-1)});a.forEach(function(v,i){for(var j=i+1;j<a.length;j++)if(v>a[j])c+=3});if(c<bc){bc=c;ord=a}return}
    rest.forEach(function(v,i){perm(a.concat(v),rest.slice(0,i).concat(rest.slice(i+1)))})})([],idx)}
  var mw=Math.max.apply(0,N.map(function(n){return n.w})),P=[],y=0,lanes=0,cap=0;
  ord.forEach(function(v,i){P[v]={x:0,y:y};var g=22;if(i<ord.length-1)L.forEach(function(l){var u=ord[i+1];if(kind==='e'&&(l.a===v&&l.b===u||l.b===v&&l.a===u))g=Math.max(g,l.vgap)});y+=H(v)+g;if(i===ord.length-1)y-=g});
  L.forEach(function(l){var d=Math.abs(ord.indexOf(l.a)-ord.indexOf(l.b));l.lane=null;if(kind==='t'||d>1){l.lane=lanes++;cap=Math.max(cap,l.cap||0)}});
  var side=lanes?(kind==='e'?44:18)+lanes*15+cap:0,x0=Math.max(0,(W-mw-side)/2);
  ord.forEach(function(v){P[v].x=x0+(kind==='e'?(mw-N[v].w)/2:0)});
  return {mode:'col',H:y,nat:mw+side,P:P,right:x0+mw}}

/* ================= lines ================= */
function f1(v){return Math.round(v*10)/10}
function poly(p,r){p=p.filter(function(q,i){return !i||Math.abs(q[0]-p[i-1][0])+Math.abs(q[1]-p[i-1][1])>.6});var d='M'+f1(p[0][0])+' '+f1(p[0][1]);
  for(var i=1;i<p.length;i++){var a=p[i-1],b=p[i],c=p[i+1];if(!c){d+='L'+f1(b[0])+' '+f1(b[1]);break}
    var l1=Math.hypot(b[0]-a[0],b[1]-a[1]),l2=Math.hypot(c[0]-b[0],c[1]-b[1]),k=Math.min(r,l1/2,l2/2);
    d+='L'+f1(b[0]-(b[0]-a[0])/l1*k)+' '+f1(b[1]-(b[1]-a[1])/l1*k)+'Q'+f1(b[0])+' '+f1(b[1])+' '+f1(b[0]+(c[0]-b[0])/l2*k)+' '+f1(b[1]+(c[1]-b[1])/l2*k)}return d}
/* a drawing point at distance t from the box along the line and s across it */
function at(e,t,s){return f1(e.x+e.dx*t-e.dy*s)+' '+f1(e.y+e.dy*t+e.dx*s)}
var S=9;
function bar(t){return function(e){return 'M'+at(e,t,-S)+'L'+at(e,t,S)}}
function foot(e){return 'M'+at(e,17,0)+'L'+at(e,0,-S)+'M'+at(e,17,0)+'L'+at(e,0,S)}
function circle(t){return function(e){var r=6.5,x=e.x+e.dx*t,y=e.y+e.dy*t;return 'M'+f1(x-r)+' '+f1(y)+'a'+r+' '+r+' 0 1 0 '+2*r+' 0a'+r+' '+r+' 0 1 0 '+(-2*r)+' 0Z'}}
function diamond(e){return 'M'+at(e,0,0)+'L'+at(e,11,-8)+'L'+at(e,22,0)+'L'+at(e,11,8)+'Z'}
function marksOf(r,s,ed){var out=[],o=s==='a'?'b':'a',any=ed[s+'m']||ed[s+'r'],m=r[s+'m'],q=r[s+'r'];
  if(r.id===s){out.push({f:'id',d:[[diamond,1]],c:11});return out}
  if(m)out.push({f:s+'m',d:[[m==='many'?foot:bar(any?10:9)]],c:10,e:ed[s+'m']});
  if(q!=null&&!r.id||ed[s+'r'])out.push({f:s+'r',c:any?40:20,e:ed[s+'r'],d:[q?[bar(any?40:m==='many'?22:16)]:[circle(any?40:m==='many'?24:m?21:12),1]]});return out}
function geoE(l,A,B,G){var a,b,d,lab;
  if(l.a===l.b){var y=A.y+A.h,x1=A.x+A.w*.25,x2=A.x+A.w*.75;return {a:{x:x1,y:y,dx:0,dy:1},b:{x:x2,y:y,dx:0,dy:1},d:poly([[x1,y],[x1,y+46],[x2,y+46],[x2,y]],8),t:{x:(x1+x2)/2,y:y+42,a:'middle'}}}
  var h=A.x+A.w<=B.x+1||B.x+B.w<=A.x+1,f=(l.k+1)/(l.n+1);
  if(G.mode==='row'?true:h){var r=A.x<B.x,xa=r?A.x+A.w:A.x,xb=r?B.x:B.x+B.w,t=Math.max(A.y,B.y),u=Math.min(A.y+A.h,B.y+B.h),ya,yb;
    if(u-t>=24)ya=yb=t+(u-t)*f;else{yb=B.y+B.h*f;ya=clamp(yb,A.y+15,A.y+A.h-15);if(A.h<B.h){ya=A.y+A.h*f;yb=clamp(ya,B.y+15,B.y+B.h-15)}}
    var m=(xa+xb)/2;return {a:{x:xa,y:ya,dx:r?1:-1,dy:0},b:{x:xb,y:yb,dx:r?-1:1,dy:0},d:ya===yb?'M'+f1(xa)+' '+f1(ya)+'L'+f1(xb)+' '+f1(yb):poly([[xa,ya],[m,ya],[m,yb],[xb,yb]],7),t:{x:m,y:Math.min(ya,yb)-(l.any?23:14),a:'middle'}}}
  if(l.lane!=null){var X1=G.right+44+l.lane*15,p=A.x+A.w,q=B.x+B.w,y1=A.y+A.h*.5,y2=B.y+B.h*.5;return {a:{x:p,y:y1,dx:1,dy:0},b:{x:q,y:y2,dx:1,dy:0},d:poly([[p,y1],[X1,y1],[X1,y2],[q,y2]],8),t:{x:X1-7,y:(y1+y2)/2,a:'end'}}}
  var dn=A.y<B.y,x=Math.max(A.x,B.x)+(Math.min(A.x+A.w,B.x+B.w)-Math.max(A.x,B.x))*f;ya=dn?A.y+A.h:A.y;yb=dn?B.y:B.y+B.h;
  return {a:{x:x,y:ya,dx:0,dy:dn?1:-1},b:{x:x,y:yb,dx:0,dy:dn?-1:1},d:'M'+f1(x)+' '+f1(ya)+'L'+f1(x)+' '+f1(yb),t:{x:x+(l.any?25:16),y:(ya+yb)/2+5,a:'start'}}}
function geoT(l,A,B,G){var y=A.y+l.ay,z=B.y+l.by,h=A.x+A.w<=B.x+1||B.x+B.w<=A.x+1,p;
  if(l.a!==l.b&&h){var r=A.x<B.x,xa=r?A.x+A.w:A.x,xb=r?B.x:B.x+B.w,s=r?1:-1,m=(xa+xb)/2+(l.k-(l.n-1)/2)*12;if(Math.abs(y-z)<9)z=y;p=y===z?[[xa,z],[xb-s*6,z]]:[[xa,y],[m,y],[m,z],[xb-s*6,z]];
    return {d:poly(p,7),x:xa,y:y,s:s,hx:xb,hy:z,hs:s,t:{x:(xa+xb)/2,y:z,a:'middle'}}}
  var R=l.a===l.b?A.x+A.w+22:G.right+20+(l.lane||0)*15,xe=B.x+B.w;
  return {d:poly([[A.x+A.w,y],[R,y],[R,z],[xe+6,z]],8),x:A.x+A.w,y:y,s:1,hx:xe,hy:z,hs:-1,t:{x:R+8,y:(y+z)/2+4,a:'start'}}}

/* ================= one stage: boxes with their lines ================= */
var ACT={CASCADE:'cascade','SET NULL':'set null','SET DEFAULT':'set default',RESTRICT:'restrict'};
function actLines(g){if(!g.onDelete&&!g.onUpdate)return [];if(g.onDelete==='CASCADE'&&g.onUpdate==='CASCADE')return ['PK cascade','FK restrict'];
  var a=[];if(g.onDelete)a.push('PK delete: '+(ACT[g.onDelete]||g.onDelete));if(g.onUpdate)a.push('PK update: '+(ACT[g.onUpdate]||g.onUpdate));return a}
/* model: {kind:'e', er, edit, read} or {kind:'t', tables, actions} */
function boxHTML(n,kind,opt){var rows=n.rows,cls=[],used=[],k=0,br='';
  (n.uniq||[]).forEach(function(u){var I=u.map(function(x){return rows.findIndex(function(r){return r.name===x})}).filter(function(i){return i>=0}).sort(function(a,b){return a-b});if(I.length<2)return;
    var a=I[0],b=I[I.length-1],c=2;while(used.some(function(z){return z.c===c&&z.a<=b&&z.b>=a}))c++;used.push({a:a,b:b,c:c});for(var i=a;i<=b;i++)cls[i]=1;
    br+='<span class="db-kit-br" data-ln="'+esc(u.map(function(x){return (kind==='e'?'at:':'c:')+n.name+'.'+x}).join(' '))+'" style="grid-row:'+(a+1)+'/'+(b+2)+';grid-column:'+c+'">'+I.slice(1,-1).map(function(i){return '<s style="top:'+((i-a)/(b-a)*100)+'%"></s>'}).join('')+'U<span class="db-kit-sr"> '+esc(X.list(u))+' are unique together</span></span>'});
  var anyPk=rows.some(function(r){return r.pk});
  return '<div class="db-kit-b db-kit-'+kind+'" data-k="'+esc(n.name)+'" data-ln="'+(kind==='e'?'e:':'t:')+esc(n.name)+'"><div class="db-kit-h">'+esc(n.name)+'</div><div class="db-kit-g">'+rows.map(function(r,i){
    return '<div class="db-kit-r'+(cls[i]?' db-kit-in':'')+'" style="grid-row:'+(i+1)+'" data-c="'+esc(r.name)+'" data-ln="'+(kind==='e'?'at:':'c:')+esc(n.name+'.'+r.name)+'">'+(kind==='t'&&anyPk?'<i class="db-kit-dot'+(r.pk?' db-kit-on':'')+'"></i>'+(r.pk?'<span class="db-kit-sr">primary key </span>':''):'')+
      '<span>'+esc(r.name)+'</span>'+['r','u','p'].map(function(f){return r[f]?'<b data-f="'+f+'">'+f.toUpperCase()+'</b>':''}).join('')+(r.note?'<em>'+esc(r.note)+'</em>':'')+'</div>'}).join('')+br+'</div>'+
    (n.kids&&n.kids.length?'<div class="db-kit-kids">'+n.kids.map(function(q){return boxHTML(q,kind,opt)}).join('')+'</div>':'')+'</div>'}
function nodesE(er){var M={},tops=[];er.entities.forEach(function(e){M[e.name]={name:e.name,uniq:e.uniq,kids:[],rows:(e.attrs||[]).map(function(a){var o=X.attr(a);if(e.fixed&&e.fixed[o.name])o.note='maximum = '+e.fixed[o.name];return o})}});
  var sub={};(er.subs||[]).forEach(function(s){sub[s.sub]=s.sup;if(!M[s.sub]||!M[s.sup])fail('a subtype names an unknown entity');M[s.sup].kids.push(M[s.sub])});er.entities.forEach(function(e){if(!sub[e.name])tops.push(M[e.name])});return tops}
function nodesT(T){var M={},tops=[];T.forEach(function(t){M[t.name]={name:t.name,uniq:t.uniq,rows:t.cols,kids:[]}});T.forEach(function(t){if(t['in']&&M[t['in']])M[t['in']].kids.push(M[t.name]);else tops.push(M[t.name])});return tops}

function stage(host){var el=mk('div','db-kit-st',host),raf=0,cur=null,st={el:el,nat:0};
  function build(M,o){var kind=M.kind,tops=kind==='e'?nodesE(M.er):nodesT(M.tables),W=el.clientWidth;cancelAnimationFrame(raf);
    var before=cur,focus=D.activeElement&&el.contains(D.activeElement)?D.activeElement.getAttribute('data-m')||D.activeElement.getAttribute('data-k'):null;
    el.innerHTML=tops.map(function(n){return boxHTML(n,kind,o)}).join('');
    var N=[],own={},rows={};[].forEach.call(el.children,function(b,i){var n={el:b,name:tops[i].name,w:b.offsetWidth,h:b.offsetHeight};N.push(n);
      [].concat(b,[].slice.call(b.querySelectorAll('.db-kit-b'))).forEach(function(q){own[q.getAttribute('data-k')]={i:i,el:q}});
      [].forEach.call(b.querySelectorAll('.db-kit-r'),function(r){var q=r.closest('.db-kit-b'),y=0,x=0,z=r;while(z&&z!==b){y+=z.offsetTop;x+=z.offsetLeft;z=z.offsetParent}
        rows[q.getAttribute('data-k')+'.'+r.getAttribute('data-c')]={el:r,box:i,x:x+b.clientLeft,y:y+b.clientTop,h:r.offsetHeight,html:r.innerHTML,cls:q.className.indexOf('db-kit-e')>=0?'db-kit-e':'db-kit-t'}})});
    function own1(n){if(!own[n])fail('a line points to "'+n+'", which is not in the figure');return own[n]}
    function top(n){var q=own1(n),b=N[q.i].el,y=0,z=q.el;while(z&&z!==b){y+=z.offsetTop;z=z.offsetParent}return y+15}
    var L=[],lf='500 15px '+ff(el,'--fk-f-label'),nf='italic 400 14px '+ff(el,'--fk-f-note'),ed=M.edit||[];
    if(kind==='e')(M.er.rels||[]).forEach(function(r){var K=X.relKeys(r),e={};['am','ar','bm','br'].forEach(function(f){e[f]=ed.filter(function(k){return K.some(function(q){return k===q+'.'+f})})[0]});
      var za=e.am||e.ar?64:r.id==='a'?26:36,zb=e.bm||e.br?64:r.id==='b'?26:36,a=own1(r.a).i,b=own1(r.b).i;if(a===b&&r.a===r.b)N[a].self=1;
      L.push({r:r,K:K,a:a,b:b,e:e,any:e.am||e.ar||e.bm||e.br,gap:Math.max(80,za+zb+6,r.name?tw(r.name,lf)+26:0),vgap:Math.max(74,za+zb+4)})});
    else M.tables.forEach(function(t){X.fkGroups(t).forEach(function(g){if(!own[g.table])return;var ln=M.actions?actLines(g):[],ys=g.cols.map(function(c){var r=rows[t.name+'.'+c];return r.y+r.h/2}),a=own1(t.name).i,b=own1(g.table).i,w=ln.length?Math.max.apply(0,ln.map(function(s){return tw(s,nf)})):0;if(a===b)N[a].self=1;
      L.push({g:g,t:t.name,a:a,b:b,ys:ys,ay:ys.reduce(function(p,q){return p+q},0)/ys.length,by:top(g.table),lines:ln,gap:Math.max(54,w+30),cap:w?w+10:0})})});
    var G=layout(N,L,W,kind,M.level),pad=0;st.nat=Math.ceil(G.nat);
    /* a label above the topmost line may need room */
    G.P.forEach(function(p,i){N[i].x=p.x;N[i].y=p.y+pad});N.forEach(function(n){n.f={x:n.x,y:n.y,w:n.w,h:n.h}});
    if(kind==='e'){var up=0;L.forEach(function(l){if(!l.r.name)return;var t=geoE(l,N[l.a].f,N[l.b].f,G).t.y-13;up=Math.max(up,-t)});if(up)N.forEach(function(n){n.f.y+=up});G.H+=up}
    var svg=sv('svg',{'class':'db-kit-w','aria-hidden':'true'}),wires=L.map(function(l){return wire(svg,l,kind,o)});if(L.length)el.appendChild(svg);
    var btn=[];L.forEach(function(l,i){if(!l.r)return;wires[i].marks.forEach(function(m){if(!m.e)return;var b=mk('button','db-kit-mb',el);b.type='button';b.setAttribute('data-m',m.e);var s=m.f[0],X1=l.r[s],Y1=l.r[s==='a'?'b':'a'],q=m.f[1]==='m'?(l.r[m.f]==='many'?'many':'one'):(l.r[m.f]?'required':'optional');
      b.setAttribute('aria-label',(m.f[1]==='m'?'Maximum':'Minimum')+' beside '+X1+': '+q+'. Press to make it '+{many:'one',one:'many',required:'optional',optional:'required'}[q]+'.');b.onclick=function(){o.press(m.e)};btn.push({el:b,w:wires[i],m:m,s:s})})});
    if(kind==='e')L.forEach(function(l){mk('span','db-kit-sr',el,esc((l.r.name||'Relationship')+': '+X.reads({rels:[l.r]},l.r.a)+' '+X.reads({rels:[l.r]},l.r.b)+(l.r.id?' '+l.r[l.r.id]+' identifies '+l.r[l.r.id==='a'?'b':'a']+'.':'')))});
    else L.forEach(function(l){mk('span','db-kit-sr',el,esc(l.g.cols.join(', ')+' in '+l.t+' is a foreign key to '+l.g.table+'. '+l.lines.join('. ')))});
    (o.chg||[]).concat(o.lit||[]).forEach(function(k,i){var c=i<(o.chg||[]).length?'db-kit-chg':'db-kit-lit';[].forEach.call(el.querySelectorAll('[data-ln]'),function(e){if(e.getAttribute('data-ln').split(' ').indexOf(k)>=0&&!e.classList.contains('db-kit-br'))e.classList.add(c)})});
    if(focus){var fe=[].filter.call(el.querySelectorAll('[data-m],[data-k]'),function(e){return (e.getAttribute('data-m')||e.getAttribute('data-k'))===focus})[0];if(fe)fe.focus({preventScroll:true})}
    var now={kind:kind,H:G.H,N:{},rows:rows};N.forEach(function(n){now.N[n.name]={x:n.f.x,y:n.f.y,w:n.f.w,h:n.f.h}});
    function draw(){N.forEach(function(n){var c=now.N[n.name];n.el.style.transform='translate('+f1(c.x)+'px,'+f1(c.y)+'px)'});
      var R=N.map(function(n){return now.N[n.name]}),g=G.mode==='col'?{mode:'col',right:G.right}:G;wires.forEach(function(w){w.draw(R,g)});
      btn.forEach(function(b){var e=b.w.geo[b.s];b.el.style.left=(e.x+e.dx*b.m.c)+'px';b.el.style.top=(e.y+e.dy*b.m.c)+'px'});el.style.height=Math.ceil(now.H)+'px'}
    cur=now;st.rows=rows;
    if(!o.anim||!before||calm()){draw();return}
    /* from where things are now to where they belong; pressing again starts from the picture on screen */
    var from={},ghosts=[],fly=[],fresh=[],H0=before.H,H1=G.H;
    N.forEach(function(n){from[n.name]=before.N[n.name]||null});
    Object.keys(before.N).forEach(function(k){if(now.N[k]||!before.html||!before.html[k])return;var q=before.N[k],g=mk('div','',el);g.innerHTML=before.html[k];g=el.replaceChild(g.firstChild,g)&&el.lastChild;g.classList.add('db-kit-gone');g.removeAttribute('data-ln');[].forEach.call(g.querySelectorAll('[data-ln]'),function(e){e.removeAttribute('data-ln')});g.style.transform='translate('+q.x+'px,'+q.y+'px)';ghosts.push(g)});
    function live(r,S){var b=S.N[Object.keys(S.N)[r.box]];return {x:b.x+r.x,y:b.y+r.y}}
    Object.keys(rows).forEach(function(id){var r=rows[id],p=before.rows[id];if(p&&before.kind===kind){r.dy=p.y-r.y;return}if(p){r.dy=p.y-r.y;return}
      var i=id.indexOf('.'),t=(M.tables||[]).filter(function(x){return x.name===id.slice(0,i)})[0],c=t&&t.cols.filter(function(x){return x.name===id.slice(i+1)})[0],src=null;
      if(c&&c.fk){(before.tables||[]).forEach(function(bt){bt.cols.forEach(function(bc){if(bc.fk&&bc.fk.rel===c.fk.rel&&bc.fk.table===c.fk.table&&bc.fk.col===c.fk.col&&!rows[bt.name+'.'+bc.name])src=before.rows[bt.name+'.'+bc.name]})});src=src||before.rows[c.fk.table+'.'+c.fk.col]}
      src=src?[src]:t?Object.keys(before.rows).filter(function(k){return !rows[k]&&k.split('.')[1]===id.slice(i+1)}).map(function(k){return before.rows[k]}):[];
      src.forEach(function(q){var g=mk('div','db-kit-r db-kit-fly '+r.cls,el,r.html);fly.push({el:g,a:live(q,before),r:r});r.el.classList.add('db-kit-hide')});if(!src.length)fresh.push(r.el)});
    var T0=0,ms=o.ms||330;
    function frame(t){if(!T0)T0=t;var u=Math.min(1,(t-T0)/ms),e=1-Math.pow(1-u,3),z=clamp((u-.45)/.55,0,1);
      N.forEach(function(n){var a=from[n.name],b=n.f,c=now.N[n.name];if(a){['x','y','w','h'].forEach(function(k){c[k]=a[k]+(b[k]-a[k])*e});n.el.style.width=c.w+'px';n.el.style.height=c.h+'px';n.el.classList.add('db-kit-clip')}else n.el.style.opacity=e});
      now.H=H0+(H1-H0)*e;Object.keys(rows).forEach(function(id){var r=rows[id];if(r.dy)r.el.style.transform='translateY('+r.dy*(1-e)+'px)'});
      fresh.forEach(function(x){x.style.opacity=z});ghosts.forEach(function(g){g.style.opacity=clamp(1-u*2.6,0,1)});
      wires.forEach(function(w){if(!w.keep)w.g.style.opacity=z});
      draw();fly.forEach(function(q){var b=live(q.r,now);q.el.style.transform='translate('+f1(q.a.x+(b.x-q.a.x)*e)+'px,'+f1(q.a.y+(b.y-q.a.y)*e)+'px)'});
      if(u<1)raf=requestAnimationFrame(frame);else end()}
    function end(){N.forEach(function(n){n.el.style.width=n.el.style.height=n.el.style.opacity='';n.el.classList.remove('db-kit-clip');now.N[n.name]=n.f});now.H=H1;ghosts.forEach(function(g){g.remove()});fly.forEach(function(q){q.el.remove();q.r.el.classList.remove('db-kit-hide')});fresh.forEach(function(x){x.style.opacity=''});
      Object.keys(rows).forEach(function(id){rows[id].el.style.transform=''});wires.forEach(function(w){w.g.style.opacity=''});draw()}
    var old=before.wires||[];wires.forEach(function(w){w.keep=old.indexOf(w.id)>=0});
    frame(performance.now())}
  st.set=function(M,o){if(el.clientWidth<=0)return;build(M,o||{});cur.tables=M.tables;cur.html={};[].forEach.call(el.children,function(b){if(b.classList.contains('db-kit-b')&&!b.classList.contains('db-kit-gone')){var c=b.cloneNode(true);c.style.cssText='';c.classList.remove('db-kit-clip');[].forEach.call(c.querySelectorAll('.db-kit-hide'),function(x){x.classList.remove('db-kit-hide')});[].forEach.call(c.querySelectorAll('[style]'),function(x){x.style.opacity='';x.style.transform=''});cur.html[b.getAttribute('data-k')]=c.outerHTML}});cur.wires=st.wires};
  function wire(svg,l,kind,o){var g=sv('g',{'data-ln':kind==='e'?l.K.map(function(k){return 'r:'+k}).join(' '):l.g.cols.map(function(c){return 'fk:'+l.t+'.'+c}).join(' ')},svg),w={g:g,id:kind==='e'?l.K[0]:l.t+'>'+l.g.table+'>'+l.g.cols.join(),marks:[],geo:{}};
    st.wires=(st.wires&&st.wires.svg===svg?st.wires:Object.assign([],{svg:svg}));st.wires.push(w.id);
    if(l.any)g.style.pointerEvents='none';/* a press must reach the button under the line */
    var halo=sv('path',{'class':'db-kit-halo'},g),line=sv('path',{},g),tx=[];
    if(kind==='e'){if(l.r.name)tx.push(sv('text',{},svg));if(tx[0]){tx[0].textContent=l.r.name;tx[0].setAttribute('data-ln',g.getAttribute('data-ln'))}
      ['a','b'].forEach(function(s){marksOf(l.r,s,l.e).forEach(function(m){m.s=s;m.g=sv('g',{'class':'db-kit-mk'+(o.pop&&m.e===o.pop?' db-kit-pop':''),'data-ln':l.K.map(function(k){return 'm:'+k+'.'+s}).join(' ')},svg);if(m.e)m.g.style.pointerEvents='none';
        m.h=sv('path',{'class':'db-kit-halo'},m.g);m.p=m.d.map(function(q){return {el:sv('path',q[1]?{'class':'db-kit-fill'}:{},m.g),f:q[0]}});w.marks.push(m)})});
      w.draw=function(R,G){var q=geoE(l,R[l.a],R[l.b],G);w.geo=q;halo.setAttribute('d',q.d);line.setAttribute('d',q.d);w.marks.forEach(function(m){var e=q[m.s],t0=m.c<=11?0:m.c-10;m.h.setAttribute('d','M'+at(e,t0,0)+'L'+at(e,m.c+10,0));m.p.forEach(function(p){p.el.setAttribute('d',p.f(q[m.s]))})});
        if(tx[0]){tx[0].setAttribute('x',f1(q.t.x));tx[0].setAttribute('y',f1(q.t.y));tx[0].setAttribute('text-anchor',q.t.a)}}}
    else{var foot0=sv('path',{},g),head=sv('path',{'class':'db-kit-head'},g);l.lines.forEach(function(s){var t=sv('text',{'class':'db-kit-act'},g);t.textContent=s;tx.push(t)});
      w.draw=function(R,G){var A=R[l.a],q=geoT(l,A,R[l.b],G),ys=l.ys.map(function(y){return A.y+y});halo.setAttribute('d',q.d);line.setAttribute('d',q.d);
        foot0.setAttribute('d','M'+f1(q.x+q.s*1.5)+' '+f1(Math.min.apply(0,ys)-7)+'V'+f1(Math.max.apply(0,ys)+7));head.setAttribute('d','M'+f1(q.hx)+' '+f1(q.hy)+'l'+(-10*q.hs)+' -5.5v11Z');
        tx.forEach(function(t,i){t.setAttribute('text-anchor',q.t.a);t.setAttribute('x',f1(q.t.x));t.setAttribute('y',f1(q.t.a==='middle'?q.t.y+(i?20:-9):q.t.y+(i-(tx.length-1)/2)*18))})}}
    return w}
  return st}

/* ================= SQL ================= */
var KW=/\b(CREATE|TABLE|PRIMARY|FOREIGN|KEY|NOT|NULL|UNIQUE|REFERENCES|ON|DELETE|UPDATE|CASCADE|RESTRICT|SET|DEFAULT|ALTER|ADD|DROP|COLUMN|CONSTRAINT|SELECT|DISTINCT|FROM|WHERE|AND|OR|IN|IS|LIKE|BETWEEN|AS|JOIN|LEFT|RIGHT|FULL|INNER|OUTER|CROSS|GROUP|BY|ORDER|HAVING|LIMIT|INSERT|INTO|VALUES|CHECK|INDEX|EXPLAIN|START|BEGIN|TRANSACTION|COMMIT|ROLLBACK|SAVEPOINT|RELEASE|TO|ISOLATION|LEVEL|READ|COMMITTED|UNCOMMITTED|REPEATABLE|SERIALIZABLE|SESSION|GLOBAL|LOCK|UNLOCK|TABLES|SHARE|FOR|ENGINE|TABLESPACE|USING|HASH|PARTITION|RANGE|LIST|PARTITIONS|LESS|THAN|SHOW|WITH|VIEW|AUTO_INCREMENT|ASC|DESC|EXISTS|UNION|ALL)\b/g,
 TY=/\b(CHAR|VARCHAR|INT|INTEGER|TINYINT|SMALLINT|MEDIUMINT|BIGINT|UNSIGNED|DATE|TIME|DATETIME|TIMESTAMP|DECIMAL|FLOAT|DOUBLE|TEXT|BLOB)\b(\(\d+(,\s*\d+)?\))?/g,NOCOL=/^(PRIMARY|FOREIGN|UNIQUE|REFERENCES|ON|CREATE|ALTER|DROP|CONSTRAINT|SELECT|FROM|WHERE|ADD|\))$/i;
function occurrences(s,h){var out=[],i=-1;while((i=s.indexOf(h,i+1))>=0){var a=s.charAt(i-1),z=s.charAt(i+h.length);if(/[A-Z]/.test(a)&&/^[A-Z]/.test(h))continue;if(/[a-z]$/.test(h)&&/[a-z]/.test(z))continue;out.push([i,i+h.length])}return out}
function sqlHTML(text,o){o=o||{};var hits=[].concat(o.hit==null?[]:o.hit),table='',fk='',ln=0,old=o.old?bodies(o.old):null;
  return String(text).replace(/\s+$/,'').split(/\n\s*\n/).map(function(st){return '<pre>'+st.split('\n').map(function(s){ln++;var m,keys=[],c=[],i,mark=[];
    if(m=/^\s*(?:CREATE|ALTER) TABLE (\w+)/i.exec(s)){table=m[1];keys.push('t:'+table);fk=''}
    else if(m=/FOREIGN KEY\s*\(([^)]*)\)/i.exec(s)){fk=m[1].split(',').map(function(x){return 'fk:'+table+'.'+x.trim()}).join(' ');keys.push(fk)}
    else if(fk&&/^\s*(REFERENCES|ON)\b/i.test(s))keys.push(fk);
    else if((m=/^\s+(?:ADD\s+(?:COLUMN\s+)?)?(\w+)\s+\w/i.exec(s))&&!NOCOL.test(m[1])&&table)keys.push('c:'+table+'.'+m[1]);
    else if(m=/(PRIMARY KEY|UNIQUE)\s*\(([^)]*)\)/i.exec(s))keys=m[2].split(',').map(function(x){return 'c:'+table+'.'+x.trim()});
    for(i=0;i<s.length;i++){c.push('');mark.push(0)}function paint(re,k){re.lastIndex=0;var q;while(q=re.exec(s))for(var j=q.index;j<q.index+q[0].length;j++)if(!c[j])c[j]=k}
    paint(/--.*$/g,'c');paint(/__\w__/g,'g');paint(/'[^']*'/g,'y');paint(TY,'y');paint(KW,'k');
    hits.forEach(function(h){if(h===ln)mark=mark.map(function(_,j){return j>=s.search(/\S/)?1:0});else if(typeof h==='string')occurrences(s,h).forEach(function(q){for(var j=q[0];j<q[1];j++)mark[j]=1})});
    if(old){var b=old[table],k=s.trim().replace(/,$/,'');if(k!==');'){if(!b||!b.all[k]){var f=k.split(' ')[0],p=b&&keys[0]&&keys[0][0]==='c'&&b.by[f],from=s.search(/\S/);if(p){var words=p.split(' ');from=-1;s.replace(/\S+/g,function(w0,j){if(words.indexOf(w0.replace(/,$/,''))<0&&from<0)from=j})}if(from>=0)for(var j=from;j<s.length;j++)if(!(j===s.length-1&&s[j]===','))mark[j]=1}}}
    var h='',j=0;while(j<s.length){var e=j;while(e<s.length&&c[e]===c[j]&&mark[e]===mark[j])e++;var t=esc(s.slice(j,e));if(c[j]==='g')t='<span class="g">'+esc(s.slice(j,e).replace(/_/g,''))+'</span>';else if(c[j])t='<span class="'+c[j]+'">'+t+'</span>';h+=mark[j]?'<mark>'+t+'</mark>':t;j=e}
    return '<span class="db-kit-l"'+(keys.length?' data-ln="'+esc(keys.join(' '))+'"':'')+'>'+(h||' ')+'</span>'}).join('')+'</pre>'}).join('')}
function bodies(t){var M={},n='';t.split('\n').forEach(function(s){var m=/^CREATE TABLE (\w+)/.exec(s);if(m){n=m[1];M[n]={all:{},by:{}}}var k=s.trim().replace(/,$/,'');if(M[n]){M[n].all[k]=1;M[n].by[k.split(' ')[0]]=k}});return M}
function sqlFit(el,W){var ps=[].slice.call(el.children),n=ps.map(function(p){return Math.max.apply(0,[].map.call(p.children,function(l){return l.textContent.length}))}),one=tw('0','400 100px '+ff(el,'--fk-f-mono'))/100;
  el.className='db-kit-sql';el.style.fontSize='';el._nat=Math.ceil(Math.max.apply(0,n)*one*14+4);if(ps.length<2)return;
  [14,13.5,13].some(function(f){var w=n.map(function(x){return x*one*f+3}),a=0,b=0;if(ps.length===3&&w[0]+w[1]+w[2]+54<=W-32)el.classList.add('db-kit-3');else{var odd=ps.length%2;/* a last table alone in its row gets the whole row, so its lines need not wrap */w.forEach(function(x,i){if(odd&&i===w.length-1)return;if(i%2)b=Math.max(b,x);else a=Math.max(a,x)});/* side by side only when no line has to break: a foreign key cut into five pieces is harder to read than a longer figure */if(a+b+26>W-32||(odd&&w[w.length-1]>W-32))return false;el.classList.add('db-kit-2')}el.style.fontSize=f+'px';return true})}

/* ================= data tables ================= */
function cellMarks(t){var M={};function put(list,c){(list||[]).forEach(function(q){var r=q[0],k=typeof q[1]==='string'?t.cols.indexOf(q[1]):q[1];if(k==null)t.cols.forEach(function(_,j){M[r+','+j]=c});else M[r+','+k]=c})}put(t.hit,'hit');put(t.bad,'bad');return M}
function edges(M,k){var p=k.split(',').map(Number),c=M[k];function n(r,q){return M[r+','+q]===c?0:1}return '--t:'+n(p[0]-1,p[1])+';--b:'+n(p[0]+1,p[1])+';--l:'+n(p[0],p[1]-1)+';--r:'+n(p[0],p[1]+1)}
function cellHTML(v){return X.isNull(v)?'<span class="db-kit-null">NULL</span>':'<span>'+esc(v)+'</span>'}
/* t: {name, cols, pk, rows, hit, bad, off, cut, fresh, right:[col], old:{'r,c':was}}; k: key test hooks */
function tableHTML(t,k){var M=cellMarks(t),pk=t.pk||[],num=t.right||[],cols=t.cols;if(k)k.marks.forEach(function(q){M[q]='tw'});
  return '<table><thead><tr>'+(k?'<th aria-label="Row number"></th>':'')+cols.map(function(c,j){var cov=k&&k.vis.indexOf(c)<0,p=pk.indexOf(c)>=0;
      return '<th scope="col" class="'+(p?'db-kit-pk':'')+(num.indexOf(c)>=0?' db-kit-num':'')+(cov?' db-kit-cov':'')+'" data-ln="c:'+esc((t.name||'').replace(/\s/g,'')+'.'+c.replace(/\s/g,''))+'">'+(k?'<button type="button" data-c="'+esc(c)+'" aria-label="'+esc(c)+(cov?', covered. Press to show it.':', shown. Press to cover it.')+'">'+(p?'<i></i>':'')+'<span>'+hump(c)+'</span>'+(cov?'<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M2 8c3.6 4.4 10.4 4.4 14 0M4.2 10.2l-1.3 2M9 11.4v2.4M13.8 10.2l1.3 2"/></svg>':'<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M1.500 9C5.200 4 12.800 4 16.500 9 12.800 14 5.200 14 1.500 9Z"/><circle cx="9" cy="9" r="2.300"/></svg>')+'</button>':hump(c))+'</th>'}).join('')+'</tr></thead><tbody>'+
    t.rows.map(function(r,i){var c=['off','cut','fresh'].filter(function(x){return (t[x]||[]).indexOf(i)>=0}).map(function(x){return 'db-kit-'+(x==='fresh'?'new':x)}).join(' ');
      return '<tr'+(c?' class="'+c+'"':'')+' data-ln="r:'+esc((t.name||'').replace(/\s/g,'')+'.'+i)+'">'+(k?'<td class="db-kit-rn">'+(i+1)+'</td>':'')+cols.map(function(cn,j){var v=r[j],m=M[i+','+j],cov=k&&k.vis.indexOf(cn)<0,was=t.old&&t.old[i+','+j];
        return '<td class="'+[m?'db-kit-'+m:'',pk.indexOf(cn)>=0?'db-kit-pk':'',num.indexOf(cn)>=0?'db-kit-num':'',cov?'db-kit-cov':'',String(v).length>26&&/\s/.test(v)?'db-kit-txt':''].filter(Boolean).join(' ')+'"'+(m?' style="'+edges(M,i+','+j)+'"':'')+(cov?' aria-label="covered"':'')+' data-ln="c:'+esc((t.name||'').replace(/\s/g,'')+'.'+cn.replace(/\s/g,''))+'">'+(was!=null?'<span class="db-kit-old">'+esc(was)+'</span>':'')+cellHTML(v)+'</td>'}).join('')+'</tr>'}).join('')+'</tbody></table>'}
function dHTML(t,k){return '<div class="db-kit-d'+(k?' db-kit-kt':'')+'">'+(t.name&&t.title!==false?'<p data-ln="t:'+esc(t.name.replace(/\s/g,''))+'">'+esc(t.name)+'</p>':'')+'<div>'+tableHTML(t,k)+'</div></div>'}
var TO='<svg class="db-kit-to" viewBox="0 0 34 20" aria-hidden="true"><path d="M1 8h20V2l12 8-12 8v-6H1Z"/></svg>';
function rowsHTML(ts,o){return ts.map(function(t,i){return dHTML(t)+(o&&o.flow===i+1?TO:'')}).join('')}
function over(d){var b=d.querySelector(':scope>div');return b.firstChild.getBoundingClientRect().width>b.getBoundingClientRect().width+.3}
/* narrow: heads break between words, then smaller gaps, and only then the table scrolls, faded at the edge that hides columns */
function rowsFit(el){var ds=[].slice.call(el.querySelectorAll(':scope>.db-kit-d'));function set(c,on){ds.forEach(function(d){d.classList.toggle(c,on)})}
  el.classList.remove('db-kit-tight');set('db-kit-wrap',false);set('db-kit-xs',false);set('db-kit-xxs',false);set('db-kit-scr',false);function bad(){return el.scrollWidth>el.clientWidth+1||ds.some(over)}
  el._nat=ds.reduce(function(a,d){return a+d.querySelector('table').offsetWidth},0)+26*(ds.length-1);
  if(ds.length>1&&ds[ds.length-1].offsetTop>ds[0].offsetTop+4){el.classList.add('db-kit-tight');if(bad()){set('db-kit-wrap',true);if(bad()){el.classList.remove('db-kit-tight');set('db-kit-wrap',false)}}}
  ds.forEach(function(d){if(!over(d))return;d.classList.add('db-kit-wrap');if(!over(d))return;d.classList.add('db-kit-xs');if(!over(d))return;d.classList.add('db-kit-xxs');if(!over(d))return;d.classList.add('db-kit-scr');var b=d.querySelector(':scope>div');b.tabIndex=0;b.setAttribute('role','region');b.setAttribute('aria-label','Table, scrolls sideways');
    function cue(){d.classList.toggle('db-kit-end',b.scrollLeft+b.clientWidth>=b.scrollWidth-2)}b.onscroll=cue;cue()})}

/* ================= a scene: any mix of diagram, sentence, tables, data and SQL that belongs together ================= */
var DOWN='<svg viewBox="0 0 18 30" aria-hidden="true"><path d="M6 0h6v18h6L9 30 0 18h6Z"/></svg>';
function asTables(f){if(Array.isArray(f.tables))return X.norm(f.tables);if(f.tables&&f.tables.tables)return X.norm(f.tables.tables);return f.er||f.tables?X.implement(f.er&&f.tables!==true&&f.tables&&f.tables.entities?f.tables:f.er).tables:[]}
function scene(body){var P={},sc={P:P,W:0},last=null,lastO=null;
  function pane(k,cls){if(!P[k]){P[k]=mk('div','db-kit-pane '+(cls||''),body)}return P[k]}
  ['one','say','two','rows','sql'].forEach(function(k){pane(k)});P.say.className='db-kit-say';P.say.setAttribute('aria-live','polite');P.rows.className='db-kit-pane';
  var s1=stage(P.one),s2=stage(P.two);sc.s1=s1;sc.s2=s2;
  sc.set=function(f,o){o=o||{};last=f;lastO=Object.assign({},o,{anim:false,pop:null});var solo=!f.er||!f.tables;
    P.one.style.display=f.er||f.tables?'':'none';P.two.style.display=f.er&&f.tables?'':'none';
    if(f.er)s1.set({kind:'e',er:f.er,edit:f.edit},{anim:o.anim,pop:o.pop,lit:f.lit,press:f.press});else if(f.tables)s1.set({kind:'t',tables:f.tables,actions:f.actions},{anim:o.anim,lit:f.lit,chg:o.chg});
    if(f.er&&f.tables)s2.set({kind:'t',tables:f.tables,actions:f.actions,level:f.level},{anim:o.anim,lit:f.lit,chg:o.chg});
    var show=f.er&&f.tables;P.say.style.display=show?'':'none';if(show&&(P.say._t!==f.say||!P.say.firstChild)){P.say._t=f.say;P.say.className='db-kit-say'+(f.say?'':' db-kit-plain')+(f.idle?' db-kit-idle':'');P.say.innerHTML=DOWN+(f.say?'<p'+(o.anim?' class="db-kit-new"':'')+'>'+f.say+'</p>':'')}
    P.rows.style.display=f.rows?'':'none';if(f.rows){P.rows.innerHTML='<div class="db-kit-rows">'+rowsHTML(f.rows.tables||f.rows,f.rows)+'</div>'+(f.rows.say?'<div class="db-kit-line">'+f.rows.say+'</div>':'');rowsFit(P.rows.firstChild)}
    P.sql.style.display=f.sql?'':'none';if(f.sql){P.sql.innerHTML='<div class="db-kit-sql">'+sqlHTML(f.sql,{hit:f.hit,old:o.old})+'</div>';sqlFit(P.sql.firstChild,body.clientWidth)}};
  sc.again=function(){if(last)sc.set(last,lastO)};return sc}
/* a frame or option object -> what a scene draws */
function frameOf(f){var o={er:f.er,lit:f.lit,actions:f.actions,hit:f.hit};
  if(f.kind==='rows'||f.rows)o.rows=f.rows?(Array.isArray(f.rows)?{tables:f.rows}:f.rows):{tables:f.tables,say:f.say};
  else if(Array.isArray(f.tables)&&f.tables.length&&f.tables[0].rows)o.rows={tables:f.tables};
  else if(f.tables)o.tables=asTables(f);
  if(f.kind==='tables'){o.tables=asTables(f);o.er=null}
  if(f.sql||f.kind==='sql'||f.text){var q=f.sql;o.sql=f.text||(typeof q==='string'?q:q&&q.text)||X.sql(asTables(f),{actions:f.actions,only:f.only||q&&q.only});if(q&&q.hit)o.hit=q.hit;if(f.kind==='sql'){o.er=null;o.tables=null}}
  return o}
/* the tallest of several pictures at this width, so nothing below them moves */
function tallest(body,frames,extra){var t=mk('div','',body);t.style.cssText='position:absolute;visibility:hidden;left:0;right:0;top:0;pointer-events:none';t.setAttribute('aria-hidden','true');body.style.position='relative';var s=scene(t),m=0;frames.forEach(function(f){s.set(f);m=Math.max(m,t.offsetHeight)});t.remove();return m}
function tabs(host,labels,cb){var b=mk('div','db-kit-tabs',host),B=labels.map(function(l,i){var x=mk('button','',b,'<span>'+esc(l)+'</span>');x.type='button';x.onclick=function(){set(i);cb(i)};return x});function set(i){B.forEach(function(x,j){x.setAttribute('aria-pressed',String(i===j))})}set(0);return set}

/* ================= figures ================= */
var F={};
function simple(o,f){return function(host){var R=figure0(host,o),s=scene(R.body);watch(R.body,function(){s.set(f)});return {fig:R.fig,scene:s,nat:function(){return f.sql?s.P.sql.firstChild._nat:s.s1.nat},lone:f.sql?true:(f.er?f.er.entities.length:f.tables.length)===1}}}
F.er=function(host,o){if(!o.read)return simple(o,frameOf({er:o.er,lit:o.lit}))(host);
  var R=figure0(host,o),s=scene(R.body),line=mk('div','db-kit-line',R.fig),r=o.er.rels[0],from=typeof o.read==='string'?o.read:r.bm==='many'||r.am!=='many'?r.b:r.a;line.setAttribute('aria-live','polite');line.style.textAlign='center';
  function show(n,quiet){from=n;var far=r.a===n?'b':'a';[].forEach.call(s.s1.el.querySelectorAll('.db-kit-b'),function(b){b.classList.toggle('db-kit-here',b.getAttribute('data-k')===n)});
    [].forEach.call(s.s1.el.querySelectorAll('.db-kit-mk'),function(g){g.classList.toggle('db-kit-lit',g.getAttribute('data-ln').split(' ').indexOf('m:'+X.relKey(r)+'.'+far)>=0)});
    if(line._n!==n){line._n=n;line.innerHTML='<p style="max-width:none"'+(quiet?'':' class="db-kit-new"')+'>Standing at '+esc(n)+' and looking across: <b>'+esc(X.reads(o.er,n).replace(/^Each/,'each'))+'</b></p>'}}
  watch(R.body,function(){s.set({er:o.er});[].forEach.call(s.s1.el.querySelectorAll('.db-kit-b'),function(b){var n=b.getAttribute('data-k');b.classList.add('db-kit-rd');b.tabIndex=0;b.setAttribute('role','button');b.setAttribute('aria-label','Stand at '+n);
    b.onclick=b.onfocus=function(){show(n)};b.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();show(n)}}});show(from,true)});
  return {fig:R.fig,scene:s}};
F.tables=function(host,o){return simple(o,frameOf(Object.assign({},o,{kind:'tables',sql:null})))(host)};
F.sql=function(host,o){if(typeof o==='string')o={text:o};return simple(o,frameOf(Object.assign({},o,{kind:'sql'})))(host)};
F.rows=function(host,o){var R=figure0(host,o),V=o.vary||[o],bar=V.length>1?mk('div','',R.body):null,box=mk('div','',R.body),cur=0;
  var set=bar&&tabs(bar,V.map(function(v){return v.label}),function(i){cur=i;draw(true)});box.setAttribute('aria-live',bar?'polite':'off');
  function put(i,el,anim){var v=V[i];el.innerHTML='<div class="db-kit-rows'+(anim?' db-kit-new':'')+'">'+rowsHTML(v.tables,Object.assign({flow:o.flow},v))+'</div>'+(v.say?'<div class="db-kit-line'+(anim?' db-kit-new':'')+'"><p>'+v.say+'</p></div>':'');rowsFit(el.firstChild)}
  function draw(anim){put(cur,box,anim&&!calm())}
  watch(R.body,function(){box.style.minHeight='';if(bar){var m=0;V.forEach(function(_,i){put(i,box);m=Math.max(m,box.offsetHeight)});box.style.minHeight=m+'px'}draw()});
  return {fig:R.fig,nat:function(){return box.firstChild._nat}}};
F.bridge=function(host,o){var R=figure0(host,o),bar=o.vary?mk('div','',R.body):null,s=scene(mk('div','',R.body)),show=o.show||['tables'],er=X.clone(o.vary&&!o.er?o.vary[0].er:o.er),edit=o.edit||[],say='',said=false,old=null;
  edit.forEach(function(k){X.findRel(er,k)});
  function T(){return X.implement(er).tables}
  function draw(x){x=x||{};var t=T(),c={anim:x.anim,pop:x.pop,chg:x.chg,old:x.old};s.set({er:er,edit:edit,press:press,level:o.level,actions:o.actions,tables:show.indexOf('tables')>=0?t:null,sql:show.indexOf('sql')>=0?X.sql(t,{actions:o.actions}):null,lit:x.anim?null:o.lit,say:said?esc(say):edit.length?'Press a ringed mark to change it.':o.say||'',idle:!said&&edit.length},c)}
  function press(k){var b=er,t0=T();er=X.toggle(er,k);var q=X.findRel(er,k),v=q.kind==='m'?q.rel[q.field]:q.rel[q.field]?'required':'optional';say=(o.why||{})[k+'='+v]||X.explain(b,er,k);said=true;old={chg:X.diff(t0,T()),old:X.sql(t0,{actions:o.actions})};draw(Object.assign({anim:true,pop:k},old))}
  if(bar)tabs(bar,o.vary.map(function(v){return v.label}),function(i){var t0=T();er=X.clone(o.vary[i].er);said=!!o.vary[i].say;say=o.vary[i].say||'';draw({anim:true,chg:X.diff(t0,T()),old:X.sql(t0,{actions:o.actions})})});
  watch(R.body,function(){draw(old||{})});
  return {fig:R.fig,press:press,er:function(){return er},scene:s}};
F.steps=function(host,o){var R=figure0(host,o),FR=o.frames.map(function(f){return frameOf(f)}),n=FR.length,cur=n-1,_0=FR.forEach(function(f,i){f._i=i}),box=mk('div','',R.body),s=scene(box),line=mk('div','db-kit-line',R.body),nav=mk('div','db-kit-nav',R.body),m=0;
  line.setAttribute('aria-live','polite');var back=mk('button','db-kit-btn',nav,'Back'),next=mk('button','db-kit-btn',nav,'Next'),of=mk('span','',nav);back.type=next.type='button';
  function go(i,anim){var was=FR[cur];cur=i;var f=FR[i];s.set(f,{anim:anim,chg:anim&&i>was._i&&was.tables&&f.tables?X.diff(was.tables,f.tables):null});line.innerHTML='<p'+(anim?' class="db-kit-new"':'')+'>'+(o.frames[i].t||'')+'</p>';
    back.disabled=i===0;next.textContent=i===n-1&&n>2?'From the start':'Next';next.disabled=i===n-1&&n<3;of.textContent=(i+1)+' of '+n}
  back.onclick=function(){if(cur)go(cur-1,true)};next.onclick=function(){go(cur===n-1?0:cur+1,true)};
  nav.onkeydown=function(e){if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;e.stopPropagation();e.preventDefault();var i=clamp(cur+(e.key==='ArrowLeft'?-1:1),0,n-1);if(i!==cur)go(i,true)};
  watch(R.body,function(){m=tallest(R.body,FR);box.style.minHeight=m+'px';line.style.minHeight='';var h=0;o.frames.forEach(function(f){line.innerHTML='<p>'+(f.t||'')+'</p>';h=Math.max(h,line.offsetHeight)});line.style.minHeight=h+'px';go(cur)});
  return {fig:R.fig,go:function(i){go(i,true)},scene:s}};
F.keytest=function(host,o){var R=figure0(host,o),box=mk('div','db-kit-rows',R.body),line=mk('div','db-kit-line',R.body),vis=(o.keep||o.cols).slice();line.setAttribute('aria-live','polite');line.style.minHeight='2.9em';
  function draw(anim){var f=D.activeElement&&box.contains(D.activeElement)?D.activeElement.getAttribute('data-c'):null;vis=o.cols.filter(function(c){return vis.indexOf(c)>=0});var g=X.twins(o.cols,o.rows,vis),mk1=[];g.forEach(function(r){r.forEach(function(i){vis.forEach(function(c){mk1.push(i+','+o.cols.indexOf(c))})})});
    box.innerHTML=dHTML(o,{vis:vis,marks:mk1});rowsFit(box);[].forEach.call(box.querySelectorAll('th button'),function(b){b.onclick=function(){var c=b.getAttribute('data-c'),i=vis.indexOf(c);if(i<0)vis.push(c);else vis.splice(i,1);draw(true)};if(f&&b.getAttribute('data-c')===f)b.focus({preventScroll:true})});
    var nm=vis.length>1?'('+vis.join(', ')+')':vis[0],nul=-1;o.rows.forEach(function(r,i){if(nul<0&&vis.some(function(c){return X.isNull(r[o.cols.indexOf(c)])}))nul=i});
    var t=!vis.length?'Every column is covered, so nothing tells the rows apart.':g.length?'Rows '+g.map(function(r){return X.list(r.map(function(i){return i+1}))}).join(', and rows ')+' look the same, so '+nm+' cannot be a key.':
      nul>=0?'Row '+(nul+1)+' has a NULL here, so '+nm+' cannot be the primary key.':'No two of these rows look the same, so nothing in these rows rules out '+nm+' as a key.';
    line.innerHTML='<p'+(anim?' class="db-kit-new"':'')+'>'+esc(t)+'</p>'}
  watch(R.body,function(){draw()});return {fig:R.fig,nat:function(){return box._nat}}};
F.actions=function(host,o){var R=figure0(host,o),box=mk('div','db-kit-ac',R.body),line=mk('div','db-kit-line db-kit-res',R.body),bar=mk('div','db-kit-try',R.body),tm=0,ru=o.rules||{},fc=o.child.fk||o.parent.pk[0],now=null;line.setAttribute('aria-live','polite');
  var res=o.tries.map(function(t){return X.act({parent:o.parent,child:o.child,'try':t,rules:ru})}),pk=[ru.pkUpdate||'restrict',ru.pkDelete||'restrict'],cap=(pk[0]===pk[1]?['PK '+pk[0]]:['PK update: '+pk[0],'PK delete: '+pk[1]]).concat('FK restrict');
  function tb(t,r){var old={};(r&&r.hit||[]).forEach(function(q){var a=t.rows[q[0]],was=a&&a[q[1]];if(a&&String(was)!==String(r.rows[q[0]][q[1]]))old[q]=was});var n=t.rows.length;return dHTML(Object.assign({},t,r?{rows:r.rows,hit:r.hit,bad:r.bad,cut:r.off.concat(r.refused!=null&&r.refused>=n?[]:[]),old:old,fresh:r.rows.length>n?[n]:[]}:{}))}
  function put(p,c,col){box.className='db-kit-ac'+(col?' db-kit-col':'');box.innerHTML=tb(o.parent,p)+'<div class="db-kit-mid" data-ln="fk:'+esc(o.child.name+'.'+fc)+'">'+(col?'<svg viewBox="0 0 14 40" aria-hidden="true"><path d="M7 39V8M1 39h12"/><path class="db-kit-head" d="M7 1l5 9H2Z"/></svg>':'<svg viewBox="0 0 118 14" aria-hidden="true"><path d="M12 7H110M110 1v12"/><path class="db-kit-head" d="M5 7l9-5v10Z"/></svg>')+'<span>'+cap.join(col?', ':'<br>')+'</span></div>'+tb(o.child,c)}
  var col=false,B=o.tries.map(function(t,i){var b=mk('button','db-kit-btn',bar,esc(t.label));b.type='button';b.onclick=function(){run(i)};return b}),undo=mk('button','db-kit-btn',bar,'Undo');undo.type='button';undo.onclick=function(){run(-1)};
  function say(t,no,anim){line.className='db-kit-line db-kit-res'+(no?' db-kit-no':'');line.innerHTML='<p'+(anim?' class="db-kit-new"':'')+'>'+esc(t)+'</p>'}
  function run(i){clearTimeout(tm);now=i<0?null:i;B.forEach(function(b,j){b.classList.toggle('db-kit-cur',j===i)});undo.disabled=i<0;
    if(i<0){put(null,null,col);say(o.say||'Every task points at a project that exists.'.replace('task',X.human(o.child.name)).replace('project',X.human(o.parent.name)));return}
    var r=res[i],pf=/^pk/.test(o.tries[i].op);if(calm()||!r.ok){put(r.parent,r.child,col);say(r.say,!r.ok,true);return}
    if(pf)put(r.parent,null,col);else put(null,r.child,col);say(r.say,false,true);tm=setTimeout(function(){put(r.parent,r.child,col)},320)}
  watch(R.body,function(W){col=false;box.style.minHeight='';var m=0,all=[null].concat(res);function fits(){return box.scrollWidth<=box.clientWidth+1&&[].every.call(box.querySelectorAll('.db-kit-d'),function(d){return !over(d)})}
    all.forEach(function(r){put(r&&r.parent,r&&r.child,false);if(!fits())col=true});all.forEach(function(r){put(r&&r.parent,r&&r.child,col);m=Math.max(m,box.offsetHeight)});box.style.minHeight=m+'px';var i=now;if(i==null)run(-1);else{put(res[i].parent,res[i].child,col)}});
  return {fig:R.fig,run:run}};
F.stack=function(host,list){css();var h=typeof host==='string'?D.getElementById(host):host,p=h.closest&&h.closest('.panel');if(p)p.classList.add('fk-bare');h.innerHTML='';var w=mk('div','db-kit-stack',h);
  var kids=list.map(function(o){var c=mk('div','',w),q=Object.assign({},o);delete q.kind;return {el:c,o:o,f:kind(o.kind)(c,q)}});
  watch(w,function(W){w.classList.remove('db-kit-side');kids.forEach(function(k){k.el.style.width=''});if(kids.length!==2||!kids.some(function(k){return k.f.lone})||!kids.every(function(k){return k.f.nat}))return;
    var n=kids.map(function(k){return k.f.nat()+2});if(n[0]+n[1]+34>W)return;w.classList.add('db-kit-side');kids.forEach(function(k,i){k.el.style.width=n[i]+'px'})});return {figs:kids.map(function(k){return k.f})}};
function kind(k){if(!k||!F[k])fail('no figure kind "'+k+'" (er, tables, rows, sql, bridge, steps, keytest, actions, stack)');return F[k]}
/* one entry for a question's fig:{sys:'db-kit',kind:'er',...} */
F.figure=function(host,o){var q=Object.assign({},o),k=o.kind||(o.frames?'steps':o.stack?'stack':o.edit?'bridge':o.er?'er':o.text?'sql':o.tables&&o.tables[0]&&o.tables[0].rows?'rows':'tables');delete q.kind;return k==='stack'?F.stack(host,o.stack||o.list):kind(k)(host,q)};
F.sqlHTML=sqlHTML;F.rowsHTML=rowsHTML;F.layout=layout;
/* for other systems of this course that draw the same tables (db-nf) */
F.kit={figure0:figure0,sqlHTML:sqlHTML,watch:watch,tabs:tabs,dHTML:dHTML,rowsHTML:rowsHTML,rowsFit:rowsFit,mk:mk,sv:sv,esc:esc,hump:hump,calm:calm,TO:TO};
return F})();
