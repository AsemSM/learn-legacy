/* ===================== QUESTION BANK (shared engine) =====================
   Needs QB (items) and QB_INFO from the deck's questions.js. Adds:
   - a "Book questions" slide at the end of every section that has key items (imp:1)
   - a Questions button in the top bar that opens the full bank, grouped by section, with filters
   Item kinds: mcq, tf, multi, fill, type, order, written (tutor-graded), ports (build the spanning tree). */
var QBK=(function(){
 if(typeof QB==='undefined')return null;
 var KIND={mcq:'Multiple choice',tf:'True or false',multi:'Select all',fill:'Fill in',type:'Compute',order:'Put in order',written:'Written',ports:'Build the tree'};
 var SRC={sol:'Answer checked against your solutions file.',ours:'Not in the solutions file (it only answers odd numbers). Worked out here and checked against your slides.',mixed:'P6-5 is in the solutions file. P6-4 was worked out here from Figure 6.5.'};
 var byId={};QB.forEach(function(q){byId[q.id]=q});
 var KEY=LESSON.key+':qb',R;
 try{R=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){R={}}
 function save(){try{localStorage.setItem(KEY,JSON.stringify(R))}catch(e){}}
 function rec(id){return R[id]||(R[id]={})}
 function E(x){return String(x).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
 function P(h){return String(h||'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim()}
 function label(q){return q.label||q.id}
 function formHTML(f){var m=/^(Converted|Original)\s*:\s*(.*)$/.exec(f||'');if(!m)return '<span class="qb-tag">'+E(f)+'</span>';
  return '<span class="qb-tag qb-form '+(m[1]==='Original'?'orig':'conv')+'" title="'+E(f)+'"><i aria-hidden="true"></i><b>'+m[1]+'</b><span>'+E(m[2])+'</span></span>'}
 var IC={chev:'<svg class="qb-ic" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 6.5 8 10l3.5-3.5"/></svg>',
  close:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8"/></svg>'};

 /* ---------- answer checking ---------- */
 function normv(v,mode){v=String(v||'');
  if(mode==='hex')return v.toUpperCase().replace(/[^0-9A-F]/g,'');
  if(mode==='bin')return v.replace(/[^01]/g,'');
  return v.toLowerCase().replace(/[\s\-_.,;:'"]/g,'')}
 function numOf(v){var m=String(v||'').replace(/,/g,'').match(/-?\d*\.?\d+(e-?\d+)?/i);return m?parseFloat(m[0]):NaN}
 function partOk(p,v){
  if(p.sel)return +v===p.a;
  if('num' in p){var x=numOf(v);if(isNaN(x))return false;var tol=p.tol?Math.abs(p.num)*p.tol:1e-9;return Math.abs(x-p.num)<=tol+1e-9}
  var n=normv(v,p.norm);return (p.ans||[]).some(function(a){return normv(a,p.norm)===n})}
 function partAns(p){if(p.sel)return p.sel[p.a];if('num' in p)return String(p.num).replace(/\B(?=(\d{3})+(?!\d))/g,',')+(p.unit?' '+p.unit:'');return p.ans[0]}
 function partHint(p,v){if(!p.hints)return '';var raw=String(v||'').trim(),n=p.norm==='hex'||p.norm==='bin'?normv(v,p.norm):raw;
  for(var k=0;k<p.hints.length;k++){try{if(new RegExp(p.hints[k].match,'i').test(n))return p.hints[k].msg}catch(e){}}return ''}

 /* ---------- one item ---------- */
 function itemHTML(q,mode){var r=rec(q.id);
  return '<div class="qb-item" data-qid="'+E(q.id)+'">'+
   '<div class="qb-meta"><span class="qb-id">Book '+E(label(q))+'</span>'+formHTML(q.form)+(q.imp?'<span class="qb-key" title="Key question for the exam">Key</span>':'')+
   '<button class="qb-ask" type="button" title="Ask the AI tutor about this question">Ask the tutor</button><button class="qb-mark" type="button" aria-pressed="'+!!r.m+'" title="Mark for review">'+(r.m?'Marked':'Mark')+'</button></div>'+
   '<div class="qb-q body">'+q.prompt+'</div>'+
   (q.orig?'<details class="qb-orig"><summary>'+IC.chev+'The book\'s wording</summary><blockquote>'+E(q.orig)+'</blockquote></details>':'')+
   '<div class="qb-work"></div><div class="qb-res" aria-live="polite"></div></div>'}
 function mount(el,q){var w=el.querySelector('.qb-work'),res=el.querySelector('.qb-res'),r=rec(q.id);
  el.querySelector('.qb-mark').onclick=function(){r.m=r.m?0:1;save();this.setAttribute('aria-pressed',!!r.m);this.textContent=r.m?'Marked':'Mark';refreshBank()};
  function done(status,extra){r.r=status;r.t=Date.now();save();showRes(res,q,status,extra);refreshBank()}
  el.querySelector('.qb-ask').onclick=function(){if(typeof window.__tutorAsk!=='function')return;
   window.__tutorAsk(q.id,function(){var ta=w.querySelector('textarea');if(ta&&ta.value.trim())return ta.value.trim();var ins=w.querySelectorAll('.qb-part .in');if(ins.length){var vs=[].map.call(ins,function(x){return x.tagName==='SELECT'&&x.value!==''?x.options[x.selectedIndex].text:x.value});if(vs.some(function(x){return x}))return vs.join('; ')}var sel=w.querySelectorAll('.opt[aria-pressed="true"]');if(sel.length)return 'currently selected: '+[].map.call(sel,function(b){return b.textContent.trim()}).join(', ');return ''},
    function(v){if(q.kind!=='written'||r.r)return;var st=/right/.test(v)?'ok':/partly/.test(v)?'half':'no';var ta=w.querySelector('textarea');if(ta){r.v=ta.value}done(st,'<p>Graded by the tutor in the side panel.</p>');build()})};
  function reset(){delete r.r;delete r.v;delete r.t;save();res.innerHTML='';build()}
  res.reset=reset;
  function build(){(KINDS[q.kind]||KINDS.mcq)(w,q,r,done);if(r.r)showRes(res,q,r.r,r.x||'')}
  build()}
 function showRes(res,q,status,extra){var r=rec(q.id);r.x=extra||'';save();
  var head=status==='ok'?'Right.':status==='half'?(q.kind==='written'?'Partly there.':'Right, with a retry.'):'Not quite.';
  var x=String(extra||''),sc='',m=/^<p>([^<]{1,44})<\/p>/.exec(x);if(m){sc=m[1];x=x.slice(m[0].length)}
  res.innerHTML='<div class="fb qb-fb '+(status==='ok'?'ok':status==='half'?'mid':'no')+'"><div class="qb-fh"><span class="h"><i class="fi" aria-hidden="true">'+(status==='ok'?'✓':status==='half'?'~':'✗')+'</i>'+head+'</span>'+(sc?'<span class="qb-score">'+sc+'</span>':'')+'</div>'+
   '<div class="qb-why"><span class="lbl">Answer</span><div class="qb-ans">'+q.why+'</div></div>'+
   (x?'<div class="qb-fx">'+x+'</div>':'')+
   (q.alt||q.note?'<div class="qb-aux">'+(q.alt?'<div class="qb-alt"><span class="lbl">Also accepted</span><p>'+q.alt+'</p></div>':'')+(q.note?'<div class="qb-alt"><span class="lbl">Note</span><p>'+q.note+'</p></div>':'')+'</div>':'')+
   (q.flag?'<div class="qb-flag"><span class="lbl">About the solutions file</span><p>'+q.flag+'</p></div>':'')+
   '<div class="qb-foot"><p class="qb-src">'+(SRC[q.src]||'')+'</p><div class="ctl"><button type="button" class="ghost qb-again">Try again</button></div></div></div>';
  res.querySelector('.qb-again').onclick=function(){res.reset()}}

 var L='ABCDEFGH';
 var KINDS={
  mcq:function(w,q,r){
   var h='<div class="opts" role="group" aria-label="Answer options">'+q.o.map(function(o,j){return '<button class="opt" type="button" data-j="'+j+'"><span class="let">'+L[j]+'</span><span>'+o+'</span><span class="tg"></span></button>'}).join('')+'</div>';
   w.innerHTML=h;var done=arguments[3];
   function lock(j){w.querySelectorAll('.opt').forEach(function(b){var k=+b.dataset.j;b.disabled=true;if(k===q.a){b.classList.add('right');b.querySelector('.tg').textContent='Correct answer'}else if(k===j){b.classList.add('wrong');b.querySelector('.tg').textContent='Your answer'}})}
   function why(j){var wn=q.whyNot||{},ks=Object.keys(wn).filter(function(k){return +k!==q.a});
    return ks.length?'<div class="others"><span class="lbl">Why not the others</span>'+ks.map(function(k){return '<span'+(+k===j?' class="mine"':'')+'><b>'+L[+k]+'</b> '+wn[k]+'</span>'}).join('')+'</div>':''}
   if(r.r&&'v' in r){lock(r.v);return}
   w.querySelectorAll('.opt').forEach(function(b){b.onclick=function(){var j=+b.dataset.j;r.v=j;lock(j);done(j===q.a?'ok':'no',why(j))}})},

  tf:function(w,q,r,done){
   var v=r.v||{};
   w.innerHTML=q.st.map(function(s,k){return '<div class="qb-tf" data-k="'+k+'"><p>'+s.t+'</p><div class="qb-seg" role="group" aria-label="True or false"><button type="button" data-v="1">True</button><button type="button" data-v="0">False</button></div><p class="qb-tfw"></p></div>'}).join('');
   function mark(k){var row=w.querySelector('[data-k="'+k+'"]'),s=q.st[k],pick=v[k];
    row.querySelectorAll('button').forEach(function(b){b.disabled=true;var bv=b.dataset.v==='1';if(bv===s.a)b.classList.add('right');else if(bv===pick)b.classList.add('wrong')});
    row.querySelector('.qb-tfw').innerHTML=(pick===s.a?'<span class="ok-t">Right.</span> ':'<span class="no-t">'+(s.a?'True.':'False.')+'</span> ')+s.why}
   Object.keys(v).forEach(function(k){mark(+k)});
   w.querySelectorAll('.qb-tf').forEach(function(row){var k=+row.dataset.k;row.querySelectorAll('button').forEach(function(b){b.onclick=function(){v[k]=b.dataset.v==='1';r.v=v;save();mark(k);
    if(Object.keys(v).length===q.st.length){var n=q.st.filter(function(s,j){return v[j]===s.a}).length;done(n===q.st.length?'ok':n?'half':'no','<p>'+n+' of '+q.st.length+' right.</p>')}}})})},

  multi:function(w,q,r,done){
   var sel=r.v||[];
   w.innerHTML='<div class="opts" role="group" aria-label="Pick all that apply">'+q.o.map(function(o,j){return '<button class="opt multi" type="button" data-j="'+j+'" aria-pressed="'+(sel.indexOf(j)>=0)+'"><span class="let box" aria-hidden="true"></span><span>'+o+'</span><span class="tg"></span></button>'}).join('')+'</div><div class="ctl"><button type="button" class="go qb-check">Check</button></div>';
   function lock(){w.querySelectorAll('.opt').forEach(function(b){var j=+b.dataset.j,c=q.a.indexOf(j)>=0,p=sel.indexOf(j)>=0;b.disabled=true;
     if(c&&p)b.classList.add('right');else if(!c&&p){b.classList.add('wrong');b.querySelector('.tg').textContent='Not one'}else if(c){b.classList.add('missed');b.querySelector('.tg').textContent='Missed'}});w.querySelector('.qb-check').hidden=true}
   if(r.r){lock();return}
   w.querySelectorAll('.opt').forEach(function(b){b.onclick=function(){var j=+b.dataset.j,k=sel.indexOf(j);if(k>=0)sel.splice(k,1);else sel.push(j);b.setAttribute('aria-pressed',k<0)}});
   w.querySelector('.qb-check').onclick=function(){if(!sel.length)return;r.v=sel.slice();lock();
    var hit=sel.filter(function(j){return q.a.indexOf(j)>=0}).length,extra=sel.length-hit,miss=q.a.length-hit;
    done(!extra&&!miss?'ok':hit?'half':'no','<p>'+hit+' of '+q.a.length+' right'+(extra?', '+extra+' extra':'')+(miss?', '+miss+' missed':'')+'.</p>')}},

  fill:function(w,q,r,done){
   var parts=q.parts,tries=0;
   w.innerHTML='<div class="qb-parts">'+parts.map(function(p,k){var id='qbf-'+q.id+'-'+k;
     return '<div class="qb-part" data-k="'+k+'">'+(p.label?'<label for="'+id+'">'+p.label+'</label>':'')+
     (p.sel?'<select class="in" id="'+id+'"><option value="">Choose…</option>'+p.sel.map(function(o,j){return '<option value="'+j+'">'+E(o)+'</option>'}).join('')+'</select>':
      '<input class="in" id="'+id+'" autocomplete="off" spellcheck="false" placeholder="'+E(p.ph||'Your answer')+'"'+(p.label?'':' aria-label="Your answer"')+'>')+
     '<span class="qb-pm" aria-live="polite"></span></div>'}).join('')+'</div>'+
    '<div class="ctl"><button type="button" class="go qb-check">Check</button><button type="button" class="ghost qb-show">Show answer</button></div>';
   var ins=w.querySelectorAll('.qb-part .in');
   function fillFrom(vals){ins.forEach(function(el,k){if(vals&&vals[k]!=null)el.value=vals[k]})}
   function markAll(reveal){var all=true;ins.forEach(function(el,k){var p=parts[k],ok=partOk(p,el.value),pm=el.parentNode.querySelector('.qb-pm');
     el.classList.toggle('ok',ok);el.classList.toggle('bad',!ok&&el.value!=='');
     if(!ok)all=false;
     pm.innerHTML=ok?'<span class="ok-t">✓</span>':reveal?'<span class="qb-give">'+E(partAns(p))+'</span>':(el.value===''?'':'<span class="no-t">✗</span>'+(partHint(p,el.value)?' <span class="qb-hint">'+partHint(p,el.value)+'</span>':''))});return all}
   function lock(){ins.forEach(function(el){el.disabled=true});w.querySelector('.ctl').hidden=true}
   if(r.r){fillFrom(r.v);markAll(r.r==='no');lock();return}
   function vals(){return [].map.call(ins,function(el){return el.value})}
   w.querySelector('.qb-check').onclick=function(){if(vals().every(function(x){return x===''}))return;tries++;
    if(markAll(false)){r.v=vals();lock();done(tries===1?'ok':'half')}};
   w.querySelector('.qb-show').onclick=function(){r.v=vals();markAll(true);lock();done('no')};
   ins.forEach(function(el){el.addEventListener('keydown',function(e){if(e.key==='Enter')w.querySelector('.qb-check').click()})})},

  type:function(w,q,r,done){var p={ans:q.answers,norm:q.norm,hints:q.hints,ph:q.placeholder,unit:q.unit};if('num' in q){p.num=q.num;p.tol=q.tol}
   KINDS.fill(w,{id:q.id,parts:[p]},r,done)},

  order:function(w,q,r,done){
   var n=q.items.length,idx=q.items.map(function(_,k){return k}),seed=0;for(var c=0;c<q.id.length;c++)seed+=q.id.charCodeAt(c);
   for(var k=n-1;k>0;k--){seed=(seed*9301+49297)%233280;var j=Math.floor(seed/233280*(k+1)),t=idx[k];idx[k]=idx[j];idx[j]=t}
   if(idx.every(function(x,k){return x===k})){idx.push(idx.shift())}
   var seq=r.v||[],tries=0;
   function draw(locked){
    w.innerHTML='<p class="qb-ins">Tap the events in the order they happen.</p><div class="qb-ord">'+idx.map(function(it){var pos=seq.indexOf(it);
      var cls=locked?(pos===it?' right':pos>=0?' wrong':''):'';
      return '<button type="button" class="opt qb-oi'+cls+(pos>=0?' on':'')+'" data-it="'+it+'"'+(locked||pos>=0?' disabled':'')+'><span class="let">'+(pos>=0?pos+1:'')+'</span><span>'+q.items[it]+'</span>'+(locked&&pos!==it?'<span class="tg">Goes '+(it+1)+'</span>':'')+'</button>'}).join('')+'</div>'+
     (locked?'':'<div class="ctl"><button type="button" class="ghost qb-undo"'+(seq.length?'':' disabled')+'>Undo</button><button type="button" class="go qb-check"'+(seq.length===n?'':' disabled')+'>Check</button><button type="button" class="ghost qb-show">Show order</button></div>');
    if(locked)return;
    w.querySelectorAll('.qb-oi').forEach(function(b){b.onclick=function(){seq.push(+b.dataset.it);draw(false)}});
    w.querySelector('.qb-undo').onclick=function(){seq.pop();draw(false)};
    w.querySelector('.qb-show').onclick=function(){seq=q.items.map(function(_,k){return k});r.v=seq;draw(true);done('no')};
    w.querySelector('.qb-check').onclick=function(){tries++;var right=seq.filter(function(x,k){return x===k}).length;
     if(right===n){r.v=seq;draw(true);done(tries===1?'ok':'half')}else{draw(true);var hold=seq;w.insertAdjacentHTML('beforeend','<p class="note">'+right+' of '+n+' in the right place.</p><div class="ctl"><button type="button" class="go qb-retry">Try the order again</button><button type="button" class="qb-show2">Show order</button></div>');
      w.querySelector('.qb-retry').onclick=function(){seq=[];draw(false)};
      w.querySelector('.qb-show2').onclick=function(){seq=q.items.map(function(_,k){return k});r.v=seq;draw(true);done('no','<p>First try: '+right+' of '+n+' in place.</p>')}}}}
   draw(!!r.r)},

  written:function(w,q,r,done){
   w.innerHTML='<textarea class="in qb-ta" rows="4" placeholder="Write your answer in your own words"></textarea>'+
    '<div class="ctl"><button type="button" class="go qb-grade">Check with the tutor</button><button type="button" class="ghost qb-show">Show model answer</button></div><div class="qb-wout" aria-live="polite"></div>';
   var ta=w.querySelector('textarea'),out=w.querySelector('.qb-wout');if(r.v)ta.value=r.v;
   function modelHTML(){return '<div class="qb-model"><span class="lbl">Model answer</span>'+q.model+'</div>'}
   function selfMark(msg){out.innerHTML=(msg?'<p class="qb-msg">'+msg+'</p>':'')+modelHTML()+'<div class="qb-self"><p class="qb-ins">Compare it with yours. How did you do?</p><div class="ctl qb-segc" role="group" aria-label="Mark yourself"><button type="button" data-s="ok">Got it all</button><button type="button" data-s="half">Got some</button><button type="button" data-s="no">Missed it</button></div></div>';
    out.querySelectorAll('[data-s]').forEach(function(b){b.onclick=function(){r.v=ta.value;lockW();done(b.dataset.s,'')}})}
   function lockW(){ta.disabled=true;var c=w.querySelector('.ctl');if(c)c.hidden=true;out.querySelectorAll('.ctl').forEach(function(c){c.hidden=true});out.querySelectorAll('.qb-self').forEach(function(c){c.hidden=true})}
   if(r.r){ta.disabled=true;w.querySelector('.ctl').hidden=true;out.innerHTML=(r.g||'')+modelHTML();return}
   w.querySelector('.qb-show').onclick=function(){selfMark('')};
   w.querySelector('.qb-grade').onclick=function(){var ans=ta.value.trim();if(ans.length<4){ta.focus();return}
    var btn=this;btn.disabled=true;btn.textContent='Checking…';
    (typeof getSample==='function'?getSample():Promise.resolve(null)).then(function(sm){
     if(!sm||!sm.json){btn.disabled=false;btn.textContent='Check with the tutor';selfMark('The tutor only works when this page is open in the Claude app or website. Check yourself against the model answer.');return}
     var pr='You grade a student\'s short written answer for a university computer networks course (ICS 343, '+(QB_INFO.chapter||'')+'). Judge meaning, not wording: accept correct answers in any phrasing and correct extra detail. A key point counts as hit only if the student actually states it (or a clear equivalent) correctly.\n\nQUESTION: '+P(q.prompt)+'\n\nMODEL ANSWER (private): '+P(q.model)+'\n\nKEY POINTS (private, numbered):\n'+q.points.map(function(p,k){return (k+1)+'. '+p}).join('\n')+'\n\nSTUDENT ANSWER: '+ans+'\n\nReply with ONLY JSON: {"verdict":"correct"|"partial"|"incorrect","hit":[numbers of key points the student got],"wrong":"one sentence naming anything the student stated that is wrong, or empty string","note":"one or two short sentences of feedback to the student, plain English, no dashes used as punctuation"}. "correct" means every key point is hit and nothing wrong is stated.';
     return sm.json(pr,{cache:false}).then(function(d){
      var hit=(d&&d.hit||[]).map(Number).filter(function(x){return x>=1&&x<=q.points.length}),v=d&&d.verdict;
      if(v!=='correct'&&v!=='partial'&&v!=='incorrect')throw new Error('bad');
      var g='<div class="qb-grade-out"><ul class="qb-pts">'+q.points.map(function(p,k){var h=hit.indexOf(k+1)>=0;return '<li class="'+(h?'hit':'miss')+'"><span aria-hidden="true">'+(h?'✓':'○')+'</span> '+E(p)+'<span class="sr">'+(h?' (you got this)':' (missing)')+'</span></li>'}).join('')+'</ul>'+
       (d.wrong?'<p class="qb-wrong"><b>Careful:</b> '+E(d.wrong)+'</p>':'')+(d.note?'<p>'+E(d.note)+'</p>':'')+'</div>';
      r.v=ans;r.g=g;save();lockW();out.innerHTML=modelHTML();
      done(v==='correct'?'ok':v==='partial'?'half':'no',g)})
    }).catch(function(){btn.disabled=false;btn.textContent='Check with the tutor';selfMark('The tutor couldn\'t grade this right now. Check yourself against the model answer.')})}},

  ports:function(w,q,r,done){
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
   draw(!!r.r,r.r==='no')}
 };

 /* ---------- inline sets (one slide per section) ---------- */
 var secs={};QB.forEach(function(q){if(q.imp)(secs[q.sec]=secs[q.sec]||[]).push(q)});
 Object.keys(secs).map(Number).sort(function(a,b){return b-a}).forEach(function(si){
  var last=-1;S.forEach(function(s,k){if(s.s===si&&!s.finish)last=k});if(last<0)return;
  var nm='qs'+si,list=secs[si];
  S.splice(last+1,0,{s:si,t:'Practice · '+LESSON.sections[si],h:'Practice from the book',qset:list.map(function(q){return q.id}),
   idea:'<p>'+list.length+' question'+(list.length>1?'s':'')+' from the textbook\'s practice set on this section. Each one says whether it\'s in the book\'s own form or converted to another. They\'re all in <b>Practice</b> at the top too, with the rest of the book\'s set.</p>',
   b:'<div class="qb-set" id="'+nm+'"></div>',after:nm});
  AFTER[nm]=function(){var h=document.getElementById(nm);if(!h)return;h.innerHTML=list.map(function(q){return itemHTML(q)}).join('');
   h.querySelectorAll('.qb-item').forEach(function(el){mount(el,byId[el.dataset.qid])})}});

 /* ---------- the full bank ---------- */
 var view,filt='all',kindF='',openId={};
 function status(q){var r=R[q.id]||{};return r.r||''}
 function counts(){var d=0,ok=0;QB.forEach(function(q){var s=status(q);if(s)d++;if(s==='ok')ok++});return {d:d,ok:ok}}
 function pass(q){var s=status(q),r=R[q.id]||{};
  if(kindF&&q.kind!==kindF&&!(kindF==='fill'&&q.kind==='type'))return false;
  if(filt==='todo')return !s;if(filt==='wrong')return s==='no'||s==='half';if(filt==='marked')return !!r.m;if(filt==='key')return !!q.imp;return true}
 function nextUp(){var vis=QB.filter(pass),q=vis.filter(function(q){return !status(q)})[0]||vis.filter(function(q){var s=status(q);return s==='no'||s==='half'})[0];return q||null}
 function drawBank(){if(!view)return;var c=counts(),body=view.querySelector('.qbv-body');
  var kinds={};QB.forEach(function(q){kinds[q.kind==='type'?'fill':q.kind]=1});
  var nW=QB.filter(function(q){var s=status(q);return s==='no'||s==='half'}).length,nM=QB.filter(function(q){return (R[q.id]||{}).m}).length,nT=QB.filter(function(q){return !status(q)}).length,nK=QB.filter(function(q){return q.imp}).length;
  summary();
  var nx=nextUp(),h='<div class="qbv-next">'+(nx?'<button type="button" class="btn primary" data-next="'+E(nx.id)+'">'+(status(nx)?'Retry':'Next question')+' <span class="qbv-nid">'+E(label(nx))+'</span></button><span class="qbv-nt">'+E(LESSON.sections[nx.sec]||'')+' · '+E(KIND[nx.kind])+'</span>':'<span class="qbv-nt">Everything here is answered. Use <b>To review</b> to go back over the ones you missed.</span>')+'</div>';
  h+='<div class="qbv-filters"><div class="chips qbv-chips" role="group" aria-label="Filter">'+[['all','All',QB.length],['todo','Not tried',nT],['wrong','To review',nW],['marked','Marked',nM],['key','Key',nK]].map(function(f){return '<button type="button" class="chip" data-f="'+f[0]+'" aria-pressed="'+(filt===f[0])+'">'+f[1]+'<span class="n">'+f[2]+'</span></button>'}).join('')+
   '<label class="qbv-type"><span class="sr">Question type</span><select class="in" data-kind>'+'<option value="">Any type</option>'+Object.keys(kinds).map(function(k){return '<option value="'+k+'"'+(kindF===k?' selected':'')+'>'+(k==='fill'?'Fill in / compute':KIND[k])+'</option>'}).join('')+'</select></label></div></div>';
  var any=false;
  LESSON.sections.forEach(function(nm,si){var list=QB.filter(function(q){return q.sec===si});if(!list.length)return;var vis=list.filter(pass);if(!vis.length)return;any=true;
   var dn=list.filter(function(q){return status(q)}).length;
   h+='<section class="qbv-sec" id="qbs-'+si+'"><div class="qbv-sh"><h3>'+E(nm)+'</h3><span class="qbv-c"><b>'+dn+'</b> of '+list.length+' tried</span></div>'+vis.map(function(q){var s=status(q),o=!!openId[q.id],cv=q.form.indexOf('Converted')===0,rm=(R[q.id]||{}).m;
    return '<div class="qbv-row'+(o?' open':'')+'"><button type="button" class="qbv-rh" data-open="'+E(q.id)+'" aria-expanded="'+o+'"><span class="qbv-dot '+s+'" role="img" aria-label="'+(s==='ok'?'Right':s==='half'?'Partly right':s==='no'?'To review':'Not tried')+'"></span><span class="qbv-id">'+E(label(q))+'</span><span class="qbv-t">'+E(P(q.prompt).slice(0,160))+'</span>'+
     '<span class="qbv-k"><span class="qbv-kind">'+E(KIND[q.kind])+'</span><span class="qbv-form '+(cv?'conv':'orig')+'">'+(cv?'Converted':'Book\'s own form')+'</span>'+(q.imp?'<span class="qb-key">Key</span>':'')+(rm?'<span class="qbv-mk">Marked</span>':'')+'</span>'+IC.chev+'</button>'+(o?'<div class="qbv-x">'+itemHTML(q)+'</div>':'')+'</div>'}).join('')+'</section>'});
  if(!any)h+='<p class="empty">Nothing matches these filters.</p>';
  if(QB_INFO.skipped)h+='<p class="qbv-skip">'+E(QB_INFO.skipped)+'</p>';
  body.innerHTML=h;
  body.querySelectorAll('[data-f]').forEach(function(b){b.onclick=function(){filt=b.dataset.f;drawBank()}});
  var ks=body.querySelector('[data-kind]');if(ks)ks.onchange=function(){kindF=ks.value;drawBank()};
  var nb=body.querySelector('[data-next]');if(nb)nb.onclick=function(){var id=nb.dataset.next;openId={};openId[id]=true;drawBank();toRow(id)};
  body.querySelectorAll('[data-open]').forEach(function(b){b.onclick=function(){var id=b.dataset.open;openId[id]=!openId[id];drawBank()}});
  body.querySelectorAll('.qb-item').forEach(function(el){mount(el,byId[el.dataset.qid])})}
 function topH(){var t=document.querySelector('.top');return t?t.offsetHeight:0}
 function toRow(id){setTimeout(function(){var row=view.querySelector('[data-open="'+id+'"]');if(!row)return;var y=row.getBoundingClientRect().top+window.scrollY-topH()-70;
  window.scrollTo({top:Math.max(0,y),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});row.focus({preventScroll:true})},30)}
 function frac(ids){var n=0,ok=0,bad=0;ids.forEach(function(id){var s=status(byId[id]||{id:id});if(s)n++;if(s==='ok')ok++;if(s==='no'||s==='half')bad++});
  return '<span class="t qp'+(n===ids.length?(bad?' half':' ok'):'')+'" title="'+n+' of '+ids.length+' book questions answered">'+n+'/'+ids.length+'</span>'}
 function badge(){var b=document.getElementById('qbN');if(b){var c=counts();b.textContent=c.d+'/'+QB.length}}
 function summary(){badge();if(!view)return;var c=counts();view.querySelector('.qbv-sub').textContent=QB.length+' questions · '+c.d+' tried · '+c.ok+' right first time';
  var m=view.querySelector('.qbv-meter');if(m)m.innerHTML=QB.map(function(q){return '<i class="'+status(q)+'"></i>'}).join('')}
 var refreshing=0;
 function refreshBank(){badge();if(!view||refreshing)return;if(view.hidden){try{drawSide()}catch(e){}return}refreshing=1;setTimeout(function(){refreshing=0;
  var body=view.querySelector('.qbv-body');summary();try{drawSide()}catch(e){}
  body.querySelectorAll('.qbv-row').forEach(function(row){var b=row.querySelector('[data-open]'),q=byId[b.dataset.open],s=status(q),d=b.querySelector('.qbv-dot');d.className='qbv-dot '+s})},0)}
 function setMode(on){document.body.classList.toggle('practice',on);var a=document.getElementById('qbBtn'),l=document.getElementById('learnBtn');if(a)a.setAttribute('aria-pressed',on);if(l)l.setAttribute('aria-pressed',!on)}
 function openBank(){if(!view)return;document.documentElement.style.setProperty('--top-h',topH()+'px');var was=!view.hidden;drawBank();view.hidden=false;setMode(true);if(!was){window.scrollTo(0,0);var h=view.querySelector('h2');if(h)h.focus({preventScroll:true})}}
 function closeBank(silent){if(!view||view.hidden)return;view.hidden=true;setMode(false);if(silent===true)return;try{render()}catch(e){}window.scrollTo(0,0);var b=document.getElementById('learnBtn');if(b)b.focus()}
 function init(){
  var sw=document.getElementById('modeSw'),b=document.getElementById('qbBtn'),tb=document.getElementById('tutorBtn');
  if(!b){if(!tb)return;b=document.createElement('button');b.className='pill qb-btn';b.id='qbBtn';b.type='button';b.textContent='Practice';tb.parentNode.insertBefore(b,tb)}
  if(sw)sw.hidden=false;b.onclick=function(){openBank()};var lb=document.getElementById('learnBtn');if(lb)lb.onclick=function(){closeBank()};
  view=document.createElement('section');view.className='qbv';view.hidden=true;view.setAttribute('aria-label','Practice: the book\'s questions');
  view.innerHTML='<header class="qbv-h"><div class="qbv-tt"><span class="eyebrow">Practice · '+E(QB_INFO.chapter)+'</span><h2 tabindex="-1">The book\'s questions</h2><span class="qbv-sub muted"></span><span class="qbv-meter" aria-hidden="true"></span></div></header><div class="qbv-body"></div>';
  var lay=document.querySelector('.layout');(lay||document.body).appendChild(view);badge();
  /* the rail serves both modes: in Practice a section jumps to its questions */
  document.addEventListener('click',function(e){if(view.hidden)return;var t=e.target.closest&&e.target.closest('[data-sec]');if(!t)return;var si=t.dataset.sec,sec=document.getElementById('qbs-'+si);
   if(!sec){filt='all';kindF='';drawBank();sec=document.getElementById('qbs-'+si)}if(!sec)return;
   e.preventDefault();e.stopPropagation();try{if(!document.getElementById('sheet').hidden)closeSheet()}catch(x){}
   window.scrollTo({top:Math.max(0,sec.getBoundingClientRect().top+window.scrollY-topH()-64),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})},true);
  document.addEventListener('keydown',function(e){if(view.hidden)return;var tu=document.getElementById('tutor');if(tu&&!tu.hidden)return;var t=e.target.tagName;if(e.key==='Escape'){e.stopPropagation();closeBank();return}if(t==='INPUT'||t==='TEXTAREA'||t==='SELECT')return;e.stopPropagation()},true);
  if(typeof WIDGET_NOTE!=='undefined')Object.keys(secs).forEach(function(si){WIDGET_NOTE['qs'+si]='This slide shows book practice questions on this section. The student answers them on the slide. '+secs[si].map(function(q){return 'Book '+label(q)+': '+P(q.prompt)+' ANSWER (private): '+P(q.why)}).join(' | ')})}
 setTimeout(init,0);window.__qbItems=QB;
 function openItem(id){if(!byId[id])return;filt='all';kindF='';openId[id]=true;openBank();toRow(id)}
 return {open:openBank,close:closeBank,openItem:openItem,items:QB,frac:frac,isOpen:function(){return !!view&&!view.hidden}};
})();
