/* db-tx engine: schedules, locks, isolation, recovery log and SQL transaction statements of chapter 9. Pure, runs in node.
   Nothing here knows an answer in advance: every value and verdict comes from running the operations. */
var TXE=(function(){
var X={};
function fail(m){throw new Error('db-tx: '+m)}
function copy(o){return JSON.parse(JSON.stringify(o))}
function uniq(a){return a.filter(function(x,i){return a.indexOf(x)===i})}
function num(t){return +String(t).replace(/\D/g,'')||0}

/* ---------- operations ---------- */
var LONE={save:'save','flush logs':'flogs','flush tables':'ftables',crash:'crash'},LSAY={save:'save main memory',flogs:'FLUSH LOGS',ftables:'FLUSH TABLES',crash:'system failure'};
function value(s){s=String(s).trim();return s!==''&&!isNaN(s)?+s:s}
function parse1(s,i){var cut=String(s).split('|'),a=cut[0].trim(),say=cut[1]?cut[1].trim():'',m,o={n:i,raw:s};
  if(LONE[a])return Object.assign(o,{t:'',k:LONE[a],say:say||LSAY[LONE[a]]});
  if(!(m=/^(\w+)\s*:\s*(.+)$/.exec(a)))fail('operation "'+s+'" needs a transaction name, like "T1: read X"');
  o.t=m[1];a=m[2].trim();o.say=say||a.replace(/\*/g,'×');
  if(/^(commit|rollback)$/.test(a)){o.k=a;return o}
  if(m=/^read (\w+)(?: (\w+))?$/.exec(a)){o.k='read';o.x=m[1];if(m[2])o.row=m[2];return o}
  if(m=/^write (\w+)(?:\s*=\s*(.+))?$/.exec(a)){o.k='write';o.x=m[1];if(m[2]!=null)o.v=value(m[2]);return o}
  if(m=/^(insert|delete) (\w+) (\w+)$/.exec(a)){o.k=m[1];o.x=m[2];o.row=m[3];return o}
  if(m=/^(\w+)\s*=\s*(.+)$/.exec(a)){o.k='calc';o.x=m[1];o.e=m[2];return o}
  fail('cannot read the operation "'+s+'"')}
function parse(ops){return ops.map(parse1)}
X.parse=parse;
X.lanes=function(ops){return uniq(parse(ops).map(function(o){return o.t}).filter(Boolean)).sort(function(a,b){return num(a)-num(b)||(a<b?-1:1)})};
function wr(o){return o.k==='write'||o.k==='insert'||o.k==='delete'}
X.isWrite=wr;
/* arithmetic with + - * / and brackets, no eval */
function calc(e,get){var T=String(e).match(/\d+(?:\.\d+)?|\w+|[-+*\/()]/g)||[],i=0;
  function atom(){var t=T[i++];if(t==='('){var v=sum();if(T[i++]!==')')fail('bracket missing in '+e);return v}if(t==='-')return -atom();if(t==null||/^[-+*\/)]$/.test(t))fail('cannot work out '+e);return /^\d/.test(t)?+t:get(t)}
  function prod(){var v=atom();while(T[i]==='*'||T[i]==='/'){var o=T[i++],w=atom();v=o==='*'?v*w:v/w}return v}
  function sum(){var v=prod();while(T[i]==='+'||T[i]==='-'){var o=T[i++],w=prod();v=o==='+'?v+w:v-w}return v}
  var r=sum();if(i<T.length)fail('cannot work out '+e);return typeof r==='number'?Math.round(r*1e6)/1e6:r}
X.calc=calc;
X.show=function(v){return Array.isArray(v)?v.length+(v.length===1?' row':' rows'):v==null?'':String(v)};

/* ---------- one database, many transactions ---------- */
function Sim(init){this.db=copy(init||{});this.loc={};this.undo={};this.end={};this.last={};this.from=[]}
Sim.prototype={
  open:function(t){if(!this.loc[t]){this.loc[t]={};this.undo[t]=[]}},
  dirtyBy:function(x,t){var w=this.last[x];return w&&w.t!==t&&!this.end[w.t]?w:null},
  /* runs one operation and says what happened */
  go:function(o){var s=this,t=o.t,L,r={},v,w;if(!t)return r;s.open(t);L=s.loc[t];if(s.end[t])fail(t+' has ended, but "'+o.raw+'" follows');
    if(o.x&&o.k!=='calc'&&!(o.x in s.db))fail('init has no '+o.x);
    if(o.k==='read'){v=s.db[o.x];w=s.dirtyBy(o.x,t);r.from=w?w.t:null;if(w)s.from.push({w:w.n,r:o.n,from:w.t,to:t,x:o.x,k:'read'});
      if(Array.isArray(v)){if(!o.row)fail('"'+o.raw+'" needs the kind of row');v=v.filter(function(z){return z===o.row}).length;L[o.row]=v}else L[o.x]=v;r.got=v}
    else if(o.k==='calc'){if(o.e==='fare')v=X.FARE[L.Seat];else if(o.e==='seat')v=L.Seat;else v=calc(o.e,function(n){if(n in L)return L[n];fail(t+' uses '+n+' in "'+o.raw+'" before reading it')});
      r.sum=String(o.e).replace(/[A-Za-z_]\w*/g,function(n){return n in L?X.show(L[n]):n}).replace(/\*/g,'×');L[o.x]=v;r.got=v}
    else if(wr(o)){w=s.dirtyBy(o.x,t);if(w&&o.k==='write')s.from.push({w:w.n,r:o.n,from:w.t,to:t,x:o.x,k:'over'});
      s.undo[t].push({x:o.x,k:o.k,row:o.row,was:copy(s.db[o.x])});
      if(o.k==='write'){v=o.v!=null?o.v:L[o.x];if(v==null)fail(t+' writes '+o.x+' but has no value for it');L[o.x]=v;s.db[o.x]=v}
      else if(o.k==='insert')s.db[o.x]=s.db[o.x].concat([o.row]);
      else{var i=s.db[o.x].indexOf(o.row);if(i<0)fail('no '+o.row+' row to delete');s.db[o.x]=s.db[o.x].filter(function(_,j){return j!==i})}
      s.last[o.x]={t:t,n:o.n};r.wrote=o.x}
    else if(o.k==='commit')s.end[t]='commit';
    else if(o.k==='rollback'){r.back=[];s.undo[t].slice().reverse().forEach(function(u){if(u.k==='write')s.db[u.x]=u.was;else if(u.k==='insert'){var j=s.db[u.x].lastIndexOf(u.row);s.db[u.x]=s.db[u.x].filter(function(_,q){return q!==j})}else s.db[u.x]=s.db[u.x].concat([u.row]);r.back.push(u.x)});r.back=uniq(r.back);s.end[t]='rollback'}
    return r}};
/* the operations in the given order: [{op, vals, got, from, wrote, back}] */
X.run=function(s){var m=new Sim(s.init),R=parse(s.ops).filter(function(o){return o.t}).map(function(o){var r=m.go(o);r.op=o;r.kind='run';r.vals=copy(m.db);return r});return {rows:R,final:copy(m.db),from:m.from,end:m.end}};

/* ---------- conflicts and orders ---------- */
X.conflicts=function(ops){var P=parse(ops),C=[];P.forEach(function(a,i){P.forEach(function(b,j){if(j<=i||!a.t||!b.t||a.t===b.t||!a.x||a.x!==b.x||a.k==='calc'||b.k==='calc'||!(wr(a)||wr(b)))return;if(a.row&&b.row&&a.row!==b.row)return;C.push({a:i,b:j,x:a.x,ta:a.t,tb:b.t})})});return C};
function ident(P){var n={};return P.map(function(o){n[o.t]=(n[o.t]||0)+1;return o.t+'#'+n[o.t]})}
function body(o){return [o.k,o.x,o.row,o.v,o.e].join(' ')}
X.same=function(a,b){function k(ops){var P=parse(ops);return JSON.stringify(X.lanes(ops).map(function(t){return [t,P.filter(function(o){return o.t===t}).map(body)]}))}return k(a)===k(b)};
function pairs(ops){var I=ident(parse(ops)),M={};X.conflicts(ops).forEach(function(c){M[[I[c.a],I[c.b]].sort().join('|')]=I[c.a]});return M}
X.relation=function(a,b){if(!X.same(a,b))return 'different';var p=pairs(a),q=pairs(b);return Object.keys(p).every(function(k){return p[k]===q[k]})?'equivalent':'conflicting'};
/* the conflicts of b whose order is not the order in a: indexes into conflicts(b) */
X.turned=function(a,b){var p=pairs(a),I=ident(parse(b)),out=[];X.conflicts(b).forEach(function(c,i){if(p[[I[c.a],I[c.b]].sort().join('|')]!==I[c.a])out.push(i)});return out};
X.isSerial=function(ops){var P=parse(ops).filter(function(o){return o.t}),seen=[];return P.every(function(o,i){if(i&&P[i-1].t===o.t)return true;if(seen.indexOf(o.t)>=0)return false;seen.push(o.t);return true})};
function perms(a){return a.length<2?[a]:[].concat.apply([],a.map(function(x,i){return perms(a.filter(function(_,j){return j!==i})).map(function(p){return [x].concat(p)})}))}
/* every serial order that keeps all conflicts; a rolled back transaction leaves nothing behind and is left out */
X.serialOrders=function(ops,all){var gone=parse(ops).filter(function(o){return o.k==='rollback'}).map(function(o){return o.t}),T=X.lanes(ops).filter(function(t){return gone.indexOf(t)<0}),C=X.conflicts(ops);
  return perms(T).map(function(p){var no=C.filter(function(c){return p.indexOf(c.ta)>=0&&p.indexOf(c.tb)>=0&&p.indexOf(c.ta)>p.indexOf(c.tb)});return {order:p,ok:!no.length,no:no}}).filter(function(q){return all||q.ok})};
X.serialise=function(ops,order){var P=ops.map(function(s,i){return {s:s,t:parse1(s,i).t}});return [].concat.apply([],order.map(function(t){return P.filter(function(o){return o.t===t}).map(function(o){return o.s})}))};
/* which serial orders give exactly these final values */
X.matches=function(s,fin){return perms(X.lanes(s.ops)).filter(function(p){return JSON.stringify(X.run({init:s.init,ops:X.serialise(s.ops,p)}).final)===JSON.stringify(fin)})};
/* may the operation at i change places with its neighbour? */
X.move=function(ops,i,d){var P=parse(ops),j=i+d;if(j<0||j>=ops.length)return {ok:false,why:'edge'};if(P[i].t===P[j].t)return {ok:false,why:'own',t:P[i].t,other:P[j]};var n=ops.slice(),z=n[i];n[i]=n[j];n[j]=z;return {ok:true,ops:n,turned:X.relation(ops,n)==='conflicting',a:P[i],b:P[j]}};

/* ---------- isolation violations, read off an executed order ---------- */
X.anomalies=function(s){var R=X.run(s).rows,out=[];
  R.forEach(function(r,i){var o=r.op;if(o.k!=='read')return;if(r.from)out.push({kind:'dirty',t:o.t,by:r.from,x:o.x,at:i});
    for(var j=i+1;j<R.length;j++){var q=R[j];if(q.op.t!==o.t||q.op.k!=='read'||q.op.x!==o.x)continue;var mid=R.slice(i+1,j).filter(function(z){return z.op.t!==o.t&&wr(z.op)&&z.op.x===o.x});if(!mid.length)continue;
      if(o.row)out.push({kind:'phantom',t:o.t,by:mid[0].op.t,x:o.x,at:i,to:j});else if(q.got!==r.got&&!R.slice(i+1,j).some(function(z){return z.op.t===o.t&&wr(z.op)&&z.op.x===o.x}))out.push({kind:'nonrepeatable',t:o.t,by:mid[mid.length-1].op.t,x:o.x,at:i,to:j,was:r.got,now:q.got})}});
  return out};

/* ---------- schedules and recovery ---------- */
X.recovery=function(ops){var P=parse(ops),E={},F=[],last={};
  P.forEach(function(o,i){if(o.k==='commit'||o.k==='rollback'){E[o.t]={k:o.k,at:i};return}if(o.x&&o.k!=='calc'){var w=last[o.x];if(w&&w.t!==o.t&&!E[w.t])F.push({w:w.i,r:i,from:w.t,to:o.t,x:o.x,k:wr(o)?'over':'read'});if(wr(o))last[o.x]={t:o.t,i:i}}});
  var reads=F.filter(function(f){return f.k==='read'}),late=reads.filter(function(f){var a=E[f.from],b=E[f.to];return b&&b.k==='commit'&&(!a||a.at>b.at)}),kind=!F.length?'strict':late.length?'nonrecoverable':'cascading',must=[],stuck=[];
  /* what the rollbacks in the schedule force */
  P.forEach(function(o,i){if(o.k!=='rollback')return;(function hit(t){reads.forEach(function(f){if(f.from!==t||f.r>i||must.some(function(m){return m.t===f.to}))return;var b=E[f.to];if(b&&b.k==='commit'&&b.at<i)stuck.push({t:f.to,by:t,at:i,x:f.x});else if(!b||b.at>i){must.push({t:f.to,by:t,at:i,x:f.x});hit(f.to)}})})(o.t)});
  return {kind:kind,from:F,late:late,must:must,stuck:stuck}};

/* ---------- the lock manager ---------- */
var WAY={free:{none:true},basic:{early:'SX'},strict:{early:'S'},rigorous:{},detect:{detect:true},ordered:{pre:'ordered'},all:{pre:'all'},timeout:{timeout:true},
  'READ UNCOMMITTED':{read:'none'},'READ COMMITTED':{read:'short'},'REPEATABLE READ':{rows:true},'SERIALIZABLE':{}};
X.WAYS=['free','basic','strict','rigorous','detect','ordered','all','timeout','snapshot','serial'];
X.LEVELS=['SERIALIZABLE','REPEATABLE READ','READ COMMITTED','READ UNCOMMITTED'];
X.lock=function(s,way,opt){way=way||'rigorous';if(way==='snapshot')return snapshot(s);if(way==='serial'){var z=X.lock({init:s.init,ops:X.serialise(s.ops,uniq(parse(s.ops).map(function(o){return o.t}).filter(Boolean)))},'rigorous');z.way='serial';return z}
  var P=WAY[way];if(!P)fail('no way "'+way+'" ('+X.WAYS.join(', ')+')');opt=opt||{};
  var ops=parse(s.ops).filter(function(o){return o.t}),T=X.lanes(s.ops),sim=new Sim(s.init),mine={},pos={},held=[],bars=[],waits=[],waitBars=[],pend={},rows=[],again=[],dead=null,begun={},executed=[],cas=[],stuck=[];
  T.forEach(function(t){mine[t]=ops.filter(function(o){return o.t===t});pos[t]=0;pend[t]=[]});
  function mode(o){return o.k==='read'?(P.read==='none'?null:'S'):wr(o)?'X':null}
  function of(t){return held.filter(function(h){return h.t===t})}
  function lockOf(t,x){return of(t).filter(function(h){return h.x===x})[0]}
  /* under REPEATABLE READ locks cover the rows that exist, so a new row meets no lock */
  function clash(t,x,m,op){return held.filter(function(h){if(h.t===t||h.x!==x)return false;if(P.rows&&op&&op.row&&h.m!==m)return false;return h.m==='X'||m==='X'})}
  function enough(t,x,m){var h=lockOf(t,x);return !!h&&(h.m==='X'||m==='S')}
  function futures(t,from){var M={};mine[t].slice(from).forEach(function(o){var m=mode(o);if(m)M[o.x]=m==='X'?'X':M[o.x]||'S'});return M}
  function requests(o){var t=o.t,m=mode(o),F;if(P.none)return [];
    if(P.pre==='all'&&pos[t]===0&&!of(t).length){F=futures(t,0);return Object.keys(F).sort().map(function(x){return {x:x,m:F[x]}})}
    if(!m||enough(t,o.x,m))return [];
    if(P.pre==='ordered'){F=futures(t,pos[t]);return Object.keys(F).sort().filter(function(x){return x<o.x&&!enough(t,x,F[x])}).map(function(x){return {x:x,m:F[x]}}).concat([{x:o.x,m:F[o.x]}])}
    return [{x:o.x,m:m,op:o}]}
  function take(t,q){var h=lockOf(t,q.x);if(h)free(h,rows.length-1);var b={t:t,x:q.x,m:q.m,from:rows.length,to:null};bars.push(b);held.push({t:t,x:q.x,m:q.m,bar:b})}
  function free(h,at){h.bar.to=at;held.splice(held.indexOf(h),1)}
  function push(r){r.vals=copy(sim.db);r.held=held.map(function(h){return {t:h.t,x:h.x,m:h.m}});r.waits=waits.map(function(w){return {t:w.t,x:w.x,m:w.m,by:w.by}});rows.push(r);return r}
  function waitOf(t){return waits.filter(function(w){return w.t===t})[0]}
  function cycle(t){var found=null;(function walk(u,path){if(found)return;if(path.indexOf(u)>=0){if(u===t)found=path;return}var w=waitOf(u);if(w)w.by.forEach(function(v){walk(v,path.concat([u]))})})(t,[]);return found}
  /* asks for the locks of one operation: true when all are granted. "all" takes every lock or none */
  function ask(o){var Q=requests(o),t=o.t,i,c;if(P.pre==='all'&&Q.length>1){var no=Q.filter(function(q){return clash(t,q.x,q.m).length});if(no.length)return block(o,no[0],clash(t,no[0].x,no[0].m));Q.forEach(function(q){take(t,q)});return true}
    for(i=0;i<Q.length;i++){c=clash(t,Q[i].x,Q[i].m,Q[i].op);if(c.length)return block(o,Q[i],c);take(t,Q[i])}return true}
  function block(o,q,c){var by=uniq(c.map(function(h){return h.t})),w=waitOf(o.t);if(begun[o.t]==null)begun[o.t]=rows.length;if(w){w.x=q.x;w.m=q.m;w.by=by;return false}
    w={t:o.t,x:q.x,m:q.m,by:by,since:rows.length};waits.push(w);w.bar={t:o.t,x:q.x,m:q.m,from:rows.length,to:null,by:by};waitBars.push(w.bar);push({op:o,kind:'wait',wait:{x:q.x,m:q.m,by:by}});return false}
  function unblock(t){var w=waitOf(t);if(w){w.bar.to=rows.length-1;waits.splice(waits.indexOf(w),1)}}
  function exec(o,re){var r=sim.go(o),t=o.t,at=rows.length;if(begun[t]==null)begun[t]=at;r.op=o;r.kind='run';if(re)r.again=true;pos[t]++;executed.push(o.raw);
    if(P.read==='short'&&o.k==='read'){var h=lockOf(t,o.x);if(h&&h.m==='S')free(h,at)}
    if(P.early){var F=futures(t,pos[t]);if(Object.keys(F).every(function(x){return enough(t,x,F[x])}))of(t).filter(function(h){return !F[h.x]&&P.early.indexOf(h.m)>=0}).forEach(function(h){free(h,at)})}
    if(o.k==='commit'||o.k==='rollback')of(t).forEach(function(h){free(h,at)});
    push(r);if(o.k==='rollback')cascade(t)}
  function kill(t,why,by){unblock(t);var o={t:t,k:'rollback',raw:t+': rollback',say:'rollback',n:-1},r=sim.go(o),at=rows.length;r.op=o;r.kind='auto';r.why=why;r.by=by;of(t).forEach(function(h){free(h,at)});executed.push(o.raw);pend[t]=[];push(r);cascade(t)}
  /* whoever used a value of a transaction that rolls back must roll back too */
  function cascade(t){sim.from.forEach(function(f){if(f.from!==t||f.k!=='read')return;if(sim.end[f.to]==='commit'){if(!f.done)stuck.push({t:f.to,by:t,x:f.x});f.done=true}else if(!sim.end[f.to]){cas.push({t:f.to,by:t,x:f.x});kill(f.to,'cascade',[t])}})}
  function tryRun(o){var t=o.t;if(sim.end[t])return;if(waitOf(t)||pend[t].length){pend[t].push(o);return}if(!ask(o)){pend[t].push(o);check(t);return}exec(o)}
  function check(t){var c=cycle(t);if(!c)return;if(P.detect){var v=c.slice().sort(function(a,b){return of(a).length-of(b).length||begun[b]-begun[a]})[0];again.push(v);kill(v,'deadlock',c)}else if(!dead&&!P.timeout)dead={cycle:c,at:rows.length-1}}
  function settle(){var go=true;while(go){go=false;waits.slice().forEach(function(w){if(go||waitOf(w.t)!==w)return;var L=pend[w.t],was=w.by.join();if(!ask(L[0])){if(w.by.join()!==was)check(w.t);return}unblock(w.t);pend[w.t]=[];L.forEach(function(q,i){if(i)tryRun(q);else exec(q)});go=true});
      if(!go&&P.timeout)waits.slice().forEach(function(w){if(!go&&waitOf(w.t)===w&&rows.length-1-w.since>=(opt.wait||2)){again.push(w.t);kill(w.t,'timeout',w.by);go=true}})}}
  ops.forEach(function(o){tryRun(o);settle()});
  while(P.timeout&&waits.length){again.push(waits[0].t);kill(waits[0].t,'timeout',waits[0].by);settle()}
  /* a transaction rolled back by the system starts again when the others are done */
  if(opt.restart!==false)again.forEach(function(t){sim.end[t]=null;sim.loc[t]=null;sim.from=sim.from.filter(function(f){return f.to!==t&&f.from!==t});pos[t]=0;mine[t].forEach(function(o){if(ask(o))exec(o,true)})});
  bars.forEach(function(b){if(b.to==null)b.to=rows.length-1});waitBars.forEach(function(b){if(b.to==null){b.to=rows.length-1;b.open=true}});
  var never=[];T.forEach(function(t){never=never.concat(pend[t].slice(1))});never.sort(function(a,b){return a.n-b.n});
  return {way:way,rows:rows,bars:bars,waits:waitBars,never:never,dead:dead,cascades:cas,stuck:stuck,restarted:again,executed:executed,final:copy(sim.db),end:sim.end}};
/* snapshot isolation: a private copy at the first operation, a check of written data at commit, no locks */
function snapshot(s){var db=copy(s.init),ops=parse(s.ops).filter(function(o){return o.t}),T={},rows=[],done=[],again=[],exec=[],end={};
  function put(r){r.vals=copy(db);r.held=[];r.waits=[];rows.push(r)}
  function one(o,re){var t=o.t,q=T[t],first=!q;if(!q)q=T[t]={sim:new Sim(db),at:rows.length,w:[]};if(q.out)return;
    if(o.k==='commit'){var hit=done.filter(function(d){return d.at>q.at&&d.w.some(function(x){return q.w.indexOf(x)>=0})})[0];if(hit){q.out=true;again.push(t);put({op:{t:t,k:'rollback',raw:t+': rollback',say:'rollback',n:-1},kind:'auto',why:'snapshot',by:[hit.t],x:hit.w.filter(function(y){return q.w.indexOf(y)>=0})[0]});return}
      q.w.forEach(function(x){db[x]=copy(q.sim.db[x])});done.push({t:t,at:rows.length,w:q.w});end[t]='commit';exec.push(o.raw);put({op:o,kind:'run',saved:q.w.slice(),again:re});return}
    var r=q.sim.go(o);r.op=o;r.kind='run';r.snap=first;r.own=copy(q.sim.db);r.again=re;r.wrote=null;if(wr(o)){r.priv=o.x;if(q.w.indexOf(o.x)<0)q.w.push(o.x)}if(o.k==='rollback'){q.w=[];q.out=true;end[t]='rollback'}exec.push(o.raw);put(r)}
  ops.forEach(function(o){one(o,false)});again.slice().forEach(function(t){T[t]=null;ops.filter(function(o){return o.t===t}).forEach(function(o){one(o,true)})});
  return {way:'snapshot',rows:rows,bars:[],waits:[],dead:null,cascades:[],stuck:[],restarted:again,executed:exec,final:copy(db),end:end}}

/* ---------- the three stories of 9.1.4, and a level that is meant to stop them ---------- */
X.FARE={economy:300,first:900};
X.CASE={dirty:{init:{Seat:'economy',Cost:0},ops:['T1: write Seat = first | upgrade seat','T2: read Seat | read seat class','T2: Cost = fare | look up the fare','T2: write Cost | write ticket cost','T1: rollback','T2: commit']},
  nonrepeatable:{init:{Seat:'economy',Cost:0,Boarding:'none'},ops:['T2: read Seat | read seat class','T2: Cost = fare | look up the fare','T2: write Cost | write ticket cost','T1: write Seat = first | upgrade seat','T2: read Seat | read seat class','T2: Boarding = seat | choose priority','T2: write Boarding | assign boarding priority','T1: commit','T2: commit']},
  phantom:{init:{Reserved:['first','first','economy','economy','economy'],Total:0},ops:['T1: read Reserved first | read first class seats','T2: insert Reserved first | reserve first class seat','T1: read Reserved economy | read economy seats','T1: Total = first + economy | add them','T1: write Total | write total seats','T1: commit','T2: commit']}};
X.level=function(kind,level){var c=X.CASE[kind];if(!c)fail('no story "'+kind+'"');if(X.LEVELS.indexOf(level)<0)fail('no level "'+level+'"');var r=X.lock(c,level),a=X.anomalies({init:c.init,ops:r.executed}).filter(function(q){return q.kind===kind});r.found=a;r.allowed=a.length>0;return r};
X.levelTable=function(){return X.LEVELS.map(function(l){return {level:l,phantom:X.level('phantom',l).allowed,nonrepeatable:X.level('nonrepeatable',l).allowed,dirty:X.level('dirty',l).allowed}})};

/* ---------- lock scope ---------- */
X.scope=function(lock,ask,blocks){function cover(q){var all=[],at=-1;blocks.forEach(function(b,i){b.forEach(function(r){all.push(r[0]);if(String(r[0])===String(q.row))at=i})});if(at<0)fail('no row '+q.row);return q.scope==='table'?all:q.scope==='block'?blocks[at].map(function(r){return r[0]}):[q.row]}
  function M(q){return /^(X|exclusive)$/.test(q.mode)?'X':'S'}var a=cover(lock),b=cover(ask).map(String),meet=a.filter(function(r){return b.indexOf(String(r))>=0});return {covers:a,meet:meet,ok:!meet.length||(M(lock)==='S'&&M(ask)==='S')}};
X.FLIGHTS={name:'Flight',cols:['FlightNumber','AirlineName','DepartureTime','AirportCode','AircraftType'],blocks:[
  [[626,'United Airlines','6:00','ATL','Airbus 321'],[140,'Aer Lingus','10:30','DUB','Boeing 737'],[799,'Air China','3:20','LAX','Boeing 777'],[698,'Air India','3:15','MSN','Boeing 747']],
  [[552,'Lufthansa','18:00','MSN','MD 111'],[107,'Air China','3:20','ATL','Boeing 787'],[971,'Air India','19:35','SEA','Boeing 747'],[702,'American Airlines','5:05','MSN','Airbus 323']],
  [[1154,'American Airlines','13:50','ORD','MD 111'],[803,'British Airways','13:50','ATL','Airbus 323'],[1222,'Delta Airlines','8:25','LAX','Boeing 747'],[1001,'Southwest Airlines','5:05','SJC','Airbus 323']]]};

/* ---------- the recovery log ---------- */
X.log=function(s){var P=parse(s.ops),sim=new Sim(s.init),L=[],buf=P.some(function(o){return o.k==='flogs'||o.k==='ftables'}),file=0,mem={},disk=copy(s.init),act=[],F=[],crashed=false;
  function rec(r){L.push(r);if(!buf)file=L.length;return L.length-1}
  function snap(f){f.fresh=f.fresh||[];f.log=copy(L);f.file=file;f.mem=copy(mem);f.disk=copy(disk);f.act=act.slice();F.push(f)}
  function save(){var k=Object.keys(mem);k.forEach(function(x){disk[x]=mem[x]});mem={};return k}
  function drop(t){act=act.filter(function(u){return u!==t})}
  P.forEach(function(o){if(crashed)fail('nothing may follow crash');var f={op:o.n,phase:'run',fresh:[],k:o.k,t:o.t,x:o.x},r,was,i,u,n;
    if(o.k==='save'){f.fresh.push(rec({k:'checkpoint',act:act.slice().sort(function(a,b){return num(a)-num(b)||(a<b?-1:1)})}));file=L.length;f.saved=save();snap(f);return}
    if(o.k==='flogs'){f.moved=L.length-file;file=L.length;snap(f);return}
    if(o.k==='ftables'){f.saved=save();snap(f);return}
    if(o.k==='crash'){crashed=true;f.phase='crash';f.lost=Object.keys(mem);mem={};L=L.slice(0,file);snap(f);return}
    if(act.indexOf(o.t)<0&&!sim.end[o.t]){act.push(o.t);f.fresh.push(rec({k:'start',t:o.t}))}
    if(o.k==='rollback'){sim.go(o);drop(o.t);for(n=L.length,i=n-1;i>=0;i--){u=L[i];if(u.t!==o.t)continue;if(u.k==='update'){mem[u.x]=u.a;snap({op:o.n,phase:'run',k:'undo',t:o.t,x:u.x,v:u.a,at:i,fresh:[rec({k:'undo',t:o.t,x:u.x,a:u.a})]})}else if(u.k==='start'){f={op:o.n,phase:'run',k:'rollback',t:o.t,at:i,fresh:[rec({k:'rollback',t:o.t})]};file=L.length;snap(f);break}}return}
    was=o.x&&wr(o)?copy(sim.db[o.x]):null;r=sim.go(o);f.got=r.got;if(wr(o)){f.v=copy(sim.db[o.x]);f.fresh.push(rec({k:'update',t:o.t,x:o.x,a:was,b:f.v}));mem[o.x]=f.v}
    if(o.k==='commit'){f.fresh.push(rec({k:'commit',t:o.t}));drop(o.t);file=L.length}snap(f)});
  if(crashed&&s.until!=='crash'){var c=-1,n=L.length,i;L.forEach(function(r,j){if(r.k==='checkpoint')c=j});act=c<0?[]:L[c].act.slice();snap({phase:'active',at:c});
    for(i=c+1;i<n;i++){var r=L[i],f={phase:'redo',at:i,k:r.k,t:r.t,x:r.x};if(r.k==='start')act.push(r.t);else if(r.k==='commit'||r.k==='rollback')drop(r.t);else f.v=mem[r.x]=r.k==='update'?r.b:r.a;snap(f)}
    var left=act.slice();for(i=n-1;i>=0&&act.length;i--){var q=L[i];if(act.indexOf(q.t)<0)continue;if(q.k==='update'){mem[q.x]=q.a;snap({phase:'undo',at:i,k:'update',t:q.t,x:q.x,v:q.a,fresh:[rec({k:'undo',t:q.t,x:q.x,a:q.a})]})}else if(q.k==='start'){drop(q.t);snap({phase:'undo',at:i,k:'start',t:q.t,fresh:[rec({k:'rollback',t:q.t})]})}}
    snap({phase:'done',left:left})}
  return {frames:F,log:L,mem:mem,disk:disk,active:act,buffered:buf}};
/* the values a reader finds: main memory first, storage for the rest */
X.now=function(f){return Object.assign(copy(f.disk),copy(f.mem))};

/* ---------- backups: failure after log record `at`; cold copies every `every` records, the hot one is `lag` records behind ---------- */
X.copies=function(kind,at,o){o=Object.assign({every:4,lag:2},o);var c=kind==='cold'?Math.floor(at/o.every)*o.every:Math.max(0,at-o.lag);return {copied:c,replay:at-c}};

/* ---------- SQL: isolation level of each transaction ---------- */
var LV=/(SERIALIZABLE|REPEATABLE READ|READ COMMITTED|READ UNCOMMITTED)/i;
X.lane=function(l){var m=/^([A-Z]): (.*)$/.exec(l);return m?{s:m[1],l:m[2]}:{s:'',l:l}};
X.settings=function(lines,start){var G={v:start||'REPEATABLE READ',line:-1},S={},out=[];lines.forEach(function(q,i){var a=X.lane(q),l=a.l.trim(),s=S[a.s],m;if(/^session begins/i.test(l)){S[a.s]={v:G.v,line:G.line,how:'global',next:null};return}if(/^session ends/i.test(l)){S[a.s]=null;return}
    if(m=/^SET\s+(GLOBAL\s+|SESSION\s+)?TRANSACTION\s+ISOLATION\s+LEVEL\s+/i.exec(l)){var v=LV.exec(l);if(!v)fail('no isolation level in "'+l+'"');v=v[1].toUpperCase();var w=(m[1]||'').trim().toUpperCase();if(w==='GLOBAL')G={v:v,line:i};else if(!s)fail('"'+l+'" outside a session');else if(w==='SESSION'){s.v=v;s.line=i;s.how='session'}else s.next={v:v,line:i,how:'next'};return}
    if(m=/^transaction\s+(\w+)/i.exec(l)){if(!s)fail('transaction outside a session');var u=s.next||s;out.push({line:i,name:m[1],session:a.s,level:u.v,by:u.line,how:u.how});s.next=null;return}
    fail('cannot read the line "'+l+'"')});return {tx:out,global:G.v}};
/* ---------- SQL: where transactions start and end ---------- */
X.bounds=function(lines,auto,carry){var G=/off/i.test(auto||'ON')?'OFF':'ON',A=G,tx=[],cur=null,marks=lines.map(function(){return ''}),chain=false;
  function close(to,how){if(!cur)return;cur.to=to;cur.how=how;tx.push(cur);cur=null}
  lines.forEach(function(l,i){l=l.trim();var m;if(/^session begins/i.test(l)){A=G;chain=false;return}if(/^session ends/i.test(l)){if(cur)close(cur.last,'session');chain=false;return}
    if(m=/^SET\s+(GLOBAL\s+|SESSION\s+)?autocommit\s*=\s*(ON|OFF)/i.exec(l)){if(/GLOBAL/i.test(m[1]||''))G=m[2].toUpperCase();else{A=m[2].toUpperCase();if(carry)G=A}return}
    if(/^(START TRANSACTION|BEGIN)\b/i.test(l)){if(cur)close(cur.last,'implicit');cur={from:i,last:i,open:'start'};chain=false;return}
    if(m=/^(COMMIT|ROLLBACK)\b(?!\s+TO)/i.exec(l)){if(cur)close(i,m[1].toUpperCase());chain=/AND\s+CHAIN/i.test(l)&&!/RELEASE/i.test(l);return}
    if(/^(CREATE|DROP|ALTER|ANALYZE|TRUNCATE)\b/i.test(l)){if(cur)close(cur.last,'implicit');tx.push({from:i,to:i,how:'ddl',open:'ddl'});chain=false;return}
    if(cur){cur.last=i;return}if(chain||A==='OFF'){cur={from:i,last:i,open:chain?'chain':'off'};chain=false;return}tx.push({from:i,to:i,how:'auto',open:'auto'})});
  if(cur)close(cur.last,'open');tx.forEach(function(t){if(t.from===t.to)marks[t.from]='both';else{marks[t.from]='start';marks[t.to]='end'}});return {tx:tx,marks:marks}};
/* ---------- SQL on one table, with savepoints ---------- */
function lit(s){s=s.trim();var m=/^'(.*)'$/.exec(s);return m?m[1]:/^null$/i.test(s)?'NULL':value(s)}
function col(cols,n){for(var i=0;i<cols.length;i++)if(cols[i].toLowerCase()===n.trim().toLowerCase())return i;fail('no column '+n)}
function cond(w,cols){if(!w)return function(){return true};var C=w.split(/\s+AND\s+/i).map(function(c){var m=/^(\w+)\s*(=|<>|<|>|LIKE)\s*(.+)$/i.exec(c.trim());if(!m)fail('cannot read WHERE '+w);var j=col(cols,m[1]),v=lit(m[3]),re=/like/i.test(m[2])?new RegExp('^'+String(v).replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/%/g,'.*').replace(/_/g,'.')+'$','i'):null;return function(r){var a=r[j];return re?re.test(a):m[2]==='='?String(a)===String(v):m[2]==='<>'?String(a)!==String(v):m[2]==='<'?a<v:a>v}});return function(r){return C.every(function(f){return f(r)})}}
X.savepoint=function(table,lines){var C=table.cols,rows=copy(table.rows),saved=copy(rows),sp=[],open=false,F=[];function names(a){return a.map(function(s){return s.name})}
  lines.forEach(function(l0,i){var l=l0.trim().replace(/;$/,'').replace(/\s+/g,' '),m,f={line:i,k:''},before=copy(rows),k,c,j,e;
    if(/^session /i.test(l))f.k='session';
    else if(/^(START TRANSACTION|BEGIN)$/i.test(l)){saved=copy(rows);open=true;sp=[];f.k='start'}
    else if(m=/^SAVEPOINT (\w+)$/i.exec(l)){f.k='save';f.name=m[1];if(open)sp=sp.filter(function(s){return s.name!==m[1]}).concat([{name:m[1],rows:copy(rows)}]);else f.lost=true}
    else if(m=/^ROLLBACK TO (?:SAVEPOINT )?(\w+)$/i.exec(l)){k=names(sp).indexOf(m[1]);if(k<0)fail('no savepoint '+m[1]+' at line '+(i+1));f.k='to';f.name=m[1];f.dropped=names(sp.slice(k+1));rows=copy(sp[k].rows);sp=sp.slice(0,k+1)}
    else if(m=/^RELEASE SAVEPOINT (\w+)$/i.exec(l)){if(names(sp).indexOf(m[1])<0)fail('no savepoint '+m[1]+' at line '+(i+1));f.k='release';f.name=m[1];sp=sp.filter(function(s){return s.name!==m[1]})}
    else if(m=/^(COMMIT|ROLLBACK)( AND CHAIN)?( RELEASE)?$/i.exec(l)){f.k=m[1].toLowerCase();f.dropped=names(sp);if(f.k==='commit')saved=copy(rows);else rows=copy(saved);sp=[];open=!!m[2];f.chain=open}
    else if(m=/^DELETE FROM \w+(?: WHERE (.+))?$/i.exec(l)){c=cond(m[1],C);f.k='delete';rows=rows.filter(function(r){return !c(r)});f.n=before.length-rows.length}
    else if(m=/^INSERT INTO \w+ ?(?:\(([^)]*)\))? ?VALUES ?\((.*)\)$/i.exec(l)){var v=m[2].match(/'[^']*'|[^,]+/g).filter(function(q){return q.trim()}).map(lit),r0=C.map(function(){return 'NULL'});if(v.length>C.length)fail('too many values at line '+(i+1));if(m[1])m[1].split(',').forEach(function(n,q){r0[col(C,n)]=v[q]});else v.forEach(function(q,z){r0[z]=q});f.k='insert';f.n=1;rows=rows.concat([r0])}
    else if(m=/^UPDATE \w+ SET (\w+) ?= ?(.+?)(?: WHERE (.+))?$/i.exec(l)){c=cond(m[3],C);j=col(C,m[1]);e=lit(m[2]);f.k='update';f.n=0;rows=rows.map(function(r){if(!c(r))return r;f.n++;r=r.slice();r[j]=e;return r})}
    else if(m=/^SELECT .+? FROM \w+(?: WHERE (.+))?$/i.exec(l)){f.k='select';f.out=rows.filter(cond(m[1],C))}
    else fail('cannot read the line "'+l0+'"');
    if(!open&&/^(delete|insert|update)$/.test(f.k)){saved=copy(rows);f.auto=true}
    f.rows=copy(rows);f.before=before;f.saved=copy(saved);f.sp=copy(sp);f.open=open;F.push(f)});return F};
