/* test-logic figures: truth table, pair comparator, pair matrix, determination flip, XOR stepper. Each takes a host
   (element or id) and an options object, draws inside FIGK.figure when the figure kit is on the page, opens on the
   example it is given (complete first), and uses at most two control kinds. Classes start with test-logic-. */
var TL_FIG=(function(E){
'use strict';
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function hostEl(h){var e=typeof h==='string'?document.getElementById(h):h;if(!e)throw new Error('test-logic: no element '+h);return e}
/* p_a, p_{a=true} -> subscripts */
function sub(s){return esc(s).replace(/p_\{([^}]*)\}|p_([A-Za-z0-9]+)/g,function(m,a,b){return 'p<span class="sub">'+(a||b)+'</span>'})}
function TF(b){return b?'T':'F'}
function list(a){a=a.map(String);if(a.length<2)return a.join('');return a.slice(0,-1).join(', ')+' and '+a[a.length-1]}
function rowsText(a){return a.length===1?'row '+a[0]:'rows '+list(a)}
function fig(host,html,o){
  TL_css();var h=hostEl(host),inner='<div class="test-logic-fig'+(o.full?' test-logic-full':'')+'">'+html+'</div>';
  if(typeof window!=='undefined'&&window.FIGK&&window.FIGK.figure){window.FIGK.figure(h,{html:inner,caption:o.caption||'',src:o.src||'',max:o.max||640});}
  else h.innerHTML='<figure class="fk">'+inner+(o.caption?'<figcaption>'+o.caption+'</figcaption>':'')+'</figure>';
  return h.querySelector('.test-logic-fig');
}
function seg(cls,items,cur){return '<span class="sm test-logic-seg '+(cls||'')+'" role="group">'+items.map(function(it){
  return '<button type="button" data-v="'+esc(it.v)+'" aria-pressed="'+(String(it.v)===String(cur))+'">'+(it.html||esc(it.label))+'</button>'}).join('')+'</span>'}
function press(group,v){[].forEach.call(group.querySelectorAll('button'),function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-v')===String(v)))})}
function pText(P){return 'p = '+esc(P.text)}
function clauseName(P,c){var cl=E.clauses(P);if(c==null)return null;if(typeof c==='number')return cl[c];var k=String(c).replace(/\s+/g,'');for(var i=0;i<cl.length;i++)if(cl[i].replace(/\s+/g,'')===k)return cl[i];throw new Error('test-logic: "'+c+'" is not a clause of '+P.text)}
function opts(o){return {infeasible:o.infeasible,constraint:o.constraint}}
/* the expression with clause values written in: T ∧ (T ∨ F) */
function withValues(P,vals){var names={};P.clauses.forEach(function(c){names[c.key]=TF(vals[c.name])});return E._.show(P.tree,{names:names})}

/* ---------------------------------------------------------------- truth table */
function truthTable(host,o){
  o=o||{};var P=E.parse(o.P),cl=E.clauses(P),t=E.table(P,opts(o)),major=clauseName(P,o.major),choose=o.choose!==false;
  var head='<p class="test-logic-p">'+pText(P)+'</p>'+(choose?'<div class="test-logic-ctl"><span>Major clause</span>'+seg('',cl.map(function(c){return {v:c,label:c}}),major)+'</div>':'')+
    '<div class="test-logic-tw"></div><p class="test-logic-note" aria-live="polite"></p>';
  var root=fig(host,head,o),tw=root.querySelector('.test-logic-tw'),note=root.querySelector('.test-logic-note');
  function draw(){
    var d=major?E.det(P,major):null,pc=major&&o.pc!==false;
    var h='<table class="test-logic-tt"><thead><tr><th class="n" scope="col" aria-label="row"></th>'+
      cl.map(function(c){return '<th scope="col"'+(c===major?' class="maj"':'')+'>'+esc(c)+'</th>'}).join('')+'<th class="pcol" scope="col">p</th>'+
      (pc?'<th scope="col">'+sub('p_'+(/^\w+$/.test(major)?major:'{'+major+'}'))+'</th>':'')+'</tr></thead><tbody>';
    t.rows.forEach(function(r){
      var cls=r.infeasible?'inf':major?(r.det[major]?'on':'off'):'';
      h+='<tr class="'+cls+'"><td class="n">'+r.n+'</td>'+cl.map(function(c){return '<td class="'+(c===major?'maj':'')+(r.v[c]?'':' f')+'">'+TF(r.v[c])+'</td>'}).join('')+
        '<td class="pcol'+(r.p?'':' f')+'">'+TF(r.p)+'</td>'+(pc?'<td>'+(r.det[major]?'T':'')+'</td>':'')+'</tr>';
    });
    tw.innerHTML=h+'</tbody></table>';
    if(!major){note.innerHTML=o.note||'';return}
    var pcs=sub('p_'+(/^\w+$/.test(major)?major:'{'+major+'}'));
    note.innerHTML=d.never?'<b>'+esc(major)+'</b> never determines p: '+pcs+' = false, so no test can make it active.':
      d.always?'<b>'+esc(major)+'</b> determines p in every row: '+pcs+' = true.':
      '<b>'+esc(major)+'</b> determines p in '+rowsText(d.rows)+': '+pcs+' = '+esc(d.final)+'.';
  }
  if(choose){var g=root.querySelector('.test-logic-seg');g.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var v=b.getAttribute('data-v');major=major===v?null:v;press(g,major);draw()})}
  draw();
  return {el:root,set:function(m){major=clauseName(P,m);if(choose)press(root.querySelector('.test-logic-seg'),major);draw()},major:function(){return major}};
}

/* ---------------------------------------------------------------- pair comparator */
function comparator(host,o){
  o=o||{};var P=E.parse(o.P),cl=E.clauses(P),t=E.table(P),major=clauseName(P,o.major||cl[0]),N=t.rows.length;
  var rows=(o.rows||[1,1+N/2]).slice(0,2).map(Number);
  function opt(sel){return t.rows.map(function(r){return '<option value="'+r.n+'"'+(r.n===sel?' selected':'')+'>row '+r.n+' ('+r.vals.map(TF).join(' ')+')</option>'}).join('')}
  var html='<p class="test-logic-p">'+pText(P)+', major clause <b>'+esc(major)+'</b></p>'+
    '<div class="test-logic-ctl"><label>Pair: <select data-i="0" aria-label="First row">'+opt(rows[0])+'</select></label><label>with <select data-i="1" aria-label="Second row">'+opt(rows[1])+'</select></label></div>'+
    '<div class="test-logic-tw"></div><ul class="test-logic-checks" aria-live="polite"></ul><p class="test-logic-verdict" aria-live="polite"></p>';
  var root=fig(host,html,o),tw=root.querySelector('.test-logic-tw'),ul=root.querySelector('.test-logic-checks'),vd=root.querySelector('.test-logic-verdict');
  root.classList.add('test-logic-cmp');
  var d=E.det(P,major),pcs=sub('p_'+(/^\w+$/.test(major)?major:'{'+major+'}'));
  function draw(){
    var i=rows[0],j=rows[1],k=E.pairCheck(P,major,i,j),A=t.rows[i-1],B=t.rows[j-1],compact=N>8;
    var h='<table class="test-logic-tt"><thead><tr><th class="n"></th>'+cl.map(function(c){return '<th'+(c===major?' class="maj"':'')+'>'+esc(c)+'</th>'}).join('')+'<th class="pcol">p</th></tr></thead><tbody>';
    t.rows.forEach(function(r){
      var which=r.n===i?'r1':r.n===j?'r2':'';
      if(compact&&!which)return;
      h+='<tr class="'+(which||'dim')+'"><td class="n">'+r.n+'</td>'+cl.map(function(c){var df=which&&c!==major&&A.v[c]!==B.v[c];return '<td class="'+(c===major?'maj':'')+(df?' diff':'')+'">'+TF(r.v[c])+'</td>'}).join('')+'<td class="pcol">'+TF(r.p)+'</td></tr>';
    });
    tw.innerHTML=h+'</tbody></table>';
    function li(ok,txt){return '<li><span class="g '+(ok?'y':'no')+'" aria-label="'+(ok?'yes':'no')+'">'+(ok?'✓':'✗')+'</span><span>'+txt+'</span></li>'}
    var m=esc(major),same=i===j;
    var l1=k.majorDiffers?m+' differs: '+TF(A.v[major])+' in row '+i+', '+TF(B.v[major])+' in row '+j+'.':m+' is '+TF(A.v[major])+' in both rows'+(same?' (it is the same row)':'')+'.';
    var l2=k.determinesBoth?m+' determines p in both rows ('+pcs+' = '+esc(d.final)+').':
      (k.determinesA||k.determinesB)?m+' determines p in row '+(k.determinesA?i:j)+' but not in row '+(k.determinesA?j:i)+' ('+pcs+' = '+esc(d.final)+').':m+' determines p in neither row ('+pcs+' = '+esc(d.final)+').';
    var l3=k.pDiffers?'p differs: '+TF(A.p)+' in row '+i+', '+TF(B.p)+' in row '+j+'.':'p is '+TF(A.p)+' in both rows.';
    var l4=cl.length<2?'There are no minor clauses.':k.minorsEqual?'The minor clauses are the same in both rows.':'The minor clause'+(k.minorDiff.length>1?'s ':' ')+list(k.minorDiff.map(esc))+(k.minorDiff.length>1?' differ.':' differs.');
    ul.innerHTML=li(k.majorDiffers,l1)+li(k.determinesBoth,l2)+li(k.pDiffers,l3)+li(k.minorsEqual,l4);
    function pill(c,ok){return '<span class="test-logic-crit '+(ok?'y':'no')+'">'+c+'</span>'}
    var met=['GACC','CACC','RACC'].filter(function(c){return k[c]});
    vd.innerHTML=pill('GACC',k.GACC)+pill('CACC',k.CACC)+pill('RACC',k.RACC)+'<br>'+
      (met.length===3?'Rows '+i+' and '+j+' satisfy all three for '+m+'.':
       met.length?'Rows '+i+' and '+j+' satisfy '+list(met)+' for '+m+', not '+(k.CACC?'RACC':'CACC or RACC')+'.':
       'Rows '+i+' and '+j+' are not a pair for '+m+' under any of the three: '+(!k.majorDiffers?m+' must be true in one row and false in the other.':m+' must determine p in both rows.'));
  }
  [].forEach.call(root.querySelectorAll('select'),function(s){s.addEventListener('change',function(){rows[+s.getAttribute('data-i')]=+s.value;draw()})});
  draw();
  return {el:root,set:function(i,j){rows=[+i,+j];[].forEach.call(root.querySelectorAll('select'),function(s,x){s.value=String(rows[x])});draw()},rows:function(){return rows.slice()}};
}

/* ---------------------------------------------------------------- pair matrix */
var WHY={GACC:'GACC pairs any row where {m} is true and determines p with any row where {m} is false and determines p.',
  CACC:'CACC keeps the GACC pairs where p also differs between the two rows.',
  RACC:'RACC keeps the GACC pairs where every minor clause is the same, so each row has at most one partner.'};
function pairMatrix(host,o){
  o=o||{};var sets=[{P:E.parse(o.P),major:o.major,label:o.label}];
  if(o.alt)sets.push({P:E.parse(o.alt.P),major:o.alt.major,label:o.alt.label});
  sets.forEach(function(s){s.major=clauseName(s.P,s.major||E.clauses(s.P)[0]);s.label=s.label||s.P.text});
  var crit=String(o.crit||'GACC').toUpperCase(),cur=0;
  var html='<p class="test-logic-p"></p><div class="test-logic-ctl"><span class="test-logic-g"><span>Criterion</span>'+seg('test-logic-cr',['GACC','CACC','RACC'].map(function(c){return {v:c,label:c}}),crit)+'</span>'+
    (sets.length>1?'<span class="test-logic-g"><span>Predicate</span>'+seg('test-logic-ps',sets.map(function(s,i){return {v:i,label:s.label}}),0)+'</span>':'')+'</div>'+
    '<div class="test-logic-tw"></div><p class="test-logic-note" aria-live="polite"></p>';
  var root=fig(host,html,o),tw=root.querySelector('.test-logic-tw'),note=root.querySelector('.test-logic-note'),pl=root.querySelector('.test-logic-p');
  var cache={};
  function draw(){
    var s=sets[cur],P=s.P,m=s.major,cl=E.clauses(P),t=E.table(P),key=cur+'';
    pl.innerHTML=pText(P)+', major clause <b>'+esc(m)+'</b>';
    var T=t.rows.filter(function(r){return r.v[m]}),F=t.rows.filter(function(r){return !r.v[m]});
    var keep={};E.pairs(P,m,crit).forEach(function(p){keep[p[0]+','+p[1]]=1});
    var minor=function(r){return cl.filter(function(c){return c!==m}).map(function(c){return TF(r.v[c])}).join('')};
    if(cache.key!==key){
      var h='<table class="test-logic-pm"><thead><tr><th class="corner">'+esc(m)+' = T, rows<br>'+esc(m)+' = F, columns</th>'+F.map(function(r){
        return '<th scope="col"'+(r.det[m]?'':' class="nd"')+'>'+r.n+'<small>'+minor(r)+'  p='+TF(r.p)+'</small></th>'}).join('')+'</tr></thead><tbody>';
      T.forEach(function(r){h+='<tr><th scope="row"'+(r.det[m]?'':' class="nd"')+'>'+r.n+'<small>'+minor(r)+'  p='+TF(r.p)+'</small></th>'+
        F.map(function(c){return '<td data-k="'+r.n+','+c.n+'"'+(r.det[m]&&c.det[m]?'':' class="nd"')+'></td>'}).join('')+'</tr>'});
      tw.innerHTML=h+'</tbody></table>';cache.key=key;
    }
    var n=0;
    [].forEach.call(tw.querySelectorAll('td[data-k]'),function(td){
      if(td.classList.contains('nd'))return;var k=td.getAttribute('data-k'),on=!!keep[k];if(on)n++;
      td.className=on?'k':'x';td.textContent=on?'('+k.replace(',',', ')+')':'';
      td.title=on?'':crit==='CACC'?'p is the same in both rows':crit==='RACC'?'a minor clause differs':'';
    });
    var g=E.pairs(P,m,'GACC').length,dropped=g-n;
    var minorTxt=cl.length>1?'Minor clauses in each header: '+cl.filter(function(c){return c!==m}).map(esc).join(', ')+'. ':'';
    note.innerHTML='<b>'+crit+': '+n+' pair'+(n===1?'':'s')+'.</b> '+WHY[crit].replace(/\{m\}/g,esc(m))+
      (crit!=='GACC'?(dropped?' It drops '+dropped+' of the '+g+' GACC pairs.':' Here it drops none of the '+g+' GACC pairs.'):'')+
      ' Hatched rows and columns: '+esc(m)+' does not determine p there.';
  }
  root.querySelector('.test-logic-cr').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;crit=b.getAttribute('data-v');press(this,crit);draw()});
  var ps=root.querySelector('.test-logic-ps');
  if(ps)ps.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;cur=+b.getAttribute('data-v');press(this,cur);draw()});
  draw();
  return {el:root,crit:function(c){if(!c)return crit;crit=String(c).toUpperCase();press(root.querySelector('.test-logic-cr'),crit);draw()},
    show:function(i){cur=+i;if(ps)press(ps,cur);draw()},count:function(){return E.pairs(sets[cur].P,sets[cur].major,crit).length}};
}

