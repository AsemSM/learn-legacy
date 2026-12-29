/* db-nf figures. README.md has the options. Tables, buttons and fitting come from db-kit (kit), the answers from NFE. */
var NFF=(function(){
var X=NFE,F={},Q=null;
function kit(){if(!Q)Q=K.use('db-kit').kit;return Q}
function esc(s){return kit().esc(s)}function mk(a,b,c,d){return kit().mk(a,b,c,d)}
function hump(s){return esc(s)}/* a name in a sentence stays whole; only heads and buttons break */
function brk(s){return kit().hump(s)}
function fail(m){throw new Error('db-nf: '+m)}
function css(){if(document.getElementById('db-nf-css'))return;var s=document.createElement('style');s.id='db-nf-css';s.textContent=NF_CSS;document.head.appendChild(s)}
function key(s){return String(s).replace(/\s/g,'')}
function hs(c){return hump(X.tup(c))}
function ha(d){d=X.arr(d);return hs(d.l)+' → '+hump(d.r.join(', '))}
function hl(a,w){return hump(X.list(a,w))}
function low(f){return X.low(f)}
function vals(v){return v.length>1?'('+v.map(esc).join(', ')+')':esc(v[0])}
function open(host,o){css();return kit().figure0(host,o)}
function norm(t){if(!t||!t.cols||!t.rows)fail('a table needs cols and rows');X.deps(t);t.rows.forEach(function(r){if(r.length!==t.cols.length)fail('a row of '+t.name+' has '+r.length+' values for '+t.cols.length+' columns')});return Object.assign({pk:[],deps:[]},t)}
function plural(n,w){return n+' '+w+(n===1?'':'s')}

/* ---------- drawing tables ----------
   ts: tables; each may carry marks {'r,c':{c:class, g:group}} , lanes [{l,r,k:'key'|'no'|''}], fk:{col:[names]}, kt:key test */
function put(el,ts){var at=ts.map(function(_,i){return i}),R=[at];if(ts.length>3&&el.clientWidth>=480){/* four tables: two and two, the longest with the shortest */
    at.sort(function(a,b){return ts[b].rows.length-ts[a].rows.length||a-b});R=[];while(at.length)R.push(at.length>1?[at.shift(),at.pop()]:[at.shift()])}
  el.innerHTML=R.map(function(r){return '<div class="db-kit-rows db-nf-pair">'+r.map(function(i){return kit().dHTML(ts[i],ts[i].kt)}).join('')+'</div>'}).join('');var ds=[],flat=[].concat.apply([],R);[].forEach.call(el.querySelectorAll('.db-kit-d'),function(d,k){ds[flat[k]]=d});
  ds.forEach(function(d,i){tag(d,ts[i])});[].forEach.call(el.children,function(b){kit().rowsFit(b)});ds.forEach(function(d,i){if(ts[i].lanes&&ts[i].lanes.length)lanes(d,ts[i])});return ds}
function cellsOf(d){return [].map.call(d.querySelectorAll('tbody tr'),function(r){return [].slice.call(r.cells)})}
function add(e,k){e.setAttribute('data-ln',((e.getAttribute('data-ln')||'')+' '+k).trim())}
/* link keys, tints, foreign key notes */
function tag(d,t){var off=t.kt?1:0,th=d.querySelectorAll('thead th'),C=cellsOf(d),M=t.marks||{};
  t.cols.forEach(function(c,j){var h=th[j+off];add(h,'c:'+key(c));if(t.fk&&t.fk[c])t.fk[c].forEach(function(n){mk('span','db-nf-fk',h,'points to '+brk(n))});C.forEach(function(r,i){add(r[j+off],'c:'+key(c)+' val:'+key(c)+'='+key(t.rows[i][j]))})});
  Object.keys(t.facts||{}).forEach(function(f){var cs=t.facts[f];X.twins(t,cs).forEach(function(g){g.rows.forEach(function(i){cs.forEach(function(c){add(C[i][t.cols.indexOf(c)+off],'fact:'+f)})})})});
  (t.wrong||[]).forEach(function(i){C[i].forEach(function(c){add(c,'fact:false')})});
  Object.keys(M).forEach(function(k){var p=k.split(',').map(Number),m=M[k],e=C[p[0]][p[1]+off];function n(r,q){var z=M[r+','+q];return z&&z.g===m.g&&z.c===m.c?0:1}
    e.classList.add('db-nf-m','db-nf-'+m.c);if(m.q)return;[['t',p[0]-1,p[1]],['b',p[0]+1,p[1]],['l',p[0],p[1]-1],['r',p[0],p[1]+1]].forEach(function(s){e.style.setProperty('--'+s[0],n(s[1],s[2]))})})}
/* arrows and brackets over the heads, one lane each, the shortest nearest the table */
function lanes(d,t){var b=d.querySelector(':scope>div'),tb=b.querySelector('table'),off=t.kt?1:0,x0=tb.getBoundingClientRect().left,W=tb.offsetWidth,mid=[].slice.call(tb.querySelectorAll('thead th')).slice(off).map(function(h){var r=h.getBoundingClientRect();return r.left-x0+r.width/2});
  function at(cs){return cs.map(function(c){return mid[t.cols.indexOf(c)]})}
  var L=t.lanes.map(function(l){var all=at(l.l.concat(l.r||[]));return {l:l,w:Math.max.apply(0,all)-Math.min.apply(0,all)}}).sort(function(a,b){return (a.l.k==='key')-(b.l.k==='key')||a.w-b.w}),n=L.length,GP=16,H=n*GP+12,s=kit().sv('svg',{'class':'db-nf-w',width:W,height:H,viewBox:'0 0 '+W+' '+H,'aria-hidden':'true'});
  L.forEach(function(q,i){var l=q.l,y=H-13-i*GP,dx=n>1?(i-(n-1)/2)*Math.min(9,26/(n-1)):0,g=kit().sv('g',{'class':l.k==='key'?'db-nf-k':l.k==='no'?'db-nf-no':''},s),a=at(l.l).map(function(v){return v+dx}),r=at(l.r||[]).map(function(v){return v+dx}),all=a.concat(r),lo=Math.min.apply(0,all),hi=Math.max.apply(0,all);
    if(hi-lo<1){lo-=9;hi+=9}
    kit().sv('path',{d:'M'+lo+' '+y+'H'+hi+a.map(function(v){return 'M'+v+' '+y+'V'+(H-4)}).join('')+r.map(function(v){return 'M'+v+' '+y+'V'+(H-8)}).join('')},g);
    a.forEach(function(v){kit().sv('circle',{cx:v,cy:H-4,r:3.4},g)});r.forEach(function(v){kit().sv('path',{'class':'db-nf-h',d:'M'+v+' '+H+'l-5-9h10Z'},g)})});
  b.insertBefore(s,tb)}
/* the cells of every repeated group of some columns */
function repeats(t,cs,cls,M){M=M||{};X.twins(t,cs).forEach(function(g,k){g.rows.forEach(function(i){cs.forEach(function(c){M[i+','+t.cols.indexOf(c)]={c:cls,g:cls+k}})})});return M}
function dress(t,x){return Object.assign({},t,x)}
function pickList(host,arrows,cb){var b=mk('div','db-nf-pick',host),B=arrows.map(function(a,i){var x=mk('button','',b,'<span>'+brk(X.show(a))+'</span>');x.type='button';x.onclick=function(){set(i);cb(i)};return x});function set(i){B.forEach(function(x,j){x.setAttribute('aria-pressed',String(i===j))})}return set}
/* reserve the tallest state, so that a press never moves what is below */
function hold(box,states,draw){box.style.minHeight='';var m=0;states.forEach(function(s){draw(s);m=Math.max(m,box.offsetHeight)});box.style.minHeight=m+'px'}
/* on a phone whole tables come and go, and the reserved space would be a hole */
function holdWide(box,states,draw){if(box.clientWidth<480)box.style.minHeight='';else hold(box,states,draw)}
function btn(host,label){var b=mk('button','db-kit-btn',host,esc(label));b.type='button';return b}
function fresh(on){return on&&!kit().calm()?' db-kit-new':''}
function sayBox(b){var s=mk('div','db-nf-say',b);s.setAttribute('aria-live','polite');return s}

/* ---------- table ---------- */
F.table=function(host,o){var R=open(host,o),t=norm(o.table),box=mk('div','',R.body),fs=(o.facts||[]).map(function(f){if(!(t.facts||{})[f])fail('no fact "'+f+'" in '+t.name);return f}),M={},leg='';
  fs.forEach(function(f,i){repeats(t,t.facts[f],'f'+i%3,M);var g=X.twins(t,t.facts[f]);if(g.length)leg+='<span data-ln="fact:'+f+'"><i class="db-nf-k'+i%3+'"></i>'+g.map(function(q){return q.left.map(esc).join(' and ')+', '+plural(q.rows.length,'time')}).join('; ')+'</span>'});
  if(leg)mk('div','db-nf-key',R.body,leg);
  kit().watch(R.body,function(){put(box,[dress(t,{marks:M,lanes:o.arrows?X.deps(t):null})])});return {fig:R.fig}};

/* ---------- change one cell ---------- */
F.change=function(host,o){var R=open(host,o),t=norm(o.table),r=o.cell[0],c=typeof o.cell[1]==='number'?t.cols[o.cell[1]]:o.cell[1],j=t.cols.indexOf(c),on=false;if(j<0||!t.rows[r])fail('no cell '+o.cell);
  var box=mk('div','',R.body),bar=mk('div','db-nf-one',R.body),b=btn(bar,o.button||'Change one cell'),line=sayBox(R.body),was=t.rows[r][j],rows=t.rows.map(function(x,i){x=x.slice();if(i===r)x[j]=o.to;return x}),d=X.deps(t).filter(function(q){return q.r.indexOf(c)>=0})[0];
  function draw(a){on=a;if(!a)put(box,[t]);else{var M={},old={},z=dress(t,{rows:rows});old[r+','+j]=was;(d?X.groups(z,{l:d.l,r:[c]}):[]).forEach(function(g,k){if(!g.ok)g.rows.forEach(function(i){M[i+','+j]={c:'bad',g:'x'+k};d.l.forEach(function(q){M[i+','+t.cols.indexOf(q)]={c:'f0',g:'y'+k}})})});put(box,[dress(z,{marks:M,old:old,facts:t.facts})])}
    b.textContent=a?'Undo':o.button||'Change one cell';line.innerHTML=a&&o.say?'<p class="'+fresh(true)+'">'+o.say+'</p>':''}
  b.onclick=function(){draw(!on)};
  kit().watch(R.body,function(){var k=on;line.style.minHeight='';draw(true);line.style.minHeight=line.offsetHeight+'px';hold(box,[true,false],draw);draw(k)});return {fig:R.fig}};

/* ---------- test an arrow against the rows ---------- */
function groupsHTML(G,d){return '<div class="db-nf-g">'+G.map(function(g){return '<div class="'+(g.ok?'':'db-nf-no')+'"><b>'+vals(g.left)+'</b><span>'+(g.ok?vals(g.right[0]):X.list(g.right.map(vals)))+'</span><em>'+(g.rows.length===1?'one row':g.ok?plural(g.rows.length,'row')+', always the same':plural(g.rows.length,'row')+', they differ')+'</em></div>'}).join('')+'</div>'}
F.test=function(host,o){var R=open(host,o),t0=norm(o.table),A=o.arrows.map(X.arr),cur=o.open||0,more=false,set=A.length>1?pickList(R.body,A,function(i){cur=i;draw({a:i,m:more},true)}):null,box=mk('div','',R.body),line=sayBox(R.body),b=null;
  if(set)set(cur);
  if(o.add){var bar=mk('div','db-nf-one',R.body);R.body.insertBefore(bar,line);b=btn(bar,o.add.button||'Add a row');b.onclick=function(){more=!more;draw({a:cur,m:more},true)}}
  function draw(s,anim){var t=s.m?dress(t0,{rows:t0.rows.concat([o.add.row]),fresh:anim?[t0.rows.length]:[]}):t0,d=A[s.a],G=X.groups(t,d),M={},bad=G.filter(function(g){return !g.ok}),tx;
    G.forEach(function(g,k){g.rows.forEach(function(i){d.l.forEach(function(c){M[i+','+t.cols.indexOf(c)]={c:'f0',g:'l'+k,q:g.rows.length<2}});d.r.forEach(function(c){M[i+','+t.cols.indexOf(c)]={c:g.ok?'f1':'bad',g:'r'+k,q:g.rows.length<2}})})});
    put(box,[dress(t,{marks:M,lanes:[{l:d.l,r:d.r,k:bad.length?'no':''}]})]);mk('div','',box,groupsHTML(G,d));
    if(bad.length)tx='<span class="db-nf-no">'+vals(bad[0].left)+' goes with '+X.list(bad[0].right.map(vals))+'</span>, so '+hl(d.r)+' '+(d.r.length>1?'do':'does')+' <b>not</b> depend on '+hs(d.l)+'.';
    else tx=(G.every(function(g){return g.rows.length===1})?'No two rows share a value on the left, so these rows cannot disagree':'These rows agree with the arrow')+(!t.deps.length?'.':X.promised(t,d)?', and the rules of the business promise that it stays so.':', but no rule promises it, so a new row can break it.');
    line.innerHTML='<p class="'+fresh(anim)+'">'+tx+'</p>';if(b)b.textContent=s.m?'Undo':o.add.button||'Add a row'}
  kit().watch(R.body,function(){var S=[];A.forEach(function(_,i){S.push({a:i,m:false});if(o.add)S.push({a:i,m:true})});line.style.minHeight='';var m=0;hold(box,S,function(s){draw(s);m=Math.max(m,line.offsetHeight)});line.style.minHeight=m+'px';draw({a:cur,m:more})});return {fig:R.fig}};

/* ---------- why one fact is copied and another is not ---------- */
F.cause=function(host,o){var R=open(host,o),t=norm(o.table),A=o.arrows.map(X.arr),cur=o.open||0,set=pickList(R.body,A,function(i){cur=i;draw(i,true)}),box=mk('div','',R.body),line=sayBox(R.body);set(cur);
  function draw(i,anim){var d=A[i],G=X.groups(t,d),M={},big=G.slice().sort(function(a,b){return b.rows.length-a.rows.length})[0],n=0;
    G.forEach(function(g,k){g.rows.forEach(function(r,q){d.l.forEach(function(c){M[r+','+t.cols.indexOf(c)]={c:'f0',g:'l'+k,q:g.rows.length<2}});d.r.forEach(function(c){M[r+','+t.cols.indexOf(c)]={c:q?'copy':'f1',g:'r'+k+(q?'c':''),q:g.rows.length<2}});if(q)n++})});
    put(box,[dress(t,{marks:M,lanes:[{l:d.l,r:d.r,k:n?'no':''}]})]);
    line.innerHTML='<p class="'+fresh(anim)+'">'+(n?'<b>The left side repeats.</b> '+vals(big.left)+' is in '+big.rows.length+' rows, so '+vals(big.right[0])+' is written '+big.rows.length+' times. The striped cells are copies that add nothing.':'<b>The left side is unique.</b> Each '+(d.l.length===2?'pair':d.l.length>1?'set of values':'value')+' is in one row, so '+hl(d.r)+' is written once for it.'+again(t,d))+'</p>'}
  /* a value that comes twice on the right although the left side is unique is not a copy: say so with a value from the table */
  function again(t,d){if(d.r.length!==1)return '';var w=X.twins(t,d.r)[0];return w?' '+vals(w.left)+' appears '+plural(w.rows.length,'time')+', but each time it says something about a different row.':''}
  kit().watch(R.body,function(){var m=0;line.style.minHeight='';hold(box,A.map(function(_,i){return i}),function(i){draw(i);m=Math.max(m,line.offsetHeight)});line.style.minHeight=m+'px';draw(cur)});return {fig:R.fig}};

/* ---------- pick columns ---------- */
F.keys=function(host,o){var R=open(host,o),t=norm(o.table),mode=o.mode||'closure',pick=(o.pick||[]).slice(),box=mk('div',mode==='closure'?'db-nf-cl':'',R.body),line=sayBox(R.body);pick.forEach(function(c){if(t.cols.indexOf(c)<0)fail('no column '+c)});
  function flip(c){var i=pick.indexOf(c);if(i<0)pick.push(c);else pick.splice(i,1);pick=t.cols.filter(function(x){return pick.indexOf(x)>=0});draw(true)}
  function heads(){var f=document.activeElement&&box.contains(document.activeElement)?document.activeElement.getAttribute('data-c'):null;return function(){[].forEach.call(box.querySelectorAll('th button'),function(b){b.onclick=function(){flip(b.getAttribute('data-c'))};if(f&&b.getAttribute('data-c')===f)b.focus({preventScroll:true})})}}
  function inRows(){var P=X.tup(pick),g=X.twins(t,pick);if(!pick.length)return 'Every column is covered. Press a head to show it.';if(g.length)return 'Rows '+X.list(g[0].rows.map(function(i){return i+1}))+' share '+vals(g[0].left)+', so '+hump(P)+' is <b class="db-nf-no">not unique</b>.';
    var can=pick.filter(function(c){return pick.length>1&&!X.twins(t,pick.filter(function(x){return x!==c})).length}),s='No two rows share '+(pick.length>1?'all of these values':'a value')+', so '+hump(P)+' is <b>unique</b> in these rows. ';
    if(can.length){var left=pick.filter(function(c){return c!==can[can.length-1]});return s+'But '+hs(left)+' is already unique here, so '+hump(can[can.length-1])+' can go: it is <b class="db-nf-no">not minimal</b>.'}
    if(pick.length>1)s+='Cover '+(pick.length===2?'either column':'any of them')+' and a value repeats, so it is <b>minimal</b> too. ';
    if(!t.deps.length)return s;return s+(X.unique(t,pick)?'The rules promise this for every row, so it is a <b class="db-nf-yes">candidate key</b>.':'But no rule promises it, and one new row can end it, so it is <b class="db-nf-no">not a candidate key</b>.')}
  function draw(anim){var back=heads();if(mode==='unique'){var tw=[];X.twins(t,pick.length?pick:t.cols).forEach(function(g){if(pick.length)g.rows.forEach(function(i){pick.forEach(function(c){tw.push(i+','+t.cols.indexOf(c))})})});put(box,[dress(t,{kt:{vis:pick,marks:tw}})]);line.innerHTML='<p class="'+fresh(anim)+'">'+inRows()+'</p>';back();return}
    var f=X.follow(pick,X.deps(t)),st={},rest=t.cols.filter(function(c){return f.all.indexOf(c)<0});pick.forEach(function(c){st[c]=0});f.steps.forEach(function(s,i){s.add.forEach(function(c){st[c]=i+1})});
    /* the heads become buttons before the table is fitted, so this repeats put() with its own heads */
    box.innerHTML='<div class="db-kit-rows">'+kit().dHTML(t)+'</div>';var d=box.querySelector('.db-kit-d'),H=d.querySelectorAll('thead th');d.classList.add('db-kit-kt');tag(d,t);
    t.cols.forEach(function(c,j){var h=H[j],s=st[c],cl=s==null?'':s?'db-nf-got':'db-nf-in';h.innerHTML='<button type="button" data-c="'+esc(c)+'" aria-label="'+esc(c)+(s==null?', not reached. Press to pick it.':s?', settled in step '+s+'. Press to pick it.':', picked. Press to drop it.')+'">'+(t.pk.indexOf(c)>=0?'<i></i>':'')+'<span>'+brk(c)+'</span><em>'+(s==null?'':s||'✓')+'</em></button>';if(cl){h.classList.add(cl);cellsOf(d).forEach(function(r){r[j].classList.add(cl);if(anim&&s&&!kit().calm()){r[j].classList.add('db-nf-new');r[j].style.setProperty('--i',s)}})}});
    kit().rowsFit(box.firstChild);back();
    var P=hump(X.tup(pick)),tx='';if(!pick.length)tx='<p>Press a column head to pick it.</p>';else{
      tx='<ul class="db-nf-st">'+f.steps.map(function(s,i){return '<li'+(anim&&!kit().calm()?' class="db-nf-new" style="--i:'+(i+1)+'"':'')+'><i>'+(i+1)+'</i><span>'+hs(s.l)+' '+(s.l.length>1?'settle':'settles')+' '+hl(s.add)+'.</span></li>'}).join('')+'</ul><p style="margin-top:8px">';
      if(rest.length)tx+=(f.steps.length?'The arrows stop here':'No arrow starts from '+(pick.length>1?'these columns alone':'this column alone'))+', without '+hl(rest)+', so '+P+' is <b class="db-nf-no">not unique</b>.';
      else{var can=X.removable(t,pick),less=can.length?pick.filter(function(c){return c!==can[can.length-1]}):[];tx+='That is every column, so '+P+' is <b>unique</b>. '+(can.length?'But '+hs(less)+' reaches them all without '+hump(can[can.length-1])+', so it is <b class="db-nf-no">not minimal</b>.':(pick.length===1?'One column cannot be made smaller, so':pick.length===2?'Neither column does it alone, so':'No column can be left out, so')+' it is a <b class="db-nf-yes">candidate key</b>.')}
      tx+='</p>'}
    line.innerHTML=tx}
  kit().watch(R.body,function(){var k=pick;box.style.minHeight=line.style.minHeight='';var m=0;(mode==='unique'?[k,t.cols.slice(0,2),t.cols.slice(-2)]:X.keys(t).concat([k,t.cols])).forEach(function(p){pick=p.slice();draw();m=Math.max(m,line.offsetHeight)});line.style.minHeight=m+'px';pick=k;draw()});return {fig:R.fig}};

/* ---------- the candidate keys as brackets ---------- */
function keyLanes(K){return K.map(function(k){return {l:k,k:'key'}})}
function keyText(ks,N,pk){return '<p><b>'+(ks.length>1?'Candidate keys':'Candidate key')+':</b> '+ks.map(hs).join('; ')+'.</p><p><b>'+(N.length>1?'Non-key columns':'Non-key column')+':</b> '+(N.length?hump(N.join(', ')):'none, every column belongs to a key')+'.</p>'}
F.keyparts=function(host,o){var R=open(host,o),T=o.tables.map(norm),cur=o.open||0,set=T.length>1?kit().tabs(R.body,T.map(function(t){return t.name}),function(i){cur=i;draw(i,true)}):null,box=mk('div','',R.body);if(set)set(cur);
  function draw(i,anim){var t=T[i],ks=X.keys(t),N=X.nonkey(t,ks),M={};t.rows.forEach(function(_,r){t.cols.forEach(function(c,j){if(N.indexOf(c)<0)M[r+','+j]={c:'f0',g:'k'}})});put(box,[dress(t,{lanes:keyLanes(ks),marks:M})]);var s=mk('div','db-nf-say'+fresh(anim),box,keyText(ks,N));s.setAttribute('aria-live','polite')}
  kit().watch(R.body,function(){hold(box,T.map(function(_,i){return i}),draw);draw(cur)});return {fig:R.fig}};

/* ---------- judging a form ---------- */
var IC={ok:'<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M3 10l4 4 8-10"/></svg>','break':'<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M4 4l10 10M14 4L4 14"/></svg>',skip:'<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M4 9h10"/></svg>'},SR={ok:'Allowed. ','break':'Breaks the form. ',skip:'Not asked. '};
F.verdict=function(host,o){var R=open(host,o),t0=norm(o.table),pks=o.pks||[t0.pk],forms=(o.forms||['3']).map(String),s={f:o.open||0,p:0,w:false},t1=null,row=mk('div','db-nf-row',R.body),row2=null,w=null;
  if(o.without){if(t0.pk.indexOf(o.without)>=0||pks.length>1)fail('"without" needs one primary key that does not hold '+o.without);t1=X.take(t0,t0.cols.filter(function(c){return c!==o.without}),t0.name,t0.pk)}
  if(forms.length>1)kit().tabs(row,forms.map(function(f){return X.NAME[f]}),function(i){s.f=i;draw(s,true)})(s.f);
  if(pks.length>1){row2=mk('div','db-nf-row',R.body);mk('span','',row2,'Primary key');kit().tabs(row2,pks.map(X.tup),function(i){s.p=i;draw(s,true)})}
  var box=mk('div','',R.body);if(t1){w=btn(mk('div','db-nf-one',R.body),'Take '+o.without+' out');w.onclick=function(){s.w=!s.w;draw(s,true)}}
  function draw(z,anim){var t=dress(z.w?t1:t0,{pk:pks[z.p]}),f=forms[z.f],v=X.judge(t,f),M={};v.breaks.forEach(function(b,i){repeats(t,b.l.concat(b.col),'bad',M)});
    put(box,[dress(t,{marks:M,lanes:X.deps(t).map(function(d){return {l:d.l,r:d.r,k:v.breaks.some(function(b){return X.tup(b.l)===X.tup(d.l)})?'no':''}})})]);
    var h='<p><b>'+(v.keys.length>1?'Candidate keys':'Candidate key')+':</b> '+v.keys.map(hs).join('; ')+'. <b class="db-nf-nb">Non-key:</b> '+(v.nonkey.length?hump(v.nonkey.join(', ')):'none')+'.</p>';
    h+=v.note?'<p>'+hump(v.note)+'</p>':'<ul class="db-nf-j">'+v.items.map(function(i){return '<li class="db-nf-'+i.state+'">'+IC[i.state]+'<div><b>'+ha(i)+'</b><p><span class="db-kit-sr">'+SR[i.state]+'</span>'+hump(i.why)+'</p></div></li>'}).join('')+'</ul>';
    h+='<p style="margin-top:8px"><b>'+X.NAME[f]+(f==='2'?' with this primary key':'')+': <span class="db-nf-'+(v.ok?'yes">yes':'no">no')+'</span>.</b></p>';
    var e=mk('div','db-nf-say'+fresh(anim),box,h);e.setAttribute('aria-live','polite');if(w)w.textContent=z.w?'Put '+o.without+' back':'Take '+o.without+' out'}
  kit().watch(R.body,function(){var S=[];forms.forEach(function(_,f){pks.forEach(function(_,p){S.push({f:f,p:p,w:false});if(t1)S.push({f:f,p:p,w:true})})});hold(box,S,draw);draw(s)});return {fig:R.fig}};

/* ---------- tables that split and join, with the columns that travel ---------- */
function mover(R){var run=[],gh=[];
  function stop(){run.forEach(function(a){try{a.cancel()}catch(e){}});run=[];gh.forEach(function(g){g.remove()});gh=[]}
  function rel(e){var a=e.getBoundingClientRect(),b=R.body.getBoundingClientRect();return {x:a.left-b.left,y:a.top-b.top}}
  function snap(ts,ds){return ts.map(function(t,i){return {t:t,at:rel(ds[i]),cells:cellsOf(ds[i]).map(function(r){return r.map(rel)})}})}
  /* pairs: [{a:{t,r,c}, b:{t,r,c}}] from the old picture to the new one */
  function go(old,ts,ds,pairs){if(kit().calm()||!ds[0].animate)return;R.body.style.position='relative';var T={duration:320,easing:'cubic-bezier(.3,.7,.2,1)'};
    ts.forEach(function(t,i){var was=old.filter(function(q){return q.t.name===t.name})[0],n=rel(ds[i]);if(was){var dx=was.at.x-n.x,dy=was.at.y-n.y;if(Math.abs(dx)+Math.abs(dy)>1)run.push(ds[i].animate([{transform:'translate('+dx+'px,'+dy+'px)'},{transform:'none'}],T))}else run.push(ds[i].animate([{opacity:0},{opacity:1}],T))});
    pairs.forEach(function(p){var f=old[p.a.t].cells[p.a.r][p.a.c],c=cellsOf(ds[p.b.t])[p.b.r][p.b.c],e=rel(c),g=mk('div','db-nf-ghost',R.body,esc(ts[p.b.t].rows[p.b.r][p.b.c]));g.setAttribute('aria-hidden','true');gh.push(g);
      var a=g.animate([{transform:'translate('+f.x+'px,'+f.y+'px)'},{transform:'translate('+e.x+'px,'+e.y+'px)'}],Object.assign({fill:'both'},T));run.push(a);a.onfinish=function(){g.remove()}})}
  return {stop:stop,snap:snap,go:go}}
/* which cells of the wide table feed which cells of the narrow one */
function feeds(wide,wi,part,pi,cols,back){var out=[];wide.rows.forEach(function(r,i){part.rows.forEach(function(q,k){if(part.cols.every(function(c,j){return String(q[j])===String(r[wide.cols.indexOf(c)])}))cols.forEach(function(c){var a={t:wi,r:i,c:wide.cols.indexOf(c)},b={t:pi,r:k,c:part.cols.indexOf(c)};out.push(back?{a:b,b:a}:{a:a,b:b})})})});return out}
function fkNotes(ts){var L=X.links(ts);return ts.map(function(t,i){var f={};L.forEach(function(l){if(l.from===i)l.cols.forEach(function(c){(f[c]=f[c]||[]).push(ts[l.to].name)})});return f})}
var WORD=['No','One','Two','Three','Four','Five','Six'];
F.split=function(host,o){var R=open(host,o),S=X.stages(Object.assign({},o,{table:norm(o.table)})),n=S.length,cur=n-1,L=o.labels,box,area,line,mv,seen=null;
  var names=S.map(function(s,i){if(!L)return WORD[s.tables.length]+' table'+(s.tables.length>1?'s':'');var x=L[i]||'';if(n>2)x=x.replace(/ normal form$/,'');return x.charAt(0).toUpperCase()+x.slice(1)}),set=kit().tabs(R.body,names,function(i){show(i)});set(cur);
  box=mk('div','',R.body);area=mk('div','',box);line=sayBox(box);mv=mover(R);
  function view(i){var s=S[i],next=i<n-1?S[i+1].move:null,fk=fkNotes(s.tables);return s.tables.map(function(t,k){var M={},la=[];
      if(k===0&&next){repeats(t,next.l.concat(next.r),'f0',M);la.push({l:next.l,r:next.r,k:'no'})}
      if(k===0&&o.keys&&i===0)la=la.concat(keyLanes(X.keys(t)));
      if(s.move&&k===s.tables.length-1)t.rows.forEach(function(_,r){s.move.r.forEach(function(c){M[r+','+t.cols.indexOf(c)]={c:'f1',g:'m'}})});
      return dress(t,{marks:M,lanes:la,fk:fk[k]})})}
  function text(i){var s=S[i],out='';if(s.move){var many=s.move.r.length>1;out=hl(s.move.r)+' moved to '+hump(s.to)+' with a copy of '+hl(s.move.l)+', and '+hl(s.move.l)+' '+(s.move.l.length>1?'stay':'stays')+' in '+hump(s.tables[0].name)+' as a foreign key.';
      if(X.tup(s.tables[0].pk)!==X.tup(S[i-1].tables[0].pk))out+=' The primary key of '+hump(s.tables[0].name)+' is now '+hs(s.tables[0].pk)+'.'}
    if(i<n-1){var d=S[i+1].move,g=X.twins(s.tables[0],d.l).sort(function(a,b){return b.rows.length-a.rows.length})[0];out+=(out?' ':'')+(i&&n>2?'Next, ':'')+hs(d.l)+' '+(d.l.length>1?'decide':'decides')+' '+hl(d.r)+' and is not unique'+(g?': '+vals(g.left)+' is in '+g.rows.length+' rows.':'.')}
    else if(!L&&X.lowest(s.tables)==='bc')out+=' Every table is now in Boyce-Codd normal form.';
    return (i===0&&o.keys?'Unique: '+X.keys(s.tables[0]).map(hs).join(' and ')+'. ':'')+out}
  function draw(i,anim){var v=view(i),ds=put(area,v);seen={ts:v,ds:ds};line.innerHTML='<p class="'+fresh(anim)+'">'+text(i)+'</p>'}
  function show(i){mv.stop();var old=mv.snap(seen.ts,seen.ds),a=cur;cur=i;draw(i,true);if(Math.abs(a-i)!==1){mv.go(old,seen.ts,seen.ds,[]);return}
    var up=Math.max(a,i),part=S[up].tables.length-1,m=S[up].move;mv.go(old,seen.ts,seen.ds,feeds(S[up-1].tables[0],0,S[up].tables[part],part,m.r,i<a))}
  kit().watch(R.body,function(){mv.stop();holdWide(box,S.map(function(_,i){return i}),draw);draw(cur)});return {fig:R.fig,show:function(i){set(i);show(i)}}};

F.merge=function(host,o){var R=open(host,o),P=o.parts.map(norm),I=norm(o.into),j=X.joinAll(P),rows=X.reorder(j,I.cols),cur=1,box,area,line,mv,seen=null;
  function flat(r){return r.map(function(x){return JSON.stringify(x.map(String))}).sort().join()}if(flat(rows)!==flat(I.rows))fail('the parts do not join to '+I.name);
  var set=kit().tabs(R.body,[WORD[P.length]+' tables','One wide table'],function(i){show(i)});set(cur);box=mk('div','',R.body);area=mk('div','',box);line=sayBox(box);mv=mover(R);
  var D=X.deps(I).filter(function(d){return !X.unique(I,d.l)}),M={},copies=0;D.forEach(function(d,k){X.groups(I,d).forEach(function(g,q){if(g.rows.length>1){copies+=(g.rows.length-1)*d.r.length;g.rows.forEach(function(r){d.l.concat(d.r).forEach(function(c){M[r+','+I.cols.indexOf(c)]={c:'f'+k%3,g:k+'.'+q}})})}})});
  function draw(i,anim){var v;if(i)v=[dress(I,{marks:M})];else{var f=fkNotes(P);v=P.map(function(t,k){return dress(t,{fk:f[k]})})}seen={ts:v,ds:put(area,v)};
    line.innerHTML='<p class="'+fresh(anim)+'">'+(i?'A report reads one table and needs no join, but '+plural(copies,'cell')+' of it '+(copies===1?'is a copy':'are copies')+' that an update must find.':'Every fact is written once. A report that needs all of it must join '+P.length+' tables.')+'</p>'}
  function show(i){if(i===cur)return;mv.stop();var old=mv.snap(seen.ts,seen.ds);cur=i;draw(i,true);var pairs=[];P.forEach(function(p,k){if(k)pairs=pairs.concat(feeds(I,0,p,k,p.cols.filter(function(c){return P[0].cols.indexOf(c)<0}),i===1))});mv.go(old,seen.ts,seen.ds,pairs)}
  kit().watch(R.body,function(){mv.stop();holdWide(box,[0,1],draw);draw(cur)});return {fig:R.fig}};

/* ---------- a split that loses what belonged together ---------- */
F.lossy=function(host,o){var R=open(host,o),t=norm(o.table),z=X.lossy(t,o.left,o.right),a=mk('div','',R.body),l1=mk('div','db-nf-say',R.body,'<p>Cut into two tables:</p>'),b=mk('div','',R.body),l2=mk('div','db-nf-say',R.body,'<p>Joined again'+(z.on.length?' on '+hl(z.on):'')+':</p>'),c=mk('div','',R.body),M={};l2.style.marginTop=l1.style.marginTop='16px';
  z.wrong.forEach(function(r){t.cols.forEach(function(_,j){M[r+','+j]={c:'bad',g:'w'}})});
  mk('div','db-nf-say',R.body,'<p>'+(z.wrong.length?'<b class="db-nf-no">'+(z.wrong.length===1?'One of these rows was':WORD[z.wrong.length]?WORD[z.wrong.length]+' of these rows were':z.wrong.length+' of these rows were')+' never stored.</b> '+hl(z.on)+' is not unique in either part, so the join pairs rows that do not belong together.':'The join gives back exactly the original rows.')+'</p>');
  kit().watch(R.body,function(){put(a,[t]);put(b,[dress(z.left,{title:false}),dress(z.right,{title:false})]);put(c,[{name:t.name,title:false,cols:t.cols,pk:[],rows:z.rows,marks:M,wrong:z.wrong}])});return {fig:R.fig}};

/* ---------- the ladder ---------- */
F.ladder=function(host,o){var R=open(host,o),A=o.toggles.map(X.arr),on=A.map(function(a){return (o.on||[]).some(function(x){return X.show(x)===X.show(a)})}),bar=mk('div','db-nf-sw',R.body),box=mk('div','db-nf-big',R.body),line=sayBox(R.body),hol=mk('div','',R.body),lad=mk('ol','db-nf-l',hol);lad.setAttribute('reversed','');
  var B=A.map(function(a,i){var b=mk('button','',bar,'<span>'+ha(a)+'</span>');b.type='button';b.setAttribute('role','switch');b.onclick=function(){on[i]=!on[i];draw(on)};return b});
  function draw(w){var base={l:o.pk,r:o.cols.filter(function(c){return o.pk.indexOf(c)<0})},t={name:o.name||'',cols:o.cols,pk:o.pk,rows:[],deps:[base].concat(A.filter(function(_,i){return w[i]}))},h=X.highest(t),k=X.keys(t),N=X.nonkey(t,k);
    B.forEach(function(b,i){b.setAttribute('aria-checked',String(!!w[i]))});var br=h.by?h.by.breaks.map(function(x){return X.show(x)}):[];
    put(box,[dress(t,{title:false,lanes:t.deps.map(function(d,i){return {l:d.l,r:d.r,k:i&&br.indexOf(X.show(d))>=0?'no':''}})})]);
    line.innerHTML='<p style="text-align:center"><b>'+(k.length>1?'Candidate keys':'Candidate key')+':</b> '+k.map(hs).join('; ')+'. <b class="db-nf-nb">Non-key:</b> '+(N.length?N.join(', '):'none')+'.</p>';
    var top=X.ORDER.indexOf(h.form);lad.innerHTML=X.ORDER.slice().reverse().map(function(f){var i=X.ORDER.indexOf(f),st=i<=top?'ok':i===top+1?'break':'over',tx=st==='ok'?(i===top?'<b>Highest form reached</b>':'Passed'):st==='break'?h.by.breaks.map(function(b){return ha(b)+': '+esc(b.why)}).join(' '):'Not reached, because a lower form already fails.';return '<li class="db-nf-'+st+'"><b>'+X.NAME[f]+'</b><span>'+tx+'</span></li>'}).join('');lad.setAttribute('aria-live','polite')}
  kit().watch(R.body,function(){box.style.minHeight=hol.style.minHeight='';var a=0,b=0;for(var m=0;m<1<<A.length;m++){draw(A.map(function(_,i){return !!(m>>i&1)}));a=Math.max(a,box.offsetHeight);b=Math.max(b,lad.offsetHeight)}box.style.minHeight=a+'px';box.style.display='flex';box.style.flexDirection='column';box.style.justifyContent='flex-end';hol.style.minHeight=(b+16)+'px';draw(on)});return {fig:R.fig}};

/* one entry for a question's fig:{sys:'db-nf',kind:'table',...} */
F.figure=function(host,o){var q=Object.assign({},o),k=o.kind||'table';delete q.kind;if(k==='figure'||!F[k])fail('no figure kind "'+k+'" ('+Object.keys(F).filter(function(x){return x!=='figure'}).join(', ')+')');return F[k](host,q)};
return F})();