X.EMPLOYEE={table:{name:'Employee',cols:['ID','Name','Salary'],pk:['ID'],rows:[[2538,'Lisa Ellison',45000],[5384,'Sam Snead',30500],[6381,'Maria Rodriguez',92300],[8820,'Jiho Chen',51000]]},
  lines:['START TRANSACTION;','SELECT * FROM Employee;',"DELETE FROM Employee WHERE Name = 'Lisa Ellison';",'SELECT * FROM Employee;','SAVEPOINT First;',"DELETE FROM Employee WHERE Name = 'Sam Snead';","DELETE FROM Employee WHERE Name = 'Jiho Chen';",'SELECT * FROM Employee;','SAVEPOINT Second;','ROLLBACK TO First;','SELECT * FROM Employee;','COMMIT;']};
/* ---------- an action that also touches something outside the database ---------- */
X.outside=function(ops){var s={seat:'free',mail:'none',net:true},F=[];ops.forEach(function(o){if(o==='reserve')s.seat='held';else if(o==='fail')s.net=false;else if(o==='send')s.mail=s.net?'sent':'lost';else if(o==='commit')s.seat=s.seat==='held'?'reserved':s.seat;else if(o==='rollback')s.seat='free';else fail('no step "'+o+'" (reserve, send, fail, commit, rollback)');F.push(Object.assign({op:o},s))});var e=F[F.length-1];return {frames:F,ok:(e.seat==='reserved')===(e.mail==='sent')}};
/* ---------- one transaction between two states of a table ---------- */
X.transaction=function(table,moves,open){var R=copy(table.rows),n=open==='commit'?moves.length:+open,mid=[];if(!(n>=0&&n<=moves.length))fail('open is "commit" or a step number');
  moves.slice(0,n).forEach(function(m){var j=table.cols.indexOf(m.col);if(j<0||!R[m.row])fail('no cell '+m.row+', '+m.col);R[m.row][j]='to' in m?m.to:R[m.row][j]+m.add;mid.push(copy(R))});return {ran:n,mid:mid,final:open==='commit'?R:copy(table.rows),commit:open==='commit'}};
