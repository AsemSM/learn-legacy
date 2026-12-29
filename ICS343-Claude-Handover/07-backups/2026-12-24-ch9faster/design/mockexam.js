/* ===================== MOCK FINAL (course.json "qb": {"mocks": true}) =====================
   A booklet set whose booklet.js sets BOOKLET.mock = true (format: courses/swe363/BOOKLETS.md) runs as a timed mock of the
   final: a start screen, a reading part with the booklet only, then every question on one scrolling page with the booklet
   beside it and an answer sheet (numbers, A to D bubbles, flags). Nothing is marked until the paper is submitted or the time
   runs out; then the page becomes the review. The attempt and the results are saved per device under <LESSON.key>:mock, apart
   from the Practice record (<LESSON.key>:qb), so a mock never changes Practice counts.
   design/qbank.js routes {p:'mk', s:set id} here and passes X (view, helpers, the booklet widget, links into the booklet).
   A paper: a set whose booklet holds exam:{minutes, note} has no booklet and no reading part. It is one page of questions:
   mcq (marks in q.mk, 1 by default) and written tables (kind 'np-grid', systems/net-practice: one mark per blank, so part
   marks). q.fig is drawn above the answer, q.topic ('Chapter 7') groups the marks in the result. Example: courses/net343/_tools/mocks.js.
   Test hook: #mockt=<reading s>,<question s> in the address, or QBK.mockTimes(r, q); both apply to attempts started afterwards. */