/* ---------------------------------------------------------------- determination first: flip the major clause */
function flip(host,o){
  o=o||{};var P=E.parse(o.P),cl=E.clauses(P),major=clauseName(P,o.major||cl[0]),t=E.table(P),minors=cl.filter(function(c){return c!==major});
  var start=o.minors||null;
  if(!start){var r0=t.rows.filter(function(r){return r.det[major]})[0]||t.rows[0];start={};minors.forEach(function(c){start[c]=r0.v[c]})}
  var vals={};minors.forEach(function(c){vals[c]=start[c]!==undefined?!!start[c]:true});
  var html='<p class="test-logic-p">'+pText(P)+'</p>'+(minors.length?'<div class="test-logic-ctl"><span>Minor clauses</span>'+
    '<span class="sm test-logic-seg" role="group">'+minors.map(function(c){return '<button type="button" data-c="'+esc(c)+'" aria-pressed="false"></button>'}).join('')+'</span></div>':'')+
    '<div class="test-logic-flip"></div><p class="test-logic-note" aria-live="polite"></p>';
  var root=fig(host,html,o),box=root.querySelector('.test-logic-flip'),note=root.querySelector('.test-logic-note');
  function draw(){
    [].forEach.call(root.querySelectorAll('button[data-c]'),function(b){var c=b.getAttribute('data-c');b.textContent=c+' = '+(vals[c]?'true':'false');b.setAttribute('aria-pressed',String(vals[c]))});
    var side=[true,false].map(function(v){var all={};for(var k in vals)all[k]=vals[k];all[major]=v;
      var ev={};P.clauses.forEach(function(c){ev[c.key]=all[c.name]});var p=E._.ev(P.tree,ev);
      var row=0;cl.forEach(function(c,i){if(!all[c])row|=1<<(cl.length-1-i)});
      return {v:v,p:p,row:row+1,expr:withValues(P,all)}});
    box.innerHTML=side.map(function(s){return '<div class="test-logic-card '+(s.p?'t':'f')+'"><div class="h">'+esc(major)+' = '+(s.v?'true':'false')+'</div><div class="e">'+esc(s.expr)+'</div>'+
      '<div class="v">p = '+TF(s.p)+'</div><div class="r">row '+s.row+'</div></div>'}).join('');
    var diff=side[0].p!==side[1].p;
    note.innerHTML=diff?'<span class="test-logic-yes">'+esc(major)+' determines p here.</span> Flipping '+esc(major)+' flips p (rows '+side[0].row+' and '+side[1].row+').':
      '<span class="test-logic-no">'+esc(major)+' makes no difference here.</span> p is '+TF(side[0].p)+' either way, so these minor values cannot test '+esc(major)+'.';
  }
  var g=root.querySelector('.test-logic-seg');
  if(g)g.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var c=b.getAttribute('data-c');vals[c]=!vals[c];draw()});
  draw();
  return {el:root,set:function(v){for(var k in v)if(k in vals)vals[k]=!!v[k];draw()},values:function(){return Object.assign({},vals)}};
}