/* what the values must be after recovery, to judge what a crash left on storage */
X.truth=function(s){var F=X.log(Object.assign({},s,{until:null})).frames;return X.now(F[F.length-1])};
/* the active list after every record from the last checkpoint to the crash: {at: record, list: names} */
X.activeList=function(s){return X.log(Object.assign({},s,{until:null})).frames.filter(function(f){return f.phase==='active'||f.phase==='redo'}).map(function(f){return {at:Math.max(f.at,0),list:f.act}})};
/* one transaction's own lock steps: 'lock X', 'write X', 'release X', 'commit'. turn = first release, broken = first lock after it */
X.phases=function(seq){var held=[],turn=-1,broken=-1,rows=seq.map(function(q,i){var m=/^(lock|release|read|write) (\w+)$/.exec(q),k=m?m[1]:q,x=m&&m[2];if(!m&&q!=='commit')fail('cannot read the step "'+q+'"');
    if(k==='lock'){if(held.indexOf(x)>=0)fail(x+' is locked already');held=held.concat(x);if(turn>=0&&broken<0)broken=i}
    else if(k==='release'){if(held.indexOf(x)<0)fail(x+' is not locked');held=held.filter(function(h){return h!==x});if(turn<0)turn=i}
    else if(x&&held.indexOf(x)<0)fail(k+' '+x+' without a lock');
    return {k:k,x:x,say:q,held:held}});if(held.length)fail('locks left at the end: '+held.join(', '));return {rows:rows,turn:turn,broken:broken,ok:broken<0}};