var MOCKX=function(X){
 var E=X.E,KEY=X.key+':mock',SETS={},T={read:900,q:7200,set:false},L='ABCDEFGH',cur=null,tm=null,filt='all';
 var D=X.store.getJ(KEY,{});if(!D||typeof D!=='object')D={};
 X.sets.forEach(function(b){SETS[b.id]=b});
 try{var hm=/mockt=(\d+),(\d+)/.exec(location.hash);if(hm){T.read=+hm[1];T.q=+hm[2];T.set=true}}catch(e){}
 function V(){return X.view()}
 function save(){X.store.setJ(KEY,D)}
 function st(id){var s=D[id];if(!s||typeof s!=='object')s=D[id]={};if(!s.ph)s.ph='start';s.a=s.a||{};s.f=s.f||{};s.past=s.past||[];return s}
 /* a set with pick and make (a new paper every time): the drawn paper sits on the saved state, so a reload shows the same one */
 function paper(b,s){if(!b.pick)return;if(!s.pp){s.pp=b.pick(s.seen);save()}if(b._pp!==s.pp){b.items=b.make(s.pp);b._pp=s.pp}}
 function keep(s){var k={past:s.past};if(s.pp)k.pp=s.pp;if(s.seen)k.seen=s.seen;return k}
 function now(){return Date.now()}
 function mins(ms){var m=Math.max(1,Math.round(ms/60000));return m<60?m+' min':Math.floor(m/60)+' h'+(m%60?' '+(m%60)+' min':'')}
 /* calm clock: whole minutes, seconds only in the last minute */
 function clock(ms){if(ms<=0)return 'Time is up';if(ms<60000)return Math.ceil(ms/1000)+' s left';var m=Math.ceil(ms/60000);return (m>=60?Math.floor(m/60)+' h'+(m%60?' '+(m%60)+' min':''):m+' min')+' left'}
 function left(s){return s.ph==='read'?s.rd-(now()-s.rs):s.ph==='q'?s.qd-(now()-s.qs):0}
 function date(t){try{return new Date(t).toLocaleDateString(undefined,{day:'numeric',month:'short'})}catch(e){return ''}}
 /* ---------- papers and marks ---------- */
 function PA(b){return b.booklet&&b.booklet.exam||null}
 function secs(b){var p=PA(b);return p&&p.minutes&&!T.set?p.minutes*60:T.q}
 function isG(q){return q.kind==='np-grid'}
 function NP(){return U1.K.use('net-practice')}
 function GL(q){return q._mkL||(q._mkL=NP().engine.blanks(q.a))}
 function units(q){return isG(q)?GL(q).length:1}
 function mk(q){return q.mk!=null?q.mk:units(q)}
 function sum(L,f){return L.reduce(function(t,x){return t+f(x)},0)}
 function r2(x){return +x.toFixed(2)}
 function done(q,s){var v=s.a[q.id];return v==null?0:isG(q)?v.filter(function(x){return x}).length:1}
 function got(q,s){var v=s.a[q.id];if(v==null)return 0;return isG(q)?mk(q)*NP().engine.check(q.a,v).right/units(q):v===q.a?mk(q):0}
 function qst(q,s){return !done(q,s)?'blank':got(q,s)>=mk(q)?'ok':'no'}
 function nU(b){return sum(b.items,units)}
 function idsOf(b){return b.items.map(function(q){return q.id})}
 function nAns(s,b){return sum(b.items,function(q){return done(q,s)})}
 function nFl(s,b){return idsOf(b).filter(function(id){return s.f[id]}).length}
 function grade(s,b,auto){var sc=r2(sum(b.items,function(q){return got(q,s)})),tot=r2(sum(b.items,mk));
  var at=auto?s.qs+s.qd:now();s.res={sc:sc,n:tot,at:at,used:Math.min(s.qd,at-s.qs),auto:!!auto};s.ph='done';
  s.past.push({sc:sc,n:tot,at:at});if(s.past.length>20)s.past=s.past.slice(-20)}
 /* the clock runs on while the page is closed: catch up when the set is looked at again */
 function sync(s,b){var ch=false;
  if(s.ph==='read'&&left(s)<=0){s.ph='q';s.qs=s.rs+s.rd;ch=true}
  if(s.ph==='q'&&left(s)<=0){grade(s,b,true);ch=true}
  if(ch)save();return ch}

 /* ---------- pieces ---------- */
 function head(b,sub){return '<div class="qp-qtop"><button type="button" class="qp-back" data-oup>'+X.CV.l+'Practice</button></div>'+
  '<header class="qp-bk-h"><span class="qp-chk">'+E((typeof COURSE!=='undefined'&&COURSE&&COURSE.qb&&COURSE.qb.mockWord)||'Mock final')+'</span><h2 tabindex="-1">'+E(b.title)+'</h2>'+(sub?'<p class="qp-sub">'+sub+'</p>':'')+'</header>'}
 function secOf(b,w){var L=b.items.filter(function(q){return isG(q)===w}),m=r2(sum(L,mk));return {n:L.length,u:sum(L,units),m:m}}
 function paperStart(b,s){var p=PA(b),m=secOf(b,false),w=secOf(b,true),last=s.past[s.past.length-1];
  return head(b,b.intro)+'<section class="qp-mk-card qp-mk-start" aria-label="How the mock final works">'+
   '<p class="qp-mk-lead">'+mins(secs(b)*1000)+', '+r2(m.m+w.m)+' marks, on one page. Nothing is marked until the end.</p>'+
   '<ol class="qp-mk-parts">'+
    (m.n?'<li><span class="qp-mk-t">'+m.m+'</span><span class="qp-mk-pd"><b>Multiple choice</b>'+m.n+' questions with one right answer each, '+r2(m.m/m.n)+(r2(m.m/m.n)==1?' mark':' marks')+' per question.</span></li>':'')+
    (w.n?'<li><span class="qp-mk-t">'+w.m+'</span><span class="qp-mk-pd"><b>Written</b>'+w.n+' tables with '+w.u+' blanks'+(w.m===w.u?', one mark for each right blank':', marked by the marks shown in each question')+'. Have paper ready.</span></li>':'')+'</ol>'+
   (p.note?'<p class="qp-mk-note">'+p.note+'</p>':'')+
   '<p class="qp-mk-note">The clock keeps running if you leave this page, and the paper is collected when the time runs out. Then you see your marks, the right answers and why. Your Practice progress does not change.</p>'+
   '<div class="qp-mk-go"><button type="button" class="btn primary" data-mk="read">Start the paper</button>'+(last?'<span class="qp-mk-last">Last time: <b>'+last.sc+' of '+last.n+'</b>, '+E(date(last.at))+'</span>':'')+'</div></section>'}
 /* a written table: inputs during the paper, the marked table in the review */
 function gridHTML(q,k,s,rev){var v=s.a[q.id]||[],L=GL(q),P=NP();
  return '<div class="qp-mk-w">'+P.table(q.a,function(c,n){var x=v[n]||'',lab=E('Question '+(k+1)+', '+P.where(L[n]).replace(/<[^>]+>/g,''));
   if(rev){var ok=x&&P.engine.right(c,x),key=E(String(P.engine.keys(c)[0]));
    return ok?'<span class="qp-mk-wv ok">'+E(x)+' ✓</span>':'<span class="qp-mk-wv no">'+(x?'<s>'+E(x)+'</s> ✗':'empty ✗')+'</span> <span class="np-k">'+key+'</span>'}
   var at=' data-mk-w="'+E(q.id)+'" data-n="'+n+'" aria-label="'+lab+'"';
   if(c.sel)return '<select class="np-i"'+at+'><option value="">'+E(c.ph||'Choose')+'</option>'+c.sel.map(function(o){o=String(o);return '<option'+(o===x?' selected':'')+'>'+E(o)+'</option>'}).join('')+'</select>';
   var wd=c.w||Math.max(3,Math.min(22,Math.max.apply(0,P.engine.keys(c).map(function(t){return String(t).length}))+1));
   return '<input class="np-i"'+at+' type="text" autocomplete="off" autocapitalize="off" spellcheck="false" inputmode="'+(c.norm==='num'||c.norm==='ip'?'decimal':'text')+'" style="width:'+wd+'ch" value="'+E(x)+'">'})+'</div>'}
 function gridReview(q,s){var v=s.a[q.id]||[],P=NP(),ok=qst(q,s)==='ok',lk=ok?'':X.slide(q.slideId),
   bad=GL(q).map(function(x,n){var t=v[n]||'';if(t&&P.engine.right(x.b,t))return '';var sl=t&&P.engine.slip(x.b,t),w=sl&&sl.why||x.b.why||'';
    return w?'<li>'+P.where(x)+': '+(sl&&sl.why?'you wrote <b>'+E(t)+'</b>. ':'')+w+'</li>':''}).filter(Boolean);
  return '<div class="fb qb-fb '+(ok?'ok':'no')+'"><div class="qb-fh"><span class="h"><i class="fi" aria-hidden="true">'+(ok?'✓':'✗')+'</i>'+(ok?'Every blank is right.':r2(got(q,s))+' of '+mk(q)+' marks.')+'</span></div>'+
   (bad.length?'<div class="qb-fx"><span class="lbl">What went wrong</span><ul class="qp-mk-wl">'+bad.join('')+'</ul></div>':'')+
   (q.steps&&q.steps.length?'<div class="qb-why"><span class="lbl">Worked on paper</span><ol class="qp-mk-wl">'+q.steps.map(function(t){return '<li>'+t+'</li>'}).join('')+'</ol></div>':'')+
   (lk?'<p class="qp-mk-home"><button type="button" class="qp-link" data-olearn="" data-gid="'+E(q.slideId)+'">'+X.CV.book+'<span>Revisit it in the lesson: '+E(lk)+'</span></button></p>':'')+'</div>'}
 function paperQs(b,s,rev){var was=null;return b.items.map(function(q,k){var g=isG(q),h='',o;if(g!==was){was=g;o=secOf(b,g);h='<h3 class="qp-mk-sec">'+(g?'Written':'Multiple choice')+'<span>'+(g?o.u+' blanks':o.n+' questions')+', '+o.m+' marks</span></h3>'}return h+qHTML(q,k,s,rev)}).join('')}
 /* marks per part and per chapter, for the result card of a paper */
 function splitHTML(b,s){var G=[],by={};function add(n,q){if(!by[n]){by[n]={n:n,g:0,m:0};G.push(by[n])}by[n].g+=got(q,s);by[n].m+=mk(q)}
  b.items.forEach(function(q){add(isG(q)?'Written':'Multiple choice',q)});b.items.forEach(function(q){if(q.topic)add(q.topic,q)});
  return '<ul class="qp-mk-sp2">'+G.map(function(x){return '<li><span>'+E(x.n)+'</span><b>'+r2(x.g)+'</b> of '+r2(x.m)+'</li>'}).join('')+'</ul>'}
 function startHTML(b,s){if(PA(b))return paperStart(b,s);var n=b.items.length,last=s.past[s.past.length-1];
  return head(b,b.intro)+'<section class="qp-mk-card qp-mk-start" aria-label="How the mock final works">'+
   '<p class="qp-mk-lead">This runs like the final: one app in a booklet, then '+n+' multiple-choice questions on it, one point each. Nothing is marked until the end.</p>'+
   '<ol class="qp-mk-parts">'+
    '<li><span class="qp-mk-t">'+mins(T.read*1000)+'</span><span class="qp-mk-pd"><b>Read the booklet</b>The screens, the sequence diagram, the files and the code. The questions stay hidden, and you can start them early.</span></li>'+
    '<li><span class="qp-mk-t">'+mins(T.q*1000)+'</span><span class="qp-mk-pd"><b>Answer the questions</b>All '+n+' on one page with the booklet beside them. Mark your answers on the answer sheet and flag any you want to come back to.</span></li></ol>'+
   '<p class="qp-mk-note">Submit when you are done, or the paper is collected when the time runs out. Then you get your score, the right answers and why. The clock keeps running if you leave this page, and your Practice progress does not change.</p>'+
   '<div class="qp-mk-go"><button type="button" class="btn primary" data-mk="read">Start reading</button>'+(last?'<span class="qp-mk-last">Last time: <b>'+last.sc+' of '+last.n+'</b>, '+E(date(last.at))+'</span>':'')+'</div></section>'}
 function cnt(s,b){var f=nFl(s,b);return '<b>'+nAns(s,b)+'</b> of '+nU(b)+' answered'+(f?', '+f+' flagged':'')}
 function warnTxt(s){return s.ph==='q'&&left(s)<=600000?'Ten minutes or less. Check your flagged questions.':''}
 function barHTML(b,s){var q=s.ph==='q',ms=left(s);
  return '<div class="qp-mk-bar" role="group" aria-label="Exam">'+
   '<span class="qp-mk-ph">'+(s.ph==='read'?'Part 1, reading':q?(PA(b)?'Mock paper':'Part 2, questions'):'Results')+'</span>'+
   (s.ph==='done'?'':'<span class="qp-mk-clk'+(q&&ms<=600000?' low':'')+'" data-mk-clk>'+clock(ms)+'</span>')+
   (q?'<span class="qp-mk-n" data-mk-n>'+cnt(s,b)+'</span>':'')+
   '<span class="qp-mk-sp"></span>'+
   (s.ph==='read'?'<button type="button" class="btn primary" data-mk="q">Start questions</button>':
    (PA(b)?'':'<button type="button" class="btn qp-mk-bkb" data-mk="side" aria-expanded="false" aria-controls="mkSide">Booklet</button>')+
    '<button type="button" class="btn" data-mk="sheet" aria-expanded="false" aria-controls="mkSheet">Answer sheet</button>'+
    (q?'<button type="button" class="btn primary" data-mk="submit">Submit</button>':''))+
   (q?'<span class="qp-mk-warn" data-mk-warn role="status">'+warnTxt(s)+'</span>':'')+'</div>'}
 function optsHTML(q,k,s,rev){var j=s.a[q.id];
  return '<div class="opts" role="group" aria-label="Options for question '+(k+1)+'">'+q.o.map(function(o,i){var cls='',tg='';
    if(rev){if(i===q.a){cls=' right';tg=i===j?'Your answer':'Right answer'}else if(i===j){cls=' wrong';tg='Your answer'}}
    return '<button type="button" class="opt qp-mk-o'+cls+'" data-mk-o="'+E(q.id)+'" data-j="'+i+'"'+(rev?' disabled':' aria-pressed="'+(i===j)+'"')+'><span class="let" aria-hidden="true">'+L[i]+'</span><span class="qp-mk-ot">'+o+'</span><span class="tg">'+tg+'</span></button>'}).join('')+'</div>'}
 function reviewHTML(q,j,ok){var wn=q.whyNot||{},others=Object.keys(wn).filter(function(k){return +k!==q.a}),lk=ok?'':X.slide(q.slideId);
  return '<div class="fb qb-fb '+(ok?'ok':'no')+'"><div class="qb-fh"><span class="h"><i class="fi" aria-hidden="true">'+(ok?'✓':'✗')+'</i>'+(ok?'Right.':j==null?'Left blank. The answer is '+L[q.a]+'.':'Not quite. The answer is '+L[q.a]+'.')+'</span></div>'+
   '<div class="qb-why"><span class="lbl">Answer</span><div class="qb-ans">'+q.why+'</div></div>'+
   (others.length?'<div class="qb-fx"><div class="others"><span class="lbl">Why not the others</span>'+others.map(function(k){return '<span'+(+k===j?' class="mine"':'')+'><b>'+L[+k]+'</b> '+wn[k]+'</span>'}).join('')+'</div></div>':'')+
   (lk?'<p class="qp-mk-home"><button type="button" class="qp-link" data-olearn="" data-gid="'+E(q.slideId)+'">'+X.CV.book+'<span>Revisit it in the lesson: '+E(lk)+'</span></button></p>':'')+'</div>'}
 function qHTML(q,k,s,rev){var j=s.a[q.id],has=done(q,s)>0,fl=!!s.f[q.id],ok=qst(q,s)==='ok',g=isG(q);
  return '<article class="qp-mk-card qp-mk-q'+(rev?(ok?' ok':has?' no':' blank'):'')+(fl?' fl':'')+'" id="mkq'+(k+1)+'" data-id="'+E(q.id)+'" tabindex="-1" aria-label="Question '+(k+1)+'">'+
   '<div class="qp-mk-qh"><b class="qp-mk-num">'+(k+1)+'</b>'+
   (rev?'<span class="qp-mk-st">'+(g?r2(got(q,s))+' of '+mk(q)+' marks':ok?'Right':has?'Wrong':'Left blank')+'</span>'+(fl?'<span class="qp-mk-flt">Flagged</span>':''):
    '<button type="button" class="qb-mark qp-mk-fl" data-mk-fl="'+E(q.id)+'" aria-pressed="'+fl+'" title="Flag it to come back to"><span>'+(fl?'Flagged':'Flag')+'</span></button>')+'</div>'+
   '<div class="qb-q body">'+q.prompt+'</div>'+(q.fig?'<div class="qp-mk-qf"></div>':'')+(g?gridHTML(q,k,s,rev)+(rev?gridReview(q,s):''):optsHTML(q,k,s,rev)+(rev?reviewHTML(q,j,ok):''))+'</article>'}
 function rowLab(q,k,s,rev){var j=s.a[q.id];return 'Go to question '+(k+1)+(j!=null?', answered '+L[j]:', not answered')+(rev?(j===q.a?', right':', the answer is '+L[q.a]):'')+(s.f[q.id]?', flagged':'')}
 function rowG(q,s,rev){return rev?r2(got(q,s))+' of '+mk(q)+' marks':done(q,s)+' of '+units(q)+' filled'}
 function rowHTML(q,k,s,rev){if(isG(q))return '<div class="qp-mk-row'+(rev?' '+qst(q,s):'')+(s.f[q.id]?' fl':'')+'" data-row="'+E(q.id)+'"><button type="button" class="qp-mk-rn" data-mk-go="'+(k+1)+'" aria-label="Go to question '+(k+1)+', written">'+(k+1)+'</button><span class="qp-mk-rg">'+rowG(q,s,rev)+'</span><i class="qp-mk-fi" aria-hidden="true">'+(s.f[q.id]?X.IC.mark:'')+'</i></div>';
  var j=s.a[q.id],fl=!!s.f[q.id],cl=rev?(j===q.a?' ok':j!=null?' no':' blank'):'';
  return '<div class="qp-mk-row'+cl+(fl?' fl':'')+'" data-row="'+E(q.id)+'"><button type="button" class="qp-mk-rn" data-mk-go="'+(k+1)+'" aria-label="'+rowLab(q,k,s,rev)+'">'+(k+1)+'</button>'+
   '<span class="qp-mk-bs">'+q.o.map(function(o,i){return '<button type="button" class="qp-mk-bb'+(rev&&i===q.a?' key':'')+'" data-mk-o="'+E(q.id)+'" data-j="'+i+'" aria-pressed="'+(i===j)+'" aria-label="Question '+(k+1)+', '+L[i]+'"'+(rev?' disabled':'')+'>'+L[i]+'</button>'}).join('')+'</span>'+
   '<i class="qp-mk-fi" aria-hidden="true">'+(fl?X.IC.mark:'')+'</i></div>'}
 function sheetHTML(b,s,rev){return '<div class="qp-mk-sheet" id="mkSheet" role="region" aria-label="Answer sheet" hidden><div class="qp-mk-shh"><b>Answer sheet</b><span>'+
   (rev?'Each row shows your bubble and the right one. Tap a number to see the question.':'Tap a bubble to answer, or a number to go to that question.')+'</span><button type="button" class="qp-link" data-mk="sheet">Close</button></div>'+
   '<div class="qp-mk-grid">'+b.items.map(function(q,k){return rowHTML(q,k,s,rev)}).join('')+'</div></div>'}
 function sideHTML(){return '<aside class="qp-mk-side" id="mkSide" aria-label="The booklet"><div class="qp-mk-sideh"><b>The booklet</b><button type="button" class="btn" data-mk="side">Close</button></div><div class="qp-bk-fig qp-mk-fig"></div></aside>'}
 function endHTML(b,s){return '<div class="qp-mk-end"><p>End of the paper. <span data-mk-n>'+cnt(s,b)+'</span>.</p><button type="button" class="btn" data-mk="submit">Submit the paper</button></div>'}
 function resHTML(b,s){var r=s.res,n=r.n,nq=b.items.length,pa=PA(b),wr=0,bl=0,fl=nFl(s,b),prev=s.past.length>1?s.past[s.past.length-2]:null;
  b.items.forEach(function(q){var t=qst(q,s);if(t==='blank')bl++;else if(t==='no')wr++});
  return '<section class="qp-mk-card qp-mk-res" aria-label="Your score"><div class="qp-mk-score"><b>'+r.sc+'</b><span>of '+n+(pa?' marks':'')+'</span></div>'+
   '<div class="qp-mk-rx"><p class="qp-mk-rl">'+Math.round(100*r.sc/n)+(pa?'%. ':'% right. ')+(r.auto?'The time ran out, so the paper was collected.':'Submitted after '+mins(r.used)+'.')+'</p>'+
   '<p class="qp-mk-rs">'+wr+(pa?' not fully right, ':' wrong, ')+bl+' left blank'+(prev?'. Last time: '+prev.sc+' of '+prev.n:'')+'.</p>'+(pa?splitHTML(b,s):'')+'</div>'+
   '<div class="qp-mk-ra"><button type="button" class="btn" data-mk="retake">'+(b.pick?'New paper':'Retake this mock')+'</button></div></section>'+
   '<div class="qp-mk-fil" role="group" aria-label="Show"><button type="button" class="chip" data-mk-f="all" aria-pressed="true">All '+nq+'</button>'+
   (wr+bl?'<button type="button" class="chip" data-mk-f="miss" aria-pressed="false">Wrong or blank '+(wr+bl)+'</button>':'')+
   (fl?'<button type="button" class="chip" data-mk-f="fl" aria-pressed="false">Flagged '+fl+'</button>':'')+'</div>'}
 function dlgHTML(){return '<dialog class="qp-mk-dlg" aria-labelledby="mkDlgT" aria-describedby="mkDlgP"><h3 id="mkDlgT"></h3><p id="mkDlgP"></p><div class="qp-mk-dlga"><button type="button" class="btn" data-mk="cancel"></button><button type="button" class="btn primary" data-mk="ok"></button></div></dialog>'}

 /* ---------- the page ---------- */
 /* the bars' real heights (the top bar changes height with the width and on scroll) */
 function measure(){var v=V(),m=v.querySelector('.qp-mk'),br=v.querySelector('.qp-mk-bar'),tb=document.querySelector('.top');if(!m)return;
  if(tb){var t=Math.max(0,Math.round(tb.getBoundingClientRect().bottom))+'px';if(m.style.getPropertyValue('--mk-top')!==t)m.style.setProperty('--mk-top',t)}
  if(br){var h=br.offsetHeight+'px';if(m.style.getPropertyValue('--mk-bar')!==h)m.style.setProperty('--mk-bar',h)}
  /* the answer sheet hangs under the exam bar wherever the bar is (a bottom sheet on phones) */
  var p=v.querySelector('#mkSheet');if(p&&!p.hidden&&br){if(window.innerWidth>640){var y=Math.round(br.getBoundingClientRect().bottom)+6;p.style.top=y+'px';p.style.maxHeight=(window.innerHeight-y-16)+'px'}else{p.style.top='';p.style.maxHeight=''}}}
 function draw(id,moved){cur=id;var b=SETS[id],s=st(id),v=V();paper(b,s);sync(s,b);stop();filt='all';
  var pa=PA(b),h='<div class="qp qp-mk qp-mkp-'+s.ph+(pa?' qp-mk-paper':'')+'" data-mk-set="'+E(id)+'">';
  if(s.ph==='start')h+=startHTML(b,s);
  else{h+=head(b,'')+barHTML(b,s);
   if(s.ph==='read')h+='<p class="qp-mk-tip">Study the screens, the sequence diagram, the files and the code. The questions open when the time is up, or now with Start questions.</p><div class="qp-mk-read"><div class="qp-bk-fig qp-mk-fig"></div></div>';
   else h+=(s.ph==='done'?resHTML(b,s):'')+'<div class="qp-mk-g">'+(pa?'':sideHTML())+'<section class="qp-mk-qs" aria-label="'+(s.ph==='done'?'Review':'Questions')+'">'+
    (pa?paperQs(b,s,s.ph==='done'):b.items.map(function(q,k){return qHTML(q,k,s,s.ph==='done')}).join(''))+(s.ph==='q'?endHTML(b,s):'')+'</section></div>'+sheetHTML(b,s,s.ph==='done')}
  if(!v._mkB){v._mkB=1;v.addEventListener('click',onClick);v.addEventListener('input',onInput)}
  v.innerHTML=h+dlgHTML()+'</div>';
  var fig=v.querySelector('.qp-mk-fig');if(fig){X.booklet(fig,b.booklet);if(s.ph!=='done')freeze(fig)}
  var qs=v.querySelector('.qp-mk-qs');if(qs){X.links(qs);b.items.forEach(function(q,k){if(!q.fig||!X.fig)return;var h=v.querySelector('#mkq'+(k+1)+' .qp-mk-qf');if(h)X.fig(h,q)})}
  measure();if(s.ph==='read'||s.ph==='q')run();
  if(moved){window.scrollTo(0,0);var h2=v.querySelector('h2');if(h2)try{h2.focus({preventScroll:true})}catch(e){}}
  X.typeset(v)}
 /* during the attempt the booklet is a printed page: the app takes no input, and the version picker and the network log
    (which would show answers by running the code) stay hidden; review draws a fresh, live booklet */
 function freeze(fig){var scr=fig.querySelector('.wl-scr');if(scr){scr.inert=true;scr.setAttribute('aria-disabled','true')}
  fig.querySelectorAll('.wl-vl,.wlb-more').forEach(function(x){x.hidden=true;x.style.display='none'})}
 function stop(){if(tm){clearInterval(tm);tm=null}}
 function here(){var v=V();return v&&!v.hidden&&cur&&v.querySelector('.qp-mk[data-mk-set="'+cur+'"]')}
 function run(){stop();tm=setInterval(function(){if(!here()){stop();return}var s=st(cur),b=SETS[cur];
   if(sync(s,b)){closeDlg();draw(cur,true);return}
   var v=V(),c=v.querySelector('[data-mk-clk]'),ms=left(s),t=clock(ms);if(c){if(c.textContent!==t)c.textContent=t;c.classList.toggle('low',s.ph==='q'&&ms<=600000)}
   var w=v.querySelector('[data-mk-warn]'),wt=warnTxt(s);if(w&&w.textContent!==wt){w.textContent=wt;measure()}},1000)}
 /* a blank typed or chosen: saved at once, so nothing is lost when the time runs out */
 function onInput(e){var t=e.target;if(!cur||!t.dataset||!('mkW' in t.dataset))return;var s=st(cur),b=SETS[cur],id=t.dataset.mkW;if(s.ph!=='q')return;
  var q=b.items[idsOf(b).indexOf(id)],v=(s.a[id]||[]).slice();for(var i=0;i<units(q);i++)v[i]=v[i]||'';v[+t.dataset.n]=t.value.trim();
  if(v.some(function(x){return x}))s.a[id]=v;else delete s.a[id];save();
  var r=V().querySelector('[data-row="'+id+'"] .qp-mk-rg');if(r)r.textContent=rowG(q,s,false);V().querySelectorAll('[data-mk-n]').forEach(function(x){x.innerHTML=cnt(s,b)})}
 /* one question's answer and flag, everywhere it shows: the card, the answer sheet row, the counts */
 function upd(id){var v=V(),s=st(cur),b=SETS[cur],j=s.a[id],fl=!!s.f[id],k=idsOf(b).indexOf(id),q=b.items[k];
  v.querySelectorAll('[data-mk-o="'+id+'"]').forEach(function(x){x.setAttribute('aria-pressed',String(+x.dataset.j===j))});
  var fb=v.querySelector('[data-mk-fl="'+id+'"]');if(fb){fb.setAttribute('aria-pressed',String(fl));fb.firstChild.textContent=fl?'Flagged':'Flag'}
  var art=v.querySelector('#mkq'+(k+1));if(art)art.classList.toggle('fl',fl);
  var row=v.querySelector('[data-row="'+id+'"]');if(row){row.classList.toggle('fl',fl);row.querySelector('.qp-mk-fi').innerHTML=fl?X.IC.mark:'';if(!isG(q))row.querySelector('.qp-mk-rn').setAttribute('aria-label',rowLab(q,k,s,false))}
  v.querySelectorAll('[data-mk-n]').forEach(function(x){x.innerHTML=cnt(s,b)})}
 function RM(){try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}}
 function go(n){var v=V();if(filt!=='all')setF('all');sheet(false);side(false);var el=v.querySelector('#mkq'+n);if(!el)return;
  /* by hand: the page's own scroll-padding would add to the sticky bars */
  var br=v.querySelector('.qp-mk-bar'),off=br?br.getBoundingClientRect().height+(parseFloat(getComputedStyle(br).top)||0)+12:12;
  window.scrollTo({top:Math.max(0,el.getBoundingClientRect().top+window.scrollY-off),behavior:RM()?'auto':'smooth'});try{el.focus({preventScroll:true})}catch(e){}}
 function sheet(on){var v=V(),p=v.querySelector('#mkSheet');if(!p)return false;if(on==null)on=p.hidden;if(p.hidden===!on)return false;p.hidden=!on;
  v.querySelectorAll('[data-mk="sheet"][aria-expanded]').forEach(function(x){x.setAttribute('aria-expanded',String(on))});
  if(on){measure();var f=p.querySelector('.qp-mk-rn');if(f)try{f.focus({preventScroll:true})}catch(e){}}return true}
 function side(on){var v=V(),p=v.querySelector('#mkSide');if(!p)return false;var was=p.classList.contains('on');if(on==null)on=!was;if(on===was)return false;p.classList.toggle('on',on);
  document.documentElement.classList.toggle('qp-mk-lock',on&&window.innerWidth<1100);
  v.querySelectorAll('[data-mk="side"][aria-expanded]').forEach(function(x){x.setAttribute('aria-expanded',String(on))});
  if(on){var c=p.querySelector('[data-mk="side"]');if(c&&c.offsetParent)try{c.focus({preventScroll:true})}catch(e){}}return true}
 function setF(f){var v=V(),s=st(cur);filt=f;v.querySelectorAll('[data-mk-f]').forEach(function(x){x.setAttribute('aria-pressed',String(x.dataset.mkF===f))});
  v.querySelectorAll('.qp-mk-q').forEach(function(a){var id=a.dataset.id;a.hidden=f==='miss'?a.classList.contains('ok'):f==='fl'?!s.f[id]:false})}
 /* the confirm step is a dialog in the page (no window.confirm) */
 function ask(k){var v=V(),dl=v.querySelector('.qp-mk-dlg'),s=st(cur),b=SETS[cur];if(!dl)return;var n=nU(b),a=nAns(s,b),f=nFl(s,b);dl.dataset.k=k;
  var t=k==='submit'?['Submit your answers?',a+' of '+n+' answered'+(n-a?', '+(n-a)+' left blank':'')+(f?', '+f+' flagged':'')+'. After this you cannot change them, and the marks and answers are shown.','Keep working','Submit']:
   b.pick?['Start a new paper?','This review is cleared and a new paper is drawn. This score stays as your last result.','Keep the review','New paper']:
   ['Retake this mock?','Your answers and this review are cleared, and you start again '+(PA(b)?'with a fresh clock':'from the reading part')+'. This score stays as your last result.','Keep the review','Retake'];
  dl.querySelector('h3').textContent=t[0];dl.querySelector('p').textContent=t[1];dl.querySelector('[data-mk="cancel"]').textContent=t[2];dl.querySelector('[data-mk="ok"]').textContent=t[3];
  sheet(false);try{dl.showModal()}catch(e){dl.setAttribute('open','')}var c=dl.querySelector('[data-mk="cancel"]');try{c.focus()}catch(e){}}
 function closeDlg(){var dl=V().querySelector('.qp-mk-dlg');if(!dl||!dl.open)return false;try{dl.close()}catch(e){dl.removeAttribute('open')}return true}
 function act(a){var s=st(cur),b=SETS[cur];
  if(a==='read'){D[cur]=Object.assign(keep(s),{ph:PA(b)?'q':'read',rs:now(),qs:PA(b)?now():undefined,rd:T.read*1000,qd:secs(b)*1000,a:{},f:{}});save();draw(cur,true)}
  else if(a==='q'){if(s.ph!=='read')return;s.ph='q';s.qs=now();save();draw(cur,true)}
  else if(a==='submit'){if(s.ph==='q')ask('submit')}
  else if(a==='retake'){if(s.ph==='done')ask('retake')}
  else if(a==='sheet')sheet();
  else if(a==='side')side();
  else if(a==='cancel')closeDlg();
  else if(a==='ok'){var k=V().querySelector('.qp-mk-dlg').dataset.k;closeDlg();
   if(k==='submit'&&s.ph==='q'){if(sync(s,b)){draw(cur,true);return}grade(s,b,false);save();draw(cur,true)}
   else if(k==='retake'){D[cur]=Object.assign(keep(s),{ph:'start',a:{},f:{}});
    if(b.pick){D[cur].seen=(s.seen||[]).concat(s.pp.q).slice(-600);delete D[cur].pp}save();draw(cur,true)}}}
 function onClick(e){if(!cur||!e.target.closest)return;var v=V();if(!v.querySelector('.qp-mk'))return;
  var t=e.target.closest('[data-mk],[data-mk-o],[data-mk-fl],[data-mk-go],[data-mk-f]');
  var sh=v.querySelector('#mkSheet');if(sh&&!sh.hidden&&!e.target.closest('#mkSheet,[data-mk="sheet"],.qp-mk-dlg'))sheet(false);
  if(!t||t.disabled||!v.contains(t))return;if(t.hasAttribute('data-mk-o')&&e.target.closest('[data-wl]'))return;
  var d=t.dataset,s=st(cur);
  if(d.mk)act(d.mk);
  else if('mkO' in d){if(s.ph!=='q')return;var j=+d.j;if(s.a[d.mkO]===j)delete s.a[d.mkO];else s.a[d.mkO]=j;save();upd(d.mkO)}
  else if('mkFl' in d){if(s.ph!=='q')return;if(s.f[d.mkFl])delete s.f[d.mkFl];else s.f[d.mkFl]=1;save();upd(d.mkFl)}
  else if('mkGo' in d)go(+d.mkGo);
  else if('mkF' in d)setF(d.mkF)}
 var mq=0;window.addEventListener('scroll',function(){if(mq||!here())return;mq=requestAnimationFrame(function(){mq=0;measure()})},{passive:true});
 window.addEventListener('resize',function(){if(here()){measure();if(window.innerWidth>=1100)document.documentElement.classList.remove('qp-mk-lock')}});
 return {
  draw:function(id,moved){if(SETS[id])draw(id,moved!==false)},has:function(id){return !!SETS[id]},stop:function(){stop();document.documentElement.classList.remove('qp-mk-lock')},
  /* Escape: closes the dialog, the answer sheet or the phone booklet; during the exam it never leaves the page */
  esc:function(){if(closeDlg()||sheet(false)||side(false))return true;var s=cur&&st(cur);return !!(s&&(s.ph==='read'||s.ph==='q'))},
  /* a booklet link was pinned: on a narrow screen the booklet opens over the questions */
  pin:function(){var s=cur&&st(cur);if(window.innerWidth>=1100||!s||s.ph==='read')return false;side(true);return true},
  list:function(){return X.sets.map(function(b){var s=st(b.id);if(b.pick&&s.ph==='q')paper(b,s);if(!b.pick||s.pp)sync(s,b);var last=s.past[s.past.length-1]||null;
   return {id:b.id,title:b.title,n:b.items.length,fresh:!!b.pick,min:Math.round(secs(b)/60),rmin:PA(b)?0:Math.round(T.read/60),ph:s.ph,last:last?{sc:last.sc,n:last.n,at:last.at}:null}})},
  times:function(r,q){T.read=+r||T.read;T.q=+q||T.q;T.set=true}};
};
