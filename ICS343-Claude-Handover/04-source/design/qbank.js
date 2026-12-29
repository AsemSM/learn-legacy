/* ===================== QUESTION BANK (shared engine) =====================
   Needs QB (items) and QB_INFO from the deck's questions.js. Adds:
   - a "Practice from the book" slide at the end of every section that has book questions (key items first if any, else all of them); its cards open the practice pages
   - the Practice side of the Learn | Practice switch, as real pages in the reading column: home (section cards), one section
     (question cards), one question per page. The rail and the phone sheet show the practice outline while Practice is open.
   Built-in item kinds: mcq, tf, multi, fill, type, order, written (tutor-graded). More kinds come from systems
   (systems/<id>/, registered with U1.system and K.kind; see engine/registry.js), e.g. ports from systems/net-stp. */
var QBK=(function(){
 if(typeof QB==='undefined')return null;
 var KIND={mcq:'Multiple choice',tf:'True or false',multi:'Select all',fill:'Fill in',type:'Compute',order:'Put in order',written:'Written',fixit:'Find and fix'};
 /* per-course wording: course.json "qb" = {word:'Book', words:{past:'Past exam',new:'New'}, srcNotes:{ours:'..',mixed:'..'}}; an item picks a word by q.from ('past' or 'new') */
 var QBC=(typeof COURSE!=='undefined'&&COURSE&&COURSE.qb)||{};
 var SRC={slides:'Checked against the professor\'s answer slide.',sol:'Answer checked against your solutions file.',ours:'Not in the solutions file (it only answers odd numbers). Worked out here and checked against your slides.',mixed:'P6-5 is in the solutions file. P6-4 was worked out here from Figure 6.5.'};
 if(QBC.srcNotes)Object.keys(QBC.srcNotes).forEach(function(k){SRC[k]=QBC.srcNotes[k]});
 else if(typeof COURSE!=='undefined'&&COURSE&&COURSE.id&&COURSE.id!=='ics343'){SRC.ours='Worked out here and checked against your slides.';SRC.mixed='Partly from the given answers, partly worked out here and checked against your slides.'}
 /* questions the exam will not ask (course.json qb.out = {ids, word, why}): they stay in their lists with a tag, and Continue, Next and mixed sets pass over them */
 var OUTX=QBC.out||null,OUTS={};if(OUTX)(OUTX.ids||[]).forEach(function(i){OUTS[i]=1});
 function outQ(q){return !!OUTS[q.id]}
 function inQ(q){return !OUTS[q.id]}
 /* optional: "qb".gen = {word, pre, why} tags the questions written by us. It goes by the id prefix, because the public build strips q.from */
 var GENX=QBC.gen||null;
 function genQ(q){return !!GENX&&String(q.id).indexOf(GENX.pre)===0}
 function genTag(q,c){return genQ(q)?'<span class="'+c+'" title="'+E(GENX.why||'')+'">'+E(GENX.word)+'</span>':''}
 /* optional: "qb".pick = {ids, word, why}: a short set that covers every concept, with its own tag, filter and Start button */
 var PICKX=QBC.pick||null,PICKS={};if(PICKX)(PICKX.ids||[]).forEach(function(i){PICKS[i]=1});
 function pickQ(q){return !!PICKS[q.id]}
 function pickTag(q,c){return pickQ(q)?'<span class="'+c+'" title="'+E(PICKX.why||'')+'">'+E(PICKX.word)+'</span>':''}
 function outTag(q,c){return outQ(q)?'<span class="'+c+'" title="'+E(OUTX.why||'')+'">'+E(OUTX.word||'Not in scope')+'</span>':''}
 function firstOpen(l){function un(q){return !status(q)}function bad(q){return isBad(status(q))}return l.filter(function(q){return inQ(q)&&un(q)})[0]||l.filter(function(q){return inQ(q)&&bad(q)})[0]||l.filter(un)[0]||l.filter(bad)[0]}
 function itemWord(q){/* card tag shows the source: Past exam / Practice exam / Generated */var w=QBC.words||{};return (q&&q.from&&w[q.from])||QBC.word||'Book'}
 var byId={};QB.forEach(function(q){byId[q.id]=q});
 /* booklet sets (course.json qb.booklets; tools/build.py packs courses/<id>/booklets/<set>/ into QBOOK): one reference app
    and its questions on one page, the booklet beside the question cards. Their items join byId (saved like any item)
    but stay out of QB, ALL and the chapter counts. Format: courses/swe363/BOOKLETS.md */
 var BKS=(QBC.booklets&&typeof QBOOK!=='undefined'&&QBOOK)?QBOOK.filter(function(b){return b.items&&b.items.length&&!b.mock}):[],BKI={};
 /* mock finals (course.json qb.mocks; a booklet set with BOOKLET.mock, run by design/mockexam.js as route {p:'mk'}): their items
    stay out of byId and R, so a mock never changes Practice counts; MK is made in init() */
 var MKS=(QBC.mocks&&typeof MOCKX==='function'&&typeof QBOOK!=='undefined'&&QBOOK)?QBOOK.filter(function(b){return b.mock&&b.items&&b.items.length}):[],MK=null;
 BKS.forEach(function(b){BKI[b.id]=b;b.items.forEach(function(q){byId[q.id]=q})});
 /* class activities (items with act): one extra section per chapter, "Class activities", after the chapter's own sections.
    q.lsec keeps the slide section (for Lesson slides); q.sec moves to the new section. In a course only (flatten's SECCH);
    the name joins c.secNames in init(), after engine.js has worked out each chapter's slide sections. Shape: design/ux/BACKLOG.md */
 var ACTNAME='Class activities',ACTSEC={},ACTCH={},ACTLIST={},ACTMETA={};
 if(typeof CH!=='undefined'&&CH&&typeof SECCH!=='undefined')CH.forEach(function(c){var own=QB.filter(function(q){return q.act&&q.ch===c.id}),
   ord=((c.qbInfo||{}).acts||[]).map(function(x){var q=byId[x.id||x.ref];if(q&&x.ref)ACTMETA[q.id]={act:x.act||'',label:x.label||'',covers:x.covers||''};return q}).filter(Boolean);
  own.forEach(function(q){if(ord.indexOf(q)<0)ord.push(q)});if(!ord.length)return;
  var si=LESSON.sections.length;LESSON.sections.push(ACTNAME);SECCH.push(c.id);SECLOC.push(c.secNames.length);ACTSEC[si]=c.id;ACTCH[c.id]=si;ACTLIST[si]=ord;
  own.forEach(function(q){q.lsec=q.sec;q.sec=si})});
 /* the activity name for a card: the item's own act, or the act given to a book item it borrows */
 function actOf(q){return q.act||(ACTMETA[q.id]||{}).act||''}
 function lsec(q){return q.lsec!=null?q.lsec:q.sec}
 /* saved data goes through the engine's storage adapter DB (engine/registry.js) when there is one; a single-chapter deck
    without the engine falls back to localStorage. Keys and record formats are unchanged: <LESSON.key>:qb and :qbnav. */
 var ST0=(typeof DB!=='undefined'&&DB&&DB.getJ)?DB:{getJ:function(k,d){try{var v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}},setJ:function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
 var KEY=LESSON.key+':qb',R=ST0.getJ(KEY,{});if(!R||typeof R!=='object')R={};
 function save(){ST0.setJ(KEY,R)}
 function rec(id){return R[id]||(R[id]={})}
 /* "I guessed" (course.json qb.guessMark): r.gs on a right answer keeps it in To review and out of the right count, until it is answered right without the mark */
 var GM=!!QBC.guessMark;
 function gsOf(r){return r.r==='ok'&&GM&&r.gs?'gs':r.r}
 /* 2026-12-23, four course.json qb flags, all off unless set (styles: design/looks/petrol.css, notes: design/looks/README-petrol.md):
    sure   multiple choice and select-all ask "Sure" or "Not sure" before the result; right but not sure is saved like "I guessed"
           (r.gs), comes back tomorrow, and r.cf keeps 's' or 'u'. Keys S and U. The "I guessed" button stays on the other kinds.
    think  a "Think first" switch on the question that hides the options until asked (NAV.think, off at first). Key O shows them.
    flow   the feedback is one explanation: the student's pick, the right answer, then the general idea (q.idea, optional HTML).
    pages  Practice as plain pages (chapters, sections, questions) with one filter box on each, and no side panel. */
 var SURE=!!QBC.sure,THINK=!!QBC.think,FLOW=!!QBC.flow,PG=!!QBC.pages;
 function tf1(q){return SURE&&q.kind==='tf'&&q.st&&q.st.length===1}
 function sureQ(q){return SURE&&(/^(mcq|multi)$/.test(q.kind||'mcq')||tf1(q))}
 var CONF='<div class="qb-conf" role="group" aria-label="How sure are you?"><span class="qb-conf-t">Pick an answer</span><button type="button" data-c="s" disabled>Sure<kbd aria-hidden="true">S</kbd></button><button type="button" data-c="u" disabled>Not sure<kbd aria-hidden="true">U</kbd></button></div>';
 function confOn(w,on){var c=w.querySelector('.qb-conf');if(!c)return;c.classList.toggle('on',on);c.querySelector('.qb-conf-t').textContent=on?'How sure are you?':w.querySelector('.opt.multi')?'Pick all that apply':'Pick an answer';c.querySelectorAll('button').forEach(function(b){b.disabled=!on})}
 function guessBtn(r){return GM?'<button class="qb-guess" type="button" aria-pressed="'+!!r.gs+'" title="A right answer you guessed stays in To review (G)"><span>I guessed</span></button>':''}
 function E(x){return String(x).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
 function P(h){/* exponents keep their shape in plain text: 10<sup>6</sup> -> 10⁶, not 106 */return (function(h){return h.replace(/<sup[^>]*>([0-9+\-\u2212\u2013n]+)<\/sup>/g,function(_,x){return x.replace(/./g,function(c){return {'0':'\u2070','1':'\u00b9','2':'\u00b2','3':'\u00b3','4':'\u2074','5':'\u2075','6':'\u2076','7':'\u2077','8':'\u2078','9':'\u2079','+':'\u207a','-':'\u207b','\u2212':'\u207b','\u2013':'\u207b','n':'\u207f'}[c]})})})(String(h||'')).replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim()}
 /* what a student reads: "Question 3" (its place in its section or set), or "Part b"; a label written in words wins. Author ids
    (R1-N4, G7-3) stay in data-open / data-qid and in the search text, never on the page. */
 function qnum(q){var L=q.bk?BKI[q.bk].items:secList(q.sec),k=L.indexOf(q);return k<0?1:k+1}
 function idLike(s){return /^[A-Za-z]{1,4}\d*[a-z]?([-.][A-Za-z0-9]+)+$/.test(s)}
 function label(q){if(q.label&&!idLike(String(q.label)))return String(q.label);return q.bk&&q.part?'Part '+q.part:'Question '+qnum(q)}
 function labelLow(q){return label(q).replace(/^(Question|Part) /,function(m){return m.toLowerCase()})}
 /* where the question comes from (q.src: book number, or the professor's slide file and slide number), one quiet line under the question */
 /* the short form drops slide file names and the book's edition (both stay in the tooltip), so the line fits a phone */
 function srcShort(t){return String(t||'').replace(/\s*\([^()]*\.pdf\)/gi,'').replace(/\s*\(Forouzan[^)]*\)/g,'').replace(/\s{2,}/g,' ').trim()}
 function srcHTML(q){if(!q.src)return '';var sh=srcShort(q.src);return '<p class="q-src"'+(sh!==q.src?' title="'+E(q.src)+'"':'')+'><span class="q-src-l">Source</span> '+E(sh)+'</p>'}
 function formHTML(f){var m=/^(Converted|Original)\s*:\s*(.*)$/.exec(f||'');if(!m)return '<span class="qb-tag">'+E(f)+'</span>';
  return '<span class="qb-tag qb-form '+(m[1]==='Original'?'orig':'conv')+'" title="'+E(f)+'"><i aria-hidden="true"></i><b>'+m[1]+'</b><span>'+E(m[2])+'</span></span>'}
 var IC={key:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="5" cy="8" r="2.7"/><path d="M7.7 8h6.1M11.6 8v2.2M13.8 8v1.6"/></svg>',
  mark:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M4 2.2h8v11.6L8 10.8l-4 3z"/></svg>',
  redo:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 4.5v3.2H9.8"/><path d="M12.7 7.7A5 5 0 1 1 11.2 4"/></svg>',
  chat:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2.5 4.2c0-1 .8-1.7 1.7-1.7h7.6c1 0 1.7.8 1.7 1.7v5c0 1-.8 1.7-1.7 1.7H7.2L4.4 13.3v-2.4h-.2c-1 0-1.7-.8-1.7-1.7z"/></svg>',
  book:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 3.2h4a1.5 1.5 0 0 1 1.5 1.5v8.1a1.5 1.5 0 0 0-1.5-1.5h-4zM13.5 3.2h-4A1.5 1.5 0 0 0 8 4.7v8.1a1.5 1.5 0 0 1 1.5-1.5h4z"/></svg>',
  chev:'<svg class="qb-ic" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 6.5 8 10l3.5-3.5"/></svg>',
  close:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8"/></svg>'};

 /* ---------- answer checking ---------- */
 function normv(v,mode){v=String(v||'');
  if(mode==='hex')return v.toUpperCase().replace(/[^0-9A-F]/g,'');
  if(mode==='bin')return v.replace(/[^01]/g,'');
  return v.toLowerCase().replace(/[\s\-_.,;:'"]/g,'')}
 /* One number, or NaN. Accepts thousands written with commas or spaces (200,000 / 200 000 / 51 200), a simple fraction (31/32),
    powers of ten (2e8, 2 x 10^8), a trailing unit (22.5 μs, 5120 m, 10 km/h) and a trailing % (divided by 100 only when the
    expected answer is a probability in (0,1], otherwise read as a unit). Anything else, like 1-(1/2)^6 or 0,5, is NaN: never guess. */
 var NUM_RE=(function(){var N='[+-]?(?:(?:\\d{1,3}(?:,\\d{3})+|\\d{1,3}(?: \\d{3})+|\\d+)(?:\\.\\d+)?|\\.\\d+)',T='[a-zµμΩ°]+(?:\\^?-?\\d)?';
  return new RegExp('^('+N+')(?:\\s*\\/\\s*('+N+'))?(?:\\s*(?:e|(?:x|\\*)\\s*10\\s*\\^)\\s*([+-]?\\d{1,3}))?\\s*(%|'+T+'(?:\\s*[\\/·*.]?\\s*'+T+')*)?$','i')})();
 function numOf(v,exp){
  var s=String(v==null?'':v).replace(/[\u00A0\u202F\u2009]/g,' ').replace(/[\u2212\u2013]/g,'-').replace(/[\u00D7\u2715]/g,'x').replace(/\s+/g,' ').trim().replace(/^(?:=|≈|~)\s*/,'').replace(/([0-9a-zµμ%])\.$/i,'$1');
  var m=NUM_RE.exec(s);if(!m)return NaN;
  function n(t){return parseFloat(t.replace(/[ ,]/g,''))}
  var x=n(m[1]);
  if(m[2]!==undefined){var d=n(m[2]);if(!d)return NaN;x=x/d}
  if(m[3]!==undefined)x=x*Math.pow(10,parseInt(m[3],10));
  if(m[4]==='%'){if(typeof exp!=='number')return NaN;if(exp>0&&exp<=1)x=x/100}
  return isFinite(x)?x:NaN}
 function partOk(p,v){
  if(p.sel)return +v===p.a;
  if('num' in p){var x=numOf(v,p.num);if(isNaN(x))return false;var tol=p.tol?Math.abs(p.num)*p.tol:1e-9;return Math.abs(x-p.num)<=tol+1e-9}
  var n=normv(v,p.norm);return (p.ans||[]).some(function(a){return normv(a,p.norm)===n})}
 function partAns(p){if(p.sel)return p.sel[p.a];if('num' in p){var t=String(p.num).split('.');t[0]=t[0].replace(/\B(?=(\d{3})+(?!\d))/g,'\u00A0');return t.join('.')+(p.unit?' '+p.unit:'')}return p.ans[0]}
 /* ---------- miss reasons (2026-12-17). A wrong option can say why a student picks it: {why:'one line naming the misconception',
    tag:'short-id'} (a bare string is a why with no tag). Where they sit: mcq and multi q.miss={optionIndex:...} (in multi a
    right option's entry explains leaving it out); tf q.st[k].miss={...}; fill select parts p.miss={selIndex:...};
    order q.miss={itemIndex:...} (said when that item is put in the wrong place). After a wrong answer the chosen
    reasons show above the explanation; their tags are stored on the record: r.mt (this answer) and r.mh (tag counts
    across every try, kept by Try again) for a later "your repeated mistakes" view. No miss: nothing changes. ---------- */
 function mOf(m){return typeof m==='string'?{why:m}:m&&typeof m==='object'&&(m.why||m.tag)?m:null}
 function missList(q,r){var out=[],v=r.v,mm=q.miss||{};function add(m){m=mOf(m);if(m&&out.indexOf(m)<0)out.push(m)}
  if(q.kind==='multi'&&Array.isArray(v)){v.forEach(function(j){if(q.a.indexOf(j)<0)add(mm[j])});q.a.forEach(function(j){if(v.indexOf(j)<0)add(mm[j])})}
  else if(q.kind==='tf'&&v&&q.st){q.st.forEach(function(s,k){if(k in v&&v[k]!==s.a)add(s.miss)})}
  else if(q.kind==='fill'&&Array.isArray(v)&&q.parts){q.parts.forEach(function(p,k){if(p.sel&&p.miss&&v[k]!==''&&v[k]!=null&&+v[k]!==p.a)add(p.miss[+v[k]])})}
  else if(q.kind==='order'){var sq=r.ow||v;if(Array.isArray(sq))sq.forEach(function(it,k){if(it!==k)add(mm[it])})}
  else if((!q.kind||q.kind==='mcq')&&typeof v==='number'&&v!==q.a)add(mm[v]);
  return out}
 function missHTML(q,r){var ms=missList(q,r).filter(function(m){return m.why}).slice(0,3);if(!ms.length)return '';
  return '<div class="qb-miss"><span class="lbl">'+(ms.length>1?'Your picks':'Your pick')+'</span>'+ms.map(function(m){return '<p>'+m.why+'</p>'}).join('')+'</div>'}
 function noteTags(q,r){var ts=missList(q,r).map(function(m){return m.tag}).concat(r.pt||[]).filter(Boolean),u=[];delete r.pt;
  ts.forEach(function(t){if(u.indexOf(t)<0)u.push(t)});if(!u.length){delete r.mt;return}r.mt=u;r.mh=r.mh||{};u.forEach(function(t){r.mh[t]=(r.mh[t]||0)+1})}
 /* repeated mistakes (2026-12-17): tag hits from Practice (r.mh) and slide checks (engine mtag), the tags with 2+ hits
    shown on Practice home as plain lines (COURSE.tagLabels, else the first reason turned into "You ...") and given to the tutor */
 var TIX=null;
 function tagIndex(){if(TIX)return TIX;TIX={};function add(m,id,gid){m=mOf(m);if(!m||!m.tag)return;var o=TIX[m.tag]||(TIX[m.tag]={ids:[],gid:'',why:''});
   if(id&&o.ids.indexOf(id)<0)o.ids.push(id);if(gid&&!o.gid)o.gid=gid;if(m.why&&(!o.why||(/^Leaving/.test(o.why)&&!/^Leaving/.test(m.why))))o.why=m.why}
  function each(mm,id){if(mm)Object.keys(mm).forEach(function(k){add(mm[k],id)})}
  QB.concat([].concat.apply([],BKS.map(function(b){return b.items}))).forEach(function(q){each(q.miss,q.id);(q.st||[]).forEach(function(s){add(s.miss,q.id)});(q.parts||[]).forEach(function(p){each(p.miss,q.id)})});
  var mt=typeof window.__missTags==='function'?window.__missTags():null;if(mt)Object.keys(mt.checks).forEach(function(t){mt.checks[t].forEach(function(c){add({why:c.why,tag:t},null,c.gid)})});
  /* a registered kind may give tags:{tag:'That ...'} for the miss tags its checks record (systems/test-practice) */
  if(typeof U1!=='undefined'&&U1.kinds)Object.keys(U1.kinds).forEach(function(n){var tg=U1.kinds[n].tags;if(tg)Object.keys(tg).forEach(function(t){add({why:tg[t],tag:t})})});
  return TIX}
 function tagLine(t){var L=(typeof COURSE!=='undefined'&&COURSE.tagLabels)||{};if(L[t])return E(L[t]);var o=tagIndex()[t],w=o&&o.why?String(o.why).split(/(?<=[^.]\.)\s|:\s|(?<!&[a-z#0-9]+);\s/)[0].replace(/\.$/,''):'';
  if(!w)return E(t.replace(/-/g,' '));var m=/^(?:Leaving \S+ out|That)\s+(\S+)(.*)$/.exec(w);if(!m)return w;var v=m[1];
  v=v==='is'?'are':v==='has'?'have':v==='does'?'do':/(x|sh|ch|ss|z)es$/.test(v)?v.slice(0,-2):/ies$/.test(v)?v.slice(0,-3)+'y':/s$/.test(v)?v.slice(0,-1):v;return 'You '+v+m[2]}
 function repeats(max){var cnt={};Object.keys(R).forEach(function(id){var mh=R[id]&&R[id].mh;if(mh)Object.keys(mh).forEach(function(t){cnt[t]=(cnt[t]||0)+(+mh[t]||0)})});
  var mt=typeof window.__missTags==='function'?window.__missTags():null;if(mt)Object.keys(mt.hits).forEach(function(g){(mt.hits[g]||[]).forEach(function(t){cnt[t]=(cnt[t]||0)+1})});
  var ix=tagIndex();return Object.keys(cnt).filter(function(t){return cnt[t]>=2}).sort(function(a,b){return cnt[b]-cnt[a]||(a<b?-1:1)}).slice(0,max||5).map(function(t){var o=ix[t]||{ids:[],gid:''};return {tag:t,n:cnt[t],line:tagLine(t),ids:o.ids.length?o.ids.slice():Object.keys(R).filter(function(id){return byId[id]&&R[id].mh&&R[id].mh[t]}),gid:o.gid}})}
 function repHTML(){var r=repeats(5);if(!r.length)return '';
  return '<section class="qp-chg qp-rep"><h3 class="qp-h3">Mistakes you repeat</h3><ul class="qp-rep-l">'+r.map(function(x){
   return '<li><span class="qp-rep-t">'+x.line+'</span><span class="qp-rep-n">'+x.n+' times</span>'+(x.ids.length?'<button type="button" class="qp-link" data-otag="'+E(x.tag)+'">'+(x.ids.length===1?'Try the question':'Try the '+x.ids.length+' questions')+'</button>':x.gid?'<a class="qp-link" href="#'+E(x.gid.replace(':','-'))+'">Redo the check</a>':'')+'</li>'}).join('')+'</ul></section>'}
 function partHint(p,v){if(p.sel&&p.miss&&String(v)!==''&&+v!==p.a){var mw=mOf(p.miss[+v]);if(mw&&mw.why)return mw.why}if('num' in p&&String(v||'').trim()!==''&&isNaN(numOf(v,p.num)))return 'Write one number, like 0.25 or 51 200. A fraction such as 31/32 works too.';if(!p.hints)return '';var raw=String(v||'').trim(),n=p.norm==='hex'||p.norm==='bin'?normv(v,p.norm):raw;
  for(var k=0;k<p.hints.length;k++){try{if(new RegExp(p.hints[k].match,'i').test(n))return p.hints[k].msg}catch(e){}}return ''}

 /* KEY badge plus the reason it is key (keyWhy: the slide or exam it matches), small and muted next to the badge */
 function keyHTML(q){var g=pickTag(q,'qb-pick')+genTag(q,'qb-gen'),k=keyHTML0(q),w='<span class="qb-keyg">';return !g?k:k.indexOf(w)===0?w+g+k.slice(w.length):w+g+k+'</span>'}
 function keyHTML0(q){if(outQ(q))return '<span class="qb-keyg">'+outTag(q,'qb-out')+(OUTX.why?'<span class="qb-kwhy">'+E(OUTX.why)+'</span>':'')+'</span>';if(q.exam)return '<span class="qb-keyg"><span class="qb-pf" title="This question appeared on a past final exam">Past final</span><span class="qb-kwhy">'+E(q.exam)+'</span></span>';if(!q.imp)return '';
  var b='<span class="qb-key" title="Key question for the exam'+(q.keyWhy?': '+E(q.keyWhy):'')+'">Key</span>';
  return q.keyWhy?'<span class="qb-keyg">'+b+'<span class="qb-kwhy">'+E(q.keyWhy)+'</span></span>':b}

 /* q.fig (2026-12-19): a figure drawn by a system above the options, so an item that names a graph, FSM or table shows it
    (standalone: no slides, no book). q.fig = {sys:'<system id>', ...opts}; the options go to U1.K.use(sys).figure(host, opts)
    as they are, so their shape is the system's own figure API. q.fig may also be a list of such objects (one figure each). */
 function figOf(h,q){if(!h||!q.fig)return;var fs=Array.isArray(q.fig)?q.fig:[q.fig];h.innerHTML='';
  fs.forEach(function(f){var d=document.createElement('div');d.className='qb-fig1';h.appendChild(d);
   try{var o=Object.assign({},f);delete o.sys;U1.K.use(f.sys).figure(d,o)}catch(e){d.innerHTML='<p class="qp-empty">This figure needs the '+E(f.sys)+' system in course.json "systems".</p>';try{console.warn('qbank: fig failed',q.id,e)}catch(x){}}})}
 /* ---------- one item ---------- */
 function itemHTML(q,mode){var r=rec(q.id);
  return '<div class="qb-item" data-qid="'+E(q.id)+'">'+
   '<div class="qb-meta">'+(V2()?'':'<span class="qb-id">'+E(label(q))+'</span>')+keyHTML(q)+
   '<button class="qb-mark" type="button" aria-pressed="'+!!r.m+'" title="Mark for review"><span>'+(r.m?'Marked':'Mark')+'</span></button>'+(sureQ(q)?'':guessBtn(r))+(THINK&&/^(mcq|multi)$/.test(q.kind||'mcq')?'<button class="qb-think" type="button" role="switch" aria-checked="'+!!NAV.think+'" title="Show the question without its options, so you answer in your head first"><i aria-hidden="true"></i><span>Think first</span></button>':'')+'</div>'+
   '<div class="qb-q body">'+q.prompt+'</div>'+(q.fig?'<div class="qb-fig"></div>':'')+srcHTML(q)+
   (q.hint?'<details class="qb-hint"><summary>'+IC.chev+'Show a hint</summary><p>'+q.hint+'</p></details>':'')+
   '<div class="qb-work"></div><div class="qb-res" aria-live="polite"></div>'+
   '<div class="qb-more"><button class="qb-ask" type="button" title="Ask the AI tutor about this question">Ask the tutor</button>'+(typeof S!=='undefined'&&!q.bk?'<button class="qb-lesson" type="button" data-olearn="'+lsec(q)+'"'+(q.slideId?' data-gid="'+E(q.slideId)+'"':'')+'>'+IC.book+(q.slideId?'The activity slide':'Lesson slides')+'</button>':'')+
   ((q.orig||q.form)&&!V2()?'<details class="qb-orig"><summary>'+IC.chev+'From the book</summary>'+(q.form?'<p class="qb-formt">'+E(q.form)+'</p>':'')+(q.orig?'<blockquote>'+E(q.orig)+'</blockquote>':'')+'</details>':'')+'</div></div>'}
 function mount(el,q){var w=el.querySelector('.qb-work'),res=el.querySelector('.qb-res'),r=rec(q.id);
  /* a question that came back today is asked again, so its old answer is put away first */
  if(r.r&&route.p==='q'&&route.sc&&route.sc.t==='mix'&&NAV.mix&&NAV.mix.due&&NAV.mix.ids.indexOf(q.id)>=0&&(r.t||0)<NAV.mix.t)['r','v','t','x','g','gs','mt','ow','pt'].forEach(function(k){delete r[k]});
  el.querySelector('.qb-mark').onclick=function(){r.m=r.m?0:1;save();this.setAttribute('aria-pressed',!!r.m);this.querySelector('span').textContent=r.m?'Marked':'Mark';refreshBank()};
  var gb=el.querySelector('.qb-guess');if(gb)gb.onclick=function(){r.gs=r.gs?0:1;if(!r.gs)delete r.gs;save();gb.setAttribute('aria-pressed',!!r.gs);if(r.r)showRes(res,q,r.r,r.x||'');refreshBank()};
  function done(status,extra){r.r=status;r.t=Date.now();if(sureQ(q)&&status!=='ok')delete r.gs;dueSet(r,sureQ(q)&&r.gs?'half':status);if(status!=='ok')noteTags(q,r);else{delete r.mt;delete r.pt}save();
   /* "just" marks a fresh answer, so the small right / wrong animation plays once and not on every revisit */
   if(V2()){w.classList.add('just');res.classList.add('just');setTimeout(function(){w.classList.remove('just');res.classList.remove('just')},700)}
   showRes(res,q,status,extra);refreshBank();
   /* on a phone the feedback can land below the fold: bring its first line up, gently */
   if(V2()&&view&&view.contains(el)){var fb=res.firstElementChild,rc=fb&&fb.getBoundingClientRect();if(rc&&rc.top>window.innerHeight-170)window.scrollBy({top:rc.top-window.innerHeight*.42,behavior:RM()?'auto':'smooth'})}}
  el.querySelector('.qb-ask').onclick=function(){if(typeof window.__tutorAsk!=='function')return;
   window.__tutorAsk(q.id,function(){if(q.kind==='fixit'){var fl=[].map.call(w.querySelectorAll('.qb-fxp'),function(p,k){var a=p.querySelector('.qb-fxn').value.trim(),b=p.querySelector('textarea').value.trim();return a||b?'mistake '+(k+1)+': line '+(a||'?')+', fix: '+(b||'(blank)'):''}).filter(Boolean);return fl.join('; ')}var ta=w.querySelector('textarea');if(ta&&ta.value.trim())return ta.value.trim();var ins=w.querySelectorAll('.qb-part .in');if(ins.length){var vs=[].map.call(ins,function(x){return x.tagName==='SELECT'&&x.value!==''?x.options[x.selectedIndex].text:x.value});if(vs.some(function(x){return x}))return vs.join('; ')}var sel=w.querySelectorAll('.opt[aria-pressed="true"]');if(sel.length)return 'currently selected: '+[].map.call(sel,function(b){return b.textContent.trim()}).join(', ');return ''},
    function(v){if(q.kind!=='written'||r.r)return;var st=/right/.test(v)?'ok':/partly/.test(v)?'half':'no';var ta=w.querySelector('textarea');if(ta){r.v=ta.value}done(st,'<p>Graded by the tutor in the side panel.</p>');build()})};
  function reset(){delete r.r;delete r.v;delete r.t;delete r.x;delete r.g;delete r.gs;delete r.mt;delete r.ow;delete r.pt;delete r.cf;delete r.sh;if(gb)gb.setAttribute('aria-pressed','false');save();res.innerHTML='';build();refreshBank()}
  res.reset=reset;
  var shown=false,tb=el.querySelector('.qb-think');
  /* Think first: the options wait behind one button until the student asks for them; an answered question is never held */
  function hold(){var on=THINK&&NAV.think&&!shown&&!r.r&&w.querySelector('.opts'),h=w.querySelector('.qb-hold');w.classList.toggle('held',!!on);
   if(!on){if(h)h.remove();return}
   if(!h){w.insertAdjacentHTML('afterbegin','<div class="qb-hold"><p>Say your answer to yourself, then compare it with the options.</p><button type="button" class="go">Show the options<kbd aria-hidden="true">O</kbd></button></div>');
    w.querySelector('.qb-hold button').onclick=function(){shown=true;hold();var o=w.querySelector('.opt');if(o)try{o.focus({preventScroll:true})}catch(e){}}}}
  if(tb)tb.onclick=function(){NAV.think=NAV.think?0:1;saveNav();shown=false;tb.setAttribute('aria-checked',String(!!NAV.think));hold()};
  function build(){(KINDS[q.kind]||KINDS.mcq)(w,q,r,done);if(tb)hold();if(r.r)showRes(res,q,r.r,r.x||'')}
  figOf(el.querySelector('.qb-fig'),q);build()}
 /* the feedback as one explanation (qb.flow). The letters in the margin are the letters of the options above, so no part needs a title:
    first what the pick really describes, then why the right one is right, then the idea behind both. The options nobody picked wait
    behind one line. Kinds without letters get the same text without the margin letters. */
 function flowHTML(q,r,status,x){var one=/^(mcq|multi)$/.test(q.kind||'mcq'),wn=q.whyNot||{},mm=q.miss||{},rows='',rest='',used={};
  function txt(k){var m=mOf(mm[k]);return (m&&m.why)||wn[k]||''}
  function row(k,cls,h){return '<div class="xq-r '+cls+'">'+(k!=null?'<b class="xq-l" aria-label="'+(cls==='ok'?'Right answer, ':cls==='no'?'Your pick, ':'')+L[k]+'">'+L[k]+'</b>':'')+'<div>'+h+'</div></div>'}
  function para(h){return /^\s*<(p|div|ul|ol|table|pre)\b/.test(h)?h:'<p>'+capFirst(h)+'</p>'}
  if(one&&q.o){var ans=[].concat(q.a),pick=r.v==null?[]:[].concat(r.v);
   if(status!=='ok'){pick.filter(function(k){return ans.indexOf(k)<0}).forEach(function(k){used[k]=1;if(txt(k))rows+=row(k,'no',para(txt(k)))});
    if(q.kind==='multi')ans.filter(function(k){return pick.indexOf(k)<0}).forEach(function(k){if(txt(k)){used[k]=1;rows+=row(k,'miss',para(txt(k)))}})}
   rows+=row(ans.length===1?ans[0]:null,'ok',q.why);
   q.o.forEach(function(_,k){if(ans.indexOf(k)<0&&!used[k]&&txt(k))rest+=row(k,'',para(txt(k)))})}
  else{var ms=status==='ok'?[]:missList(q,r).filter(function(m){return m.why}).slice(0,3);rows+=ms.map(function(m){return row(null,'no',para(m.why))}).join('')+row(null,'ok',q.why)}
  return '<div class="xq-b">'+rows+(q.idea?'<div class="xq-r xq-i"><div>'+para(q.idea)+'</div></div>':'')+
   (rest?'<details class="xq-o"><summary>'+IC.chev+'Why the other options are wrong</summary>'+rest+'</details>':'')+
   (x&&!one?'<div class="qb-fx">'+x+'</div>':'')+(q.alt?'<p class="xq-n">Also accepted: '+q.alt+'</p>':'')+(q.note?'<p class="xq-n">'+q.note+'</p>':'')+(q.flag?'<p class="xq-n">'+q.flag+'</p>':'')+'</div>'}
 function showFlow(res,q,status,x){var r=rec(q.id),sc='',m=/^<p>([^<]{1,44})<\/p>/.exec(x);if(m){sc=m[1];x=x.slice(m[0].length)}
  var gs=status==='ok'&&GM&&r.gs,head=gs?(sureQ(q)?'Right':'Right, but guessed'):status==='ok'?'Right':status==='half'?'Partly right':r.sh?'The answer':'Not this one';if(/ of 1 right/.test(sc))sc='';
  res.innerHTML='<div class="xq '+(status==='ok'?'ok':status==='half'?'mid':r.sh?'sh':'no')+'"><p class="xq-h"><b>'+head+'</b>'+(gs?'<span>You were not sure, so it stays in To review.</span>':sc?'<span>'+sc+'</span>':'')+'</p>'+flowHTML(q,r,status,x)+
   '<div class="xq-f"><button type="button" class="qp-link qb-again">Try again</button></div></div>';
  res.querySelector('.qb-again').onclick=function(){res.reset()}}
 function showRes(res,q,status,extra){var r=rec(q.id);r.x=extra||'';save();if(FLOW){showFlow(res,q,status,String(extra||''));return}
  var head=status==='ok'?(GM&&r.gs?'Right, but guessed. It stays in To review.':'Right.'):status==='half'?(q.kind==='written'||q.kind==='fixit'?'Partly there.':'Right, with a retry.'):'Not quite.';
  var x=String(extra||''),sc='',m=/^<p>([^<]{1,44})<\/p>/.exec(x);if(m){sc=m[1];x=x.slice(m[0].length)}
  res.innerHTML='<div class="fb qb-fb '+(status==='ok'?'ok':status==='half'?'mid':'no')+'"><div class="qb-fh"><span class="h"><i class="fi" aria-hidden="true">'+(status==='ok'?'✓':status==='half'?'~':'✗')+'</i>'+head+'</span>'+(sc?'<span class="qb-score">'+sc+'</span>':'')+'</div>'+
   (status!=='ok'?missHTML(q,r):'')+
   '<div class="qb-why"><span class="lbl">Answer</span><div class="qb-ans">'+q.why+'</div></div>'+
   (x?'<div class="qb-fx">'+x+'</div>':'')+
   (q.alt||q.note?'<div class="qb-aux">'+(q.alt?'<div class="qb-alt"><span class="lbl">Also accepted</span><p>'+q.alt+'</p></div>':'')+(q.note?'<div class="qb-alt"><span class="lbl">Note</span><p>'+q.note+'</p></div>':'')+'</div>':'')+
   (q.flag?'<div class="qb-flag"><span class="lbl">About the solutions file</span><p>'+q.flag+'</p></div>':'')+
   '<div class="qb-foot"><p class="qb-src">'+(SRC[q.ansFrom]||'')+'</p><div class="ctl"><button type="button" class="ghost qb-again">Try again</button></div></div></div>';
  res.querySelector('.qb-again').onclick=function(){res.reset()}}

 /* ---------- SWE 316 (V2) code editor for written answers that ask for code (2026-12-14). Dependency-free.
    The real textarea sits transparent over a coloured pre (design/hl.js HLJ.tokens), so caret, selection, IME, undo and
    phone keyboards stay native; the textarea keeps its value, so saving, the tutor and self-marking are unchanged.
    A written item is code when q.code is true, q.starter is set, its form names code, or its model answer opens with code.
    q.starter (string) prefills the editor; a "code completion" item prefills with the last code block of its prompt. ---------- */
 function isCodeQ(q){if(q.code===false)return false;return !!(q.code||q.starter)||/\bcode\b/i.test(q.form||'')||/^\s*<pre class="code"/.test(q.model||'')}
 function starterOf(q){if(typeof q.starter==='string')return q.starter;if(!(q.starter===true||/complet/i.test(q.form||'')))return '';
  var d=document.createElement('div');d.innerHTML=q.prompt||'';var ps=d.querySelectorAll('pre.code');if(!ps.length)return '';
  var ls=ps[ps.length-1].textContent.split('\n'),re1=/^\/\* ?\d+ ?\*\/ ?/,re2=/^\d+(?: |$)/;
  if(ls.every(function(l){return !l.trim()||re1.test(l)}))ls=ls.map(function(l){return l.replace(re1,'')});
  else if(ls.every(function(l){return re2.test(l)}))ls=ls.map(function(l){return l.replace(re2,'')});
  return ls.join('\n')}
 var CEN=0;
 function codeEd(ta,starter){
  var wrap=document.createElement('div'),id='qbce'+(++CEN);wrap.className='qb-ce';wrap.tabIndex=-1;
  wrap.innerHTML='<div class="qb-ce-sc"><div class="qb-ce-gut" aria-hidden="true"></div><div class="qb-ce-body"><div class="qb-ce-cur" aria-hidden="true"></div><pre class="qb-ce-hl" aria-hidden="true"></pre></div></div>';
  ta.parentNode.insertBefore(wrap,ta);wrap.querySelector('.qb-ce-body').appendChild(ta);
  var tip=document.createElement('p');tip.className='qb-ce-tip';tip.id=id;tip.textContent=((typeof COURSE!=='undefined'&&COURSE.lang)||'Java')+' editor. Tab indents, Esc leaves the editor.';wrap.parentNode.insertBefore(tip,wrap.nextSibling);
  ta.classList.add('qb-ce-ta');ta.setAttribute('wrap','off');ta.spellcheck=false;['autocapitalize','autocorrect','autocomplete'].forEach(function(a){ta.setAttribute(a,'off')});
  ta.setAttribute('aria-label','Your code');ta.setAttribute('aria-describedby',id);ta.placeholder='Write your code here';
  if(starter&&!ta.value&&!ta.disabled){ta.value=starter;ta._st=starter.trim()}
  var hl=wrap.querySelector('.qb-ce-hl'),gut=wrap.querySelector('.qb-ce-gut'),cur=wrap.querySelector('.qb-ce-cur'),sc=wrap.querySelector('.qb-ce-sc'),cw=8,cwF='',nL=0,cL=-1,PAIR={'(':')','[':']','{':'}','"':'"'};
  function paint(){var v=ta.value;hl.textContent='';if(window.HLJ&&HLJ.tokens)hl.appendChild(HLJ.tokens(v));else hl.textContent=v;hl.appendChild(document.createTextNode(' '));
   var n=v.split('\n').length;if(n!==nL){nL=n;var g=[];for(var i=1;i<=n;i++)g.push(i);gut.textContent=g.join('\n')}caret()}
  function caret(){var p=ta.selectionDirection==='backward'?ta.selectionStart:ta.selectionEnd,l=ta.value.slice(0,p).split('\n').length-1;
   if(l!==cL){cL=l;cur.style.top='calc(var(--ce-pad) + '+(l*1.65)+'em)'}
   if(document.activeElement===ta){var cs=getComputedStyle(hl);if(cwF!==cs.fontSize){cwF=cs.fontSize;var cx=document.createElement('canvas').getContext('2d');cx.font=cs.fontSize+' '+cs.fontFamily;cw=cx.measureText('0000000000').width/10}
    var col=p-ta.value.lastIndexOf('\n',p-1)-1,g=gut.offsetWidth,x=g+parseFloat(cs.paddingLeft)+col*cw,m=2*cw;
    if(x<sc.scrollLeft+g+m)sc.scrollLeft=Math.max(0,x-g-m);else if(x>sc.scrollLeft+sc.clientWidth-m)sc.scrollLeft=x-sc.clientWidth+m}}
  /* one edit through the browser's own undo stack where it can (execCommand), else setRangeText */
  function rep(s,e,t,a,b){ta.setSelectionRange(s,e);var ok=false;try{ok=t?document.execCommand('insertText',false,t):(s===e||document.execCommand('delete'))}catch(x){}
   if(!ok){ta.setRangeText(t,s,e,'end');paint()}if(a!=null)ta.setSelectionRange(a,b==null?a:b);caret()}
  function lineStart(p){return ta.value.lastIndexOf('\n',p-1)+1}
  function block(fn){var v=ta.value,s=ta.selectionStart,e=ta.selectionEnd,a=lineStart(s);if(e>s&&v.charAt(e-1)==='\n')e--;var z=v.indexOf('\n',e);if(z<0)z=v.length;
   var old=v.slice(a,z),out=fn(old.split('\n')).join('\n');if(out===old)return;
   if(s===ta.selectionEnd&&old.indexOf('\n')<0){var c=Math.max(a,s+out.length-old.length);rep(a,z,out,c)}else rep(a,z,out,a,a+out.length)}
  ta.addEventListener('keydown',function(e){if(e.isComposing||e.keyCode===229||ta.disabled)return;
   var v=ta.value,s=ta.selectionStart,e2=ta.selectionEnd,k=e.key,mod=e.ctrlKey||e.metaKey||e.altKey,ls=lineStart(s),bef=v.slice(ls,s),nx=v.charAt(e2),pv=v.charAt(s-1);
   if(k==='Escape'){e.preventDefault();e.stopPropagation();wrap.focus();return}
   if(k==='Tab'&&!mod){e.preventDefault();
    if(e.shiftKey||v.slice(s,e2).indexOf('\n')>=0)block(function(L){return L.map(function(l){return e.shiftKey?l.replace(/^ {1,4}/,''):(l?'    '+l:l)})});
    else{var c=s-ls;rep(s,e2,'    '.slice(c%4))}return}
   if(k==='Enter'&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault();var ind=(bef.match(/^ */)||[''])[0],t=bef.replace(/\s+$/,'').slice(-1);
    if(t==='{'||t==='('||t==='['){var ins='\n'+ind+'    ';if(s===e2&&nx===PAIR[t])rep(s,e2,ins+'\n'+ind,s+ins.length);else rep(s,e2,ins)}
    else rep(s,e2,'\n'+ind);return}
   if(mod&&k==='/'&&(e.ctrlKey||e.metaKey)){e.preventDefault();block(function(L){var on=L.every(function(l){return !l.trim()||/^\s*\/\//.test(l)}),m=Math.min.apply(null,L.filter(function(l){return l.trim()}).map(function(l){return l.match(/^ */)[0].length}).concat([1e9]));
     return L.map(function(l){return !l.trim()?l:on?l.replace(/^(\s*)\/\/ ?/,'$1'):l.slice(0,m)+'// '+l.slice(m)})});return}
   if(mod)return;
   if(k==='Backspace'&&s===e2&&s>0){if(PAIR[pv]&&PAIR[pv]===nx){e.preventDefault();rep(s-1,s+1,'',s-1);return}
    if(/^ +$/.test(bef)){e.preventDefault();var d=(bef.length%4)||4;rep(s-d,s,'',s-d)}return}
   if((k===')'||k===']'||k==='}'||k==='"')&&s===e2&&nx===k){e.preventDefault();ta.setSelectionRange(s+1,s+1);caret();return}
   if(k==='}'&&s===e2&&/^ {4,}$/.test(bef)){e.preventDefault();rep(s-4,s,'}');return}
   if(PAIR[k]){if(s!==e2){e.preventDefault();rep(s,e2,k+v.slice(s,e2)+PAIR[k],s+1,e2+1);return}
    if(nx&&!/[\s)\]};,]/.test(nx))return;if(k==='"'&&/[\w"]/.test(pv))return;e.preventDefault();rep(s,s,k+PAIR[k],s+1)}});
  ta.addEventListener('input',paint);['keyup','mouseup','select'].forEach(function(t){ta.addEventListener(t,caret)});
  ta.addEventListener('scroll',function(){if(ta.scrollTop||ta.scrollLeft){ta.scrollTop=0;ta.scrollLeft=0}});
  ta.addEventListener('focus',function(){wrap.classList.add('on');caret()});ta.addEventListener('blur',function(){wrap.classList.remove('on')});
  wrap.addEventListener('mousedown',function(e){if(e.target!==ta&&!ta.disabled){e.preventDefault();ta.focus()}});
  paint();return wrap}

 var L='ABCDEFGH';
 var KINDS={
  mcq:function(w,q,r){
   var h='<div class="opts" role="group" aria-label="Answer options">'+q.o.map(function(o,j){return '<button class="opt" type="button" data-j="'+j+'"><span class="let">'+L[j]+'</span><span>'+o+'</span><span class="tg"></span></button>'}).join('')+'</div>';
   w.innerHTML=h;var done=arguments[3];
   function lock(j){w.querySelectorAll('.opt').forEach(function(b){var k=+b.dataset.j;b.disabled=true;if(k===q.a){b.classList.add('right');b.querySelector('.tg').textContent='Correct answer'}else if(k===j){b.classList.add('wrong');b.querySelector('.tg').textContent='Your answer'}})}
   function why(j){var wn=q.whyNot||{},ks=Object.keys(wn).filter(function(k){return +k!==q.a});
    return ks.length?'<div class="others"><span class="lbl">Why not the others</span>'+ks.map(function(k){return '<span'+(+k===j?' class="mine"':'')+'><b>'+L[+k]+'</b> '+wn[k]+'</span>'}).join('')+'</div>':''}
   if(r.r&&'v' in r){lock(r.v);return}
   if(sureQ(q)&&w.closest('.qb-item')){var pick=-1;w.insertAdjacentHTML('beforeend',CONF);
    w.querySelectorAll('.opt').forEach(function(b){b.setAttribute('aria-pressed','false');b.onclick=function(){pick=+b.dataset.j;w.querySelectorAll('.opt').forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});confOn(w,true)}});
    w.querySelectorAll('.qb-conf button').forEach(function(c){c.onclick=function(){if(pick<0)return;r.v=pick;r.cf=c.dataset.c;if(r.cf==='u')r.gs=1;else delete r.gs;w.querySelector('.qb-conf').remove();lock(pick);done(pick===q.a?'ok':'no',why(pick))}});return}
   w.querySelectorAll('.opt').forEach(function(b){b.onclick=function(){var j=+b.dataset.j;r.v=j;lock(j);done(j===q.a?'ok':'no',why(j))}})},

  tf:function(w,q,r,done){
   var v=r.v||{};
   /* qb.sure and a single statement: two full options and the same Sure / Not sure step as any other pick */
   if(tf1(q)&&w.closest('.qb-item')){var S1=q.st[0],pk=null;
    w.innerHTML='<p class="qb-stm">'+S1.t+'</p><div class="opts" role="group" aria-label="True or false">'+[true,false].map(function(t){return '<button class="opt" type="button" data-v="'+(t?1:0)+'"><span class="let">'+(t?'T':'F')+'</span><span>'+(t?'True':'False')+'</span><span class="tg"></span></button>'}).join('')+'</div>';
    var lk=function(x){w.querySelectorAll('.opt').forEach(function(b){var bv=b.dataset.v==='1';b.disabled=true;if(bv===S1.a){b.classList.add('right');b.querySelector('.tg').textContent='Correct answer'}else if(bv===x){b.classList.add('wrong');b.querySelector('.tg').textContent='Your answer'}})};
    if(r.r){lk(v[0]);return}
    w.insertAdjacentHTML('beforeend',CONF);
    w.querySelectorAll('.opt').forEach(function(b){b.setAttribute('aria-pressed','false');b.onclick=function(){pk=b.dataset.v==='1';w.querySelectorAll('.opt').forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});confOn(w,true)}});
    w.querySelectorAll('.qb-conf button').forEach(function(c){c.onclick=function(){if(pk===null)return;r.v={0:pk};r.cf=c.dataset.c;if(r.cf==='u')r.gs=1;else delete r.gs;w.querySelector('.qb-conf').remove();lk(pk);done(pk===S1.a?'ok':'no','')}});return}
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
   if(sureQ(q)&&w.closest('.qb-item')){var ck=w.querySelector('.qb-check');ck.parentNode.hidden=true;w.insertAdjacentHTML('beforeend',CONF);confOn(w,sel.length>0);
    w.querySelector('.opts').addEventListener('click',function(){confOn(w,sel.length>0)});
    w.querySelectorAll('.qb-conf button').forEach(function(c){c.onclick=function(){if(!sel.length)return;r.cf=c.dataset.c;if(r.cf==='u')r.gs=1;else delete r.gs;w.querySelector('.qb-conf').remove();ck.click()}})}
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
    vals().forEach(function(x,k){var p=parts[k],m=p&&p.sel&&p.miss&&x!==''&&+x!==p.a?mOf(p.miss[+x]):null;if(m&&m.tag)(r.pt=r.pt||[]).push(m.tag)});
    if(markAll(false)){r.v=vals();lock();done(tries===1?'ok':'half')}};
   w.querySelector('.qb-show').onclick=function(){r.v=vals();if(FLOW)r.sh=1;markAll(true);lock();done('no')};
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
    w.querySelector('.qb-show').onclick=function(){seq=q.items.map(function(_,k){return k});r.v=seq;if(FLOW)r.sh=1;draw(true);done('no')};
    w.querySelector('.qb-check').onclick=function(){tries++;var right=seq.filter(function(x,k){return x===k}).length;
     if(right===n){r.v=seq;draw(true);done(tries===1?'ok':'half')}else{r.ow=seq.slice();draw(true);var hold=seq;w.insertAdjacentHTML('beforeend','<p class="note">'+right+' of '+n+' in the right place.</p><div class="ctl"><button type="button" class="go qb-retry">Try the order again</button><button type="button" class="qb-show2">Show order</button></div>');
      w.querySelector('.qb-retry').onclick=function(){seq=[];draw(false)};
      w.querySelector('.qb-show2').onclick=function(){seq=q.items.map(function(_,k){return k});r.v=seq;draw(true);done('no','<p>First try: '+right+' of '+n+' in place.</p>')}}}}
   draw(!!r.r)},

  written:function(w,q,r,done){
   w.innerHTML='<textarea class="in qb-ta" rows="4" placeholder="Write your answer in your own words"></textarea>'+
    '<div class="ctl"><button type="button" class="go qb-grade">Check with the tutor</button><button type="button" class="ghost qb-show">Show model answer</button></div><div class="qb-wout" aria-live="polite"></div>';
   var ta=w.querySelector('textarea'),out=w.querySelector('.qb-wout');if(r.v)ta.value=r.v;if(V2()&&isCodeQ(q))codeEd(ta,r.r?'':starterOf(q));
   function modelHTML(){return '<div class="qb-model"><span class="lbl">Model answer</span>'+q.model+'</div>'}
   function selfMark(msg){out.innerHTML=(msg?'<p class="qb-msg">'+msg+'</p>':'')+modelHTML()+'<div class="qb-self"><p class="qb-ins">Compare it with yours. How did you do?</p><div class="ctl qb-segc" role="group" aria-label="Mark yourself"><button type="button" data-s="ok">Got it all</button><button type="button" data-s="half">Got some</button><button type="button" data-s="no">Missed it</button></div></div>';
    out.querySelectorAll('[data-s]').forEach(function(b){b.onclick=function(){r.v=ta.value;lockW();done(b.dataset.s,'')}})}
   function lockW(){ta.disabled=true;var c=w.querySelector('.ctl');if(c)c.hidden=true;out.querySelectorAll('.ctl').forEach(function(c){c.hidden=true});out.querySelectorAll('.qb-self').forEach(function(c){c.hidden=true})}
   if(r.r){ta.disabled=true;w.querySelector('.ctl').hidden=true;out.innerHTML=(r.g||'')+modelHTML();return}
   w.querySelector('.qb-show').onclick=function(){selfMark('')};
   w.querySelector('.qb-grade').onclick=function(){var ans=ta.value.trim();if(ans.length<4||(ta._st&&ans===ta._st)){ta.focus();return}
    var btn=this;btn.disabled=true;btn.textContent='Checking…';
    (typeof getSample==='function'?getSample():Promise.resolve(null)).then(function(sm){
     if(!sm||!sm.json){btn.disabled=false;btn.textContent='Check with the tutor';selfMark('The tutor only works when this page is open in the Claude app or website. Check yourself against the model answer.');return}
     var pr='You grade a student\'s short written answer for a university course ('+(typeof COURSE!=='undefined'&&COURSE.code?COURSE.code+', '+COURSE.title:'ICS 343, Fundamentals of Computer Networks')+(QB_INFO.chapter?', '+QB_INFO.chapter:'')+'). Judge meaning, not wording: accept correct answers in any phrasing and correct extra detail.'+(V2()?' This is a software design course, not a coding course: judge the design idea and the key lines, not syntax. Accept pseudo-Java and shortcuts such as print(...) for System.out.println, missing semicolons or imports, minor typos, any reasonable names, and omitted boilerplate, as long as the design point is right.':'')+' A key point counts as hit only if the student actually states it (or a clear equivalent) correctly.\n\nQUESTION: '+P(q.prompt)+'\n\nMODEL ANSWER (private): '+P(q.model)+'\n\nKEY POINTS (private, numbered):\n'+q.points.map(function(p,k){return (k+1)+'. '+p}).join('\n')+'\n\nSTUDENT ANSWER: '+ans+'\n\nReply with ONLY JSON: {"verdict":"correct"|"partial"|"incorrect","hit":[numbers of key points the student got],"wrong":"one sentence naming anything the student stated that is wrong, or empty string","note":"one or two short sentences of feedback to the student, plain English, no dashes used as punctuation"}. "correct" means every key point is hit and nothing wrong is stated.';
     return sm.json(pr,{cache:false}).then(function(d){
      var hit=(d&&d.hit||[]).map(Number).filter(function(x){return x>=1&&x<=q.points.length}),v=d&&d.verdict;
      if(v!=='correct'&&v!=='partial'&&v!=='incorrect')throw new Error('bad');
      var VL={correct:'Correct',partial:'Partly right',incorrect:'Not yet'};
      var g='<div class="qb-grade-out"><p class="qb-gv qb-gv-'+v+'"><b>'+VL[v]+'</b><span>'+hit.length+' of '+q.points.length+' key points</span></p><p class="qb-gl">Key points</p><ul class="qb-pts">'+q.points.map(function(p,k){var h=hit.indexOf(k+1)>=0;return '<li class="'+(h?'hit':'miss')+'"><span aria-hidden="true">'+(h?'✓':'○')+'</span> '+E(p)+'<span class="sr">'+(h?' (you got this)':' (missing)')+'</span></li>'}).join('')+'</ul>'+
       (d.wrong?'<p class="qb-wrong"><b>Careful:</b> '+E(d.wrong)+'</p>':'')+(d.note?'<p class="qb-gl">Tutor feedback</p><p class="qb-note">'+E(d.note)+'</p>':'')+'</div>';
      r.v=ans;r.g=g;save();lockW();out.innerHTML=modelHTML();
      done(v==='correct'?'ok':v==='partial'?'half':'no',g)})
    }).catch(function(){btn.disabled=false;btn.textContent='Check with the tutor';selfMark('The tutor couldn\'t grade this right now. Check yourself against the model answer.')})}},

  /* fixit (SWE 316, 2026-12-14): find the mistake and fix it, written like the exam. The code is in the prompt, with numbered lines.
     q.xq = [{label, lines:[n,...] (any listed line counts), issue, fix (the corrected code), points:[...], ask:'issue' (optional:
     the second box asks what is wrong, in words, instead of code)}]. Per mistake: a Line box, checked here against the key (the
     mistakes may be given in any order), and a Fix box (the code editor in the wide layout) graded by the tutor against the fix
     and its points, with self-marking when the tutor is not there. r.v = {l:[lines], f:[fixes]}, r.g = the grading HTML.
     Slide quick checks use it too (engine.js renderCheck, through QBK.renderKind). */
  fixit:function(w,q,r,done){
   var fx=q.fx||[],n=fx.length,v=(r.v&&typeof r.v==='object'&&r.v.l)?r.v:{l:[],f:[]},old=typeof r.v==='string'?r.v:'';
   w.innerHTML='<div class="qb-fxs">'+fx.map(function(p,k){var id='qbx-'+q.id+'-'+k,isI=p.ask==='issue';
     return '<div class="qb-fxp" data-k="'+k+'">'+(n>1||p.label?'<p class="qb-fxh">'+(p.label||('Mistake '+(k+1)))+'</p>':'')+
      '<div class="qb-fxl"><label for="'+id+'">Line</label><input class="in qb-fxn" id="'+id+'" type="text" inputmode="numeric" autocomplete="off" spellcheck="false" maxlength="4" placeholder="#"><span class="qb-pm" aria-live="polite"></span></div>'+
      '<label class="qb-fxfl" for="'+id+'f">'+(isI?'What is wrong':'Fix')+'</label><textarea class="in qb-ta qb-fxf" id="'+id+'f" rows="'+(isI?2:3)+'" placeholder="'+(isI?'Say what is wrong on that line':'The corrected line or lines')+'"></textarea></div>'}).join('')+'</div>'+
    '<div class="ctl"><button type="button" class="go qb-check">Check</button><button type="button" class="ghost qb-show">Show answer</button></div><div class="qb-wout" aria-live="polite"></div>';
   var ns=w.querySelectorAll('.qb-fxn'),fs=w.querySelectorAll('.qb-fxf'),out=w.querySelector('.qb-wout');
   ns.forEach(function(el,k){if(v.l[k]!=null)el.value=v.l[k];el.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();fs[k].focus()}})});
   fs.forEach(function(ta,k){if(v.f[k]!=null)ta.value=v.f[k];if(V2()&&fx[k].ask!=='issue'){codeEd(ta,'');ta.setAttribute('aria-label','Fix for '+P(fx[k].label||('mistake '+(k+1))));ta.placeholder='The corrected line or lines'}});
   w.querySelectorAll('.qb-ce-tip').forEach(function(t,k){if(k)t.remove()});
   function num(s){var m=/\d+/.exec(String(s||''));return m?+m[0]:NaN}
   /* which key mistake each answer matches: its own slot first, then any other slot not taken (answers can come in any order) */
   function assign(ls){var used={},map=[];ls.forEach(function(s,k){map[k]=-1;if(fx[k]&&fx[k].lines.indexOf(num(s))>=0){map[k]=k;used[k]=1}});
    ls.forEach(function(s,k){if(map[k]>=0)return;for(var j=0;j<n;j++)if(!used[j]&&fx[j].lines.indexOf(num(s))>=0){map[k]=j;used[j]=1;return}});
    var tgt=map.slice();tgt.forEach(function(t,k){if(t>=0)return;var j=used[k]?-1:k;if(j<0)for(var x=0;x<n;x++)if(!used[x]){j=x;break}if(j<0)j=k;used[j]=1;tgt[k]=j});
    return {map:map,tgt:tgt}}
   function markLines(m){ns.forEach(function(el,k){var ok=m.map[k]>=0,pm=el.parentNode.querySelector('.qb-pm');el.classList.toggle('ok',ok);el.classList.toggle('bad',!ok&&el.value!=='');
    pm.innerHTML=ok?'<span class="ok-t">✓</span>':el.value===''?'':'<span class="no-t">✗</span>'})}
   function vals(){return {l:[].map.call(ns,function(x){return x.value.trim()}),f:[].map.call(fs,function(x){return x.value.replace(/\s+$/,'')})}}
   function modelHTML(){return '<div class="qb-model"><span class="lbl">Model answer</span>'+(q.model||fx.map(function(p,k){
     return '<div class="qb-fxm">'+(n>1||p.label?'<p class="qb-fxh">'+(p.label||('Mistake '+(k+1)))+'</p>':'')+'<p>Line '+p.lines.join(' or ')+(p.issue?': '+p.issue:'')+'</p>'+(p.fix?'<pre class="code">'+E(p.fix)+'</pre>':'')+'</div>'}).join(''))+'</div>'}
   function lockF(){ns.forEach(function(x){x.disabled=true});fs.forEach(function(x){x.disabled=true});var c=w.querySelector('.ctl');if(c)c.hidden=true}
   function score(m,fixS){var t=0;for(var k=0;k<n;k++)t+=(m.map[k]>=0?1:0)+fixS[k];return t>=2*n-1e-9?'ok':t>0?'half':'no'}
   function linesLine(m,va){return '<p class="qb-fxsum">Lines: '+m.map.filter(function(x){return x>=0}).length+' of '+n+' right'+(m.map.some(function(x){return x<0})?' (the key: line '+fx.map(function(p){return p.lines.join(' or ')}).join(', line ')+')':'')+'.</p>'}
   if(r.r){lockF();markLines(assign(v.l));out.innerHTML=(old?'<p class="qb-msg">Your earlier answer: '+E(old)+'</p>':'')+(r.x?'':r.g||'')+modelHTML();return}
   function selfMark(msg){var va=vals(),m=assign(va.l);markLines(m);
    out.innerHTML=(msg?'<p class="qb-msg">'+msg+'</p>':'')+linesLine(m,va)+modelHTML()+'<div class="qb-self"><p class="qb-ins">Compare your fixes with the model answer. How did you do?</p><div class="ctl qb-segc" role="group" aria-label="Mark your fixes"><button type="button" data-s="1">Fixes all right</button><button type="button" data-s=".5">Some right</button><button type="button" data-s="0">Missed them</button></div></div>';
    out.querySelectorAll('[data-s]').forEach(function(b){b.onclick=function(){var f=+b.dataset.s,fsS=fx.map(function(){return f});r.v=va;r.g=linesLine(m,va);lockF();out.innerHTML=r.g+modelHTML();done(score(m,fsS),'')}})}
   w.querySelector('.qb-show').onclick=function(){selfMark('')};
   w.querySelector('.qb-check').onclick=function(){var va=vals();
    for(var k=0;k<n;k++){if(isNaN(num(va.l[k]))){ns[k].focus();return}if(va.f[k].trim().length<2){fs[k].focus();return}}
    var m=assign(va.l),btn=this;markLines(m);btn.disabled=true;btn.textContent='Checking…';
    (typeof getSample==='function'?getSample():Promise.resolve(null)).then(function(sm){
     if(!sm||!sm.json){btn.disabled=false;btn.textContent='Check';selfMark('Line numbers are checked. The tutor grades the fixes only when this page is open in the Claude app or website, so check your fixes against the model answer.');return}
     var pr='You grade a student\'s answer to a find-the-mistake code question for a university course ('+(typeof COURSE!=='undefined'&&COURSE.code?COURSE.code+', '+COURSE.title:'a programming course')+'). For each mistake the student gave a line number (already checked, ignore it) and a fix. Judge only whether the student\'s fix (or, where asked, their statement of what is wrong) correctly repairs or names the key mistake. Accept any correct equivalent: other spacing, braces, an equivalent statement, a fix written as the whole corrected line or only the changed part. Do not require comments.'+(V2()?' This is a software design course, not a coding course: judge the design idea and the key lines, not syntax. Accept pseudo-Java and shortcuts such as print(...) for System.out.println, missing semicolons or imports, minor typos, any reasonable names, and omitted boilerplate, as long as the design point is right.':'')+'\n\nQUESTION: '+P(q.prompt)+'\n\n'+
      m.tgt.map(function(t,k){var p=fx[t];return 'MISTAKE '+(k+1)+' KEY (private): line '+p.lines.join(' or ')+'. What is wrong: '+P(p.issue||'')+(p.fix?'. Correct fix: '+p.fix:'')+(p.points&&p.points.length?'. Key points: '+p.points.join(' | '):'')+'\nSTUDENT '+(p.ask==='issue'?'SAYS WHAT IS WRONG':'FIX')+': '+va.f[k]}).join('\n\n')+
      '\n\nReply with ONLY JSON: {"parts":[{"verdict":"correct"|"partial"|"incorrect","note":"one short sentence to the student, plain English, no dashes used as punctuation"}]} with exactly '+n+' entries, in the order above.';
     return sm.json(pr,{cache:false}).then(function(d){var ps=d&&d.parts;if(!ps||ps.length<n)throw new Error('bad');
      var fsS=ps.slice(0,n).map(function(x){return x.verdict==='correct'?1:x.verdict==='partial'?.5:0});
      var g='<div class="qb-grade-out"><ul class="qb-pts">'+fx.map(function(p0,k){var lok=m.map[k]>=0,f=fsS[k],p=fx[m.tgt[k]];
        return '<li class="'+(lok&&f===1?'hit':'miss')+'"><span aria-hidden="true">'+(lok&&f===1?'✓':'○')+'</span> <b>'+(n>1||p0.label?(p0.label||('Mistake '+(k+1)))+': ':'')+'</b>line '+E(va.l[k])+(lok?' is right':' is not a mistake line')+'; '+(p.ask==='issue'?'reason ':'fix ')+(f===1?'right':f?'partly right':'not right yet')+'.'+(ps[k].note?' '+E(ps[k].note):'')+'</li>'}).join('')+'</ul></div>';
      r.v=va;r.g=g;save();lockF();out.innerHTML=modelHTML();done(score(m,fsS),g)})
    }).catch(function(){btn.disabled=false;btn.textContent='Check';selfMark('The tutor couldn\'t grade the fixes right now. Line numbers are checked; check your fixes against the model answer.')})}}
 };
 /* kinds registered by systems (U1.kinds, engine/registry.js); a built-in kind is never replaced */
 if(typeof U1!=='undefined'&&U1.kinds)Object.keys(U1.kinds).forEach(function(n){var k=U1.kinds[n];
  if(KINDS[n]){try{console.warn('qbank: kind '+n+' from system '+k.system+' ignored; it is built in')}catch(e){}return}
  KIND[n]=k.label;KINDS[n]=function(w,q,r,done){return k.render(w,q,r,done,{esc:E,plain:P,save:save})}});

 /* ---------- shared bits for the practice pages ---------- */
 function status(q){var r=R[q.id]||{};return gsOf(r)||''}
 function isBad(s){return s==='no'||s==='half'||s==='gs'}
 function secList(si){return ACTLIST[si]?ACTLIST[si]:QB.filter(function(q){return q.sec===si})}
 var SECS=[],ALL=[];LESSON.sections.forEach(function(nm,si){if(secList(si).length)SECS.push(si)});
 /* course order: chapter by chapter, each chapter's Class activities last */
 if(typeof SECCH!=='undefined'&&typeof CHI!=='undefined')SECS.sort(function(a,b){var ca=CHI[SECCH[a]],cb=CHI[SECCH[b]];return ((ca?ca.idx:0)-(cb?cb.idx:0))||(SECLOC[a]-SECLOC[b])});
 SECS.forEach(function(si){ALL=ALL.concat(QB.filter(function(q){return q.sec===si}))});   /* each question once, in its own section */
 var keyOf={};QB.forEach(function(q){if(q.imp)(keyOf[q.sec]=keyOf[q.sec]||[]).push(q)});
 var NAVK=LESSON.key+':qbnav',NAV=ST0.getJ(NAVK,{});if(!NAV||typeof NAV!=='object')NAV={};
 function saveNav(){ST0.setJ(NAVK,NAV)}

 /* ---------- chapters: Practice has a chapter level when the page is a course (engine/flatten.js gives CH and q.ch).
    A single-chapter deck gets one unnamed chapter and no chapter chips. chs = the chosen chapters (NAV.chs). ---------- */
 var CHS=[];
 if(typeof CH!=='undefined'&&CH&&CH.length&&QB.every(function(q){return q.ch}))CH.forEach(function(c){CHS.push({id:c.id,num:c.num,title:c.title,short:c.short||c.title,secs:c.secNames.map(function(_,ls){return c.sec0+ls}).concat(ACTCH[c.id]!=null?[ACTCH[c.id]]:[])})});
 else CHS.push({id:'',num:null,title:LESSON.name,short:'',secs:LESSON.sections.map(function(_,si){return si})});
 var MULTI=CHS.length>1,CHB={},SEC2CH={};
 CHS.forEach(function(c){CHB[c.id]=c;c.secs.forEach(function(si){SEC2CH[si]=c});c.qsecs=c.secs.filter(function(si){return SECS.indexOf(si)>=0});c.all=ALL.filter(function(q){return (q.ch||'')===c.id})});
 function qch(q){return (q&&q.ch)||''}
 function allIds(){return CHS.map(function(c){return c.id})}
 var chs=(NAV.chs||[]).filter(function(x){return x in CHB});if(!chs.length)chs=MULTI?null:allIds();
 function setChs(a){var ok=allIds();a=(a||[]).filter(function(x){return ok.indexOf(x)>=0});if(!a.length)a=ok;chs=ok.filter(function(x){return a.indexOf(x)>=0});NAV.chs=chs.slice();saveNav()}
 function curLearnCh(){try{return MULTI&&typeof curCh==='function'?curCh().id:''}catch(e){return ''}}
 function needChs(){if(!chs)setChs([curLearnCh()||CHS[0].id])}
 function isAll(){return !chs||chs.length===CHS.length}
 function inChs(q){return !chs||chs.indexOf(qch(q))>=0}
 function POOL(){return isAll()?ALL:ALL.filter(inChs)}
 function SECSC(){return isAll()?SECS:SECS.filter(function(si){return chs.indexOf(SEC2CH[si].id)>=0})}
 /* opening a question or section of a chapter that is not chosen: a single chosen chapter is swapped for it, a set gets it added */
 function ensureCh(id){needChs();if(!MULTI||chs.indexOf(id)>=0)return;setChs(chs.length===1?[id]:chs.concat([id]))}
 function chLabel(ids){if(ids.length===CHS.length)return 'every chapter';var n=ids.map(function(id){return CHB[id].num});return (n.length>1?'Chapters ':'Chapter ')+(n.length>2?n.slice(0,-1).join(', ')+' and '+n[n.length-1]:n.join(' and '))}
 function tally(list){var t={n:list.length,d:0,ok:0,bad:0,mk:0,key:0};list.forEach(function(q){var s=status(q);if(s)t.d++;if(s==='ok')t.ok++;if(isBad(s))t.bad++;if((R[q.id]||{}).m)t.mk++;if(q.imp)t.key++});return t}
 function plural(n,w){return n+' '+w+(n===1?'':'s')}
 function meter(list){if(list.length<=40)return '<span class="qp-meter" aria-hidden="true">'+list.map(function(q){return '<i class="'+status(q)+'"></i>'}).join('')+'</span>';
  var c={ok:0,half:0,no:0};list.forEach(function(q){var s=status(q);if(s)c[s==='gs'?'half':s]++});var rest=list.length-c.ok-c.half-c.no;
  return '<span class="qp-meter qp-mbar" aria-hidden="true">'+['ok','half','no'].map(function(k){return c[k]?'<i class="'+k+'" style="flex:'+c[k]+'"></i>':''}).join('')+(rest?'<i style="flex:'+rest+'"></i>':'')+'</span>'}
 var ST={'':'Not tried',ok:'Right',half:'Partly',no:'Wrong',gs:SURE?'Not sure':'Guessed'};
 var FL={all:'All',todo:'Not tried',wrong:'To review',marked:'Marked',key:'Key',in:'In scope',out:(OUTX&&OUTX.word)||'Not in scope',gen:(GENX&&GENX.word)||'Generated',book:'From the book',pick:(PICKX&&PICKX.word)||'Short set'};
 /* preview text: tags stripped, then entities decoded (a textarea parses text only, nothing runs), so the caller's E() escapes once: no "=&gt;" on cards */
 function DE(t){if(t.indexOf('&')<0)return t;var x=document.createElement('textarea');x.innerHTML=t;return x.value}
 function PV(h){h=String(h||'');var w=h.replace(/<(pre|table|figure)\b[\s\S]*?<\/\1>/gi,' ');if(P(w).length>7)h=w;return P(h.replace(/<\/?(sub|sup|i|em|b|strong|var)\b[^>]*>/gi,''))}
 function first(q,n){var t=DE(PV(q.prompt)).replace(/\s+([.,;:?!])/g,'$1');n=n||150;return t.length>n?t.slice(0,n).replace(/\s+\S*$/,'')+'…':t}
 function conv(q){return q.form.indexOf('Converted')===0}
 function secName(si){return LESSON.sections[si]||''}
 /* a section name for places with no chapter heading around it (the Continue box, a mixed queue, a filtered list) */
 function secFull(si){var c=SEC2CH[si];return (MULTI&&c?'Chapter '+c.num+', ':'')+secName(si)}
 var CV={l:'<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 3.5 5.5 8l4.5 4.5"/></svg>',
  r:'<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5"/></svg>',
  grid:'<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="2.5" width="5.4" height="5.4" rx="1.4"/><rect x="10.1" y="2.5" width="5.4" height="5.4" rx="1.4"/><rect x="2.5" y="10.1" width="5.4" height="5.4" rx="1.4"/><rect x="10.1" y="10.1" width="5.4" height="5.4" rx="1.4"/></svg>',
  book:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 3.2h4a1.5 1.5 0 0 1 1.5 1.5v8.1a1.5 1.5 0 0 0-1.5-1.5h-4zM13.5 3.2h-4A1.5 1.5 0 0 0 8 4.7v8.1a1.5 1.5 0 0 1 1.5-1.5h4z"/></svg>'};
 function qCard(q,inAct){var s=status(q),mk=(R[q.id]||{}).m,an=inAct===true?actOf(q):q.act||'';
  return '<button type="button" class="qp-card qp-qc'+(s?' '+s:'')+'" data-open="'+E(q.id)+'">'+
   '<span class="qp-qc-top">'+(q.from?'<span class="qp-src qp-src-'+E(q.from)+'">'+E(itemWord(q))+'</span>':'')+'<span class="qp-id">'+E(label(q))+'</span>'+pickTag(q,'qb-pick')+genTag(q,'qb-gen')+outTag(q,'qb-out')+(q.imp?'<span class="qb-key" title="Key question for the exam'+(q.keyWhy?': '+E(q.keyWhy):'')+'">Key</span>':'')+(mk?'<span class="qp-mk" title="Marked">'+IC.mark+'<span class="sr">Marked</span></span>':'')+(s?'<span class="qp-st '+s+'"><i aria-hidden="true"></i>'+ST[s]+'</span>':'')+'</span>'+
   (an&&String(label(q)).indexOf(an)!==0&&an.indexOf(String(label(q)))!==0?'<span class="qp-act">'+E(an)+'</span>':'')+   /* name the activity unless the label already does */'<span class="qp-qc-t">'+E(PG?pgText(q,150):first(q))+(PG?pgTell(q):'')+'</span></button>'}

 /* ---------- "Practice from the book" slide at the end of a section: a launcher into the practice pages ---------- */
 var practiceSecs={};QB.forEach(function(q){practiceSecs[q.sec]=1});
 Object.keys(practiceSecs).map(Number).sort(function(a,b){return b-a}).forEach(function(si){
  var last=-1;S.forEach(function(s,k){if(s.s===si&&!s.finish)last=k});if(last<0||S[last].nostop)return;/* nostop:true on a section's last slide: no practice stop after it */
  var all=secList(si);if(!all.length)return;
  var nm='qs'+si,isKey=!!(keyOf[si]&&keyOf[si].length),list=isKey?keyOf[si]:all;
  S.splice(last+1,0,{s:si,t:'Practice · '+secName(si),h:(V2()?'Practice questions':'Practice from the book'),qset:list.map(function(q){return q.id}),
   idea:'<p>'+(isKey?(list.length>1?list.length+' key questions':'One key question'):(list.length>1?list.length+' questions':'One question'))+' from '+((typeof COURSE!=='undefined'&&COURSE&&COURSE.qb&&COURSE.qb.setWord)||'the textbook\'s practice set')+' on this section. Open one to answer it. Each question gets its own page in <b>Practice</b>, and the result shows up here.</p>',
   b:'<div class="qb-set qb-launch" id="'+nm+'" data-ks="'+si+'"></div>',after:nm});
  AFTER[nm]=function(){var h=document.getElementById(nm);if(!h)return;var t=tally(list),nx=firstOpen(list)||list[0];
   h.innerHTML='<div class="qp-grid">'+list.map(function(q){return qCard(q)}).join('')+'</div>'+
    '<div class="ctl"><button type="button" class="go" data-open="'+E(nx.id)+'">'+(!t.d?'Start these questions':t.d<t.n?'Continue with '+E(labelLow(nx)):t.bad?'Retry '+E(labelLow(nx)):'Go through them again')+'</button>'+
    '<button type="button" class="ghost" data-osec="'+si+'">'+(all.length>list.length?'All '+all.length+' questions on this section':'Open this section in Practice')+'</button></div>'}});

 /* ---------- routes: home, one section, one question ---------- */
 var view,navBar,route={p:'home'},filt='all',kindF='',srcF='',scrollMem={},qQuery='';
 /* ---------- calm motion and in-place updates (2026-12-14): pages enter with a short slide or fade, the section accordion
    animates its height, rings fill, and a redraw that stays on the same page patches the DOM instead of replacing it,
    so filters, answers and toggles do not flash or jump. Reduced motion turns every animation off. ---------- */
 /* Practice v2 is for wide-layout courses only (course.json "layout":"wide", root class lay-wide, SWE 316); ICS 343 keeps the old behaviour */
 function V2(){return document.documentElement.classList.contains('lay-wide')}
 function RM(){try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}}
 var EASE='cubic-bezier(.2,.8,.2,1)';
 function slideH(el,open){if(el._an){el._an.cancel();el._an=null}
  if(RM()||!el.animate){el.hidden=!open;return}
  var h0=open?0:el.offsetHeight;if(open)el.hidden=false;var h1=open?el.scrollHeight:0;el.style.overflow='hidden';
  var a=el.animate([{height:h0+'px',opacity:open?0:1,marginTop:open?'-6px':'0px'},{height:h1+'px',opacity:open?1:0,marginTop:open?'0px':'-6px'}],{duration:open?220:170,easing:EASE});
  el._an=a;a.onfinish=function(){el._an=null;el.style.overflow='';if(!open)el.hidden=true};a.oncancel=function(){el.style.overflow=''}}
 function morph(x,y){if(x.nodeType!==1){if(x.nodeValue!==y.nodeValue)x.nodeValue=y.nodeValue;return}
  if(x.isEqualNode(y))return;
  [].slice.call(x.attributes).forEach(function(a){if(!y.hasAttribute(a.name))x.removeAttribute(a.name)});
  [].slice.call(y.attributes).forEach(function(a){if(x.getAttribute(a.name)!==a.value)x.setAttribute(a.name,a.value)});
  var A=x.childNodes,B=y.childNodes,same=A.length===B.length;
  for(var i=0;same&&i<A.length;i++)if(A[i].nodeType!==B[i].nodeType||A[i].nodeName!==B[i].nodeName)same=false;
  if(!same){x.innerHTML=y.innerHTML;return}
  for(i=0;i<A.length;i++)morph(A[i],B[i])}
 function morphHTML(host,html){if(!V2()||!host.firstChild){host.innerHTML=html;return}var t=host.cloneNode(false);t.innerHTML=html;morph(host,t)}
 var SOFT=false;
 function put(html){if(V2()&&SOFT&&view.firstElementChild)morphHTML(view,html);else view.innerHTML=html}
 var RINGS={};
 function animRings(){if(!V2())return;view.querySelectorAll('.qp-ring .rf[data-k]').forEach(function(c){var k=c.dataset.k,to=c.getAttribute('stroke-dasharray'),f=parseFloat(to),from=RINGS[k];RINGS[k]=f;
   if(from===undefined)from=0;if(RM()||!c.animate||Math.abs(from-f)<.05)return;
   c.animate([{strokeDasharray:from.toFixed(1)+' '+to.split(' ')[1]},{strokeDasharray:to}],{duration:380,easing:EASE})})}
 function enter(dir){if(!V2()||!dir||RM())return;var el=dir==='next'||dir==='prev'?view.querySelector('.qp-qcard'):view.firstElementChild;if(!el)return;
  el.classList.add('qp-in-'+dir);el.addEventListener('animationend',function f(){el.classList.remove('qp-in-'+dir);el.removeEventListener('animationend',f)})}
 function depth(r){return r&&(r.p==='q'||r.p==='bk'||r.p==='mk')?2:r&&r.p==='sec'?1:0}
 function toggleSec(si){var prev=OPENSEC;OPENSEC=prev===si?-1:si;
  (prev===OPENSEC||prev<0?[OPENSEC]:[prev,OPENSEC]).forEach(function(s){if(s<0)return;var card=view.querySelector('[data-tsec="'+s+'"]'),p=document.getElementById('qpsp'+s);if(!card)return;
   var on=OPENSEC===s;card.classList.toggle('open',on);card.setAttribute('aria-expanded',String(on));card.parentNode.classList.toggle('open',on);if(p)slideH(p,on)})}
 function passF(q,f,k){var s=status(q),r=R[q.id]||{};
  if(srcF&&!(srcF==='exam'?!!q.exam:q.from===srcF))return false;
  if(k&&q.kind!==k&&!(k==='fill'&&q.kind==='type'))return false;
  if(f==='todo')return !s;if(f==='wrong')return isBad(s);if(f==='marked')return !!r.m;if(f==='key')return !!q.imp;if(f==='in')return inQ(q);if(f==='out')return outQ(q);if(f==='gen')return genQ(q);if(f==='book')return !genQ(q);if(f==='pick')return pickQ(q);return true}
 function pass(q){return passF(q,filt,kindF)}
 function filtered(){return filt!=='all'||!!kindF||!!srcF}
 function scopeList(sc){return sc.t==='mix'?((mixOf()||{ids:[]}).ids.map(function(id){return byId[id]})):sc.t==='all'?POOL():sc.t==='key'?(keyOf[sc.s]||[]):secList(sc.s)}
 function scopeIds(sc){return scopeList(sc).filter(function(q){return sc.t==='mix'||(passF(q,sc.f||'all',sc.k||'')&&(!sc.x||pgMatch(q,sc.x)))}).map(function(q){return q.id})}
 /* next not tried / to review: within the chosen chapters, starting after the given question */
 function nextFrom(id,test){var L=POOL(),k=id&&byId[id]?L.indexOf(byId[id]):-1,n=L.length;for(var j=1;j<=n;j++){var q=L[(k+j+n)%n];if(q.id!==id&&inQ(q)&&test(status(q)))return q}return null}
 function nextUntried(id){return nextFrom(id,function(s){return !s})}
 function nextReview(id){return nextFrom(id,isBad)}
 function contTarget(){var L=POOL(),l=NAV.last&&byId[NAV.last]&&inChs(byId[NAV.last])?byId[NAV.last]:null;
  var q=l&&!status(l)?l:(l?nextUntried(l.id):null)||L.filter(function(q){return inQ(q)&&!status(q)})[0];if(q)return {q:q};
  q=L.filter(function(q){return inQ(q)&&isBad(status(q))})[0];return q?{q:q,retry:1}:{}}
 function upOf(r){if(r.p==='bk'||r.p==='mk')return {p:'home'};if(r.p==='q')return r.sc.t==='all'||r.sc.t==='mix'||r.sc.t==='tag'?{p:'home'}:{p:'sec',s:r.sc.s!=null?r.sc.s:byId[r.id].sec};if(r.p==='sec')return {p:'home'};return null}

 /* ---------- mixed practice: a 10-question queue from the chosen chapters (NAV.mix = {ids, chs, t}).
    Not tried and to-review questions, taking turns chapter by chapter and, inside a chapter, section by section;
    topped up with the questions answered longest ago when there are not enough. A question counts as done in the mix
    once it is answered after the mix started (its record's t >= mix t). ---------- */
 /* missed questions come back by themselves: the day after a miss, then 3 and 7 days after each right answer; three right answers
    on their days and the question is let go. r.du = due time, r.dn = right answers so far. Answering early changes nothing. */
 var DAY=864e5;
 function dueSet(r,st){var n=Date.now();if(st!=='ok'){r.du=n+DAY-4*36e5;r.dn=0}else if(r.du&&n>=r.du){r.dn=(r.dn||0)+1;if(r.dn>=3){delete r.du;delete r.dn}else r.du=n+(r.dn===1?3:7)*DAY-4*36e5}}
 function dueList(){var n=Date.now();return ALL.filter(function(q){var r=R[q.id];return inQ(q)&&r&&r.du&&n>=r.du}).sort(function(a,b){return R[a.id].du-R[b.id].du})}
 function dueHTML(){var L=dueList(),m=NAV.mix,live=m&&m.due&&mixOf()&&!mixOf().done;if(!L.length&&!live)return '';var o=live?mixOf():null,n=Math.min(L.length,15);
  return '<section class="qp-due" aria-label="Back today"><div><b>Back today</b><span>'+(live?o.d+' of '+o.ids.length+' done. These are questions you missed before.':plural(L.length,'question')+' you missed before. Answer '+(L.length===1?'it':'them')+' again without looking, and '+(L.length===1?'it comes':'they come')+' back less often.')+'</span></div><button type="button" class="btn primary" data-mx="due">'+(live?'Continue':n===1?'Answer it':'Answer '+(n<L.length?'the first '+n:'all '+n))+'</button></section>'}
 function openDue(){needChs();var m=NAV.mix,o=m&&m.due?mixOf():null;if(!o||o.done){var L=dueList().slice(0,15);if(!L.length)return;NAV.mix={ids:L.map(function(q){return q.id}),chs:(chs||[]).slice(),t:Date.now(),o:1,due:1};saveNav();o=mixOf()}
  var id=o.ids.filter(function(x){return !mst(x,o.t)})[0]||o.ids[0];filt='all';kindF='';show({p:'q',id:id,sc:{t:'mix'},seq:o.ids.slice()})}
 function mst(id,t){var r=R[id]||{};return r.r&&(r.t||0)>=t?gsOf(r):''}
 function mixOf(){var m=NAV.mix;if(!m||!m.ids||!m.ids.length)return null;var ids=m.ids.filter(function(id){return byId[id]});if(!ids.length)return null;
  var dn=ids.filter(function(id){return mst(id,m.t)});
  return {ids:ids,t:m.t,chs:m.chs||[],d:dn.length,ok:dn.filter(function(id){return gsOf(R[id])==='ok'}).length,done:dn.length>=ids.length,same:(m.chs||[]).join()===(chs||[]).join(),o:!!m.o}}
 function buildMix(o){needChs();var cs=o?o.chs:chs,ok=o?mxOk(o):function(){return true};var seed=(Date.now()%233279)+1;function rnd(){seed=(seed*9301+49297)%233280;return seed/233280}
  function shuf(a){for(var k=a.length-1;k>0;k--){var j=Math.floor(rnd()*(k+1)),t=a[k];a[k]=a[j];a[j]=t}return a}
  var lanes=CHS.filter(function(c){return cs.indexOf(c.id)>=0}).map(function(c){
    var qs=c.qsecs.map(function(si){var l=secList(si).filter(inQ).filter(ok),bad=shuf(l.filter(function(q){return isBad(status(q))})),un=shuf(l.filter(function(q){return !status(q)})),o=[];
      while(bad.length||un.length){if(bad.length)o.push(bad.shift());if(un.length)o.push(un.shift())}return o}).filter(function(a){return a.length});
    return {qs:qs,p:qs.length?Math.floor(rnd()*qs.length):0}}).filter(function(L){return L.qs.length});
  var pool=o?mxPool(o):POOL().filter(inQ),N=Math.min(o?(o.n==='all'?pool.length:+o.n):10,pool.length),out=[],more=true;
  while(out.length<N&&more){more=false;lanes.forEach(function(L){if(out.length>=N)return;
    for(var t=0;t<L.qs.length;t++){var a=L.qs[(L.p+t)%L.qs.length];if(a.length){out.push(a.shift());L.p=(L.p+t+1)%L.qs.length;more=true;return}}})}
  if(out.length<N)pool.filter(function(q){return out.indexOf(q)<0}).sort(function(a,b){return ((R[a.id]||{}).t||0)-((R[b.id]||{}).t||0)}).slice(0,N-out.length).forEach(function(q){out.push(q)});
  if(!out.length)return null;
  NAV.mix={ids:out.map(function(q){return q.id}),chs:cs.slice(),t:Date.now(),o:o?1:0};saveNav();return mixOf()}
 function openMix(fresh){needChs();var m=mixOf();if(fresh||!m||m.done||!m.same)m=buildMix();if(!m)return;
  var id=m.ids.filter(function(x){return !mst(x,m.t)})[0]||m.ids[0];filt='all';kindF='';show({p:'q',id:id,sc:{t:'mix'},seq:m.ids.slice()})}
 /* SWE 316 (V2): the revision-set panel on Practice home. The student picks chapters, which questions and how many, and starts a mixed set;
    the set is built by buildMix (to review and not tried first, taking turns across chapters and sections). Choices persist in NAV.mixo. */
 function mxOpt(){var o=NAV.mixo||{},has=CHS.filter(function(c){return c.qsecs.length}).map(function(c){return c.id}),c=(o.chs||[]).filter(function(x){return has.indexOf(x)>=0});
  if(!c.length)c=chs&&!isAll()?chs.filter(function(x){return has.indexOf(x)>=0}):has.slice();if(!c.length)c=has.slice();
  if(!(o.chs||[]).length&&QBC.offFinal){var f=c.filter(function(x){return QBC.offFinal.indexOf(x)<0});if(f.length)c=f}/* chapters not on the final are added only by hand */
  return {chs:c,src:o.src||'',n:o.n||10,has:has}}
 function mxOk(o){return function(q){return inQ(q)&&(o.src===''||(o.src==='exam'?!!q.exam:o.src==='key'?!!q.imp:q.from===o.src))}}
 function mxPool(o){var f=mxOk(o);return ALL.filter(function(q){return o.chs.indexOf(qch(q))>=0&&f(q)})}
 function mxSet(k,v){var o=mxOpt();NAV.mixo={chs:o.chs,src:o.src,n:o.n};
  if(k==='c'){var a=NAV.mixo.chs;if(v==='all')a=o.has.slice();else if(a.length===o.has.length)a=[v];else{var j=a.indexOf(v);if(j>=0)a.splice(j,1);else a.push(v)}if(!a.length)a=o.has.slice();NAV.mixo.chs=o.has.filter(function(x){return a.indexOf(x)>=0})}
  else if(k==='s')NAV.mixo.src=v;else NAV.mixo.n=v==='all'?'all':+v;saveNav()}
 function mxStart(fresh){var m=mixOf();if(fresh||!m||m.done)m=buildMix(mxOpt());if(!m)return;
  var id=m.ids.filter(function(x){return !mst(x,m.t)})[0]||m.ids[0];filt='all';kindF='';show({p:'q',id:id,sc:{t:'mix'},seq:m.ids.slice()})}
 function mxHTML(){var o=mxOpt(),pool=mxPool(o),t=tally(pool),m=mixOf(),live=m&&!m.done,w=QBC.words||{},all=o.chs.length===o.has.length,N=o.n==='all'?pool.length:Math.min(o.n,pool.length);
  var hasF={};ALL.forEach(function(q){if(q.from)hasF[q.from]=1});var any=ALL.some(function(q){return q.imp});
  function seg(attr,val,cur,lab){return '<button type="button" class="qp-mx-o" data-'+attr+'="'+val+'" aria-pressed="'+(String(cur)===String(val))+'">'+lab+'</button>'}
  var anyEx=ALL.some(function(q){return q.exam});var srcs=[['','All']].concat(anyEx?[['exam','<span class="qb-pf">Past finals</span> only']]:[]).concat(['past','practice'].filter(function(f){return hasF[f]}).map(function(f){return [f,(w[f]||f)+'s']})).concat(any?[['key','<span class="qb-key">Key</span> only']]:[]);
  var h='<section class="qp-mx" aria-labelledby="qpMxT"><div class="qp-mx-hd"><div class="qp-mx-tx"><span class="qp-mx-k">Revision set</span><h3 id="qpMxT">Mix questions across chapters</h3></div>'+
   (anyEx?'<button type="button" class="btn qp-mx-pf" data-mx="pf"><span class="qb-pf">Past finals</span> All '+ALL.filter(function(q){return q.exam}).length+' past final questions, alone</button>':'')+(live?'<button type="button" class="qp-mx-live" data-mx="cont"><span class="qp-mx-lk">Set in progress</span><span><b>'+m.d+'</b> of '+m.ids.length+' done</span>'+IC.chev+'</button>':'')+'</div>'+
   '<div class="qp-mx-row"><span class="qp-mx-l" id="qpMxC">Chapters</span><div class="qp-mx-chips" role="group" aria-labelledby="qpMxC">'+
    '<button type="button" class="qp-mx-c qp-mx-all" data-mxc="all" aria-pressed="'+all+'">All</button>'+
    o.has.map(function(id){var c=CHB[id],on=!all&&o.chs.indexOf(id)>=0,b=tally(c.all).bad;return '<button type="button" class="qp-mx-c" data-mxc="'+id+'" aria-pressed="'+on+'" aria-label="Chapter '+c.num+', '+E(c.title)+(b?', '+b+' to review':'')+'" title="Chapter '+c.num+', '+E(c.title)+'"><b>'+c.num+'</b><span>'+E(String(c.short).split(',')[0].replace(/\s+Pattern$/,''))+'</span>'+(b?'<i class="qp-mx-dot" aria-hidden="true"></i>':'')+'</button>'}).join('')+'</div></div>'+
   '<div class="qp-mx-row qp-mx-two"><div class="qp-mx-f"><span class="qp-mx-l" id="qpMxS">Questions</span><div class="qp-mx-seg" role="group" aria-labelledby="qpMxS">'+srcs.map(function(x){return seg('mxs',x[0],o.src,x[1])}).join('')+'</div></div>'+
    '<div class="qp-mx-f"><span class="qp-mx-l" id="qpMxN">Size</span><div class="qp-mx-seg" role="group" aria-labelledby="qpMxN">'+seg('mxn',10,o.n,'10')+seg('mxn',20,o.n,'20')+seg('mxn','all',o.n,'All')+'</div></div></div>'+
   '<div class="qp-mx-ft"><p class="qp-mx-sum" aria-live="polite">'+(pool.length?'<b>'+pool.length+'</b> questions match'+(t.bad||t.n-t.d?'<span>The set starts with '+(t.bad?'<span class="qp-rv">'+t.bad+' to review</span>'+(t.n-t.d?', then '+(t.n-t.d)+' not tried':''):(t.n-t.d)+' not tried')+'</span>':''):'No questions match. Pick more chapters or All.')+'</p>'+
   '<button type="button" class="btn primary qp-mx-go" data-mx="new"'+(pool.length?'':' disabled')+'>'+(live?'Start a new set of ':'Start ')+N+(N===1?' question':' questions')+'</button></div></section>';
  return h}
 /* V2 chapter bar on Practice home: the home cards' language (small-caps kicker, structure glyph, 4px right/review bar) */
 function chhV2(c,t){var g=typeof ccGlyph==='function'&&typeof CHI!=='undefined'&&CHI[c.id]?ccGlyph(CHI[c.id]):'';
  return '<span class="qp-chg-g">'+(g||'<span class="qp-chnum">'+c.num+'</span>')+'</span><span class="qp-chx"><span class="qp-chk">Chapter '+c.num+'</span><span class="qp-cht">'+E(c.title)+'</span></span>'+
   '<span class="qp-chp"><span class="qp-chc">'+doneLine(t)+'</span><span class="u1-cc-bar" aria-hidden="true">'+(t.ok?'<i class="ok" style="width:'+(100*t.ok/t.n).toFixed(1)+'%"></i>':'')+(t.d-t.ok-t.bad>0?'<i class="half" style="width:'+(100*(t.d-t.ok-t.bad)/t.n).toFixed(1)+'%"></i>':'')+(t.bad?'<i class="no" style="width:'+(100*t.bad/t.n).toFixed(1)+'%"></i>':'')+'</span></span>'}
 function rkey(r){return r.p==='sec'?'s'+r.s:r.p}

 function doneLine(t){return '<b>'+t.d+'</b> of '+t.n+' done'+(t.bad?', <span class="qp-rv">'+t.bad+' to review</span>':'')}
 function headHTML(title,list,extra){var t=tally(list);
  return '<header class="qp-head"><div class="qp-ht"><h2 tabindex="-1">'+E(title)+'</h2>'+(extra||'')+'</div><p class="qp-sub">'+doneLine(t)+'</p>'+meter(list)+'</header>'}
 /* the chapter picker: one button naming the choice, a small list of chapters to tick. From All a chapter narrows to that
    chapter; after that each one adds or removes its chapter. */
 var popOpen=false;
 function chipsHTML(){if(!MULTI)return '';var ta=tally(ALL);
  return '<div class="qp-scope"><button type="button" class="qp-scope-b" aria-expanded="'+popOpen+'" aria-controls="qpPop">Chapters'+IC.chev+'</button>'+
   '<div class="qp-pop" id="qpPop"'+(popOpen?'':' hidden')+'><div class="qp-chs" role="group" aria-label="Chapters to practise">'+
   CHS.map(function(c){var t=tally(c.all),on=!isAll()&&chs.indexOf(c.id)>=0;
    return '<button type="button" class="chip" data-chs="'+c.id+'" aria-pressed="'+on+'"><i class="qp-box" aria-hidden="true"></i><span class="qp-chn">Chapter '+c.num+', '+E(c.short)+'</span><span class="n">'+t.d+' of '+t.n+'</span></button>'}).join('')+
   '<button type="button" class="chip qp-all" data-chs="all" aria-pressed="'+isAll()+'"><i class="qp-box" aria-hidden="true"></i><span class="qp-chn">All chapters</span><span class="n">'+ta.d+' of '+ta.n+'</span></button></div></div></div>'}
 function pickCh(id){needChs();if(id==='all'){setChs(allIds());return}if(isAll()){setChs([id]);return}
  var k=chs.indexOf(id),a=chs.slice();if(k>=0){if(a.length===1)return;a.splice(k,1)}else a.push(id);setChs(a)}
 /* the section page filter: a small switch, only when the section is long enough to need one */
 function filtersHTML(list){var c={all:list.length,todo:0,wrong:0,marked:0,key:0};
  list.forEach(function(q){var s=status(q);if(!s)c.todo++;if(isBad(s))c.wrong++;if((R[q.id]||{}).m)c.marked++;if(q.imp)c.key++});
  if(list.length<=8&&filt==='all')return '';
  return '<div class="qp-filters"><div class="qp-chips qp-seg" role="group" aria-label="Show">'+['all','todo','wrong','key','marked'].filter(function(f){return f==='all'||f==='todo'||c[f]||filt===f}).map(function(f){return '<button type="button" class="chip" data-f="'+f+'" aria-pressed="'+(filt===f)+'">'+FL[f]+(f==='all'?'':'<span class="n">'+c[f]+'</span>')+'</button>'}).join('')+'</div></div>'}
 function emptyHTML(where){var m=filt==='todo'?'Nothing left to try '+where+'. Every question has an answer.':filt==='wrong'?'Nothing to review '+where+'. Questions you miss will wait for you in this list.':filt==='marked'?'Nothing marked '+where+'. Use Mark on a question to keep it for later.':filt==='key'?'No key questions '+where+'.':'Nothing matches '+where+'.';
  return '<div class="qp-empty"><p>'+m+'</p><button type="button" class="qp-link" data-oclear>Show all questions</button></div>'}
 /* a section card: its name, its meter, done and to review. Big sections take more room, one-question sections less */
 var OPENSEC=-1;
 function rowText(q){var g=PV(q.prompt),gen=/true or false|true\/false|each (statement|of the following)|mark each|decide (whether|if)/i.test(g)||g.length<12,t=g;
  if(gen){var a=(q.st&&q.st[0])||(q.parts&&q.parts[0])||null;if(a){var x=typeof a==='string'?a:(a.t||a.text||a.q||a.p||a.s||a.prompt||'');x=P(x);if(x)t=x}}
  t=DE(t).replace(/\s+([.,;:?!])/g,'$1');return t.length>110?t.slice(0,110).replace(/\s+\S*$/,'')+'\u2026':t}
 function srcMix(list){var c={},o=[];list.forEach(function(q){var k=q.from?String(itemWord(q)).toLowerCase().replace(/\s*exam$/,''):'';if(!k)return;if(!(k in c)){c[k]=0;o.push(k)}c[k]++});return o.map(function(k){return c[k]+' '+k}).join(' \u00b7 ')}
 function ringSVG(t,key){var r=15,C=2*Math.PI*r,f=t.n?C*t.d/t.n:0;return '<svg class="qp-ring" width="38" height="38" viewBox="0 0 38 38" aria-hidden="true"><circle cx="19" cy="19" r="'+r+'" class="rt"/><circle cx="19" cy="19" r="'+r+'" class="rf'+(t.bad?' bad':'')+'"'+(key!=null&&V2()?' data-k="'+key+'"':'')+' stroke-dasharray="'+f.toFixed(1)+' '+C.toFixed(1)+'" transform="rotate(-90 19 19)"/></svg>'}
 function rowHTML(q,n){var s=status(q);return '<button type="button" class="qp-row" data-open="'+E(q.id)+'"><i class="qp-rd '+s+'" role="img" aria-label="'+ST[s]+'"></i><span class="qp-rn">'+((q.ex||q.from==='past'||q.from==='practice')&&V2()?'<i class="qx-dot" aria-hidden="true"></i>':'')+(V2()?'':'Q')+n+'</span>'+(V2()?'<span class="qp-rt">'+E(rowText(q))+'</span>':'')+'<span class="qp-rk">'+E(KIND[q.kind]||q.kind||'')+'</span>'+(q.from?'<span class="qp-src qp-src-'+E(q.from)+'">'+E(SRCSH[q.from]||itemWord(q))+'</span>':'')+(((R[q.id]||{}).m)?'<span class="qp-mk" title="Marked">'+IC.mark+'</span>':'')+(s==='gs'?'<span class="qp-gs">Guessed</span>':'')+IC.chev+'</button>'}
 /* SWE 316 (V2) section card: one anatomy for every section, one-question sections too (design/ux/CARDS-AUDIT.md, "Inside a chapter"):
    kicker (Section N, or Class activity) with a KEY count, a title held to two lines, done count with the one signal that matters
    (to review in red, All right in green), the per-question meter, and the source mix. Cards are equal height in an aligned grid;
    an opened section's question list spans the whole row under it. */
 function secCardV2(si){var list=secList(si),t=tally(list),one=t.n===1,op=!one&&OPENSEC===si,mix=srcMix(list),c=SEC2CH[si],act=ACTSEC[si]!=null,
   k=act?'Class activity':'Section '+(c?c.qsecs.filter(function(x){return ACTSEC[x]==null}).indexOf(si)+1:si+1),
   nq=list.filter(function(q){return !status(q)})[0]||list.filter(function(q){return isBad(status(q))})[0],
   sig=t.bad?'<span class="qp-sc-r">'+t.bad+' to review</span>':t.n&&t.d===t.n?(t.ok===t.n?'<span class="qp-sc-r ok">All right</span>':'<span class="qp-sc-r ok">All answered</span>'):t.key?'<span class="qp-sc-ky">'+IC.key+t.key+' key</span>':'';
  var card='<button type="button" class="qp-card qp-sc'+(op?' open':'')+(one?' one':'')+'" '+(one?'data-open="'+E(list[0].id)+'" aria-label="'+E(secName(si))+', 1 question, '+ST[status(list[0])]+'"':'data-tsec="'+si+'" aria-expanded="'+op+'" aria-controls="qpsp'+si+'"')+'>'+
   '<span class="qp-sc-k"><span>'+k+'</span>'+(mix?'<span class="qp-sc-m">'+E(mix)+'</span>':'')+(one?CV.r:IC.chev)+'</span>'+
   '<span class="qp-sc-t">'+E(secName(si))+'</span>'+
   (nq?'<span class="qp-sc-q">'+(one?'':'<span class="qp-sc-ql">'+(status(nq)?'Review':'Next')+'</span>')+E(rowText(nq))+'</span>':'')+
   '<span class="qp-sc-ft">'+scRing(t)+'<span class="qp-sc-b"><span class="qp-sc-c"><b>'+t.d+'</b> of '+t.n+' done</span>'+sig+'</span></span></button>';
  if(one)return '<div class="qp-sw one">'+card+'</div>';
  return '<div class="qp-sw'+(op?' open':'')+'">'+card+'<div class="qp-sp" id="qpsp'+si+'"'+(op?'':' hidden')+'><div class="qp-sp-hd"><span class="qp-sp-t">'+E(secName(si))+'</span><button type="button" class="qp-link qp-sp-o" data-osec="'+si+'">Open section'+CV.r+'</button></div><div class="qp-rows">'+list.map(function(q,k){return rowHTML(q,k+1)}).join('')+'</div></div></div>'}
 /* SWE 316 (V2) chapter rail: every chapter one tap away at the top of Practice, sticky while the page scrolls.
    Single choice (All or one chapter); mixing chapters lives in the revision-set panel. Red dot = questions to review. */
 function chRailHTML(){if(!MULTI)return '';var cur=isAll()?'all':chs.length===1?chs[0]:'';
  return '<nav class="qp-rail" aria-label="Practice by chapter"><div class="qp-rail-in">'+
   '<button type="button" class="qp-rail-c qp-rail-all" data-och="all"'+(cur==='all'?' aria-current="page"':'')+'>All</button>'+
   CHS.filter(function(c){return c.qsecs.length}).map(function(c){var t=tally(c.all),on=c.id===cur,inn=!cur&&chs.indexOf(c.id)>=0;
    return '<button type="button" class="qp-rail-c'+(inn?' in':'')+'" data-och="'+c.id+'"'+(on?' aria-current="page"':'')+' aria-label="Chapter '+c.num+', '+E(c.title)+', '+t.d+' of '+t.n+' done'+(t.bad?', '+t.bad+' to review':'')+'"><b>'+c.num+'</b><span>'+E(String(c.short).split(',')[0].replace(/\s+Pattern$/,'').replace(/^Template Method$/,'Template'))+'</span>'+(t.bad?'<i class="qp-mx-dot" aria-hidden="true"></i>':'')+
     '<i class="qp-rail-p" aria-hidden="true"><i style="width:'+(t.n?(100*t.d/t.n).toFixed(1):0)+'%"></i></i></button>'}).join('')+'</div></nav>'}
 /* round 4: a section card shows its progress as one small ring (right, then missed, in the order the bars use) */
 function scRing(t){var r=7.5,C=2*Math.PI*r,g=t.n?C*Math.max(0,t.d-t.bad)/t.n:0,b=t.n?C*t.bad/t.n:0;function arc(l,o,c){return l>0?'<circle cx="10" cy="10" r="'+r+'" class="'+c+'" stroke-dasharray="'+l.toFixed(2)+' '+C.toFixed(2)+'" stroke-dashoffset="'+(-o).toFixed(2)+'" transform="rotate(-90 10 10)"/>':''}
  return '<svg class="qp-scr" width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="'+r+'" class="rt"/>'+arc(g,0,'ro')+arc(b,g,'rb')+'</svg>'}
 function ccBar(t){return '<span class="u1-cc-bar" aria-hidden="true">'+(t.ok?'<i class="ok" style="width:'+(100*t.ok/t.n).toFixed(1)+'%"></i>':'')+(t.d-t.ok-t.bad>0?'<i class="half" style="width:'+(100*(t.d-t.ok-t.bad)/t.n).toFixed(1)+'%"></i>':'')+(t.bad?'<i class="no" style="width:'+(100*t.bad/t.n).toFixed(1)+'%"></i>':'')+'</span>'}
 function glyphOf(c){return typeof ccGlyph==='function'&&typeof CHI!=='undefined'&&CHI[c.id]?ccGlyph(CHI[c.id]):''}
 /* lenses: To review, Key, Marked as quiet pills under the page title, only when they hold something */
 function lensHTML(pool){var t=tally(pool),h='';
  if(t.bad)h+='<button type="button" class="qp-lens rv" data-f="wrong">'+IC.redo+'To review<b>'+t.bad+'</b></button>';
  if(t.key)h+='<button type="button" class="qp-lens" data-f="key">'+IC.key+'Key questions<b>'+t.key+'</b></button>';
  if(t.mk)h+='<button type="button" class="qp-lens" data-f="marked">'+IC.mark+'Marked<b>'+t.mk+'</b></button>';
  return h?'<div class="qp-lenses" role="group" aria-label="Question lists">'+h+'</div>':''}
 /* page header: one chapter gets the home-card treatment (structure glyph, small-caps kicker, 4px bar); All or a set gets a plain title */
 function headV2(sel,pool){var t=tally(pool),one=MULTI&&sel.length===1?sel[0]:null,g=one?glyphOf(one):'';
  return '<header class="qp-head qp-hv2">'+(one?'<div class="qp-hv2-t"><div class="qp-hv2-x"><span class="qp-chk">Chapter '+one.num+'</span><h2 tabindex="-1">'+E(one.title)+'</h2></div>'+(g?'<span class="qp-hv2-g">'+g+'</span>':'')+'</div>':'<h2 tabindex="-1">'+E(homeTitle())+'</h2>')+
   '<div class="qp-hv2-p"><span class="qp-sub">'+doneLine(t)+(t.n&&t.d===t.n&&!t.bad?', all right':'')+'</span>'+ccBar(t)+'</div>'+lensHTML(pool)+'</header>'}
 /* All chapters: a grid of chapter cards in the home-card language; each opens that chapter's panel */
 function pcCard(c){var t=tally(c.all),g=glyphOf(c);
  return '<button type="button" class="qp-card qp-pc" data-och="'+c.id+'" aria-label="Chapter '+c.num+', '+E(c.title)+', '+t.d+' of '+t.n+' done'+(t.bad?', '+t.bad+' to review':'')+'">'+
   '<span class="qp-pc-hd"><span class="qp-pc-x"><span class="qp-chk">Chapter '+c.num+'</span><span class="qp-pc-t">'+E(c.title)+'</span></span>'+(g||'')+'</span>'+
   '<span class="qp-pc-s"><span class="qp-pc-v"><b>'+t.d+'</b> of '+t.n+' done</span>'+(t.bad?'<span class="qp-sc-r">'+t.bad+' to review</span>':t.n&&t.d===t.n?'<span class="qp-sc-r ok">All answered</span>':'')+'</span>'+ccBar(t)+
   '<span class="qp-pc-f"><span>'+plural(c.qsecs.length,'section')+'</span>'+CV.r+'</span></button>'}
 /* the end of a chapter panel: the chapters either side, so moving on never needs the top of the page */
 function chPN(c){var L=CHS.filter(function(x){return x.qsecs.length}),k=L.indexOf(c),a=L[k-1],b=L[k+1];
  function one(x,prev){return '<button type="button" class="qp-card qp-chpn'+(prev?' prev':' next')+'" data-och="'+x.id+'">'+(prev?CV.l:'')+'<span class="qp-chpn-x"><span class="qp-chk">'+(prev?'Previous':'Next')+', Chapter '+x.num+'</span><span class="qp-chpn-t">'+E(x.title)+'</span></span>'+(prev?'':CV.r)+'</button>'}
  return '<nav class="qp-chpns" aria-label="Other chapters">'+(a?one(a,true):'<span></span>')+(b?one(b,false):'<button type="button" class="qp-card qp-chpn next" data-och="all"><span class="qp-chpn-x"><span class="qp-chk">Every chapter</span><span class="qp-chpn-t">All chapters</span></span>'+CV.r+'</button>')+'</nav>'}
 /* the rail sticks right under the top bar, whatever height the bar has at this width */
 function railTop(){var rl=view&&view.querySelector('.qp-rail'),tp=document.querySelector('.top');if(rl&&tp)rl.style.top=tp.offsetHeight+'px'}
 window.addEventListener('resize',function(){if(V2())railTop()});
 function drawHomeV2(){var pool=POOL(),sel=CHS.filter(function(c){return chs.indexOf(c.id)>=0&&c.qsecs.length}),one=sel.length===1?sel[0]:null;
  var h='<div class="qp qp-home qp-v2">'+chRailHTML()+headV2(sel,pool);
  if(!filtered()){h+=dueHTML();
   if(!one&&ALL.length>1)h+=mxHTML();
   if(sel.length>1)h+='<section class="qp-chg"><h3 class="qp-h3">Chapters</h3><div class="qp-grid qp-pcs">'+sel.map(pcCard).join('')+'</div></section>';
   else if(one)h+='<section class="qp-chg"><h3 class="qp-h3">Sections</h3><div class="qp-grid qp-secs">'+one.qsecs.map(secCardV2).join('')+'</div></section>'+(ALL.length>1?mxHTML():'')+(MULTI?chPN(one):'');
   else h+='<div class="qp-empty"><p>No questions in this chapter yet. Pick another chapter above.</p></div>';
   h+=repHTML()}
  else{var any=false;h+='<div class="qp-fhead"><h3 class="qp-h3">'+FL[filt]+'</h3><button type="button" class="qp-link" data-oclear>Show all sections</button></div>';
   SECSC().forEach(function(si){var vis=QB.filter(function(q){return q.sec===si}).filter(pass);if(!vis.length)return;any=true;
    h+='<section class="qp-group"><div class="qp-gh"><h4>'+E(sel.length>1?secFull(si):secName(si))+'</h4><button type="button" class="qp-link" data-osec="'+si+'">Open section</button></div><div class="qp-grid">'+vis.map(function(q){return qCard(q,ACTSEC[si]!=null)}).join('')+'</div></section>'});
   if(!any)h+=emptyHTML(MULTI&&chs.length>1?'in these chapters':'in this chapter')}
  if(QB_INFO.skipped&&!QBC.hideSkipped)h+='<details class="qp-skip"><summary>'+IC.chev+'Questions left out</summary><p>'+E(QB_INFO.skipped)+'</p></details>';
  if(!filtered()&&BKS.length)h+=bkHomeHTML();
  if(!filtered()&&MK)h+=mkHomeHTML();
  put(h+'</div>');railTop();var r=view.querySelector('.qp-rail [aria-current]'),ri=r&&r.parentNode;if(ri&&ri.scrollWidth>ri.clientWidth)ri.scrollLeft=Math.max(0,r.offsetLeft-(ri.clientWidth-r.offsetWidth)/2)}
 function secCard(si){var list=secList(si),t=tally(list),sz=t.n>=10?' w2':t.n===1?' sm':'',one=t.n===1,op=!one&&OPENSEC===si,mix=srcMix(list);
  var card='<button type="button" class="qp-card qp-sc'+sz+(op?' open':'')+'" '+(one?'data-open="'+E(list[0].id)+'"':'data-tsec="'+si+'" aria-expanded="'+op+'" aria-controls="qpsp'+si+'"')+'><span class="qp-sc-h">'+(t.n>1?ringSVG(t,si):'')+'<span class="qp-sc-t">'+E(secName(si))+'</span>'+(one?'':IC.chev)+'</span>'+(t.n>1?meter(list):'')+
   '<span class="qp-sc-b"><span class="qp-sc-c">'+(one?(t.d?ST[status(list[0])]:'1 question'):'<b>'+t.d+'</b> of '+t.n+' done')+'</span>'+
   (t.bad?'<span class="qp-sc-r">'+t.bad+' to review</span>':t.d===t.n?'<span class="qp-sc-r ok">All right</span>':'')+'</span>'+(mix&&!one?'<span class="qp-sc-m">'+E(mix)+'</span>':'')+'</button>';
  if(one)return card;
  return '<div class="qp-sw'+sz+(op?' open':'')+'">'+card+'<div class="qp-sp" id="qpsp'+si+'"'+(op?'':' hidden')+'><div class="qp-rows">'+list.map(function(q,k){return rowHTML(q,k+1)}).join('')+'</div><button type="button" class="qp-link qp-sp-o" data-osec="'+si+'">Open section</button></div></div>'}
 function contHTML(){var c=contTarget();
  if(!c.q)return '<div class="qp-cont done"><span class="qp-cont-x"><span class="qp-cont-l">All done</span><span class="qp-cont-t">Every question here has an answer and none are waiting for review.</span></span></div>';
  var q=c.q,lab=c.retry?'Review a missed one':tally(POOL()).d?'Continue':'Start here';
  return '<button type="button" class="qp-cont" data-open="'+E(q.id)+'" data-cont="1"><span class="qp-cont-x"><span class="qp-cont-l">'+lab+'</span><span class="qp-cont-t">'+E(first(q,120))+'</span>'+
   '<span class="qp-cont-m"><span class="qp-id">'+E(label(q))+'</span><span>in '+E(secFull(q.sec))+'</span></span></span><span class="btn primary qp-cont-go">'+(c.retry?'Retry':'Open')+'</span></button>'}
 /* mixed practice: one line under Continue */
 function mixMeter(m){return '<span class="qp-meter" aria-hidden="true">'+m.ids.map(function(id){return '<i class="'+mst(id,m.t)+'"></i>'}).join('')+'</span>'}
 function mixHTML(){var pool=POOL(),n=Math.min(10,pool.length);if(n<2)return '';var m=mixOf(),live=m&&!m.done&&m.same;
  if(live)return '<div class="qp-mix live"><button type="button" class="qp-link" data-omix="cont">Continue the mix, '+m.d+' of '+m.ids.length+' done</button><button type="button" class="qp-link qp-quiet" data-omix="new">New mix</button></div>';
  return '<div class="qp-mix"><button type="button" class="qp-link" data-omix="new" title="Not tried and to review first, taking turns across sections">Or a mixed set of '+n+' from '+E(MULTI?(isAll()?'every chapter':chLabel(chs)):'this chapter')+'</button>'+(m&&m.done?'<span class="qp-mix-s">Last mix: '+m.ok+' of '+m.ids.length+' right</span>':'')+'</div>'}
 /* three ways into a filtered list, shown only when they have something in them */
 function listsHTML(pool){var t=tally(pool),mk=pool.filter(function(q){return (R[q.id]||{}).m});
  function ids(l){return E(first(l[0],60))+(l.length>1?' and '+(l.length-1)+' more':'')}
  var bad=pool.filter(function(q){return isBad(status(q))}),key=pool.filter(function(q){return q.imp}),h='';
  if(bad.length)h+='<button type="button" class="qp-card qp-lc" data-f="wrong"><span class="qp-lh">'+IC.redo+'To review<span class="n">'+bad.length+'</span></span><span class="qp-lp">'+ids(bad)+'</span></button>';
  if(key.length)h+='<button type="button" class="qp-card qp-lc" data-f="key"><span class="qp-lh"><span class="qb-key">Key</span>Key questions<span class="n">'+key.length+'</span></span><span class="qp-lp">'+(t.n?Math.round(100*key.length/t.n)+'% of the questions here':'')+'</span></button>';
  if(mk.length)h+='<button type="button" class="qp-card qp-lc" data-f="marked"><span class="qp-lh">'+IC.mark+'Marked<span class="n">'+mk.length+'</span></span><span class="qp-lp">'+ids(mk)+'</span></button>';
  return h?'<div class="qp-lists qp-chips">'+h+'</div>':''}
 function homeTitle(){if(!MULTI)return (typeof COURSE!=='undefined'&&COURSE&&COURSE.qb&&COURSE.qb.title)||'The book\'s questions';if(isAll())return 'All chapters';if(chs.length===1)return CHB[chs[0]].title;return chLabel(chs)}
 /* which chapter groups are open on Practice home when it shows several chapters: the one being read, the one last practised, and any the student opened */
 function grpOpen(id){var o=NAV.open||{};if(id in o)return !!o[id];var lq=NAV.last&&byId[NAV.last];return id===curLearnCh()||!!(lq&&qch(lq)===id)}
 /* ---------- Practice as pages (qb.pages): every chapter, one chapter's sections, one section's questions. The same filter box sits
    on each: words to look for and four switches, over the questions of that page. While it is empty the page shows its rows; as soon as
    it holds something the matching questions take their place. ---------- */
 var pgQ='';
 function pgMatch(q,x){if(!x)return true;var h=(label(q)+' '+P(q.prompt)+' '+(q.o||[]).map(P).join(' ')+' '+secFull(q.sec)+' '+actOf(q)).toLowerCase();return x.toLowerCase().split(/\s+/).every(function(w){return h.indexOf(w)>=0})}
 function pgPool(){return route.p==='sec'?secList(route.s):POOL()}
 function pgOn(){return !!pgQ.trim()||filt!=='all'}
 function pgCnt(t){return '<span class="pg-c"><b>'+t.d+'</b> of '+t.n+' done</span>'+(t.bad?'<span class="pg-rv">'+t.bad+' to review</span>':t.n&&t.d===t.n?'<span class="pg-ok">All right</span>':'')}
 function pgBar(t){return '<span class="pg-b" aria-hidden="true">'+(t.d?'<i class="ok" style="width:'+(100*t.ok/t.n).toFixed(1)+'%"></i><i class="no" style="width:'+(100*t.bad/t.n).toFixed(1)+'%"></i>':'')+'</span>'}
 /* the book reuses one wording for several questions: a row then also shows the statement or the options that tell them apart */
  function pgTell(q){var t='';if(q.st&&q.st.length===1)t=pgText(q,150).indexOf(plain(q.st[0].t).trim().slice(0,40))<0?plain(q.st[0].t):'';else if(q.o&&QB.some(function(x){return x!==q&&x.ch===q.ch&&pgKey(x)===pgKey(q)}))t=q.o.map(function(o){return plain(o)}).join(', ');return t?' <b class="pg-d">'+E(t.length>120?t.slice(0,118).replace(/\s+\S*$/,'')+'\u2026':t)+'</b>':''}
  /* several questions open with the same description: the row then shows where this one goes on by itself, its last sentences */
  var pgKs={};function pgKey(q){return pgKs[q.id]||(pgKs[q.id]=pgText(q,150))}
  function pgText(q,n){var p=DE(PV(q.prompt)).replace(/\s+([.,;:?!])/g,'$1').trim(),h=p.slice(0,44),sib=p.length<60?[]:QB.filter(function(x){return x!==q&&x.ch===q.ch&&DE(PV(x.prompt)).trim().slice(0,30)===h.slice(0,30)}).map(function(x){return DE(PV(x.prompt)).replace(/\s+([.,;:?!])/g,'$1')});
   if(!sib.length)return n?first(q,n):rowText(q);
   var s=p.match(/[^.?!:]+[.?!:]+(\s|$)|[^.?!:]+$/g)||[p],t=s.pop();while(s.length&&t.length<16)t=s.pop()+t;t=t.trim();
   if(sib.some(function(x){return x.indexOf(t)>=0})){var own=s.filter(function(y){y=y.trim();return y.length>12&&sib.some(function(x){return x.indexOf(t)>=0&&x.indexOf(y)<0})}).join('').trim();if(own)t+=' '+own}
   n=n||150;return t.length>n?t.slice(0,n).replace(/\s+\S*$/,'')+'\u2026':t}
  function pgRow(q,n){var s=status(q);return '<li><button type="button" class="pg-q" data-open="'+E(q.id)+'"><i class="pg-s '+s+'" aria-hidden="true"></i><span class="pg-n">'+n+'</span><span class="pg-t">'+E(pgText(q))+pgTell(q)+'</span>'+(GENX||PICKX?'<span class="pg-tg">'+pickTag(q,'pg-k pick')+genTag(q,'pg-k gen')+outTag(q,'pg-k out')+'</span>':outTag(q,'pg-k out'))+(q.imp?'<span class="pg-k">Key</span>':'')+((R[q.id]||{}).m?'<span class="pg-k mk">Marked</span>':'')+'<span class="pg-w '+s+'">'+(s?ST[s]:'<span class="sr">Not tried</span>')+'</span></button></li>'}
 function pgBox(){var L=pgPool(),c=tally(L),nO=L.filter(outQ).length,nG=L.filter(genQ).length,n={todo:c.n-c.d,wrong:c.bad,marked:c.mk,key:c.key,in:nO?c.n-nO:0,out:nO,gen:nG,book:nG?c.n-nG:0,pick:L.filter(pickQ).length};
  return '<div class="pg-f"><svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5L14 14"/></svg><input id="pgI" type="search" aria-label="Find a question" placeholder="Find a question" autocomplete="off" enterkeyhint="search" value="'+E(pgQ)+'"><div class="pg-fs" role="group" aria-label="Show only">'+
   ['pick','todo','wrong','key','marked','in','out','book','gen'].filter(function(f){return n[f]&&n[f]<c.n||filt===f}).map(function(f){return '<button type="button" data-pf="'+f+'"'+(f==='pick'?' class="pg-fpick"':'')+' aria-pressed="'+(filt===f)+'">'+FL[f]+' <span>'+n[f]+'</span></button>'}).join('')+'</div></div>'}
 function pgHits(){var L=pgPool().filter(function(q){return pass(q)&&pgMatch(q,pgQ.trim())}),h='',by={},ord=[];
  if(!L.length)return '<div class="pg-none"><p>'+(pgQ.trim()?'No question here has those words.':filt==='wrong'?'Nothing to review here. A question you miss, or answer without being sure, waits in this list.':filt==='todo'?'Every question here has an answer.':'Nothing here yet.')+'</p><button type="button" class="qp-link" data-pclear>Clear the filter</button></div>';
  if(filt==='pick'&&!pgQ.trim()){var pt=tally(L);h+='<div class="pg-pick"><div><p>'+E(PICKX.why||'')+'</p>'+pgProg(pt)+'</div>'+pgGo(L,'Start').replace(' data-cont="1"','')+'</div>'}
  L.forEach(function(q){if(!by[q.sec]){by[q.sec]=[];ord.push(q.sec)}by[q.sec].push(q)});
  ord.forEach(function(si){h+=(route.p==='sec'?'':'<h3 class="pg-g">'+E(isAll()?secFull(si):secName(si))+'</h3>')+'<ol class="pg-l">'+by[si].map(function(q){return pgRow(q,qnum(q))}).join('')+'</ol>'});
  return h}
 function pgGo(list,first1){var nx=firstOpen(list);if(!nx)return '';var t=tally(list);
  return '<button type="button" class="btn primary pg-go" data-open="'+E(nx.id)+'" data-cont="1">'+(status(nx)?'Review the first one':t.d?'Continue':first1)+'</button>'}
 /* a card for a chapter or a section: how much is answered, and the question that comes next */
 function pgRing(t){var a=t.n?100*t.ok/t.n:0,b=t.n?100*(t.ok+t.bad)/t.n:0;return '<i class="pg-ring'+(t.n&&t.d===t.n&&!t.bad?' all':'')+'" style="--a:'+a.toFixed(1)+'%;--b:'+b.toFixed(1)+'%" aria-hidden="true"></i>'}
 function pgCard(attr,over,name,list){var t=tally(list),nx=firstOpen(list),nt=nx?pgText(nx,110):'';if(nx&&tf1(nx)&&(nt.length<45||/true or false/i.test(nt)))nt=nt+' '+plain(nx.st[0].t);
  return '<li><button type="button" class="qp-card pg-cd" '+attr+'>'+(over?'<span class="pg-ov">'+E(over)+'</span>':'')+'<b class="pg-ct">'+E(name)+'</b><span class="pg-nx">'+(nx?'<b>'+(status(nx)?'Review':'Next')+'</b> '+E(nt):'Every question answered')+'</span><span class="pg-ft">'+pgRing(t)+pgCnt(t)+CV.r+'</span></button></li>'}
 function pgBody(){if(pgOn())return pgHits();
  if(route.p==='sec')return '<ol class="pg-l">'+secList(route.s).map(function(q,k){return pgRow(q,k+1)}).join('')+'</ol>';
  if(isAll()&&MULTI)return dueHTML()+'<ol class="pg-cs">'+CHS.map(function(c){return c.all.length?pgCard('data-och="'+c.id+'"','Chapter '+c.num,c.title,c.all):'<li class="pg-soon"><span class="pg-ov">Chapter '+c.num+'</span><b class="pg-ct">'+E(c.title)+'</b><span class="pg-nx">No questions yet</span></li>'}).join('')+'</ol>'+
   (ALL.length>1?'<details class="pg-mix"'+(mixOf()&&!mixOf().done?' open':'')+'><summary>'+IC.chev+'Mix questions across chapters</summary>'+mxHTML()+'</details>':'')+repHTML()+(BKS.length?bkHomeHTML():'')+(MK?mkHomeHTML():'');
  var c=CHB[chs[0]]||CHS[0];return c.qsecs.length?'<ol class="pg-cs">'+c.qsecs.map(function(si){return pgCard('data-osec="'+si+'"','',secName(si),secList(si))}).join('')+'</ol>'+repHTML():'<div class="pg-none"><p>The questions of this chapter are not here yet.</p></div>'}
 /* every chapter one press away, on each list page */
 function pgTabs(cur){return MULTI?'<nav class="pg-tabs" aria-label="Chapters"><button type="button" data-och="all"'+(cur?'':' aria-current="page"')+'>All</button>'+CHS.filter(function(c){return c.all.length}).map(function(c){return '<button type="button" data-och="'+c.id+'"'+(cur===c.id?' aria-current="page"':'')+'><b>'+c.num+'</b>'+E(c.short)+'</button>'}).join('')+'</nav>':''}
 function pgProg(t){return '<p class="pg-pr"><span class="pg-bar" aria-hidden="true"><i style="width:'+(100*t.ok/t.n)+'%"></i><i style="width:'+(100*t.bad/t.n)+'%"></i></span><span><b>'+t.d+'</b> of '+t.n+' done</span>'+(t.bad?'<span class="pg-rv">'+t.bad+' to review</span>':'')+'</p>'}
 function drawPages(){needChs();var sec=route.p==='sec',all=!sec&&isAll()&&MULTI,c=sec?SEC2CH[route.s]:CHB[chs[0]]||CHS[0],pool=pgPool(),t=tally(pool);
  if(!pool.length)pgQ='';
  put('<div class="qp pg"><header class="pg-h">'+pgTabs(all?'':c.id)+(sec?'<button type="button" class="pg-up" data-och="'+c.id+'">'+CV.l+'Chapter '+c.num+', '+E(c.short)+'</button>':'')+
   '<div class="pg-hd"><div><h2 tabindex="-1">'+E(all?'Practice':sec?secName(route.s):c.title)+'</h2>'+pgProg(t)+'</div>'+(all?'':pgGo(pool,'Start'))+'</div></header>'+(pool.length>1?pgBox():'')+'<div class="pg-body">'+pgBody()+'</div></div>');
  pgBind()}
 function pgBind(){var inp=view.querySelector('#pgI');
  function body(){view.querySelector('.pg-body').innerHTML=pgBody();view.querySelectorAll('[data-pf]').forEach(function(b){b.setAttribute('aria-pressed',String(filt===b.dataset.pf))});clr();try{typeset(view)}catch(e){}}
  function clr(){var x=view.querySelector('[data-pclear]');if(x)x.onclick=function(){pgQ='';filt='all';if(inp){inp.value='';inp.focus()}body()}}
  if(inp){inp.oninput=function(){pgQ=inp.value;body()};inp.onkeydown=function(e){if(e.key==='Escape'&&pgOn()){e.preventDefault();e.stopPropagation();pgQ='';filt='all';inp.value='';body()}else if(e.key==='Enter'&&pgOn()){var f=view.querySelector('.pg-body [data-open]');if(f)f.click()}}}
  view.querySelectorAll('[data-pf]').forEach(function(b){b.onclick=function(){filt=filt===b.dataset.pf?'all':b.dataset.pf;body()}});clr()}
 function drawHome(){needChs();if(PG)return drawPages();if(V2())return drawHomeV2();var pool=POOL(),sel=CHS.filter(function(c){return chs.indexOf(c.id)>=0&&c.qsecs.length});
  var h='<div class="qp qp-home">'+headHTML(homeTitle(),pool,chipsHTML())+(V2()&&ALL.length>1?mxHTML():'<div class="qp-ways">'+contHTML()+mixHTML()+'</div>');
  if(!filtered()){
   h+=listsHTML(pool);
   if(sel.length>1)sel.forEach(function(c){var t=tally(c.all),op=grpOpen(c.id);
    h+='<section class="qp-chg" aria-label="Chapter '+c.num+'"><button type="button" class="qp-chh" data-tog="'+c.id+'" aria-expanded="'+op+'">'+(V2()?chhV2(c,t):'<span class="qp-chnum">'+c.num+'</span><span class="qp-cht">'+E(c.title)+'</span><span class="qp-chc">'+doneLine(t)+'</span>')+IC.chev+'</button>'+
     '<div class="qp-grid qp-secs"'+(op?'':' hidden')+'>'+c.qsecs.map(secCard).join('')+'</div></section>'});
   else sel.forEach(function(c){h+='<section class="qp-chg"><h3 class="qp-h3">Sections</h3><div class="qp-grid qp-secs">'+c.qsecs.map(secCard).join('')+'</div></section>'});
   h+=repHTML()}
  else{var any=false;h+='<div class="qp-fhead"><h3 class="qp-h3">'+FL[filt]+'</h3><button type="button" class="qp-link" data-oclear>Show all sections</button></div>';
   SECSC().forEach(function(si){var vis=QB.filter(function(q){return q.sec===si}).filter(pass);   /* each question once: borrowed book items show under their own section */if(!vis.length)return;any=true;
    h+='<section class="qp-group"><div class="qp-gh"><h4>'+E(sel.length>1?secFull(si):secName(si))+'</h4><button type="button" class="qp-link" data-osec="'+si+'">Open section</button></div><div class="qp-grid">'+vis.map(function(q){return qCard(q,ACTSEC[si]!=null)}).join('')+'</div></section>'});
   if(!any)h+=emptyHTML(MULTI&&chs.length>1?'in these chapters':'in this chapter')}
  if(QB_INFO.skipped&&!QBC.hideSkipped)h+='<details class="qp-skip"><summary>'+IC.chev+'Questions left out</summary><p>'+E(QB_INFO.skipped)+'</p></details>';
  put(h+'</div>')}
 function drawSec(){if(PG)return drawPages();var si=route.s,list=secList(si),t=tally(list),vis=list.filter(pass),SS=SECSC(),k=SS.indexOf(si),c=SEC2CH[si];if(k<0){SS=SECS;k=SS.indexOf(si)}
  var nx=vis.filter(function(q){return !status(q)})[0]||vis.filter(function(q){return isBad(status(q))})[0]||vis[0];
  var lab=!nx?'':!t.d?'Start this section':!status(nx)?'Continue with '+E(labelLow(nx)):isBad(status(nx))?'Retry '+E(labelLow(nx)):'Go through it again';
  var what=!nx?'':!status(nx)?(t.d?'Next not tried':'First question'):isBad(status(nx))?'Waiting for review':'All answered';
  function pn(j,prev){var o=SS[j],nm=E(SEC2CH[o]!==c?secFull(o):secName(o));return '<button type="button" class="qp-link" data-osec="'+o+'">'+(prev?CV.l+'<span>'+nm+'</span>':'<span>'+nm+'</span>'+CV.r)+'</button>'}
  var h='<div class="qp qp-secp"><button type="button" class="qp-back" data-ohome>'+CV.l+'Practice</button>'+headHTML(secName(si),list)+
   (nx?'<div class="qp-next qp-acts"><span class="qp-nw">'+what+'</span><span class="qp-nq">'+E(first(nx,200))+'</span><span class="qp-nf"><button type="button" class="btn primary" data-open="'+E(nx.id)+'" data-start="1">'+lab+'</button><button type="button" class="qp-link" data-olearn="'+(ACTSEC[si]!=null?lsec(list[0]):si)+'">'+CV.book+'Lesson slides</button></span></div>':'')+
   '<div class="qp-lh2"><h3 class="qp-h3">'+(t.n===1?'The question':'All '+t.n+' questions')+'</h3>'+filtersHTML(list)+'</div>'+
   (vis.length?'<div class="qp-grid qp-qgrid">'+vis.map(function(q){return qCard(q,ACTSEC[si]!=null)}).join('')+'</div>':emptyHTML('in this section'))+
   '<div class="qp-pn">'+(k>0?pn(k-1,true):'<span></span>')+(k<SS.length-1?pn(k+1,false):'')+'</div></div>';
  put(h)}
 function scopeNote(sc){var f=sc.f&&sc.f!=='all'?FL[sc.f]:'';return sc.t==='tag'?'One mistake you repeat':sc.t==='mix'?'Mixed set':sc.t==='all'?(f||'All')+(MULTI&&!isAll()?', '+chLabel(chs):''):sc.t==='key'?'Key questions':f?f+' in this section':''}
 function stripHTML(){var seq=route.seq,mix=route.sc.t==='mix'?mixOf():null;return seq.map(function(id,j){var q=byId[id],s=mix?mst(id,mix.t):status(q),rv=mix&&!s&&isBad(status(q)),mk=(R[id]||{}).m,cur=id===route.id;
   return '<button type="button" class="qp-sq'+(s?' '+s:'')+(rv?' rv':'')+(cur?' cur':'')+(mk?' mk':'')+'" data-ostep="'+E(id)+'"'+(cur?' aria-current="true"':'')+' title="'+E(first(q,90)+(mix?' ('+secFull(q.sec)+')':''))+'" aria-label="Question '+(j+1)+(mix?', '+E(secFull(q.sec)):'')+', '+(rv?'to review':ST[s])+(mk?', marked':'')+'">'+(j+1)+'</button>'}).join('')}
 /* Next: the next question; at the end of a section it carries straight on into the next section's first question */
 function nextStep(){var seq=route.seq,k=seq.indexOf(route.id),sc=route.sc;
  if(k<seq.length-1)return {t:'Next',id:seq[k+1]};
  if(sc.t==='mix')return {t:'Finish the mix',up:1};
  if(sc.t==='sec'&&!(sc.f&&sc.f!=='all')&&!sc.k){var SS=SECSC(),j=SS.indexOf(byId[route.id].sec);if(j>=0&&j<SS.length-1){var ns=SS[j+1],l=secList(ns),fq=l.filter(function(q){return !status(q)})[0]||l[0];return {t:'Next section',sec:ns,q:fq.id}}}
  return {t:'Back to the list',up:1}}
 function navHTML(){var q=byId[route.id],seq=route.seq,k=seq.indexOf(q.id),nx=nextStep();
  return '<div class="in"><button type="button" class="btn" data-oprev'+(k<=0?' disabled':'')+'>Previous</button>'+
   '<span class="mid"><span>Question <b>'+(k+1)+'</b> of '+seq.length+'</span>'+(nx.sec!=null?'<span class="qp-nsec">Next: '+E(secName(nx.sec))+'</span>':'')+'</span>'+
   '<button type="button" class="btn'+(status(q)?' primary':'')+'" data-onext>'+nx.t+'</button></div>'}
 function drawQ(){var q=byId[route.id],seq=route.seq,k=seq.indexOf(q.id),up=upOf(route),note=scopeNote(route.sc),mix=route.sc.t==='mix',fresh=route.fresh;route.fresh=0;
  view.innerHTML='<div class="qp qp-qp"><div class="qp-qtop"><button type="button" class="qp-back'+(fresh?' qp-new':'')+'" data-oup>'+CV.l+E(up.p==='home'?'Practice':secName(up.s))+'</button>'+
   '<span class="qp-pos"><b>'+(k+1)+'</b> of '+seq.length+(note?'<span class="qp-scope-n">, '+E(note)+'</span>':'')+'</span></div>'+
   (seq.length>1?'<div class="qp-strip" role="group" aria-label="'+(mix?'Questions in this mix':'Questions in this set')+'">'+stripHTML()+'</div>':'')+
   (mix||(MULTI&&route.sc.t==='all')?'<p class="qp-from">From '+E(secFull(q.sec))+'</p>':'')+
   '<article class="qp-qcard" tabindex="-1" aria-label="'+E(itemWord(q))+' question '+(k+1)+' of '+seq.length+'">'+itemHTML(q)+'</article></div>';
  var mt=V2()&&view.querySelector('.qp-qcard .qb-meta');if(mt)mt.insertAdjacentHTML('afterbegin','<span class="qp-qh">'+(q.from?'<span class="qp-src qp-src-'+E(q.from)+'" title="'+E(itemWord(q))+'">'+E(SRCSH[q.from]||itemWord(q))+'</span>':'')+(CHS.length>1&&CHB[q.ch]?'<span class="qp-src qp-src-ch">Chapter '+E(String(CHB[q.ch].num))+'</span>':'')+'<b class="qp-qn">'+((q.ex||q.from==='past'||q.from==='practice')&&V2()?'<i class="qx-dot" aria-hidden="true"></i>':'')+'Q'+(k+1)+'</b><span class="qp-qk">'+E(KIND[q.kind]||q.kind||'')+'</span></span>');
  mount(view.querySelector('.qb-item'),q);morphHTML(navBar,navHTML());centerStrip()}

 /* ---------- booklet sets: route {p:'bk', s:set id, id:question id}. The booklet is built once per visit to a set and
    stays running while the student moves between its questions; only the question column is redrawn. ---------- */
 var BKW=null;
 /* a set's booklet may name its own shell (2026-12-18, systems/test-practice): booklet.system draws the left side (default
    web-live), booklet.group puts it in its own Practice row (e.g. 'Problem sets', listed by booklet.chapter), booklet.chip,
    booklet.label and booklet.unit change the words. Sets without these fields look exactly as before. */
 function bkW(b,k,d){return (b.booklet&&b.booklet[k])||d}
 /* round 5 (2026-12-20, v3/SPEC.md "Round 5"): a problem-set card has the section card's anatomy. Kicker (the set's kind), title,
    the part to do next with a label (Next, or Review once every part is answered), then one footer line under a hairline:
    the ring (right, then missed), "1 of 4 done", the one signal, and the chevron. The part count sits right of the kicker. No meter row and no reserved title lines. */
 function bkCard(b){var t=tally(b.items),chip=bkW(b,'chip','Booklet set'),unit=bkW(b,'unit','')||(b.items.some(function(q){return q.part})?'part':'question'),
   nq=b.items.filter(function(q){return !status(q)})[0]||b.items.filter(function(q){return isBad(status(q))})[0],
   nl=nq?(nq.part?'Part '+nq.part:'Question '+(b.items.indexOf(nq)+1)):'',
   sig=t.bad?'<span class="qp-sc-r">'+t.bad+' to review</span>':t.n&&t.d===t.n?'<span class="qp-sc-r ok">'+(t.ok===t.n?'All right':'All answered')+'</span>':'';
  return '<button type="button" class="qp-card qp-pc qp-bkc" data-obk="'+E(b.id)+'" aria-label="'+E(chip)+' '+E(b.title)+', '+t.d+' of '+plural(t.n,unit)+' done'+(t.bad?', '+t.bad+' to review':'')+'">'+
   '<span class="qp-sc-k qp-bkc-k"><span class="qp-chk">'+E(chip)+'</span><span class="qp-sc-m">'+plural(t.n,unit)+'</span></span>'+
   '<span class="qp-pc-t">'+E(b.title)+'</span>'+
   (nq?'<span class="qp-sc-q qp-bkc-q"><span class="qp-sc-ql">'+(status(nq)?'Review':'Next')+'</span><span class="qp-bkc-p">'+E(nl)+'.</span> '+E(rowText(nq))+'</span>':'')+
   '<span class="qp-pc-f qp-bkc-f">'+scRing(t)+'<span class="qp-sc-b"><span class="qp-sc-c"><b>'+t.d+'</b> of '+t.n+' done</span>'+sig+'</span>'+CV.r+'</span></button>'}
 function bkHomeHTML(){var G=[],GI={},SEL=QBC.setsOneChapter&&chs&&chs.length&&!isAll()?chs.slice():null;/* qb.setsOneChapter: on one chapter's Practice page, only that chapter's sets */
  BKS.forEach(function(b){if(SEL&&SEL.indexOf(bkW(b,'chapter',''))<0)return;var g=bkW(b,'group','');if(!(g in GI)){GI[g]=G.length;G.push({g:g,line:bkW(b,'groupLine',''),ord:bkW(b,'groupOrder',0),sets:[]})}G[GI[g]].sets.push(b)});G.sort(function(x,y){return (x.ord||0)-(y.ord||0)});/* booklet.groupOrder: a group can come before the others */
  return G.map(function(o){if(!o.g)return '<section class="qp-chg qp-bks"><h3 class="qp-h3">Booklet sets</h3><p class="qp-bks-l">One app to study first, then questions that all refer to it, with the booklet open beside them.</p><div class="qp-grid qp-pcs">'+o.sets.map(bkCard).join('')+'</div></section>';
   var chs=[],by={};o.sets.forEach(function(b){var c=bkW(b,'chapter','');if(!(c in by)){by[c]=[];chs.push(c)}by[c].push(b)});
   if(typeof CHI!=='undefined')chs.sort(function(a,b){var x=CHI[a],y=CHI[b];return (x?x.idx:1e3)-(y?y.idx:1e3)});
   return '<section class="qp-chg qp-bks"><h3 class="qp-h3">'+E(o.g)+'</h3>'+(o.line?'<p class="qp-bks-l">'+o.line+'</p>':'')+(chs.length>2&&chs.length===o.sets.length?'<div class="qp-grid qp-pcs">'+chs.map(function(c){return bkCard(by[c][0])}).join('')+'</div>':chs.map(function(c){var ci=typeof CHI!=='undefined'&&CHI[c];
    if(o.sets.length>40||SEL){/* many sets: one closed row per chapter */var t=tally([].concat.apply([],by[c].map(function(b){return b.items})));return '<details class="qp-bks-d"'+(c===chs[0]&&!SEL?' open':'')+'><summary><b>'+(ci?'Chapter '+E(ci.num)+', '+E(ci.short||ci.title):E(c))+'</b><span>'+plural(by[c].length,'set')+', '+t.d+' of '+t.n+' parts done</span>'+CV.r+'</summary><div class="qp-grid qp-pcs">'+by[c].map(bkCard).join('')+'</div></details>'}
    return (chs.length>1||ci?'<h4 class="qp-bks-ch">'+(ci?'Chapter '+E(ci.num)+', '+E(ci.short||ci.title):E(c))+'</h4>':'')+'<div class="qp-grid qp-pcs">'+by[c].map(bkCard).join('')+'</div>'}).join(''))+'</section>'}).join('')}
 /* mock finals on Practice home: one card per mock, its last score or that an attempt is running */
 function mkCard(m){var run=m.ph==='read'||m.ph==='q';
  return '<button type="button" class="qp-card qp-pc qp-bkc qp-mkc" data-omk="'+E(m.id)+'" aria-label="'+E(QBC.mockWord||'Mock final')+' '+E(m.title)+(run?', in progress':m.last?', last time '+m.last.sc+' of '+m.last.n:', not taken yet')+'">'+
   '<span class="qp-pc-hd"><span class="qp-pc-x"><span class="qp-chk">'+E(QBC.mockWord||'Mock final')+'</span><span class="qp-pc-t">'+E(m.title)+'</span></span></span>'+
   '<span class="qp-pc-s"><span class="qp-pc-v">'+(run?'<b>In progress</b>, the clock is running':m.last?'Last time <b>'+m.last.sc+'</b> of '+m.last.n:'Not taken yet')+'</span></span>'+
   '<span class="qp-pc-f"><span>'+(m.fresh&&!m.n?'Other questions each time':plural(m.n,'question'))+', '+(m.rmin?m.rmin+' plus ':'')+m.min+' minutes</span>'+CV.r+'</span></button>'}
 function mkHomeHTML(){return '<section class="qp-chg qp-bks qp-mks"><h3 class="qp-h3">'+E(QBC.mockWord?QBC.mockWord+'s':'Mock finals')+'</h3><p class="qp-bks-l">'+(QBC.mockLine||'The final as it runs on the day: the booklet alone first, then every question against the clock, marked only at the end.')+'</p><div class="qp-grid qp-pcs">'+MK.list().map(mkCard).join('')+'</div></section>'}
 function openMk(id){if(MK&&MK.has(id))show({p:'mk',s:id})}
 function openBk(sid,qid){var b=BKI[sid];if(!b)return;var last=(NAV.bk||{})[sid];qid=qid&&byId[qid]&&byId[qid].bk===sid?qid:last&&byId[last]&&byId[last].bk===sid?last:(b.items.filter(function(q){return !status(q)})[0]||b.items[0]).id;
  show({p:'bk',s:sid,id:qid})}
 function bkGo(id){var q=byId[id];if(!q||q.bk!==route.s)return;if(BKI[route.s]._sheet){route.id=id;NAV.bk=NAV.bk||{};NAV.bk[route.s]=id;saveNav();hist(route,true);bkUpd();var pa=view.querySelector('.qp-bk-q [data-bkp="'+id+'"]');if(pa){bkSheetTo(pa,!RM());try{pa.focus({preventScroll:true})}catch(e){}}return}var d=bkIds().indexOf(id)<bkIds().indexOf(route.id)?'prev':'next';route.id=id;NAV.bk=NAV.bk||{};NAV.bk[route.s]=id;saveNav();hist(route,true);bkQ(d)}
 function bkIds(){return BKI[route.s].items.map(function(q){return q.id})}
 function bkMove(dlt){var L=bkIds(),k=L.indexOf(route.id)+dlt;if(k>=0&&k<L.length)bkGo(L[k]);else if(k>=L.length)show({p:'home'},{back:true})}
 function bkStrip(){return bkIds().map(function(id,j){var q=byId[id],s=status(q),mk=(R[id]||{}).m,cur=id===route.id;
   return '<button type="button" class="qp-sq'+(s?' '+s:'')+(j&&q.part&&String(byId[bkIds()[j-1]].part||'').charAt(0)!==String(q.part).charAt(0)&&bkIds().some(function(x){return /^[a-z]\d/.test(byId[x].part||'')})?' gp':'')+(cur?' cur':'')+(mk?' mk':'')+'" data-ostep="'+E(id)+'"'+(cur?' aria-current="true"':'')+' aria-label="'+(q.part?'Part '+E(q.part):'Question '+(j+1))+', '+ST[s]+(mk?', marked':'')+'">'+(q.part?E(q.part):j+1)+'</button>'}).join('')}
 function bkProg(){var t=tally(BKI[route.s].items);return '<span class="qp-sq-n"><b>'+t.d+'</b> of '+t.n+' done</span>'}
 function bkNav(){if(BKI[route.s]._sheet)return '<div class="qp-bk-nav"><span></span><button type="button" class="btn" data-oup>Back to Practice</button></div>';var L=bkIds(),k=L.indexOf(route.id),last=k===L.length-1;
  return '<div class="qp-bk-nav"><button type="button" class="btn" data-oprev'+(k<=0?' disabled':'')+'>Previous</button><span class="qp-pos"><b>'+(k+1)+'</b> of '+L.length+'</span><button type="button" class="btn'+(status(byId[route.id])?' primary':'')+'" data-onext>'+(last?'Back to Practice':'Next')+'</button></div>'}
 function bkUpd(){var cq=view.querySelector('.qp-bk-q');if(cq){bkDeco(cq);setTimeout(function(){bkDeco(cq)},0)}var st=view.querySelector('.qp-bk .qp-strip');if(st){morphHTML(st,bkStrip()+(BKI[route.s]._sheet?bkProg():''));centerStrip()}var nv=view.querySelector('.qp-bk-nav');if(nv)morphHTML(nv,bkNav().replace(/^<div class="qp-bk-nav">|<\/div>$/g,''))}
 /* data-wl links in a question point into the booklet: line / lines (file may be its tail) and msg (request n) */
 function bkLink(v){var m=/^(line|lines|msg):([\s\S]*)$/.exec(String(v||'').trim());if(!m)return null;if(m[1]==='msg')return {msg:+m[2]};
  var mm=/^(?:(.+):)?(\d+(?:\s*-\s*\d+)?(?:\s*,\s*\d+(?:\s*-\s*\d+)?)*)$/.exec(m[2]);return mm?{file:mm[1]||null,spec:mm[2]}:null}
 var BKPIN=null;
 function bkOn(L){if(!BKW)return;if(L.msg)BKW.msg(L.msg,true);else BKW.mark(L.file,L.spec)}
 function bkOff(){if(!BKW)return;BKW.msg(0,false);if(BKPIN)bkOn(BKPIN);else BKW.unmark()}
 /* links are marked here (idempotent: also for the explanation shown after answering); behaviour is one delegated set of listeners per page */
 function bkDeco(col){col.querySelectorAll('[data-wl]').forEach(function(sp){if(sp._bkL)return;var L=bkLink(sp.getAttribute('data-wl'));if(!L)return;sp._bkL=L;sp.classList.add('wl-link','qp-bkl');sp.tabIndex=0;sp.setAttribute('role','button');
   sp.title=L.msg?'Show request '+L.msg+' in the sequence diagram':'Show '+(L.file?L.file.split('/').pop()+', ':'')+'line'+(/[-,]/.test(L.spec)?'s ':' ')+L.spec+' in the booklet'})}
 function bkBind(col){if(col._bkB)return;col._bkB=1;
  function sp0(e){var t=e.target.closest&&e.target.closest('[data-wl]');return t&&col.contains(t)&&t._bkL?t:null}
  function pin(sp,e){if(e)e.preventDefault();col.querySelectorAll('.qp-bkl.wl-lit').forEach(function(x){x.classList.remove('wl-lit')});BKPIN=sp._bkL;sp.classList.add('wl-lit');bkOn(BKPIN);
   if(route.p==='mk'&&MK){if(MK.pin()){var P0=BKPIN;setTimeout(function(){bkOn(P0)},80)}return}
   var d=view.querySelector('.qp-bk-b');if(d&&!d.open)d.open=true;var fig=view.querySelector('.qp-bk-fig');
   if(fig&&window.innerWidth<1100){var r=fig.getBoundingClientRect();if(r.top<0||r.top>window.innerHeight*0.6)fig.scrollIntoView({block:'start',behavior:RM()?'auto':'smooth'})}}
  col.addEventListener('mouseover',function(e){var sp=sp0(e);if(sp&&!(e.relatedTarget&&sp.contains(e.relatedTarget)))bkOn(sp._bkL)});
  col.addEventListener('mouseout',function(e){var sp=sp0(e);if(sp&&!(e.relatedTarget&&sp.contains(e.relatedTarget)))bkOff()});
  col.addEventListener('click',function(e){var sp=sp0(e);if(sp){e.stopPropagation();pin(sp,e)}});
  col.addEventListener('keydown',function(e){var sp=sp0(e);if(sp&&(e.key==='Enter'||e.key===' ')){e.stopPropagation();pin(sp,e)}})}
 /* sheet layout (booklet.layout 'sheet', or the shell's default, e.g. test-practice problem sets): every part on one ruled page,
    like the paper exam; the strip becomes in-page anchors that show each part's status and scroll to it */
 function bkSheetQ(){var col=view.querySelector('.qp-bk-q'),b=BKI[route.s];if(!col)return;
  col.innerHTML='<div class="qp-strip qp-bk-anch" role="group" aria-label="Parts on this page">'+bkStrip()+bkProg()+'</div>'+b.items.map(function(q,k){
   return '<article class="qp-qcard qp-sheet-p" tabindex="-1" data-bkp="'+E(q.id)+'" aria-label="'+(q.part?'Part '+E(q.part):'Question '+(k+1))+'">'+itemHTML(q)+'</article>'}).join('')+bkNav();
  b.items.forEach(function(q,k){var a=col.querySelector('[data-bkp="'+q.id+'"]'),mt=V2()&&a.querySelector('.qb-meta');if(mt)mt.insertAdjacentHTML('afterbegin','<span class="qp-qh"><b class="qp-qn">'+(q.part?'('+E(q.part)+')':'Q'+(k+1))+'</b><span class="qp-qk">'+E(KIND[q.kind]||q.kind||'')+'</span></span>');
   mount(a.querySelector('.qb-item'),q)});
  /* working in a part makes it the current one (strip, Next key, "where you left off") */
  col.addEventListener('focusin',function(e){var a=e.target.closest&&e.target.closest('[data-bkp]');if(a&&a.dataset.bkp!==route.id){route.id=a.dataset.bkp;NAV.bk=NAV.bk||{};NAV.bk[route.s]=route.id;saveNav();var st=view.querySelector('.qp-bk .qp-strip');if(st)morphHTML(st,bkStrip()+bkProg())}});
  BKPIN=null;bkBind(col);bkDeco(col);if(BKW)BKW.unmark();try{typeset(col)}catch(e){}
  if(route.id!==b.items[0].id){var pa=col.querySelector('[data-bkp="'+route.id+'"]');if(pa)setTimeout(function(){bkSheetTo(pa,false)},0)}}
 /* the tab of the part being read is the current one: a light scroll spy, nothing is saved by scrolling */
 var _spy=0;window.addEventListener('scroll',function(){if(_spy||route.p!=='bk'||!BKI[route.s]||!BKI[route.s]._sheet)return;_spy=requestAnimationFrame(function(){_spy=0;var st=view&&view.querySelector('.qp-bk-anch');if(!st)return;
  var y=st.getBoundingClientRect().bottom+60,cur=null;view.querySelectorAll('[data-bkp]').forEach(function(a){if(a.getBoundingClientRect().top<=y)cur=a.dataset.bkp});if(!cur)return;
  st.querySelectorAll('.qp-sq').forEach(function(b){var on=b.dataset.ostep===cur;if(on===b.classList.contains('cur'))return;b.classList.toggle('cur',on);if(on)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')})})},{passive:true});
 /* a part lands just below the sticky parts strip: the bar height is read now (it differs between views and phones), then the strip's own height */
 function bkSheetTo(pa,smooth){var h=topH();document.documentElement.style.setProperty('--top-h',h+'px');var st=view.querySelector('.qp-bk-anch');var off=h+(st?st.offsetHeight:0)+12;
  window.scrollTo({top:Math.max(0,window.scrollY+pa.getBoundingClientRect().top-off),behavior:smooth?'smooth':'auto'})}
 function bkQ(dir){if(BKI[route.s]._sheet){bkSheetQ();return}var q=byId[route.id],col=view.querySelector('.qp-bk-q');if(!col)return;var L=bkIds(),k=L.indexOf(q.id);
  col.innerHTML='<div class="qp-strip" role="group" aria-label="Questions in this set">'+bkStrip()+'</div>'+
   '<article class="qp-qcard" tabindex="-1" aria-label="'+(q.part?'Part '+E(q.part):'Booklet question '+(k+1))+'">'+itemHTML(q)+'</article>'+bkNav();
  var mt=V2()&&col.querySelector('.qp-qcard .qb-meta');if(mt)mt.insertAdjacentHTML('afterbegin','<span class="qp-qh"><b class="qp-qn">'+(q.part?'('+E(q.part)+')':'Q'+(k+1))+'</b><span class="qp-qk">'+E(KIND[q.kind]||q.kind||'')+'</span></span>');
  BKPIN=null;mount(col.querySelector('.qb-item'),q);bkBind(col);bkDeco(col);centerStrip();if(BKW)BKW.unmark();
  if(dir){var cd=col.querySelector('.qp-qcard');if(cd&&V2()&&!RM()){cd.classList.add(dir==='prev'?'qp-in-prev':'qp-in-next')}}
  if(dir==='next'||dir==='prev'){var c2=col.querySelector('.qp-qcard');if(c2)try{c2.focus({preventScroll:true})}catch(e){}}
  try{typeset(col)}catch(e){}}
 function drawBk(){var b=BKI[route.s];if(!byId[route.id]||byId[route.id].bk!==b.id)route.id=b.items[0].id;
  if(!view.querySelector('.qp-bk[data-set="'+b.id+'"]')){BKW=null;
   view.innerHTML='<div class="qp qp-bk" data-set="'+E(b.id)+'"><div class="qp-qtop"><button type="button" class="qp-back" data-oup>'+CV.l+'Practice</button></div>'+
    '<header class="qp-bk-h"><span class="qp-chk">'+E(bkW(b,'chip','Booklet set'))+'</span><h2 tabindex="-1">'+E(b.title)+'</h2>'+(b.intro?'<p class="qp-sub">'+b.intro+'</p>':'')+'</header>'+
    '<div class="qp-bk-g"><details class="qp-bk-b" open><summary>'+IC.chev+'<span>'+E(bkW(b,'label','The booklet'))+'</span><span class="qp-bk-hint">'+E(bkW(b,'hint','the app to refer to, kept open'))+'</span></summary><div class="qp-bk-fig"></div></details>'+
    '<section class="qp-bk-q" aria-label="Questions"></section></div></div>';
   var fig=view.querySelector('.qp-bk-fig');
   var bsys=bkW(b,'system','web-live');try{BKW=U1.K.use(bsys).booklet(fig,Object.assign({},b.booklet,{full:true,set:b.id}))}catch(e){fig.innerHTML='<p class="qp-empty">This booklet needs the '+E(bsys)+' system in course.json "systems".</p>'}
   b._sheet=bkW(b,'layout',(BKW&&BKW.layout)||'')==='sheet';view.querySelector('.qp-bk').classList.toggle('qp-bk-sheet',b._sheet)
   /* a drill has nothing to refer to: one wide column, its instructions folded above the work (2026-12-19) */
   if(b.booklet.group==='Drills'){view.querySelector('.qp-bk').classList.add('qp-bk-solo');view.querySelector('.qp-bk-b').open=false}}
  bkQ('')}
 function centerStrip(){var st=view.querySelector('.qp-strip'),c=st&&st.querySelector('.cur');if(!c)return;st.scrollLeft=Math.max(0,c.offsetLeft-(st.clientWidth-c.offsetWidth)/2)}
 function updQ(){if(route.p!=='q'||!view)return;var st=view.querySelector('.qp-strip');
  if(st){var x=st.scrollLeft;morphHTML(st,stripHTML());st.scrollLeft=x}morphHTML(navBar,navHTML())}
 function draw(){if(route.p==='mk'&&!(MK&&MK.has(route.s)))route={p:'home'};if(MK&&route.p!=='mk')MK.stop();if(route.p==='mk'){navBar.hidden=true;BKW=null;MK.draw(route.s);return}
  if(route.p==='q'&&!byId[route.id])route={p:'home'};if(route.p==='bk'&&!BKI[route.s])route={p:'home'};if(route.p==='bk'){navBar.hidden=true;drawBk();return}if(route.p==='sec'&&SECS.indexOf(route.s)<0)route={p:'home'};
  if(route.p==='q')drawQ();else if(route.p==='sec')drawSec();else drawHome();
  navBar.hidden=route.p!=='q';
  view.querySelectorAll('[data-f]').forEach(function(b){b.onclick=function(){filt=b.dataset.f;redraw('[data-f="'+filt+'"]')}});
  var ks=view.querySelector('[data-kind]');if(ks)ks.onchange=function(){kindF=ks.value;redraw('[data-kind]')};
  view.querySelectorAll('[data-chs]').forEach(function(b){b.onclick=function(){pickCh(b.dataset.chs);if(b.dataset.chs==='all')popOpen=false;redraw(popOpen?'[data-chs="'+b.dataset.chs+'"]':'.qp-scope-b');syncSide()}});
  var sb=view.querySelector('.qp-scope-b');if(sb)sb.onclick=function(){popOpen=!popOpen;redraw(popOpen?'.qp-chs .chip':'.qp-scope-b')};
  view.querySelectorAll('[data-tog]').forEach(function(b){b.onclick=function(){var id=b.dataset.tog,on=b.getAttribute('aria-expanded')!=='true';NAV.open=NAV.open||{};NAV.open[id]=on?1:0;saveNav();b.setAttribute('aria-expanded',String(on));b.nextElementSibling.hidden=!on}});
  animRings();try{typeset(view)}catch(e){}}
 function redraw(sel){var y=window.scrollY;SOFT=true;try{draw()}finally{SOFT=false}window.scrollTo(0,y);var el=sel&&view.querySelector(sel);if(el)el.focus({preventScroll:true})}

 /* browser / hardware back steps through practice pages when the History API is available; nothing depends on it */
 var hOn=true;
 function hist(r,rep){if(!hOn)return;try{var s={qbk:1,r:r};if(rep)history.replaceState(s,'');else history.pushState(s,'')}catch(e){hOn=false}}
 function show(r,o){if(!view)return;o=o||{};var was=!view.hidden,prev=route,dir=o.dir||(!was?'fade':o.back?'back':depth(r)>depth(prev)?'fwd':depth(r)<depth(prev)?'back':'fade');
  if(was)scrollMem[rkey(prev)]=window.scrollY;
  route=r;needChs();
  /* pages: a page belongs to one chapter or to all of them, and Back finds the same one */
  if(PG&&MULTI){if(r.p==='home'){if(r.c==null)r.c=isAll()?'':chs[0];else setChs(r.c?[r.c]:allIds())}else if(r.p==='sec'&&SEC2CH[r.s])setChs([SEC2CH[r.s].id]);
   if(prev&&(prev.p!==r.p||prev.s!==r.s||prev.c!==r.c)&&r.p!=='q'&&prev.p!=='q'){pgQ='';filt='all'}}
  if(PG&&r.p==='q'&&r.sc&&r.sc.t==='all'){}else if(r.p==='sec'&&SEC2CH[r.s])ensureCh(SEC2CH[r.s].id);else if(r.p==='q'&&r.sc&&r.sc.t!=='mix'&&byId[r.id])ensureCh(qch(byId[r.id]));
  if(typeof u1Leave==='function')u1Leave();
  if(r.p!=='home')popOpen=false;
  if(r.p==='sec'&&NAV.open&&SEC2CH[r.s]&&NAV.open[SEC2CH[r.s].id]===0){NAV.open[SEC2CH[r.s].id]=1;saveNav()}
  if(!was){document.documentElement.style.setProperty('--top-h',topH()+'px');view.hidden=false;setMode(true)}
  try{if(typeof setCrumb==='function')setCrumb('Practice')}catch(e){}
  draw();enter(dir);
  if(route.p==='q'){NAV.last=route.id;saveNav()}
  if(route.p==='bk'){NAV.bk=NAV.bk||{};NAV.bk[route.s]=route.id;saveNav()}
  if(o.hist!=='none')hist(route,o.hist==='replace');
  syncSide();
  window.scrollTo(0,o.back&&route.p!=='q'?(scrollMem[rkey(route)]||0):0);
  var f=null;if(o.back&&prev&&prev.p==='q')f=view.querySelector('.qp-qc[data-open="'+prev.id+'"]');
  if(!f)f=route.p==='q'?view.querySelector('.qp-qcard'):view.querySelector('h2');
  if(f&&o.focus!==false)try{f.focus({preventScroll:true})}catch(e){}}
 function syncSide(){try{drawSide();if(!sheet.hidden)drawSheet()}catch(e){}}
 function openQ(id,sc,o){var q=byId[id];if(!q)return;sc=sc||{t:'sec',s:q.sec};var seq=scopeIds(sc);
  if(seq.indexOf(id)<0){sc={t:'sec',s:q.sec};seq=scopeIds(sc)}
  filt=sc.f||'all';kindF=sc.k||'';
  show({p:'q',id:id,sc:sc,seq:seq},o)}
 function step(id){if(route.p==='bk'){bkGo(id);return}if(!byId[id]||route.p!=='q')return;var d=route.seq.indexOf(id)<route.seq.indexOf(route.id)?'prev':'next';show({p:'q',id:id,sc:route.sc,seq:route.seq},{hist:'replace',dir:d})}
 function goUp(){var u=upOf(route);if(u)show(u,{back:true})}
 function goNext(){if(route.p==='bk'){bkMove(1);return}if(route.p!=='q')return;var n=nextStep();if(n.id)step(n.id);else if(n.q){var sc={t:'sec',s:n.sec};show({p:'q',id:n.q,sc:sc,seq:scopeIds(sc),fresh:1},{hist:'replace',dir:'fwd'})}else goUp()}
 function goPrev(){if(route.p==='bk'){bkMove(-1);return}if(route.p!=='q')return;var k=route.seq.indexOf(route.id);if(k>0)step(route.seq[k-1])}
 function toLearn(si,gid){if(gid&&typeof IDX!=='undefined'&&IDX[gid]!=null){go(IDX[gid]);return}var k=i;if(si!=null&&S[i].s!==si){for(var j=0;j<S.length;j++)if(S[j].s===si){k=j;break}}go(k)}

 /* "Chapter 6: Route parameters" for a slide's gid (<chapter>:<slide id>), or '' when the course has no such slide */
 function slideName(gid){if(!gid||typeof IDX==='undefined'||IDX[gid]==null||typeof S==='undefined')return '';var s=S[IDX[gid]],c=typeof CHI!=='undefined'&&CHI[s.ch];
  var t=P(typeof title==='function'?title(s):(s.h||s.t||''));return (c?'Chapter '+c.num+': ':'')+DE(t)}
 function topH(){var t=document.querySelector('.top');return t?t.offsetHeight:0}
 function frac(ids){var n=0,ok=0,bad=0;ids.forEach(function(id){var s=status(byId[id]||{id:id});if(s)n++;if(s==='ok')ok++;if(isBad(s))bad++});
  return '<span class="t qp'+(n===ids.length?(bad?' half':' ok'):'')+'" title="'+n+' of '+ids.length+' book questions answered">'+n+'/'+ids.length+'</span>'}
 function badge(){var b=document.getElementById('qbN');if(b)b.textContent=tally(ALL).d+'/'+ALL.length}
 function refreshBank(){badge();if(!view)return;syncSide();if(view.hidden||route.p==='mk')return;if(route.p==='bk')bkUpd();else updQ();try{typeset(view)}catch(e){}}
 function setMode(on){document.body.classList.toggle('practice',on);var a=document.getElementById('qbBtn'),l=document.getElementById('learnBtn');if(a)a.setAttribute('aria-pressed',on);if(l)l.setAttribute('aria-pressed',!on)}
 function isOpen(){return !!view&&!view.hidden}
 /* the Practice tab: from Learn it returns to the practice page you were last on; pressed again it goes to practice home */
 /* the Practice tab: from Learn it returns to the practice page you were last on; pressed again it goes to practice home.
    The chapter you are reading leads: with one chapter chosen and a different chapter open in Learn, Practice opens that
    chapter's home instead (a set of chapters, or All, is the student's own choice and stays). */
 function routeCh(r){r=r||route;if(r.p==='sec')return SEC2CH[r.s]||null;if(r.p==='q'&&byId[r.id]&&!(r.sc&&r.sc.t==='mix'))return CHB[qch(byId[r.id])]||null;return null}
 function openBank(){if(!view)return;if(isOpen()){filt='all';kindF='';pgQ='';show(PG?{p:'home',c:''}:{p:'home'});return}
  var lc=curLearnCh();
  if(MULTI&&lc){if(!chs){setChs([lc]);show({p:'home'});return}
   var rc=routeCh();
   if(chs.length===1&&chs[0]!==lc&&(!rc||rc.id!==lc)&&!(route.p==='q'&&route.sc&&route.sc.t==='mix')){setChs([lc]);filt='all';kindF='';show({p:'home'});return}}
  show(route)}
 function closeBank(silent,noHist){if(!isOpen())return;if(MK)MK.stop();scrollMem[rkey(route)]=window.scrollY;view.hidden=true;navBar.hidden=true;setMode(false);if(!noHist)hist({p:'learn'});
  var h2=document.querySelector('#sheet .sheet-h h2');if(h2)h2.textContent='Lesson contents';
  if(silent===true)return;try{render()}catch(e){}window.scrollTo(0,0);if(!noHist){var b=document.getElementById('learnBtn');if(b)b.focus()}}
 function openItem(id){if(!byId[id])return;if(window.innerWidth<900){var c=document.getElementById('tClose'),tu=document.getElementById('tutor');if(c&&tu&&!tu.hidden)c.click()}openQ(id)}

 /* ---------- the rail and the phone contents sheet, while in Practice ---------- */
 function curSec(){return route.p==='sec'?route.s:route.p==='q'&&byId[route.id]?byId[route.id].sec:-1}
 function ring(t){return t.d===t.n?'<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="8" fill="var(--accent-soft)"/><path d="M5.5 9.2l2.3 2.3 4.7-4.8" fill="none" stroke="var(--accent)" stroke-width="1.8"/></svg>':
   '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="7.5" fill="none" stroke="var(--line)" stroke-width="2"/>'+(t.d?'<circle cx="9" cy="9" r="7.5" fill="none" stroke="var(--accent)" stroke-width="2" stroke-dasharray="'+(47.1*t.d/t.n).toFixed(1)+' 47.1" transform="rotate(-90 9 9)"/>':'')+'</svg>'}
 var SRCSH={past:'Past',practice:'Practice',new:'Gen'};
 function qRow(q,withSec){var s=status(q);return '<button type="button" class="item qr-q" data-open="'+E(q.id)+'" aria-current="'+(route.p==='q'&&route.id===q.id)+'"><i class="qr-d '+s+'" role="img" aria-label="'+ST[s]+'"></i><span class="qr-id" aria-label="'+E(label(q))+'">'+qnum(q)+'</span>'+(q.exam?'<span class="qr-src qr-pf" title="'+E(q.exam)+'">Final</span>':q.from?'<span class="qr-src" title="'+E(itemWord(q))+'">'+E(SRCSH[q.from]||itemWord(q))+'</span>':'')+'<span class="qr-t">'+E(first(q,70))+'</span></button>'}
 function srcChips(){var c={},o=[],w={};POOL().forEach(function(q){if(q.exam){if(!('exam' in c)){c.exam=0;o.unshift('exam');w.exam='Past finals'}c.exam++}if(!q.from)return;if(!(q.from in c)){c[q.from]=0;o.push(q.from);w[q.from]=itemWord(q)}c[q.from]++});if(o.length<2)return '';
  return '<div class="qr-chips" role="group" aria-label="Question source"><button type="button" class="qr-chip" data-sf="" aria-pressed="'+(!srcF)+'">All</button>'+o.map(function(f){return '<button type="button" class="qr-chip qp-src-'+E(f)+'" data-sf="'+E(f)+'" aria-pressed="'+(srcF===f)+'">'+E(w[f])+'<span class="n">'+c[f]+'</span></button>'}).join('')+'</div>'}
 function secRow(si,cs){var list=secList(si),t=tally(list);
  return '<div class="sec'+(si===cs?' cur':'')+'"><button type="button" class="sec-h" data-osec="'+si+'" aria-current="'+(route.p==='sec'&&route.s===si)+'" title="'+t.d+' of '+t.n+' questions done">'+ring(t)+'<span>'+E(secName(si))+'</span>'+(t.bad?'<span class="cdots" aria-hidden="true"><i class="no"></i></span>':'')+'<span class="c">'+t.d+'/'+t.n+'</span></button>'+
   (si===cs?list.filter(function(q){return !srcF||(srcF==='exam'?!!q.exam:q.from===srcF)}).map(function(q){return qRow(q)}).join(''):'')+'</div>'}
 /* a chapter's progress mark: the engine's rounded square (chapters) when it is there, else a ring */
 function chMark(t,sz,lab,on){return typeof chIcon==='function'?chIcon(t.d,t.n,sz,lab,on):ring(t)}
 /* which chapters are open in the outline: the one the page belongs to, or on Practice home the chosen ones */
 function openChs(){var rc=routeCh();return rc?[rc.id]:(chs||allIds()).slice()}
 /* chapter > section > questions; a chapter row opens that chapter's Practice home */
 function outlineHTML(isSheet){var cs=curSec(),pool=POOL(),ta=tally(pool),id='qfind'+(isSheet?'2':''),qy=qQuery.trim().toLowerCase(),h='';
  h+='<label class="lbl sr" for="'+id+'">Find a question</label><div class="search"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5L14 14"/></svg><input id="'+id+'" placeholder="Find a question" enterkeyhint="search" autocomplete="off" value="'+E(qQuery)+'"></div>';
  h=(typeof upHTML==='function'?upHTML():'')+'<div class="u1-chhead"><b>Practice</b><span>'+E(MULTI?(isAll()?'All chapters':chLabel(chs)):QB_INFO.chapter)+', '+ta.d+' of '+ta.n+' done</span></div>'+h;
  if(qy){var tk=qy.split(/\s+/),hits=ALL.filter(function(q){var t=(label(q)+' '+q.id+' '+P(q.prompt)+' '+(q.orig||'')+' '+KIND[q.kind]+' '+secFull(q.sec)).toLowerCase();return tk.every(function(w){return t.indexOf(w)>=0})});
   h+=hits.length?'<div class="sec cur">'+hits.map(function(q){return qRow(q)}).join('')+'</div>':'<p class="empty">No question matches. Try one word from the question.</p>'}
  else if(!MULTI){
   h+='<div class="sec'+(route.p==='home'?' cur':'')+'"><button type="button" class="sec-h qr-home" data-ohome aria-current="'+(route.p==='home')+'">'+CV.grid+'<span>All sections</span><span class="c">'+ta.d+'/'+ta.n+'</span></button></div>';
   SECS.forEach(function(si){h+=secRow(si,cs)})}
  else{var oc=openChs(),rc=routeCh();
   h+='<div class="sec'+(route.p==='home'?' cur':'')+'"><button type="button" class="sec-h qr-home" data-ohome aria-current="'+(route.p==='home')+'">'+CV.grid+'<span>Practice home</span></button></div>';
   CHS.forEach(function(c){if(!c.qsecs.length)return;var t=tally(c.all),open=oc.indexOf(c.id)>=0,cur=rc?rc===c:open;
    h+='<div class="u1-ch qr-ch'+(cur?' cur':'')+'"><button type="button" class="u1-ch-h" data-och="'+c.id+'" aria-expanded="'+open+'" title="Chapter '+c.num+': '+E(c.title)+', '+t.d+' of '+t.n+' questions done">'+
     '<span class="u1-chn">'+c.num+'</span><span class="u1-cht">'+E(c.title)+'</span>'+(t.bad?'<span class="cdots" aria-hidden="true"><i class="no"></i></span>':'')+'<span class="c">'+t.d+'/'+t.n+'</span></button>'+
     (open?'<div class="u1-secs">'+c.qsecs.map(function(si){return secRow(si,cs)}).join('')+'</div>':'')+'</div>'})}
  h+='<button type="button" class="item qr-learn" data-olearn="">'+CV.book+'<span>Back to the lesson</span></button>';
  return h}
 /* collapsed rail: home, one square per chapter, a hairline, then the open chapter's section rings (numbered within the chapter) */
 function railHTML(){var cs=curSec(),pool=POOL(),ta=tally(pool),C=2*Math.PI*12,h='',rc=routeCh(),lc=curLearnCh();
  var shown=MULTI?(rc||CHB[chs&&chs.indexOf(lc)>=0?lc:(chs||allIds())[0]]):CHS[0];
  h+='<button type="button" class="r-sec qr-rh'+(route.p==='home'?' cur':'')+'" data-ohome data-name="'+(MULTI?'Practice home':'All sections')+'" aria-label="'+(MULTI?'Practice home':'All sections')+', '+ta.d+' of '+ta.n+' questions done">'+CV.grid+'</button>';
  h+='<i class="u1-r-sep" aria-hidden="true"></i>';
  shown.qsecs.forEach(function(si){var list=secList(si),t=tally(list),st=t.bad?' bad':t.d===t.n?' good':'',num=shown.secs.indexOf(si)+1;
   h+='<button type="button" class="r-sec'+(si===cs?' cur':'')+st+'" data-osec="'+si+'" data-name="'+E(secName(si))+', '+t.d+' of '+t.n+' done" aria-label="'+E(secName(si))+', '+t.d+' of '+t.n+' questions done"><svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="12" fill="none" stroke="var(--track)" stroke-width="2.5"/>'+(t.d?'<circle cx="15" cy="15" r="12" fill="none" stroke="'+(si===cs?'var(--accent)':'var(--muted)')+'" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="'+(C*t.d/t.n).toFixed(1)+' '+C.toFixed(1)+'" transform="rotate(-90 15 15)"/>':'')+'<text x="15" y="19.5" text-anchor="middle">'+num+'</text></svg>'+(st?'<i class="r-dot" aria-hidden="true"></i>':'')+'</button>';
   if(si===cs)h+='<div class="r-pos" aria-hidden="true">'+list.map(function(q){var s=status(q);return '<i class="q '+(route.p==='q'&&route.id===q.id?'c ':'')+s+'"></i>'}).join('')+'</div>'});
  h+='<div class="r-foot"><span class="r-n" title="'+ta.d+' of '+ta.n+' questions done">'+ta.d+'<small>/'+ta.n+'</small></span><button type="button" class="r-mk qr-rl" data-olearn="" title="Back to the lesson" aria-label="Back to the lesson">'+CV.book+'</button></div>';
  return h}
 function bindSide(host,isSheet){var inp=host.querySelector('.search input');
  if(inp){inp.addEventListener('input',function(){qQuery=inp.value;var pos=inp.selectionStart;host.innerHTML=outlineHTML(isSheet);bindSide(host,isSheet);var n=host.querySelector('.search input');n.focus();try{n.setSelectionRange(pos,pos)}catch(e){}});
   inp.addEventListener('keydown',function(e){if(e.key!=='Enter')return;e.preventDefault();var hit=qQuery.trim()?host.querySelector('.qr-q'):null;if(hit)hit.click()})}
  var tip=document.getElementById('railTip');if(tip)host.querySelectorAll('.r-sec').forEach(function(b){function showT(){var r=b.getBoundingClientRect();tip.textContent=b.dataset.name;tip.hidden=false;tip.style.top=(r.top+r.height/2)+'px';tip.style.left=(r.right+8)+'px'}function hideT(){tip.hidden=true}
   b.addEventListener('pointerenter',showT);b.addEventListener('focus',showT);b.addEventListener('pointerleave',hideT);b.addEventListener('blur',hideT);b.addEventListener('click',hideT)})}
 function sideHook(host,rail){if(!isOpen())return false;host.innerHTML=rail?railHTML():outlineHTML(false);bindSide(host,false);var c=rail?null:host.querySelector('.qr-q[aria-current="true"]');if(c&&c.scrollIntoView&&document.activeElement.tagName!=='INPUT')c.scrollIntoView({block:'nearest'});return true}
 function sheetHook(host){var h2=document.querySelector('#sheet .sheet-h h2');if(!isOpen()){if(h2)h2.textContent='Lesson contents';return false}
  if(h2)h2.textContent='Practice';host.innerHTML=outlineHTML(true);bindSide(host,true);return true}

 function init(){
  Object.keys(ACTSEC).forEach(function(si){var c=CHI[ACTSEC[si]];if(c&&c.secNames.length===SECLOC[si])c.secNames.push(ACTNAME)});
  var sw=document.getElementById('modeSw'),b=document.getElementById('qbBtn'),tb=document.getElementById('tutorBtn');
  if(!b){if(!tb)return;b=document.createElement('button');b.className='pill qb-btn';b.id='qbBtn';b.type='button';b.textContent='Practice';tb.parentNode.insertBefore(b,tb)}
  if(sw)sw.hidden=false;b.onclick=function(){openBank()};var lb=document.getElementById('learnBtn');if(lb)lb.onclick=function(){closeBank()};
  if(PG)document.documentElement.classList.add('qb-pages');
  view=document.createElement('section');view.className='qbv';view.hidden=true;view.setAttribute('aria-label','Practice: the book\'s questions');
  var lay=document.querySelector('.layout');(lay||document.body).appendChild(view);
  navBar=document.createElement('div');navBar.className='nav qp-nav';navBar.hidden=true;document.body.appendChild(navBar);badge();

  /* one click handler for every practice link, wherever it sits: the pages, the rail, the phone sheet, a lesson slide */
  document.addEventListener('click',function(e){if(popOpen&&!(e.target.closest&&e.target.closest('.qp-scope'))){popOpen=false;var pp=document.getElementById('qpPop'),pb=view.querySelector('.qp-scope-b');if(pp)pp.hidden=true;if(pb)pb.setAttribute('aria-expanded','false')}
   var hm=e.target.closest&&e.target.closest('[data-home]');if(hm&&isOpen()&&!hm.closest('#side .u1-r-home')&&typeof openCourse==='function'){if(hm.closest('#sheet')){try{closeSheet()}catch(x){}}openCourse();return}
   var t=e.target.closest&&e.target.closest('[data-open],[data-osec],[data-tsec],[data-sf],[data-ohome],[data-olearn],[data-oup],[data-ostep],[data-oprev],[data-onext],[data-oclear],[data-och],[data-omix],[data-mx],[data-mxc],[data-mxs],[data-mxn],[data-obk],[data-omk],[data-otag]');
   if(!t||t.disabled)return;var d=t.dataset;
   if(t.closest('#sheet')){try{closeSheet()}catch(x){}}
   if('open' in d){var sc=null,la=t.closest('.qb-launch');
    if(la)sc={t:'key',s:+la.dataset.ks};
    else if(isOpen()&&view.contains(t)&&!d.cont){
     if(route.p==='sec')sc={t:'sec',s:route.s,f:filt,k:kindF};
     else if(route.p==='home'&&(filtered()||(PG&&pgOn())))sc={t:'all',f:filt,k:kindF};
     if(PG&&sc&&pgQ.trim())sc.x=pgQ.trim();
     else if(route.p==='q'&&route.seq.indexOf(d.open)>=0){step(d.open);return}}
    qQuery='';openQ(d.open,sc)}
   else if('sf' in d){srcF=d.sf;if(V2())redraw();else draw();syncSide()}
   else if('tsec' in d){var tsi=+d.tsec;if(V2())toggleSec(tsi);else{OPENSEC=OPENSEC===tsi?-1:tsi;redraw('[data-tsec="'+tsi+'"]')}}
   else if('otag' in d){var tx=tagIndex()[d.otag],tids=tx?tx.ids.filter(function(x){return byId[x]}):[];if(!tids.length)tids=Object.keys(R).filter(function(id){return byId[id]&&R[id].mh&&R[id].mh[d.otag]});if(tids.length){var t0=tids.filter(function(x){return status(byId[x])!=='ok'})[0]||tids[0];if(byId[t0].bk){openBk(byId[t0].bk,t0);return}filt='all';kindF='';show({p:'q',id:t0,sc:{t:'tag',tag:d.otag},seq:tids})}}
   else if('osec' in d){if(SECS.indexOf(+d.osec)>=0)show({p:'sec',s:+d.osec})}
   else if('ohome' in d)show({p:'home'},{back:isOpen()&&route.p!=='home'});
   else if('olearn' in d)toLearn(d.olearn===''?null:+d.olearn,d.gid);
   else if('oup' in d)goUp();
   else if('ostep' in d)step(d.ostep);
   else if('oprev' in d)goPrev();
   else if('onext' in d)goNext();
   else if('oclear' in d){filt='all';kindF='';redraw('h2')}
   else if('och' in d){if(d.och==='all'&&MULTI){setChs(allIds());filt='all';kindF='';OPENSEC=-1;show({p:'home'},{dir:'fade'})}else if(CHB[d.och]){setChs([d.och]);filt='all';kindF='';show({p:'home'})}}
   else if('obk' in d)openBk(d.obk);
   else if('omk' in d)openMk(d.omk);
   else if('omix' in d)openMix(d.omix==='new');
   else if('mx' in d){if(d.mx==='pf'){var hv=mxOpt().has;NAV.mixo={chs:hv,src:'exam',n:'all'};saveNav();mxStart(true)}else if(d.mx==='due')openDue();else mxStart(d.mx==='new')}
   else if('mxc' in d||'mxs' in d||'mxn' in d){var mk='mxc' in d?'c':'mxs' in d?'s':'n',mv=d[mk==='c'?'mxc':mk==='s'?'mxs':'mxn'];mxSet(mk,mv);redraw('[data-mx'+mk+'="'+mv+'"]')}});

  /* on a question page the top-bar tutor button opens the tutor on that question, not on the hidden slide */
  document.addEventListener('click',function(e){var tb=e.target.closest&&e.target.closest('#tutorBtn');if(!tb||!isOpen()||route.p!=='q')return;var tu=document.getElementById('tutor');if(!tu||!tu.hidden)return;var a=view.querySelector('.qp-qcard .qb-ask');if(!a||typeof window.__tutorAsk!=='function')return;e.stopImmediatePropagation();e.preventDefault();a.click()},true);

  window.addEventListener('popstate',function(e){var s=e.state;
   if(s&&s.qbk&&s.r&&s.r.p!=='learn'){var r=s.r;if(r.p==='q'){filt=(r.sc&&r.sc.f)||'all';kindF=(r.sc&&r.sc.k)||''}show(r,{hist:'none',back:true})}
   else if(isOpen())closeBank(false,true)});

  /* keys: arrows move between questions, N jumps to the next one not tried, G toggles I guessed, 1 to 8 pick an option, Esc goes up one level */
  document.addEventListener('keydown',function(e){if(!isOpen())return;var tg=e.target.tagName;if(tg==='INPUT'||tg==='TEXTAREA'||tg==='SELECT')return;if(e.key==='\\')return;
   var tu=document.getElementById('tutor'),over=(tu&&!tu.hidden)||!sheet.hidden;
   if(route.p==='mk'){if(e.key==='Escape'&&!over){e.stopPropagation();if(!MK.esc())goUp()}return}
   if(e.key==='Escape'){if(over)return;e.stopPropagation();if(popOpen){popOpen=false;redraw('.qp-scope-b');return}if(PG&&MULTI&&route.p==='home'&&!isAll()){show({p:'home',c:''},{back:true});return}if(route.p==='home')closeBank();else goUp();return}
   if(V2()&&!over&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&route.p!=='q'&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){var want=e.key==='ArrowRight'?/^\s*Next\b/:/^\s*Previous\b/;
     var nb=[].filter.call(document.querySelectorAll('button'),function(x){return x.offsetParent&&!x.disabled&&want.test(x.textContent)&&!x.closest('.nav')});
     if(nb.length){e.stopPropagation();e.preventDefault();nb[nb.length-1].click();return}}
   e.stopPropagation();if(over||e.metaKey||e.ctrlKey||e.altKey||(route.p!=='q'&&route.p!=='bk'))return;
   if(e.key==='ArrowRight'){e.preventDefault();goNext()}
   else if(e.key==='ArrowLeft'){e.preventDefault();goPrev()}
   else if(route.p==='bk'&&(e.key==='n'||e.key==='N')){var bl=BKI[route.s].items,bk=bl.map(function(x){return x.id}).indexOf(route.id),bn=null;for(var bj=1;bj<=bl.length&&!bn;bj++){var bq=bl[(bk+bj)%bl.length];if(!status(bq))bn=bq}if(bn)bkGo(bn.id)}
   else if(e.key==='n'||e.key==='N'){var n=nextUntried(route.id);if(n)openQ(n.id,route.seq.indexOf(n.id)>=0?route.sc:null,{hist:'replace'})}
   else if(GM&&(e.key==='g'||e.key==='G')){var gk=view.querySelector('.qb-guess');if(gk){e.preventDefault();gk.click()}}
   else if(SURE&&/^[su]$/i.test(e.key)&&view.querySelector('.qb-conf')){var cb=view.querySelector('.qb-conf [data-c="'+e.key.toLowerCase()+'"]');if(cb&&!cb.disabled){e.preventDefault();cb.click()}}
   else if(THINK&&/^o$/i.test(e.key)&&view.querySelector('.qb-hold')){e.preventDefault();view.querySelector('.qb-hold button').click()}
   else if(tf1(byId[route.id])&&/^[tf]$/i.test(e.key)){var ot=view.querySelectorAll('.qb-work .opt')[/t/i.test(e.key)?0:1];if(ot&&!ot.disabled){e.preventDefault();ot.click()}}
   else if(SURE&&/^[a-f]$/i.test(e.key)&&/^(mcq|multi)$/.test(byId[route.id].kind)){var oa=view.querySelector('.qb-hold')?null:view.querySelectorAll('.qb-work .opt')[e.key.toLowerCase().charCodeAt(0)-97];if(oa&&!oa.disabled){e.preventDefault();oa.click()}}
   else if(/^[1-8]$/.test(e.key)&&(V2()?/^(mcq|multi)$/:/^mcq$/).test(byId[route.id].kind)){var ob=view.querySelectorAll('.qb-work .opt')[+e.key-1];if(ob&&!ob.disabled)ob.click()}
   /* Enter checks the answer, or once it is answered moves on; a focused button or link keeps its own Enter */
   else if(e.key==='Enter'&&V2()){var ae=document.activeElement,tn=ae&&ae.tagName;if((tn==='BUTTON'&&!ae.disabled)||tn==='A'||tn==='SUMMARY')return;
    var ck=view.querySelector('.qp-qcard .qb-check');if(route.p==='bk'&&status(byId[route.id])&&!(ck&&ck.offsetParent)){e.preventDefault();bkMove(1);return}if(!status(byId[route.id])){if(ck&&!ck.disabled&&ck.offsetParent){e.preventDefault();ck.click()}}else{e.preventDefault();goNext()}}},true);

  /* phone: swipe sideways on a question page, unless the touch starts on an answer control or something that scrolls */
  var x0=null,y0=0,t0=0;
  view.addEventListener('touchstart',function(e){if(route.p!=='q'||e.touches.length!==1||e.target.closest('input,textarea,select,svg,button,summary,.opts,.ctl,.qb-ord,.qb-plist,.qb-seg,.qb-tf,.qp-strip,pre,table'))return x0=null;var t=e.touches[0];x0=t.clientX;y0=t.clientY;t0=Date.now()},{passive:true});
  view.addEventListener('touchend',function(e){if(x0===null)return;var t=e.changedTouches[0],dx=t.clientX-x0,dy=t.clientY-y0;x0=null;if(route.p==='q'&&Date.now()-t0<600&&Math.abs(dx)>70&&Math.abs(dy)<45){if(dx<0)goNext();else goPrev()}},{passive:true});

  if(typeof WIDGET_NOTE!=='undefined')Object.keys(practiceSecs).forEach(function(si){var ks=keyOf[si]&&keyOf[si].length?keyOf[si]:secList(+si);if(!ks.length)return;WIDGET_NOTE['qs'+si]='This slide lists '+(keyOf[si]&&keyOf[si].length?'the key':'the')+' '+(QBC.word?String(QBC.word).toLowerCase()+' ':'book ')+'practice questions on this section as cards. Tapping a card opens that question on its own page in Practice, where the student answers it. '+ks.map(function(q){return itemWord(q)+' '+label(q)+': '+P(q.prompt)+' ANSWER (private): '+P(q.why)}).join(' | ')})}
 /* course.json qb.freshMock {mcq:{chapter:count}, blanks, marks, minutes}: a mock whose paper is drawn anew each time. The multiple
    choice comes from the Practice questions (none repeats until a chapter has no unused one), the written tables from the net-practice
    drills, with new numbers. pick(seen) draws a paper {q:[ids], g:[[generator, seed]]}, make(paper) builds its questions. */
 function freshSet(F){var DR=[],np=function(){return U1.K.use('net-practice')};
  BKS.forEach(function(b){b.items.forEach(function(q){if(q.kind==='np-drill'&&q.a&&q.a.gen)DR.push({g:q.a.gen,c:bkW(b,'chapter','')})})});
  function ri(n){return Math.floor(Math.random()*n)}function sh(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=ri(i+1),t=a[i];a[i]=a[j];a[j]=t}return a}
  function topic(c){var m=/^\d+/.exec(CHB[c]?String(CHB[c].num):'');return 'Chapter '+(m?m[0]:c)}
  function nb(g,sd){return np().engine.blanks(np().drill(g,sd).a).length}
  return {id:'mock-fresh',mock:true,title:'New paper every time',intro:'The same format as the mock finals, with other questions and new numbers each time.',n:0,items:[],
   booklet:{system:'net-practice',exam:{minutes:F.minutes||120,fresh:true,note:'Drawn from the Practice questions and the drills. A question does not come back until you have met the others of its chapter. The real format of the final is not known.'}},
   pick:function(seen){var ids=[];seen=seen||[];
    Object.keys(F.mcq).forEach(function(c){var L=ALL.filter(function(q){return qch(q)===c&&(q.kind||'mcq')==='mcq'&&typeof q.a==='number'&&q.o&&q.o.length===4&&!q.act}),un=sh(L.filter(function(q){return seen.indexOf(q.id)<0})),old=sh(L.filter(function(q){return seen.indexOf(q.id)>=0}));
     ids=ids.concat(un.concat(old).slice(0,F.mcq[c]).map(function(q){return q.id}))});
    var best=null,C=[];DR.forEach(function(d){for(var k=0;k<2;k++){var sd=1+ri(1e6);try{C.push({g:d.g,c:d.c,s:sd,n:nb(d.g,sd)})}catch(e){}}});
    for(var t=0;t<3000&&!best;t++){var n=0,u={},ch={},P=[];sh(C).some(function(x){if(u[x.g]||(ch[x.c]||0)>1||n+x.n>F.blanks)return false;u[x.g]=1;ch[x.c]=(ch[x.c]||0)+1;n+=x.n;P.push(x);return n===F.blanks});
     if(n===F.blanks&&P.length>=4&&Object.keys(ch).length>=4)best=P}
    return {q:sh(ids),g:(best||[]).map(function(x){return [x.g,x.s]})}},
   make:function(p){var L=[];p.q.forEach(function(id){var q=byId[id];if(!q)return;var no={};Object.keys(q.miss||{}).forEach(function(k){if(+k!==q.a&&q.miss[k]&&q.miss[k].why)no[k]=q.miss[k].why});
     L.push({id:'F-'+id,kind:'mcq',mk:F.marks||1,topic:topic(qch(q)),prompt:q.prompt,fig:q.fig,o:q.o,a:q.a,why:q.why,whyNot:no,slideId:q.slideId})});
    p.g.forEach(function(x){var d;try{d=np().drill(x[0],x[1])}catch(e){return}var c=DR.filter(function(y){return y.g===x[0]})[0];
     L.push({id:'F-'+x[0]+'-'+x[1],kind:'np-grid',topic:topic(c&&c.c),prompt:d.prompt,fig:d.fig,a:d.a,steps:d.steps,why:d.why})});return L}}}
 /* made here, not in init(), so the course home can list the mocks on its first render */
 if(MKS.length&&QBC.freshMock)MKS.push(freshSet(QBC.freshMock));
 if(MKS.length)MK=MOCKX({sets:MKS,view:function(){return view},E:E,IC:IC,CV:CV,store:ST0,key:LESSON.key,typeset:function(el){try{typeset(el)}catch(e){}},
   booklet:function(fig,opts){try{BKW=U1.K.use('web-live').booklet(fig,Object.assign({},opts,{full:true}))}catch(e){BKW=null;fig.innerHTML='<p class="qp-empty">This booklet needs the web-live system in course.json "systems".</p>'}BKPIN=null;return BKW},
   links:function(col){bkBind(col);bkDeco(col)},fig:function(h,q){figOf(h,q)},slide:slideName});
 setTimeout(init,0);window.__qbItems=QB;
 return {open:openBank,close:closeBank,
  /* renderKind draws any Practice kind into a host outside Practice (engine.js: slide quick checks with s.kind); codeEd is the IDE editor */
  repeats:function(n){return repeats(n)},renderKind:function(w,q,r,done){(KINDS[q.kind]||KINDS.mcq)(w,q,r,done)},figOf:figOf,codeEd:codeEd,openItem:openItem,items:QB,frac:frac,isOpen:isOpen,side:sideHook,sheet:sheetHook,numOf:numOf,
  /* home(['ch4']) opens Practice home on those chapters (no list: every chapter); mixed() opens the current mix or a new one */
  home:function(ids){if(ids!==undefined)setChs(ids&&ids.length?ids:allIds());filt='all';kindF='';show({p:'home'})},section:function(si){if(SECS.indexOf(+si)>=0)show({p:'sec',s:+si})},
  mixed:function(fresh){openMix(!!fresh)},booklets:function(){return BKS.map(function(b){var t=tally(b.items);return {id:b.id,title:b.title,n:t.n,d:t.d,bad:t.bad,unit:bkW(b,'unit','')}})},booklet:function(id){openBk(id)},
  /* mock finals: mocks() lists them for the course home, mock(id) opens one, mockTimes(readS, questionS) shortens the clocks for tests */
  mocks:function(){return MK?MK.list():[]},mock:function(id){openMk(id)},mockTimes:function(r,q){if(MK)MK.times(r,q)},chapters:function(){return {ids:(chs||[]).slice(),all:isAll()}},route:function(){return route}};
})();
if(QBK)window.QBK=QBK;