/* ---------------------------------------------------------------- XOR stepper: det() one line at a time (opens complete) */
function xorStepper(host,o){
  o=o||{};var P=E.parse(o.P),cl=E.clauses(P),c=clauseName(P,o.c!=null?o.c:o.major!=null?o.major:cl[0]),choose=!!o.choose;
  var html='<p class="test-logic-p">'+pText(P)+'</p>'+(choose?'<div class="test-logic-ctl"><span>Clause</span>'+seg('test-logic-cc',cl.map(function(x){return {v:x,label:x}}),c)+'</div>':'')+
    '<div class="test-logic-x"><p class="hd"></p><ol></ol><div class="ctl"><span data-n aria-live="polite"></span><span class="sm test-logic-seg"><button type="button" data-s="-1">Back</button><button type="button" data-s="1">Next</button></span></div></div>'+
    '<p class="test-logic-note" aria-live="polite"></p>';
  var root=fig(host,html,o),ol=root.querySelector('ol'),hd=root.querySelector('.hd'),cnt=root.querySelector('[data-n]'),note=root.querySelector('.test-logic-note');
  var d,k;
  function build(){
    d=E.det(P,c);k=d.lines.length;
    hd.innerHTML=sub(d.head);
    ol.innerHTML=d.steps.map(function(s){return '<li><span class="m">'+esc(s.text)+'</span><span class="l">'+esc(s.laws.join('; '))+'</span></li>'}).join('');
    show();
  }
  function show(){
    [].forEach.call(ol.children,function(li,i){li.className=i<k-1?'':i===k-1?'cur':'later'});
    cnt.textContent='Step '+k+' of '+d.lines.length;
    var bs=root.querySelectorAll('button[data-s]');bs[0].disabled=k<=1;bs[1].disabled=k>=d.lines.length;
    var pcs=sub('p_'+(/^\w+$/.test(c)?c:'{'+c+'}'));
    note.innerHTML=k<d.lines.length?'':d.never?pcs+' is false: <b>'+esc(c)+'</b> never determines p.':d.always?pcs+' is true: <b>'+esc(c)+'</b> determines p for every value of the other clauses.':
      '<b>'+esc(c)+'</b> determines p exactly when '+esc(d.final)+' is true: '+rowsText(d.rows)+'.';
  }
  root.querySelector('.test-logic-x .sm').addEventListener('click',function(e){var b=e.target.closest('button');if(!b||b.disabled)return;k=Math.max(1,Math.min(d.lines.length,k+(+b.getAttribute('data-s'))));show()});
  if(choose)root.querySelector('.test-logic-cc').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;c=b.getAttribute('data-v');press(this,c);build()});
  build();
  return {el:root,step:function(n){if(n==null)return k;k=Math.max(1,Math.min(d.lines.length,n));show()},clause:function(x){c=clauseName(P,x);build()}};
}

return {truthTable:truthTable,comparator:comparator,pairMatrix:pairMatrix,flip:flip,xorStepper:xorStepper,_:{esc:esc,sub:sub,fig:fig,seg:seg,press:press,hostEl:hostEl}};
})(TL_ENGINE);