/* the two questions about one schedule */
X.judge=function(ops){var O=X.serialOrders(ops),c=X.recovery(ops);return {serial:X.isSerial(ops),orders:O.map(function(o){return o.order}),serializable:O.length>0,recovery:c.kind,strict:c.kind==='strict',from:c.from}};
/* the four promises, each broken once */
X.acid=function(){var pay=[['Lisa',45000],['Sam',30500],['Maria',92300],['Jiho',51000]],stop=2,done=pay.map(function(p,i){return i<stop?[p[0],Math.round(p[1]*1.1)]:p}),dep=[31,44,82],row=99,
    s=X.run({init:{Seat:'free'},ops:['T1: read Seat','T2: read Seat','T1: write Seat = Ali','T2: write Seat = Sara','T1: commit','T2: commit']}),told=s.rows.filter(function(q){return q.op.k==='write'}).map(function(q){return q.op.v}),
    m=X.run({init:{B:1000,C:2900},ops:['T1: write B = 900','T1: write C = 3000','T1: commit']});
  return {atomic:{before:pay,after:done,done:done.filter(function(p,i){return p[1]!==pay[i][1]}).map(function(p){return p[0]}),not:done.filter(function(p,i){return p[1]===pay[i][1]}).map(function(p){return p[0]})},consistent:{keys:dep,value:row,ok:dep.indexOf(row)>=0},isolated:{told:told,seat:s.final.Seat},durable:{saved:m.final}}};
return X})();
if(typeof module!=='undefined')module.exports=TXE;
