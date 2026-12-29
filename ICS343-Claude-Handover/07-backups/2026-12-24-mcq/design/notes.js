/* ===================== NOTES (design/notes.js): his own notes, the tutor check, the Notebook tab, Test me, Last look =====================
   Plan: design/notes/PROPOSAL-notes.md (phase 1). Rules from Asim that this file keeps:
   - Notes are his words only. The AI never writes, drafts or summarises a note. The check returns only flags whose quote is an
     exact piece of his note (anything else is dropped here) plus a short reason, shown in a separate grey "Tutor check" box.
     "Correct my wording" runs only when he taps it, shows a diff, and changes nothing until he taps Accept.
   - He never has to remember where a note is: every note is filed by the machine (chapter, section, slide id), the screen
     shows titles only, never slide numbers or ids.
   - Test me runs only when he starts it (pick chapters each time, or formulas only). No schedules, no due counters, no streaks.
   Store: u1:<course>:<ch>:notes = {v:1, items:{<id>:Note}, summary:null}, through the engine's DB adapter, no cap. Every note
   carries u (updated) and deletions are tombstones {id, at, del, u}, so a later sync can merge per note.
   Old tutor-saved lines live read-only in u1:<course>:notes-old (engine/migrate.js moves them there).
   Removable: the build packs this file and design/notes.css; nothing else depends on them. TAB=false keeps the slide's Notes
   button and margin but drops the Notebook tab (the notebook still opens from the margin's "Open my notebook").
   Hooks it adds by wrapping engine functions (all in this file): render (Notes button on the slide, margin follows the slide),
   go and u1Leave (leaving the notebook), drawSide / drawSheet (notebook outline), hashFor / routeTo (#notebook... routes),
   setCrumb. Routes: #notebook #notebook-ch4 #notebook-formulas #notebook-mistakes #notebook-old #test-ch4[-ch6] #test-formulas-ch4
   #lastlook-ch4[-ch6].
   Phase 2 (2026-12-13): the check prompt and guard measured with tests/notes_check; related notes (section "related notes"):
   a row on related slides, a box after a wrong Practice answer (a watcher, qbank.js unchanged), his notes in the course search
   (wraps outline) with "Find my notes by meaning" on request, and rel.reply for the tutor's "From your notebook". */
var NOTEBK=(function(){
var TAB=true;
var CK=COURSE.key,OLDK=CK+':notes-old',BOX={},$n=function(id){return document.getElementById(id)};
var KINDS={idea:'Idea',formula:'Formula',mistake:'Mistake I made'};
var STL={right:'Checked',fix:'Fix one thing',kept:'Kept by you',outside:'Not in the slides',unclear:'Check unclear',none:'Not checked'};
var TESTABLE={right:1,kept:1,outside:1};
var FLAB={expr:'Formula',syms:'Symbols',when:'Use it when',ex:'Tiny example',nw:'Don\'t confuse with',text:'In my words'};
var PEN='<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M10.6 2.6l2.8 2.8-7.9 7.9-3.4.6.6-3.4z"/><path d="M9.2 4l2.8 2.8"/></svg>';

/* ---------- store ---------- */
function bkey(ch){return CK+':'+ch+':notes'}
function book(ch){if(!BOX[ch]){var d=DB.getJ(bkey(ch),null);if(!d||typeof d!=='object'||!d.items||typeof d.items!=='object')d={v:1,items:{},summary:null};BOX[ch]=d}return BOX[ch]}
function persist(ch){DB.setJ(bkey(ch),book(ch))}
function newId(){return 'n-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,6)}
function chIds(){return CH.map(function(c){return c.id})}
function list(ch){var o=[];(ch?[].concat(ch):chIds()).forEach(function(id){var it=book(id).items;Object.keys(it).forEach(function(k){var n=it[k];if(n&&!n.del&&n.at)o.push(n)})});
  return o.sort(function(a,b){return (a.c||0)-(b.c||0)})}
function get(id){for(var j=0;j<CH.length;j++){var n=book(CH[j].id).items[id];if(n&&!n.del)return n}return null}
function put(n,quiet){n.u=Date.now();book(n.at.ch).items[n.id]=n;persist(n.at.ch);if(!quiet)changed()}
function drop(n){book(n.at.ch).items[n.id]={id:n.id,at:{ch:n.at.ch,sl:n.at.sl},del:Date.now(),u:Date.now()};persist(n.at.ch);changed()}
function oldList(){var o=DB.getJ(OLDK,[]);return Array.isArray(o)?o:[]}

/* ---------- a note's words ---------- */
function fields(n){var f=n.f||{};return n.kind==='formula'?[['expr',f.expr||''],['syms',f.syms||''],['when',f.when||''],['ex',f.ex||''],['nw',f.nw||''],['text',n.text||'']]:[['text',n.text||'']]}
function words(n){return fields(n).map(function(x){return x[1]}).filter(Boolean).join('\n')}
function st(n){var c=n.check;if(!c||c.h!==u1Hash(words(n)))return 'none';return STL[c.v]?c.v:'unclear'}
function slideK(at){var k=IDX[at.ch+':'+at.sl];return k==null?-1:k}
function sText(s){try{return typeof slideText==='function'?slideText(s):plain(s.h||'')}catch(e){return ''}}
function sTitle(k,at){return k>=0?plain(title(S[k])).trim():(at&&at.t)||'A slide no longer in the course'}
function atFor(k,qid){var s=S[k],a={ch:s.ch,sl:s.id,ls:s.ls,t:plain(title(s)).trim().slice(0,140),key:plain(s.key||'').trim().slice(0,300),h:u1Hash(sText(s))};if(qid)a.q=qid;return a}
function slideChanged(n){var k=slideK(n.at);return k>=0&&!!n.at.h&&u1Hash(sText(S[k]))!==n.at.h}
function askable(n){return !!((n.cue&&n.cue.trim())||(n.kind==='formula'&&n.f&&n.f.expr&&(n.f.when||n.f.syms)))}
function qItem(id){return (typeof QB!=='undefined'?QB:[]).filter(function(q){return q.id===id})[0]||null}
function noDash(s){return String(s||'').replace(/\s*[\u2014\u2013]\s*/g,', ')}
function lines(s){return String(s||'').split('\n').map(function(x){return x.trim()}).filter(Boolean)}

/* his text, escaped, with every flagged quote (an exact piece of it) under a wavy line */
function hi(text,flags){var t=String(text||''),m=[];(flags||[]).forEach(function(f){var q=f&&f.quote;if(!q)return;var a=t.indexOf(q);if(a>=0)m.push([a,a+q.length])});
  m.sort(function(a,b){return a[0]-b[0]});var o='',p=0;m.forEach(function(x){if(x[0]<p)return;o+=esc(t.slice(p,x[0]))+'<span class="n-flag">'+esc(t.slice(x[0],x[1]))+'</span>';p=x[1]});return o+esc(t.slice(p))}
function fcard(n,fl){var f=n.f||{},h='<div class="n-fm">';
  if(f.expr)h+='<div class="n-fx" dir="ltr">'+hi(f.expr,fl)+'</div>';
  var sy=lines(f.syms);if(sy.length)h+='<ul class="n-fs">'+sy.map(function(l){var c=l.indexOf(':');return '<li dir="auto">'+(c>0?'<b>'+hi(l.slice(0,c),fl)+'</b>'+hi(l.slice(c+1),fl):hi(l,fl))+'</li>'}).join('')+'</ul>';
  [['when','Use it when'],['ex','Tiny example'],['nw','Don\'t confuse with']].forEach(function(x){if(f[x[0]])h+='<div class="n-fl"><span>'+x[1]+'</span><p dir="auto">'+hi(f[x[0]],fl)+'</p></div>'});
  if(n.text)h+='<p class="n-tx" dir="auto">'+hi(n.text,fl)+'</p>';
  return h+'</div>'}
function bodyHTML(n,fl){return n.kind==='formula'?fcard(n,fl):'<p class="n-tx" dir="auto">'+hi(n.text,fl)+'</p>'}
function stChip(n){var s=st(n);return '<span class="n-st n-'+s+'"><i aria-hidden="true"></i>'+STL[s]+'</span>'}
function kindChip(n){return n.kind==='idea'?'':'<span class="n-kind">'+KINDS[n.kind]+'</span>'}

/* ---------- the margin (desktop) / bottom sheet (phone) ---------- */
var P={open:false,at:null,k:-1,draft:null,busy:{},msg:{},fix:{},confirm:null};
var panel,shade;
function notesAt(at){return list(at.ch).filter(function(n){return n.at.sl===at.sl})}
function blankDraft(at,kind){return {at:at,id:null,kind:kind||'idea',text:'',cue:'',f:{expr:'',syms:'',when:'',ex:'',nw:''}}}
function draftFrom(n){return {at:n.at,id:n.id,kind:n.kind,text:n.text||'',cue:n.cue||'',f:{expr:(n.f||{}).expr||'',syms:(n.f||{}).syms||'',when:(n.f||{}).when||'',ex:(n.f||{}).ex||'',nw:(n.f||{}).nw||''}}}
function dirty(d){return !!d&&!!(d.text.trim()||d.cue.trim()||Object.keys(d.f).some(function(k){return d.f[k].trim()}))}
function sameAt(a,b){return !!a&&!!b&&a.ch===b.ch&&a.sl===b.sl}

function cardHTML(n){var s=st(n),c=n.check,fl=s!=='none'&&c&&c.flags||[],busy=P.busy[n.id],fx=P.fix[n.id];
  var h='<article class="n-card'+(s==='fix'?' n-fixme':'')+'" data-nid="'+n.id+'">';
  if(n.cue)h+='<p class="n-cue" dir="auto"><span class="n-q" aria-hidden="true">Q</span>'+esc(n.cue)+'</p>';
  h+=bodyHTML(n,fl);
  h+='<div class="n-meta">'+stChip(n)+kindChip(n)+(n.fixes?'<span class="n-help">Wording corrected with help'+(n.fixes>1?', '+n.fixes+' times':'')+'</span>':'')+(slideChanged(n)?'<span class="n-chg">The slide changed, check again</span>':'')+'</div>';
  if(s!=='none'&&(fl.length||s==='outside'||s==='unclear'))h+='<div class="n-ai'+(s==='kept'?' n-small':'')+'" role="note"><span class="n-ai-l">Tutor check</span>'+
    (s==='outside'?'<p>The slides do not cover this, so the tutor cannot confirm it.</p>':'')+(s==='unclear'&&!fl.length?'<p>The tutor could not tell whether this is right. Check it again, or keep it if you are sure.</p>':'')+
    fl.map(function(f){return '<p><span class="n-qt">"'+esc(f.quote)+'"</span> '+esc(f.why)+'</p>'}).join('')+'</div>';
  if(fx)h+='<div class="n-ai n-diff" role="note"><span class="n-ai-l">Correction you asked for</span>'+(fx.changes.length?diffHTML(n,fx.changes)+(fx.why?'<p class="n-why">'+esc(fx.why)+'</p>':'')+
      '<div class="n-row"><button type="button" class="btn primary n-sm" data-nacc="'+n.id+'">Accept</button><button type="button" class="btn n-sm" data-nrej="'+n.id+'">Reject</button></div>':
      '<p>The tutor found nothing to change.</p><div class="n-row"><button type="button" class="btn n-sm" data-nrej="'+n.id+'">Close</button></div>')+'</div>';
  if(busy)h+='<p class="n-busy" role="status"><span class="t-dots">'+(busy==='fix'?'Asking for the smallest correction':'Checking with the tutor')+'</span></p>';
  if(P.msg[n.id])h+='<p class="n-msg" role="status">'+esc(P.msg[n.id])+'</p>';
  if(P.confirm===n.id)h+='<div class="n-row n-conf"><span>Delete this note?</span><button type="button" class="btn n-sm n-danger" data-ndelok="'+n.id+'">Delete</button><button type="button" class="btn n-sm" data-ndelno>Keep it</button></div>';
  else if(!busy&&!fx){h+='<div class="n-row">';
    if(s==='fix')h+='<button type="button" class="btn primary n-sm" data-nedit="'+n.id+'">'+PEN+'Fix it myself</button>';
    else h+='<button type="button" class="btn n-sm" data-nedit="'+n.id+'">'+PEN+'Edit</button>';
    h+='<button type="button" class="btn n-sm" data-ncheck="'+n.id+'">'+(s==='none'?'Check it':'Check again')+'</button>';
    h+='<button type="button" class="btn n-sm" data-nfix="'+n.id+'">Correct my wording</button>';
    if(s==='fix'||s==='unclear')h+='<button type="button" class="n-link" data-nkeep="'+n.id+'">I am sure it is right</button>';
    h+='<button type="button" class="n-link n-del" data-ndel="'+n.id+'">Delete</button></div>'}
  return h+'</article>'}

function composerHTML(d){var f=d.kind==='formula',ed=!!d.id;
  var h='<form class="n-comp" id="nComp" novalidate aria-label="'+(ed?'Edit your note':'Write a note')+'">';
  h+='<div class="n-kinds" role="radiogroup" aria-label="Kind of note">'+Object.keys(KINDS).map(function(k){return '<button type="button" role="radio" aria-checked="'+(d.kind===k)+'" data-nkind="'+k+'">'+KINDS[k]+'</button>'}).join('')+'</div>';
  if(f){h+=fld('expr','Formula','input','For example  Efficiency = 1 / (1 + 6.4a)',d.f.expr,'n-mono')+
    fld('syms','What each symbol means, with units','area','One per line, for example  a: propagation time / transmission time, no unit',d.f.syms)+
    fld('when','Use it when','area','The situation in exam words',d.f.when)+
    fld('ex','Tiny example','input','A few numbers you worked out',d.f.ex)+
    fld('nw','Don\'t confuse with (optional)','input','The look-alike formula',d.f.nw)+
    fld('text','Anything else, in my words (optional)','area','',d.text)}
  else h+=fld('text',d.kind==='mistake'?'What I got wrong, and what is right':'In my words','area big',d.kind==='mistake'?'What I thought, and why it is wrong':'Say it the way you would explain it to a friend',d.text);
  h+=fld('cue','My question for later (optional)','input',f?'Which formula when ...?':'A question you can answer from this note',d.cue)+
    '<p class="n-hint">Test me asks you this question with the note covered. Without a question the note is kept but not tested.</p>';
  h+='<p class="n-verb" id="nVerb" hidden>This is close to the slide\'s wording. Saying it your way helps you remember it.</p>';
  h+='<div class="n-tiprow"><p class="n-tip">Try writing it with the slide out of sight. Recalling it is what makes it stick.</p><label class="n-hide"><input type="checkbox" id="nHide"'+(document.body.classList.contains('n-hide')?' checked':'')+'> Hide the slide while I write</label></div>';
  h+='<p class="n-err" id="nErr" role="alert" hidden></p>';
  h+='<div class="n-row n-end"><button type="button" class="btn n-sm" data-ncancel>Cancel</button><button type="button" class="btn n-sm" data-nsave>Save</button><button type="button" class="btn primary n-sm" data-nsavechk>Save and check</button></div></form>';
  return h}
function fld(k,lab,type,ph,val,cls){var id='nF-'+k,big=/big/.test(type);
  return '<div class="n-field"><label for="'+id+'">'+lab+'</label>'+(/area/.test(type)?'<textarea id="'+id+'" data-nf="'+k+'" rows="'+(big?4:2)+'" dir="auto" placeholder="'+esc(ph)+'">'+esc(val)+'</textarea>':'<input id="'+id+'" data-nf="'+k+'" dir="auto" class="'+(cls||'')+'" placeholder="'+esc(ph)+'" value="'+esc(val)+'" autocomplete="off">')+'</div>'}

function panelHTML(){var at=P.at,k=P.k,ns=notesAt(at),d=P.draft;
  var h='<div class="n-grab" aria-hidden="true"></div><div class="n-ph"><div class="n-pt"><h2 id="nPh" tabindex="-1">My notes here</h2><span class="n-where">'+esc(sTitle(k,at))+'</span></div><button type="button" class="pill n-x" id="nClose" aria-label="Close my notes">Close</button></div><div class="n-pb">';
  ns.forEach(function(n){if(d&&d.id===n.id)h+=composerHTML(d);else h+=cardHTML(n)});
  if(d&&!d.id)h+=composerHTML(d);
  else if(!d)h+='<button type="button" class="btn n-new" data-nnew>'+PEN+(ns.length?'Write another note':'Write a note')+'</button>';
  h+=relSecHTML(at,k,ns);
  h+='<button type="button" class="n-link n-tobook" data-nbookgo="'+at.ch+'">Open my notebook</button></div>';
  return h}
/* his notes from other slides about the same idea, his words unchanged, with the way back to where he wrote each */
function relCard(n){var k=slideK(n.at),c=CHI[n.at.ch],fl=st(n)!=='none'&&n.check&&n.check.flags||[];
  return '<article class="n-card n-relc" data-nid="'+n.id+'">'+(n.cue?'<p class="n-cue" dir="auto"><span class="n-q" aria-hidden="true">Q</span>'+esc(n.cue)+'</p>':'')+bodyHTML(n,fl)+
    '<div class="n-meta">'+stChip(n)+kindChip(n)+'<span class="n-from">'+(c?'Chapter '+c.num+', ':'')+esc(sTitle(k,n.at))+'</span>'+(k>=0?'<button type="button" class="n-link" data-nrelgo="'+n.id+'">Open where I wrote it</button>':'')+'</div></article>'}
function relSecHTML(at,k,here){var ids={};here.forEach(function(n){ids[n.id]=1});var q=at.q?qItem(at.q):null;
  var rs=(q?relatedQ(q):k>=0?relatedTo(k):[]).filter(function(n){return !ids[n.id]}).slice(0,3);if(!rs.length)return '';
  return '<section class="n-rels" aria-labelledby="nRelH"><h3 id="nRelH" tabindex="-1">Your notes on this idea from other slides</h3>'+rs.map(relCard).join('')+'</section>'}
function drawPanel(focusSel){if(!panel||!P.open)return;var y=panel.querySelector('.n-pb')?panel.querySelector('.n-pb').scrollTop:0,ae=document.activeElement,aid=ae&&panel.contains(ae)?ae.id:'';
  panel.innerHTML=panelHTML();var pb=panel.querySelector('.n-pb');if(pb)pb.scrollTop=y;bindComposer();
  var f=focusSel?panel.querySelector(focusSel):aid?$n(aid):null;if(f)try{f.focus({preventScroll:!!aid})}catch(e){}}
function topH(){var t=document.querySelector('.top');return t?t.offsetHeight:0}
function openPanel(at,o){o=o||{};if(!panel)return;if(typeof at==='number'){if(!S[at])return;at=atFor(at,o.qid)}
  var tu=$n('tutor');if(tu&&!tu.hidden){var tc=$n('tClose');if(tc)tc.click()}
  if(P.open&&dirty(P.draft)&&!sameAt(P.draft.at,at)&&!o.force){drawPanel();return}
  P.at=at;P.k=slideK(at);P.confirm=null;
  var ns=notesAt(at);
  if(o.edit){var n=get(o.edit);P.draft=n?draftFrom(n):null}
  else if(o.follow)P.draft=null;
  else if(o.fresh||!ns.length){if(!(P.draft&&!P.draft.id&&sameAt(P.draft.at,at)&&!o.fresh))P.draft=blankDraft(at,o.kind)}
  else if(P.draft&&!sameAt(P.draft.at,at))P.draft=null;
  P.open=true;panel.hidden=false;panel.style.setProperty('--n-top',topH()+'px');document.body.classList.add('n-open');shade.hidden=window.innerWidth>=900;
  drawPanel(o.rel?'#nRelH':o.follow?null:P.draft?(window.innerWidth>=900||o.focusText?'#nComp [data-nf="'+(P.draft.kind==='formula'?'expr':'text')+'"]':'#nPh'):'#nPh');pill()}
function closePanel(){if(!P.open)return;P.open=false;panel.hidden=true;shade.hidden=true;document.body.classList.remove('n-open','n-hide');
  if(!dirty(P.draft))P.draft=null;pill();var b=$n('nPill');if(b)try{b.focus({preventScroll:true})}catch(e){}}

function readDraft(){var d=P.draft;if(!d)return;var fm=$n('nComp');if(!fm)return;
  fm.querySelectorAll('[data-nf]').forEach(function(x){var k=x.dataset.nf;if(k==='text')d.text=x.value;else if(k==='cue')d.cue=x.value;else d.f[k]=x.value})}
function saveDraft(andCheck){readDraft();var d=P.draft,e=$n('nErr');if(!d)return;
  var f=d.kind==='formula'?{expr:d.f.expr.trim(),syms:d.f.syms.trim(),when:d.f.when.trim(),ex:d.f.ex.trim(),nw:d.f.nw.trim()}:null;
  if(f?!(f.expr||d.text.trim()):!d.text.trim()){if(e){e.hidden=false;e.textContent=f?'Write the formula first.':'Write something first.'}return}
  var now=Date.now(),n=d.id?get(d.id):null;
  if(!n){var k=slideK(d.at);n={id:newId(),at:k>=0?atFor(k,d.at.q):d.at,c:now,check:null,fixes:0,links:[],rv:null}}
  n.kind=d.kind;n.text=d.text.trim();n.cue=d.cue.trim();n.f=f;
  P.draft=null;document.body.classList.remove('n-hide');put(n);if(andCheck)check(n)}
function verbatim(d){if(!d||P.k<0)return false;var t=(d.text+' '+(d.f.when||'')).toLowerCase().match(/[a-z0-9]+/g)||[];if(t.length<8)return false;
  var sw=(sText(S[P.k]).toLowerCase().match(/[a-z0-9]+/g)||[]),set={};for(var j=0;j+2<sw.length;j++)set[sw[j]+' '+sw[j+1]+' '+sw[j+2]]=1;
  var g=0,hit=0;for(var q=0;q+2<t.length;q++){g++;if(set[t[q]+' '+t[q+1]+' '+t[q+2]])hit++}return g>0&&hit/g>=0.7}
function bindComposer(){var fm=$n('nComp');if(!fm)return;
  fm.addEventListener('submit',function(e){e.preventDefault()});
  var vt=null;fm.querySelectorAll('[data-nf]').forEach(function(x){x.addEventListener('input',function(){var e=$n('nErr');if(e)e.hidden=true;clearTimeout(vt);vt=setTimeout(function(){readDraft();var v=$n('nVerb');if(v)v.hidden=!verbatim(P.draft)},350)})});
  var hd=$n('nHide');if(hd)hd.onchange=function(){document.body.classList.toggle('n-hide',hd.checked)}}

/* ---------- the tutor check and "Correct my wording" ---------- */
function sampleP(){return typeof getSample==='function'?getSample():Promise.resolve(null)}
function parseJ(t){t=String(t||'');var a=t.indexOf('{'),b=t.lastIndexOf('}');if(a<0||b<a){var e=new Error('no JSON');e.code='bad_reply';throw e}return JSON.parse(t.slice(a,b+1))}
function askJ(sm,prompt,useCalc){var lp=typeof getLimits==='function'?getLimits():Promise.resolve(null);
  function bare(){if(typeof sm.json==='function')return sm.json(prompt,{});return sm([{role:'user',content:prompt}],{}).then(function(r){return parseJ(r&&r.text)})}
  return lp.then(function(lim){if(useCalc&&lim&&lim.tools&&typeof CALC!=='undefined'){
      var tool={name:CALC.name,description:CALC.description,inputSchema:{type:'object',properties:{op:{type:'string'},args:{type:'object'}},required:['op','args']},
        execute:function(inp){return JSON.stringify(CALC.run(String(inp&&inp.op||''),inp&&inp.args||{}))}};
      return sm([{role:'user',content:prompt}],{tools:[tool],cache:false}).then(function(r){return parseJ(r&&r.text)}).catch(function(e){if(e&&e.code==='tools_unavailable')return bare();throw e})}
    return bare()})}
function noteForPrompt(n){return n.kind==='formula'?fields(n).filter(function(x){return x[1]}).map(function(x){return FLAB[x[0]].toUpperCase()+': '+x[1]}).join('\n'):n.text}
function ctxFor(n){var k=slideK(n.at),s=k>=0?S[k]:null,c=CHI[n.at.ch],q=n.at.q?qItem(n.at.q):null;
  return 'COURSE: '+COURSE.code+(c?', Chapter '+c.num+': '+c.title:'')+'\nSLIDE "'+sTitle(k,n.at)+'":\n'+(s?sText(s).replace(/&nbsp;/g,' ').replace(/&amp;/g,'&'):'(no longer in the course) KEY LINE: '+(n.at.key||''))+(q?'\nBOOK QUESTION ON THIS PAGE: '+plain(q.prompt):'')+
    '\n\nNOTE KIND: '+KINDS[n.kind]+(n.cue?'\nHIS QUESTION FOR LATER: '+n.cue:'')+'\nHIS NOTE (exactly as he wrote it):\n<<<\n'+noteForPrompt(n)+'\n>>>'}
function checkPrompt(n){return 'You check a student\'s own note against his course slides. The note is in his own words and stays his: you never rewrite it, never suggest a new sentence and never add text to it.\n'+
  'RULES: judge only facts and numbers, against the slide below and the rest of the chapter. Recompute every number with the calc tool when it is available'+(n.kind==='formula'?', including his tiny example; also check each symbol\'s meaning and the "use it when" line against the slides (a "use it when" line that names a different purpose than the slides give is wrong)':'')+'. '+
  'Informal wording is fine: abbreviations, lowercase, arrows, missing words and casual style are his way of writing, so judge only whether each fact is right. A correct simplification or a rounded number the slides also round is right. '+
  'Flag at most two problems. Each flag\'s "quote" covers only the wrong words (the wrong number, term or condition, usually two to six words, not the whole sentence and not a field label), copied exactly, character for character, from his note. Each "why" is one or two plain sentences that say what is wrong and name the slide by its title; it must not contain a replacement sentence for him to copy. '+
  'Something the slides do not cover is "outside", not wrong. Never flag style, spelling or grammar. No em dashes.\n'+
  'Reply with ONLY JSON: {"verdict":"right|fix|outside|unclear","flags":[{"quote":"exact words from his note","why":"..."}]}\n\n'+ctxFor(n)}
function fixPrompt(n){return 'The student tapped "Correct my wording" on his own note. Make the smallest changes that fix wrong facts or unclear wording, and keep his words and style everywhere else. Never add new ideas, never rewrite whole sentences.\n'+
  'Reply with ONLY JSON: {"changes":[{"from":"exact words copied from his note","to":"the replacement words"}],"why":"one short sentence"}. Every "from" must be copied exactly from his note and be only a few words. At most three changes. If nothing needs changing, reply {"changes":[]}. No em dashes.\n\n'+ctxFor(n)}
/* the guard: only flags whose quote is a piece of his note survive (a quote that differs only in spacing, case, quote marks or a
   field label is mapped back to his exact words); a flag whose reason is only about wording or style is dropped (informal
   notes are his way of writing); at most two. A "fix" whose flags were all style becomes right; one with no flag left is unclear.
   Measured with tests/notes_check (hand-made notes with planted errors). */
var FLD=/^\s*(?:formula|symbols|use it when|tiny example|don't confuse with|in my words)\s*:\s*/i;
var STYLE=/\b(informal|wording|phrasing|phrased|spelling|grammar|grammatical|style|capitali[sz]|abbreviat|punctuation|more formal|more precise|clearer|casual|lowercase)/i;
var FACT=/\b(wrong|incorrect|not right|actually|instead|should be|swapped|reversed|opposite|confus)|\d/i;
function nrm(c){return c==='\u2018'||c==='\u2019'?"'":c==='\u201c'||c==='\u201d'?'"':c==='\u00d7'?'x':c==='\u2212'?'-':c.toLowerCase()}
function locate(w,q){q=String(q||'').replace(FLD,'').trim().replace(/^["']+|["'.,;:]+$/g,'').trim();if(q.length<2)return null;if(w.indexOf(q)>=0)return q;
  var t='',map=[],sp=false;for(var j=0;j<w.length;j++){var c=w[j];if(/\s/.test(c)){if(!sp&&t){t+=' ';map.push(j)}sp=true;continue}sp=false;t+=nrm(c);map.push(j)}
  var u='',sp2=false;for(var x=0;x<q.length;x++){var d=q[x];if(/\s/.test(d)){if(!sp2&&u)u+=' ';sp2=true;continue}sp2=false;u+=nrm(d)}
  var a=t.indexOf(u);if(a<0||!u)return null;return w.slice(map[a],map[a+u.length-1]+1)}
function guard(d,n){var w=words(n),v=String(d&&d.verdict||'').toLowerCase().trim();if(!/^(right|fix|outside|unclear)$/.test(v))v='unclear';
  var raw=(d&&Array.isArray(d.flags)?d.flags:[]).filter(function(f){return f&&typeof f.quote==='string'}),style=0,seen={};
  var fl=raw.map(function(f){var why=String(f.why||'').trim();if(STYLE.test(why)&&!FACT.test(why)){style++;return null}var q=locate(w,f.quote);if(!q||seen[q])return null;seen[q]=1;return {quote:q,why:noDash(why).slice(0,420)}}).filter(Boolean).slice(0,2);
  if(v==='right')fl=[];if(v==='fix'&&!fl.length)v=style&&style===raw.length?'right':'unclear';return {v:v,flags:fl}}
function guardFix(d,n){var w=words(n);return {changes:(d&&Array.isArray(d.changes)?d.changes:[]).filter(function(c){return c&&typeof c.from==='string'&&typeof c.to==='string'&&c.from.length>0&&c.from!==c.to&&w.indexOf(c.from)>=0}).slice(0,3)
    .map(function(c){return {from:c.from,to:noDash(c.to)}}),why:noDash(String(d&&d.why||'')).slice(0,240)}}
function applyFix(n,ch){ch.forEach(function(c){if(n.kind==='formula'&&n.f){var ks=['expr','syms','when','ex','nw'];for(var j=0;j<ks.length;j++){var v=n.f[ks[j]]||'';if(v.indexOf(c.from)>=0){n.f[ks[j]]=v.replace(c.from,function(){return c.to});return}}}
    if((n.text||'').indexOf(c.from)>=0)n.text=n.text.replace(c.from,function(){return c.to})})}
function diffHTML(n,ch){return fields(n).filter(function(x){return x[1]&&ch.some(function(c){return x[1].indexOf(c.from)>=0})}).map(function(x){var t=x[1],o=esc(t);
    ch.forEach(function(c){var e=esc(c.from);var a=o.indexOf(e);if(a>=0)o=o.slice(0,a)+'<s>'+e+'</s><ins>'+esc(c.to)+'</ins>'+o.slice(a+e.length)});
    return (n.kind==='formula'?'<span class="n-dl">'+FLAB[x[0]]+'</span>':'')+'<p class="n-dtx" dir="auto">'+o+'</p>'}).join('')}
function errMsg(e){var c=e&&e.code;return c==='not_granted'?'The tutor needs your permission to use Claude. Allow it when asked, then try again.':c==='rate_limited'?'Too many requests in a row. Wait a moment, then try again.':'The check did not work this time. Your note is saved. Try again.'}
function check(n){if(P.busy[n.id])return Promise.resolve(false);P.busy[n.id]='check';delete P.msg[n.id];changed();
  return sampleP().then(function(sm){if(!sm){delete P.busy[n.id];P.msg[n.id]='The check works when this page is open inside the Claude app. Your note is saved.';changed();return false}
    var w=words(n);
    return askJ(sm,checkPrompt(n),true).then(function(d){delete P.busy[n.id];var m=get(n.id);if(!m)return false;if(words(m)!==w){changed();return false}
      var r=guard(d,m);m.check={v:r.v,h:u1Hash(w),at:Date.now(),flags:r.flags,related:[]};put(m);return true})
  }).catch(function(e){delete P.busy[n.id];P.msg[n.id]=errMsg(e);changed();return false})}
function correct(n){if(P.busy[n.id])return;P.busy[n.id]='fix';delete P.msg[n.id];changed();
  sampleP().then(function(sm){if(!sm){delete P.busy[n.id];P.msg[n.id]='Correct my wording works when this page is open inside the Claude app.';changed();return}
    return askJ(sm,fixPrompt(n),false).then(function(d){delete P.busy[n.id];var m=get(n.id);if(!m)return;P.fix[n.id]=guardFix(d,m);changed()})
  }).catch(function(e){delete P.busy[n.id];P.msg[n.id]=errMsg(e).replace('The check','Correct my wording');changed()})}

/* ---------- the Notes button on the slide ---------- */
function pill(){var b=$n('nPill');if(!b)return;var s=S[i],n=s?notesAt({ch:s.ch,sl:s.id}).length:0,on=P.open&&P.at&&s&&sameAt(P.at,{ch:s.ch,sl:s.id});
  b.setAttribute('aria-expanded',String(!!on));b.classList.toggle('on',!!on);var c=b.querySelector('.n-cnt');if(c)c.textContent=n?String(n):'';
  b.setAttribute('aria-label',n?'My notes on this slide, '+n:'Write a note on this slide');relRow()}
/* "You have a note on this idea": a note he wrote on another slide (any chapter) is about this one */
function relRow(){var old=$n('nRelRow'),s=S[i];if(!s||s.finish||s.hero){if(old)old.remove();return}
  var rs=relatedTo(i),top=document.querySelector('#slide .slide-top');if(!rs.length||!top){if(old)old.remove();return}
  var t=rs.length>1?'You have '+rs.length+' notes on this idea':'You have a note on this idea';
  if(old&&old.dataset.k===String(i)&&old.textContent===t)return;if(old)old.remove();
  var r=document.createElement('div');r.id='nRelRow';r.className='n-relrow';r.dataset.k=String(i);
  r.innerHTML='<button type="button" class="n-link" data-nrelopen>'+PEN+'<span>'+t+'</span></button>';top.parentNode.insertBefore(r,top.nextSibling)}
function addPill(){var s=S[i];if(!s||s.finish||s.hero)return;var top=document.querySelector('#slide .slide-top');if(!top||$n('nPill'))return;
  var w=document.createElement('span');w.className='n-tools';
  w.innerHTML='<button type="button" class="pill n-pill" id="nPill" aria-expanded="false" aria-controls="nPanel" title="My notes on this slide">'+PEN+'<span class="n-pl">Notes</span><span class="n-cnt"></span></button>';
  var mk=top.querySelector('#markBtn');top.appendChild(w);if(mk)w.appendChild(mk);
  $n('nPill').onclick=function(){var s2=S[i];if(P.open&&sameAt(P.at,{ch:s2.ch,sl:s2.id})){closePanel();return}openPanel(i,{focusText:true})};pill()}

/* ---------- the Notebook view ---------- */
var V={open:false,r:null,q:'',sc:null,sess:null,batch:null,back:null},view;
var FIL={all:['All',function(){return true}],formula:['Formulas',function(n){return n.kind==='formula'}],mistake:['Mistakes I made',function(n){return n.kind==='mistake'}],
  fix:['To fix',function(n){return st(n)==='fix'}],none:['Not checked',function(n){return st(n)==='none'}]};
function bookOpen(){return V.open&&!!view&&!view.hidden}
function rkey(n){var k=slideK(n.at);return k>=0?k:1e7+(CHI[n.at.ch]?CHI[n.at.ch].idx:0)*1e5+(n.at.ls||0)*100}
function secOf(n){var c=CHI[n.at.ch];var k=slideK(n.at);return k>=0?S[k].s:c?c.sec0+(n.at.ls||0):0}
function grouped(ns,multi){var by={},order=[];ns.slice().sort(function(a,b){var d=secOf(a)-secOf(b);if(d)return d;var e=rkey(a)-rkey(b);return e||((a.c||0)-(b.c||0))}).forEach(function(n){
    var si=secOf(n),key=n.at.ch+':'+n.at.sl;if(!by[si]){by[si]={si:si,ch:n.at.ch,pages:{},po:[]};order.push(si)}var g=by[si];if(!g.pages[key]){g.pages[key]=[];g.po.push(key)}g.pages[key].push(n)});
  var h='',lastCh='';order.forEach(function(si){var g=by[si],c=CHI[g.ch],cnt=g.po.reduce(function(a,k){return a+g.pages[k].length},0);
    if(multi&&g.ch!==lastCh){lastCh=g.ch;h+='<h3 class="nb-chh">Chapter '+c.num+', '+esc(c.title)+'</h3>'}
    h+='<h3 class="nb-sec" id="nbs-'+si+'">'+esc(secName(si))+'<span>'+cnt+' note'+(cnt>1?'s':'')+'</span></h3>';
    g.po.forEach(function(key){var ns2=g.pages[key],n0=ns2[0],k=slideK(n0.at);
      h+='<div class="nb-page"><div class="nb-ph"><span>'+esc(sTitle(k,n0.at))+(k<0?' <em class="nb-gone">This slide is no longer in the course</em>':'')+'</span>'+(k>=0?'<button type="button" class="n-link" data-ngo="'+k+'">Open slide</button>':'')+'</div>';
      ns2.forEach(function(n){var s=st(n),fl=s!=='none'&&n.check&&n.check.flags||[];
        h+='<div class="nb-row" data-nid="'+n.id+'"><div class="nb-cue'+(n.cue?'':' none')+'" dir="auto">'+(n.cue?esc(n.cue):'No question yet. Add one to test yourself on this.')+'</div><div class="nb-nn">'+bodyHTML(n,fl)+
          '<div class="n-meta">'+stChip(n)+kindChip(n)+(slideChanged(n)?'<span class="n-chg">The slide changed, check again</span>':'')+'<span class="nb-acts"><button type="button" class="n-link" data-nbedit="'+n.id+'">'+(s==='fix'?'Fix it myself':'Edit')+'</button></span></div></div></div>'});
      h+='</div>'})});
  return h}
function counts(ns){var c={all:ns.length};Object.keys(FIL).forEach(function(k){if(k!=='all')c[k]=ns.filter(FIL[k][1]).length});c.right=ns.filter(function(n){var s=st(n);return s==='right'||s==='kept'}).length;return c}
function scopeDefault(ch){return {chs:[ch&&CHI[ch]?ch:curCh().id],formulas:false,size:12,any:false}}
function pool(sc,all){return list(sc.chs).filter(function(n){return (!sc.formulas||n.kind==='formula')&&(all||askable(n))&&(sc.any||all||TESTABLE[st(n)])})}
function testCard(){var sc=V.sc,ready=pool(sc).length,wait=list(sc.chs).filter(function(n){return (!sc.formulas||n.kind==='formula')&&askable(n)&&!TESTABLE[st(n)]}).length;
  var lastN=lastQueue(sc).length,name=sc.chs.length===CH.length&&CH.length>1?'every chapter':sc.chs.map(function(id){return 'Chapter '+CHI[id].num}).join(' and ');
  var h='<section class="nb-test" aria-labelledby="nbTestH"><div class="nb-tl"><h3 id="nbTestH">Test me on '+esc(name)+(sc.formulas?', formulas only':'')+'</h3>'+
    '<p>Your notes stay covered. You answer your own question, then look. Mixed across sections; anything you miss comes back later in the same session.</p>'+
    '<div class="nb-scope" role="group" aria-label="What to test">'+CH.map(function(c){return '<button type="button" class="chip" data-nsc="'+c.id+'" aria-pressed="'+(sc.chs.indexOf(c.id)>=0)+'">Chapter '+c.num+'</button>'}).join('')+
    '<button type="button" class="chip" data-nform aria-pressed="'+sc.formulas+'">Formulas only</button></div>'+
    '<p class="nb-ready">'+(ready?ready+' note'+(ready>1?'s':'')+' ready to test.':'No note is ready to test here yet.')+(wait?' '+wait+(wait>1?' wait':' waits')+' for a check or a fix, because testing yourself on a wrong fact makes it stronger.':'')+'</p>'+
    (wait?'<label class="nb-any"><input type="checkbox" data-nany'+(sc.any?' checked':'')+'> Test anyway, including notes not checked yet</label>':'')+'</div>'+
    '<div class="nb-tact"><div class="nb-size" role="group" aria-label="How many questions">'+[[12,'12'],[24,'24'],[0,'All']].map(function(x){return '<button type="button" class="chip" data-nsize="'+x[0]+'" aria-pressed="'+(sc.size===x[0])+'">'+x[1]+'</button>'}).join('')+'</div>'+
    '<button type="button" class="btn primary" data-nstart'+(ready?'':' disabled')+'>Start'+(ready?', '+Math.min(ready,sc.size||ready)+' question'+(Math.min(ready,sc.size||ready)>1?'s':''):'')+'</button>'+
    '<button type="button" class="btn" data-nlast'+(lastN?'':' disabled')+'>Last look before the exam</button></div></section>';
  return h}
function bookHTML(){var r=V.r,multi=r.ch==='*',c=multi?null:CHI[r.ch],q=V.q.trim().toLowerCase();
  var base=multi?list():list(r.ch),cn=counts(base),f=FIL[r.f]||FIL.all,ns=base.filter(f[1]);
  if(q){var tk=q.split(/\s+/).filter(Boolean),hit=searchNotes(q),got={};hit.forEach(function(n){got[n.id]=1});
    ns=hit.concat(list().filter(function(n){if(got[n.id])return false;var hay=(words(n)+' '+(n.cue||'')+' '+sTitle(slideK(n.at),n.at)).toLowerCase();return tk.every(function(t){return hay.indexOf(t)>=0})}));multi=true}
  var h='<div class="nb">';
  var head=q?'Notes matching "'+esc(V.q.trim())+'"':multi?(r.f==='formula'?'My formulas, every chapter':r.f==='mistake'?'Mistakes I made, every chapter':'My notes, every chapter'):'Chapter '+c.num+' notebook';
  h+='<div class="nb-head"><h2 class="nb-h1" id="nbH" tabindex="-1">'+head+'</h2>'+(q?'<p class="nb-sub">'+ns.length+' note'+(ns.length===1?'':'s')+' in any chapter</p>':
    '<p class="nb-sub"><b>'+cn.all+'</b> note'+(cn.all===1?'':'s')+' in your words, <b>'+cn.right+'</b> checked, <b>'+cn.fix+'</b> to fix, <b>'+cn.none+'</b> not checked</p>')+'</div>';
  if(!q)h+=testCard();
  if(!q&&!multi){h+='<div class="nb-fil" role="group" aria-label="Show">'+Object.keys(FIL).map(function(k){return '<button type="button" class="chip" data-nfil="'+k+'" aria-pressed="'+(r.f===k||(!r.f&&k==='all'))+'">'+FIL[k][0]+'<span class="n">'+cn[k]+'</span></button>'}).join('')+'</div>';
    if(cn.none)h+='<div class="nb-batch">'+(V.batch?'<span class="t-dots" role="status">Checking '+V.batch.at+' of '+V.batch.n+'</span>':'<button type="button" class="btn n-sm" data-nbatch>Check the '+Math.min(cn.none,10)+' not checked</button><span class="nb-bn">One request per note'+(cn.none>10?', ten at a time':'')+'.</span>')+'</div>'}
  if(ns.length)h+=grouped(ns,multi);
  else h+='<div class="nb-empty"><p>'+(q?'No note matches those words.':base.length?'Nothing in this view.':'No notes here yet. Open a slide and tap <b>Notes</b> to write one in your own words.')+'</p>'+(!q&&!base.length&&c?'<button type="button" class="btn" data-ngo="'+chResume(c)+'">Go to Chapter '+c.num+'</button>':'')+'</div>';
  var ol=oldList();if(ol.length&&!q)h+='<button type="button" class="nb-oldcard" data-nroute="old"><b>From the tutor (old), '+ol.length+' line'+(ol.length>1?'s':'')+'</b><span>Rules the tutor saved before you had a notebook. Read only, not in Test me.</span></button>';
  return h+'</div>'}
function oldFrom(x){var f=String(x.from||''),ch=x.ch||(/^([a-z][a-z0-9]*):/.exec(f)||[])[1]||'',c=CHI[ch],m;
  if((m=/^q:(.+)$/.exec(f))){var q=qItem(m[1]);if(q){var k=IDX[q.ch+':practice-s'+SECLOC[q.sec]];if(k!=null)return {k:k,qid:q.id,label:'Book question '+q.id}}}
  if((m=/^([a-z][a-z0-9]*):(.+)$/.exec(f))&&CHI[m[1]]){if(m[2]==='chapter')return {k:CHI[m[1]].first,label:'Chapter '+CHI[m[1]].num+', whole chapter'};var k2=IDX[m[1]+':'+m[2]];if(k2!=null)return {k:k2,label:plain(title(S[k2]))}}
  return c?{k:c.first,label:'Chapter '+c.num}:{k:-1,label:''}}
function oldHTML(){var ol=oldList();
  var h='<div class="nb"><button type="button" class="u1-back" data-nroute="book">'+CHL+'<span>Notebook</span></button><div class="nb-head"><h2 class="nb-h1" id="nbH" tabindex="-1">From the tutor (old)</h2>'+
    '<p class="nb-sub">Before your notebook existed, the tutor could save its own one-line rules. They are kept here as they were, read only. They are the tutor\'s words, not yours, so they are not in your notebook or in Test me. If one is worth keeping, write your own note on it.</p></div>';
  if(!ol.length)h+='<div class="nb-empty"><p>No old tutor lines.</p></div>';
  var by={};ol.forEach(function(x,j){var ch=x.ch||(/^([a-z][a-z0-9]*):/.exec(String(x.from||''))||[])[1]||'';(by[ch]=by[ch]||[]).push(j)});
  chIds().concat(Object.keys(by).filter(function(k){return !CHI[k]})).forEach(function(ch){if(!by[ch])return;var c=CHI[ch];
    h+='<h3 class="nb-chh">'+(c?'Chapter '+c.num+', '+esc(c.title):'Other')+'</h3>';
    by[ch].forEach(function(j){var x=ol[j],o=oldFrom(x);
      h+='<div class="nb-old"><span class="n-ai-l">Tutor, saved line</span><p>'+esc(x.x)+'</p><div class="n-meta">'+(o.label?'<span>From: '+esc(o.label)+'</span>':'')+(o.k>=0?'<button type="button" class="btn n-sm" data-noldw="'+j+'">'+PEN+'Write my own note on this</button>':'')+'</div></div>'})});
  return h+'</div>'}

/* ---------- Test me and Last look ---------- */
function shuffle(a){for(var j=a.length-1;j>0;j--){var r=Math.floor(Math.random()*(j+1)),t=a[j];a[j]=a[r];a[r]=t}return a}
function itemFor(n,which){if(n.kind==='formula'&&n.f&&n.f.expr){var canW=!!(n.cue||n.f.when),canM=!!(n.f.syms||n.f.when);var t=which?(canW?'which':'mean'):(canW&&canM?(Math.random()<.5?'which':'mean'):canW?'which':'mean');return {id:n.id,t:t}}
  return {id:n.id,t:n.kind==='mistake'&&!n.cue?'mis':'cue'}}
function mix(items){var out=[],left=items.slice(),prev='';while(left.length){var j=0;for(var x=0;x<left.length;x++){var n=get(left[x].id);if(n&&(n.at.ch+':'+n.at.ls)!==prev){j=x;break}}var it=left.splice(j,1)[0],m=get(it.id);prev=m?m.at.ch+':'+m.at.ls:'';out.push(it)}return out}
function testQueue(sc){var ns=pool(sc),a=[],b=[];ns.forEach(function(n){(!n.rv||n.rv.res==='not'?a:b).push(n)});var q=mix(shuffle(a).map(function(n){return itemFor(n)})).concat(mix(shuffle(b).map(function(n){return itemFor(n)})));return sc.size?q.slice(0,sc.size):q}
/* Last look: every "Mistake I made" note, then every formula (Which formula?), then notes missed before, then the rest */
function lastQueue(sc){var ns=list(sc.chs).filter(function(n){return !sc.formulas||n.kind==='formula'}),seen={},q=[];
  function add(arr,fn){mix(shuffle(arr).map(fn)).forEach(function(it){if(!seen[it.id]){seen[it.id]=1;q.push(it)}})}
  add(ns.filter(function(n){return n.kind==='mistake'&&(sc.any||st(n)!=='fix')}),function(n){return itemFor(n)});
  add(ns.filter(function(n){return n.kind==='formula'&&n.f&&n.f.expr&&(sc.any||st(n)!=='fix')}),function(n){return itemFor(n,true)});
  add(ns.filter(function(n){return askable(n)&&n.rv&&n.rv.res==='not'&&(sc.any||TESTABLE[st(n)])}),function(n){return itemFor(n)});
  add(ns.filter(function(n){return askable(n)&&(sc.any||TESTABLE[st(n)])}),function(n){return itemFor(n)});
  return q}
function startSession(sc,last){var q=last?lastQueue(sc):testQueue(sc);if(!q.length)return false;
  V.sess={sc:{chs:sc.chs.slice(),formulas:sc.formulas,size:sc.size,any:sc.any},last:!!last,q:q,res:[],at:0,shown:false,knew:0,back:{},missed:{},n0:q.length};
  showBook({p:'test'});return true}
function promptOf(it,n){var f=n.f||{};
  if(it.t==='which')return {lab:'Which formula?',q:n.cue||f.when,say:'Say the formula, what each symbol means, and when you use it. Then look.'};
  if(it.t==='mean')return {lab:'What does it mean?',q:f.expr,mono:true,say:'Say what each symbol means, with its unit, and when you use this formula. Then look.'};
  if(it.t==='mis')return {lab:'Mistake I made',q:'Your mistake on "'+sTitle(slideK(n.at),n.at)+'". What was it, and what is right?',say:'Say it in your own words, then look.'};
  return {lab:n.kind==='mistake'?'Mistake I made':'Your question',q:n.cue,say:'Answer it from memory, out loud or in your head. Then look.'}}
function sessHTML(){var x=V.sess;if(!x)return bookHTML();
  while(x.at<x.q.length&&!get(x.q[x.at].id))x.at++;
  var name=x.sc.chs.map(function(id){return 'Chapter '+CHI[id].num}).join(' and '),back='<button type="button" class="u1-back" data-nroute="book">'+CHL+'<span>'+(x.sc.chs.length===1?'Chapter '+CHI[x.sc.chs[0]].num+' notebook':'Notebook')+'</span></button>';
  var pend=Object.keys(x.back).filter(function(id){return x.back[id]===1}).length;
  if(x.at>=x.q.length){var miss=Object.keys(x.missed).map(get).filter(Boolean);
    return '<div class="nt">'+back+'<div class="nt-card nt-end"><span class="nt-from">'+(x.last?'Last look done':'Session done')+'</span><h2 class="nt-qq" id="ntH" tabindex="-1">You knew '+x.knew+' of '+x.n0+' the first time.</h2>'+
      (miss.length?'<p class="nt-say">These came back until you got them. Worth one more look:</p><ul class="nt-miss">'+miss.map(function(n){return '<li>'+esc(n.cue||sTitle(slideK(n.at),n.at))+'</li>'}).join('')+'</ul>':'<p class="nt-say">Nothing came back this time.</p>')+
      '<div class="n-row"><button type="button" class="btn primary" data-nagain>'+(x.last?'Last look again':'Test me again')+'</button><button type="button" class="btn" data-nroute="book">Back to the notebook</button></div></div></div>'}
  var it=x.q[x.at],n=get(it.id),p=promptOf(it,n),s=st(n);
  var h='<div class="nt">'+back+'<div class="nt-meta"><span>'+(x.last?'Last look, ':'')+esc(name)+(x.sc.formulas?', formulas':'')+', mixed, '+(x.at+1)+' of '+x.q.length+'</span><span>'+x.knew+' knew'+(pend?', '+pend+' coming back':'')+'</span></div>';
  h+='<div class="nt-dots" aria-hidden="true">'+x.q.map(function(_,j){return '<i class="'+(j===x.at?'c':x.res[j]||'')+'"></i>'}).join('')+'</div>';
  h+='<article class="nt-card" aria-labelledby="ntH"><span class="nt-from">'+p.lab+(x.back[it.id]?', coming back':'')+'</span><h2 class="nt-qq'+(p.mono?' nt-mono':'')+'" id="ntH" tabindex="-1" dir="auto">'+esc(p.q)+'</h2><p class="nt-say">'+p.say+'</p>';
  if(!x.shown)h+='<button type="button" class="btn primary nt-show" data-nshow>Show my note</button>';
  else h+='<div class="nt-rev"><span class="nt-lab">What you wrote</span>'+bodyHTML(n,s!=='none'&&n.check&&n.check.flags||[])+'<div class="n-meta">'+stChip(n)+kindChip(n)+'</div></div>'+
    '<div class="nt-grade"><button type="button" class="btn nt-not" data-ngrade="not">Not yet</button><button type="button" class="btn nt-knew" data-ngrade="knew">Knew it</button></div>'+
    '<p class="nt-after">Not yet: it comes back after a few other questions in this session. Nothing is scheduled for you; you start a session when you want one.</p>';
  h+='</article><div class="n-row nt-foot"><button type="button" class="n-link" data-nend>End the session</button></div></div>';
  return h}
function grade(knew){var x=V.sess;if(!x)return;var it=x.q[x.at],n=get(it.id);
  if(n){var rv=n.rv||{n:0,k:0};n.rv={n:(rv.n||0)+1,k:(rv.k||0)+(knew?1:0),last:Date.now(),res:knew?'knew':'not'};put(n,true)}
  x.res[x.at]=knew?'k':'x';
  if(knew){if(!x.back[it.id])x.knew++;else x.back[it.id]=2}
  else{x.back[it.id]=1;x.missed[it.id]=1;x.q.splice(Math.min(x.q.length,x.at+4),0,{id:it.id,t:it.t})}
  x.at++;x.shown=false;drawBook('#ntH')}

/* ---------- notebook rail (desktop) and phone sheet ---------- */
function outlineHTML(isSheet){var r=V.r||{},tot=list().length,cur=r.ch&&r.ch!=='*'?r.ch:null,all=list();
  var h=upHTML('All chapters')+'<div class="u1-chhead"><b>Notebook</b><span>'+esc(COURSE.code)+', '+tot+' note'+(tot===1?'':'s')+'</span></div>';
  h+='<label class="lbl sr" for="nFind'+(isSheet?'2':'')+'">Search my notes</label><div class="search"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5L14 14"/></svg><input id="nFind'+(isSheet?'2':'')+'" placeholder="Search my notes" enterkeyhint="search" value="'+esc(V.q)+'"></div>';
  h+='<div class="u1-secs n-rail">';
  CH.forEach(function(c){var ns=all.filter(function(n){return n.at.ch===c.id}),on=c.id===cur&&r.p==='book'&&!V.q;
    h+='<div class="sec'+(on?' cur':'')+'"><button type="button" class="sec-h" data-nch="'+c.id+'" aria-current="'+on+'"><span>Chapter '+c.num+', '+esc(c.short)+'</span><span class="c">'+ns.length+'</span></button>';
    if(on){var by={};ns.forEach(function(n){var si=secOf(n);by[si]=(by[si]||0)+1});Object.keys(by).map(Number).sort(function(a,b){return a-b}).forEach(function(si){h+='<button type="button" class="item" data-nsec="'+si+'"><span>'+esc(secName(si))+'</span><span class="t">'+by[si]+'</span></button>'})}
    h+='</div>'});
  var nf=all.filter(FIL.formula[1]).length,nm=all.filter(FIL.mistake[1]).length,no=oldList().length;
  h+='</div><span class="lbl n-across">Across all chapters</span><div class="n-rail">'+
    '<button type="button" class="item" data-nall="formula" aria-current="'+(r.ch==='*'&&r.f==='formula')+'"><span>Formulas</span><span class="t">'+nf+'</span></button>'+
    '<button type="button" class="item" data-nall="mistake" aria-current="'+(r.ch==='*'&&r.f==='mistake')+'"><span>Mistakes I made</span><span class="t">'+nm+'</span></button>'+
    (no?'<button type="button" class="item" data-nroute="old" aria-current="'+(r.p==='old')+'"><span>From the tutor (old)</span><span class="t">'+no+'</span></button>':'')+'</div>';
  return h}
function railMini(){var r=V.r||{},h='<button class="r-sec u1-r-home" data-home data-name="All chapters" aria-label="All chapters">'+GRID+'</button><i class="u1-r-sep" aria-hidden="true"></i>';
  CH.forEach(function(c){var n=list(c.id).length,on=r.ch===c.id;h+='<button class="r-sec'+(on?' cur':'')+'" data-nch="'+c.id+'" data-name="Chapter '+c.num+' notebook, '+n+' notes" aria-label="Chapter '+c.num+' notebook, '+n+' notes">'+chIcon(n?1:0,1,30,c.num,on)+'</button>'});
  return h}
function bindOutlineN(host,isSheet){
  function leave(){if(isSheet)try{closeSheet()}catch(e){}}
  host.querySelectorAll('[data-home]').forEach(function(b){b.onclick=function(e){e.stopPropagation();leave();openCourse()}});
  host.querySelectorAll('[data-nch]').forEach(function(b){b.onclick=function(){leave();V.q='';showBook({p:'book',ch:b.dataset.nch,f:'all'})}});
  host.querySelectorAll('[data-nall]').forEach(function(b){b.onclick=function(){leave();V.q='';showBook({p:'book',ch:'*',f:b.dataset.nall})}});
  host.querySelectorAll('[data-nsec]').forEach(function(b){b.onclick=function(){leave();var t=$n('nbs-'+b.dataset.nsec);if(t){var y=t.getBoundingClientRect().top+window.scrollY-topH()-14;window.scrollTo({top:y})}}});
  host.querySelectorAll('[data-nroute]').forEach(function(b){b.onclick=function(){leave();showBook({p:b.dataset.nroute})}});
  var inp=host.querySelector('input[id^="nFind"]');if(inp){inp.addEventListener('input',function(){V.q=inp.value;var pos=inp.selectionStart;drawBook();var n=host.querySelector('input[id^="nFind"]');if(n){n.focus();try{n.setSelectionRange(pos,pos)}catch(e){}}});
    inp.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();leave()}})}}
function drawSideN(){side.innerHTML=railOn?railMini():outlineHTML(false);bindOutlineN(side,false)}
function drawSheetN(){var h2=document.querySelector('#sheet .sheet-h h2');if(h2)h2.textContent='Notebook';sheetBody.innerHTML=outlineHTML(true);bindOutlineN(sheetBody,true)}

function drawBook(focusSel){if(!view)return;var r=V.r||{p:'book'};
  view.innerHTML=r.p==='old'?oldHTML():r.p==='test'?sessHTML():bookHTML();
  try{typeset(view)}catch(e){}
  if(focusSel){var f=view.querySelector(focusSel);if(f)try{f.focus({preventScroll:true})}catch(e){}}
  if(!document.querySelector('#side input:focus'))try{drawSide();if(!sheet.hidden)drawSheet()}catch(e){}}
function bookHash(){var r=V.r||{};if(r.p==='old')return 'notebook-old';
  if(r.p==='test'&&V.sess){var x=V.sess;return (x.last?'lastlook':'test')+(x.sc.formulas?'-formulas':'')+'-'+x.sc.chs.join('-')}
  if(r.ch==='*')return r.f==='mistake'?'notebook-mistakes':'notebook-formulas';return 'notebook-'+(r.ch||curCh().id)}
function modeBtns(){var nb=$n('nbBtn'),on=bookOpen();if(nb)nb.setAttribute('aria-pressed',String(on));
  if(on){var l=$n('learnBtn'),p=$n('qbBtn');if(l)l.setAttribute('aria-pressed','false');if(p)p.setAttribute('aria-pressed','false')}
  else if(!document.body.classList.contains('practice')){var l2=$n('learnBtn');if(l2)l2.setAttribute('aria-pressed','true')}}
function showBook(r,o){if(!view)return;o=o||{};r=r||V.r||{p:'book'};
  if(r.p==='book'){if(!r.ch)r.ch=(V.r&&V.r.ch)||curCh().id;if(!r.f)r.f='all';if(r.ch!=='*'&&(!V.sc||!V.r||V.r.ch!==r.ch||!V.open))V.sc=scopeDefault(r.ch)}
  if(r.p==='test'&&!V.sess)r={p:'book',ch:curCh().id,f:'all'};
  if(r.p!=='book'||r.ch!=='*')V.back=null;
  var was=bookOpen();
  if(!was&&P.open&&!dirty(P.draft))closePanel();
  if(typeof QBK!=='undefined'&&QBK&&QBK.isOpen&&QBK.isOpen())QBK.close(true,true);
  try{closeCourse(true)}catch(e){}
  [].forEach.call(document.querySelectorAll('.u1-toast,.toast'),function(t){t.remove()});
  if(!V.sc)V.sc=scopeDefault(r.ch&&r.ch!=='*'?r.ch:curCh().id);
  V.r=r;V.open=true;view.hidden=false;document.body.classList.add('notebook');modeBtns();
  if(o.hist!=='none'){try{var stt={u1n:1,r:r};if(was||o.hist==='replace')history.replaceState(stt,'','#'+bookHash());else history.pushState(stt,'','#'+bookHash())}catch(e){}}
  try{setCrumb('Notebook')}catch(e){}
  drawBook(o.focus===false?null:'#nbH,#ntH');setHash();
  window.scrollTo({top:0})}
function closeBook(silent){if(!bookOpen())return;V.open=false;view.hidden=true;document.body.classList.remove('notebook');V.q='';modeBtns();
  var h2=document.querySelector('#sheet .sheet-h h2');if(h2)h2.textContent='Lesson contents';
  if(silent===true)return;try{render()}catch(e){}window.scrollTo(0,0)}

function changed(){pill();qbScan(true);if(P.open)drawPanel();if(bookOpen()&&V.r.p!=='test')drawBook();else if(bookOpen())try{drawSide()}catch(e){}}
function batchCheck(){if(V.batch)return;var todo=list(V.r.ch==='*'?null:V.r.ch).filter(function(n){return st(n)==='none'}).slice(0,10);if(!todo.length)return;
  V.batch={n:todo.length,at:1};drawBook();
  (function next(j){if(j>=todo.length){V.batch=null;drawBook();return}V.batch.at=j+1;drawBook();check(todo[j]).then(function(){next(j+1)},function(){next(j+1)})})(0)}

/* one click handler for every notes control, in the margin and the notebook */
function onClick(e){var t=e.target.closest&&e.target.closest('[data-nkind],[data-nsave],[data-nsavechk],[data-ncancel],[data-nnew],[data-nedit],[data-ncheck],[data-nfix],[data-nacc],[data-nrej],[data-nkeep],[data-ndel],[data-ndelok],[data-ndelno],[data-nbookgo],[data-ngo],[data-nbedit],[data-nfil],[data-nsc],[data-nform],[data-nsize],[data-nstart],[data-nlast],[data-nshow],[data-ngrade],[data-nend],[data-nagain],[data-nroute],[data-noldw],[data-nbatch]');
  if(!t||t.disabled)return;if(!(panel&&panel.contains(t))&&!(view&&view.contains(t)))return;var d=t.dataset,n;
  if('nkind' in d){readDraft();if(P.draft){P.draft.kind=d.nkind;drawPanel('[data-nkind="'+d.nkind+'"]')}}
  else if('nsave' in d)saveDraft(false);
  else if('nsavechk' in d)saveDraft(true);
  else if('ncancel' in d){P.draft=null;document.body.classList.remove('n-hide');if(!notesAt(P.at).length)closePanel();else drawPanel('#nPh')}
  else if('nnew' in d){P.draft=blankDraft(P.at);drawPanel('#nComp [data-nf="text"]')}
  else if('nedit' in d){n=get(d.nedit);if(n){P.draft=draftFrom(n);drawPanel('#nComp [data-nf="'+(n.kind==='formula'?'expr':'text')+'"]')}}
  else if('ncheck' in d){n=get(d.ncheck);if(n)check(n)}
  else if('nfix' in d){n=get(d.nfix);if(n)correct(n)}
  else if('nacc' in d){n=get(d.nacc);var fx=P.fix[d.nacc];if(n&&fx&&fx.changes.length){applyFix(n,fx.changes);n.fixes=(n.fixes||0)+1}delete P.fix[d.nacc];if(n)put(n)}
  else if('nrej' in d){delete P.fix[d.nrej];changed()}
  else if('nkeep' in d){n=get(d.nkeep);if(n){var c=n.check||{flags:[],related:[]};n.check={v:'kept',h:u1Hash(words(n)),at:Date.now(),flags:c.flags||[],related:c.related||[],was:c.v||''};put(n)}}
  else if('ndel' in d){P.confirm=d.ndel;drawPanel('[data-ndelok]')}
  else if('ndelok' in d){n=get(d.ndelok);P.confirm=null;if(n)drop(n);if(P.open&&!notesAt(P.at).length&&!P.draft)drawPanel('#nPh')}
  else if('ndelno' in d){P.confirm=null;drawPanel('#nPh')}
  else if('nbookgo' in d){closePanel();showBook({p:'book',ch:d.nbookgo,f:'all'})}
  else if('ngo' in d){closePanel();go(+d.ngo)}
  else if('nbedit' in d){n=get(d.nbedit);if(n)openPanel(n.at,{edit:n.id,force:true})}
  else if('nfil' in d){V.r.f=d.nfil;drawBook('[data-nfil="'+d.nfil+'"]')}
  else if('nsc' in d){var a=V.sc.chs,j=a.indexOf(d.nsc);if(j>=0){if(a.length>1)a.splice(j,1)}else{a.push(d.nsc);a.sort(function(x,y){return CHI[x].idx-CHI[y].idx})}drawBook('[data-nsc="'+d.nsc+'"]')}
  else if('nform' in d){V.sc.formulas=!V.sc.formulas;drawBook('[data-nform]')}
  else if('nsize' in d){V.sc.size=+d.nsize;drawBook('[data-nsize="'+d.nsize+'"]')}
  else if('nstart' in d)startSession(V.sc,false);
  else if('nlast' in d)startSession(V.sc,true);
  else if('nshow' in d){if(V.sess){V.sess.shown=true;drawBook('[data-ngrade="knew"]')}}
  else if('ngrade' in d)grade(d.ngrade==='knew');
  else if('nend' in d){V.sess.at=V.sess.q.length;drawBook('#ntH')}
  else if('nagain' in d){var sc=V.sess.sc,last=V.sess.last;if(!startSession(sc,last))showBook({p:'book',ch:sc.chs[0],f:'all'})}
  else if('nroute' in d){if(d.nroute==='book')showBook({p:'book',ch:V.sess&&V.r.p==='test'?V.sess.sc.chs[0]:(V.r&&V.r.ch)||curCh().id,f:'all'});else showBook({p:d.nroute})}
  else if('noldw' in d){var x=oldList()[+d.noldw],o=x&&oldFrom(x);if(o&&o.k>=0)openPanel(o.k,{qid:o.qid,fresh:true,force:true,focusText:true})}
  else if('nbatch' in d)batchCheck()}
document.addEventListener('change',function(e){var t=e.target;if(t&&t.matches&&t.matches('[data-nany]')&&view&&view.contains(t)){V.sc.any=t.checked;drawBook('[data-nany]')}});

/* ---------- wiring into the engine (all hooks live here) ---------- */
var _render=render;render=function(){_render();addPill();if(P.open){var s=S[i];if(!(dirty(P.draft)&&!sameAt(P.draft.at,{ch:s.ch,sl:s.id}))&&!s.finish){if(!sameAt(P.at,{ch:s.ch,sl:s.id})){P.draft=null;openPanel(i,{follow:true})}}pill()}};
var _go=go;go=function(k){closeBook(true);return _go(k)};
var _leave=typeof u1Leave==='function'?u1Leave:null;u1Leave=function(){closeBook(true);if(_leave)_leave()};
var _drawSide=drawSide;drawSide=function(){if(bookOpen()){var tp=$n('railTip');if(tp)tp.hidden=true;setHash();drawSideN();return}_drawSide()};
var _drawSheet=drawSheet;drawSheet=function(){if(bookOpen()){drawSheetN();return}_drawSheet()};
var _hashFor=hashFor;hashFor=function(){var cp=$n('course');if(cp&&!cp.hidden)return 'home';if(bookOpen())return bookHash();return _hashFor()};
var _setCrumb=setCrumb;setCrumb=function(h){var cp=$n('course');_setCrumb(bookOpen()&&cp&&cp.hidden?'Notebook':h)};
var _routeTo=routeTo;routeTo=function(h){h=String(h||'').replace(/^#/,'');var m;
  if((m=/^notebook(?:-([a-z0-9-]+))?$/.exec(h))){var a=m[1];
    if(!a){showBook({p:'book',ch:curCh().id,f:'all'});return true}
    if(a==='old'){showBook({p:'old'});return true}
    if(a==='formulas'||a==='mistakes'){showBook({p:'book',ch:'*',f:a==='formulas'?'formula':'mistake'});return true}
    if(CHI[a]){showBook({p:'book',ch:a,f:'all'});return true}return false}
  if((m=/^(test|lastlook)((?:-[a-z0-9]+)*)$/.exec(h))){var parts=m[2].split('-').filter(Boolean),fm=parts.indexOf('formulas')>=0,ids=parts.filter(function(x){return CHI[x]});
    var sc={chs:ids.length?ids:[curCh().id],formulas:fm,size:12,any:false};V.sc={chs:sc.chs.slice(),formulas:fm,size:12,any:false};
    if(!startSession(sc,m[1]==='lastlook'))showBook({p:'book',ch:sc.chs[0],f:'all'});return true}
  return _routeTo(h)};
window.addEventListener('popstate',function(e){var s=e.state;if(s&&s.u1n&&s.r){if(s.r.p==='test'&&!V.sess)s.r={p:'book'};showBook(s.r,{hist:'none'});return}
  if(bookOpen())closeBook(!!(s&&((s.qbk&&s.r&&s.r.p!=='learn')||s.u1c)))});
document.addEventListener('keydown',function(e){
  if(e.key==='Escape'&&P.open){var ae=document.activeElement;if(ae&&ae.closest&&ae.closest('#nComp')&&dirty((readDraft(),P.draft)))return;e.preventDefault();e.stopPropagation();closePanel();return}
  if(!bookOpen())return;var tg=e.target.tagName;if(tg==='INPUT'||tg==='TEXTAREA'||tg==='SELECT')return;
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'||/^[1-8]$/.test(e.key))e.stopPropagation()},true);


/* ---------- after a wrong Practice answer: his related note, and "Write what I got wrong" (empty, anchored to the question) ----------
   Practice (design/qbank.js) is not changed: a watcher sees a result box marked wrong or partly right and adds this box under it. */
function qbBoxHTML(q){var rs=relatedQ(q).slice(0,2);
  return '<div class="n-qbx" role="note">'+(rs.length?'<span class="n-ai-l">'+(rs.length>1?'Your notes on this':'Your note on this')+'</span>'+rs.map(relCard).join(''):'')+
    '<div class="n-row"><button type="button" class="btn n-sm" data-nqmis="'+esc(q.id)+'">'+PEN+'Write what I got wrong</button></div></div>'}
var qbT=0;
function qbScan(force){if(qbT&&!force)return;qbT=1;requestAnimationFrame(function(){qbT=0;
  [].forEach.call(document.querySelectorAll('.qb-item[data-qid]'),function(el){var fb=el.querySelector('.qb-res .qb-fb'),bad=!!fb&&(fb.classList.contains('no')||fb.classList.contains('mid')),box=el.querySelector('.n-qbx');
    if(box&&(!bad||force)){box.remove();box=null}
    if(bad&&!box){var q=qItem(el.dataset.qid),res=el.querySelector('.qb-res');if(q&&res)res.insertAdjacentHTML('afterend',qbBoxHTML(q))}})})}

/* ---------- his notes in the course search: local ranking first; the tutor helps only when he taps "Find my notes by meaning" ---------- */
var M={q:'',busy:false,res:null,err:''};
function hitBtn(n){var c=CHI[n.at.ch],t=n.cue||words(n).replace(/\s+/g,' ');return '<button type="button" data-nhit="'+n.id+'"><span class="u1-mch">Ch '+(c?c.num:'')+'</span> '+esc(t.length>80?t.slice(0,78)+'...':t)+'</button>'}
function hitsHTML(q){q=String(q||'').trim();if(!q||!list().length)return '';var hs=searchNotes(q).slice(0,4),h='',mine=M.q===q;
  if(hs.length)h+='<div class="marked n-hits"><span class="lbl">Your notes</span>'+hs.map(hitBtn).join('')+'</div>';
  if(mine&&M.busy)h+='<p class="empty" role="status">Looking through your notes...</p>';
  else if(mine&&M.err)h+='<p class="empty">'+esc(M.err)+'</p>';
  else if(mine&&M.res)h+='<div class="marked n-hits"><span class="lbl">Your notes, by meaning</span>'+(M.res.length?M.res.map(hitBtn).join(''):'<span class="muted" style="font-size:13px">None of your notes is about that.</span>')+'</div>';
  else if(q.split(/\s+/).length>=2)h+='<button type="button" class="chip ai-btn n-mean" data-nmean style="align-self:flex-start">Find my notes by meaning</button>';
  return h}
function redrawSearch(){try{drawSide();if(!sheet.hidden)drawSheet()}catch(e){}}
function meaning(q){if(M.busy)return;var ns=list();M={q:q,busy:true,res:null,err:''};redrawSearch();
  var idx=ns.map(function(n,j){var c=CHI[n.at.ch];return (j+1)+'. [Chapter '+(c?c.num:'')+', '+sTitle(slideK(n.at),n.at)+'] '+(n.cue?'Q: '+n.cue+' | ':'')+words(n).replace(/\s+/g,' ').slice(0,180)}).join('\n');
  var pr='A student is looking for one of his own notes. He describes what it was about, maybe vaguely or with other words. Pick his notes that match what he means, best first, at most 4. Reply with ONLY JSON: {"notes":[note numbers]}, or {"notes":[]} if none fits.\n\nHE IS LOOKING FOR: '+q+'\n\nHIS NOTES:\n'+idx;
  sampleP().then(function(sm){if(!sm){M.busy=false;M.err='Find by meaning works when this page is open inside the Claude app.';redrawSearch();return}
    return (typeof sm.json==='function'?sm.json(pr,{modelTier:'quick'}):askJ(sm,pr,false)).then(function(d){
      M={q:q,busy:false,res:(d&&Array.isArray(d.notes)?d.notes:[]).map(function(x){return ns[Math.round(+x)-1]}).filter(Boolean).slice(0,4),err:''};redrawSearch()})
  }).catch(function(e){M={q:q,busy:false,res:null,err:e&&e.code==='not_granted'?'Allow Claude when asked, then try again.':'The search did not work this time. Try again.'};redrawSearch()})}
function openNote(n){var k=slideK(n.at);try{closeSheet()}catch(e){}if(k<0){showBook({p:'book',ch:n.at.ch,f:'all'});return}if(bookOpen())closeBook(true);if(typeof QBK!=='undefined'&&QBK&&QBK.isOpen&&QBK.isOpen())QBK.close(true,true);
  go(k);openPanel(k,{follow:true,force:true});setTimeout(function(){var c=panel&&panel.querySelector('[data-nid="'+n.id+'"]');if(c){c.scrollIntoView({block:'nearest'});c.classList.add('n-hl')}},60)}
document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-nrelopen],[data-nrelgo],[data-nqmis],[data-nhit],[data-nmean]');if(!t)return;var d=t.dataset,n;
  if('nrelopen' in d)openPanel(i,{follow:true,rel:true,force:true});
  else if('nrelgo' in d){n=get(d.nrelgo);if(n)openNote(n)}
  else if('nqmis' in d){var q=qItem(d.nqmis),k=qPage(q);if(k>=0)openPanel(k,{qid:q.id,fresh:true,force:true,focusText:true,kind:'mistake'})}
  else if('nhit' in d){n=get(d.nhit);if(n)openNote(n)}
  else if('nmean' in d){meaning(String(query||'').trim())}});
var _outline=outline;outline=function(w){var h=_outline(w),q=String(query||'').trim();if(!q)return h;var a=h.indexOf('<div class="search">');if(a<0)return h;var b=h.indexOf('</div>',a);if(b<0)return h;b+=6;return h.slice(0,b)+hitsHTML(q)+h.slice(b)};

function init(){
  panel=document.createElement('aside');panel.id='nPanel';panel.className='n-panel';panel.hidden=true;panel.setAttribute('aria-label','My notes on this slide');document.body.appendChild(panel);
  shade=document.createElement('div');shade.className='n-shade';shade.hidden=true;shade.onclick=closePanel;document.body.appendChild(shade);
  panel.addEventListener('click',function(e){if(e.target.closest('#nClose'))closePanel()});
  view=document.createElement('section');view.className='nbv';view.hidden=true;view.setAttribute('aria-label','Notebook');
  var lay=document.querySelector('.layout');(lay||document.body).appendChild(view);
  document.addEventListener('click',onClick);
  /* the tutor and the margin share the right side: opening the tutor closes the margin */
  var tb=$n('tutorBtn');if(tb)tb.addEventListener('click',function(){if(P.open)closePanel()},true);
  if(TAB){var sw=$n('modeSw');if(sw){var b=document.createElement('button');b.type='button';b.id='nbBtn';b.setAttribute('aria-pressed','false');b.textContent='Notebook';sw.appendChild(b);sw.classList.add('n-3');sw.setAttribute('aria-label','Learn, practice or notebook');
      b.onclick=function(){if(bookOpen()){V.q='';V.sess=null;showBook({p:'book',ch:curCh().id,f:'all'});return}showBook({p:'book',ch:curCh().id,f:'all'})}}
    var lb=$n('learnBtn');if(lb)lb.addEventListener('click',function(){if(bookOpen()){closeBook(false);setHash()}})}
  window.addEventListener('resize',function(){if(P.open){panel.style.setProperty('--n-top',topH()+'px');shade.hidden=window.innerWidth>=900}});
  try{new MutationObserver(function(){qbScan()}).observe(document.body,{childList:true,subtree:true})}catch(e){}
  addPill()}
setTimeout(init,0);

/* ---------- related notes (phase 2): the course search's words and synonyms (engine hay, qTokens, SYN), weighted by rarity ----------
   A note is about the slides whose text holds most of its weighted words (or a good part of them on a slide just
   around his, such as the quick check after it) (his words and question, plus the title of the slide
   he wrote it on, at half weight). Rare words (preamble, persistent) weigh more than common ones (frame, bits). Used for
   "You have a note on this idea" on slides, his note after a wrong Practice answer, notes in the course search and in tutor
   replies. Everything here is local; nothing is sent anywhere. */
var RX={df:null,sv:{},nv:{},N:0},REL_T=0.42,REL_N=3;
var STOP2=' only never just up all every each one has have had will would then than also very much more less them him his her you your we our us was were been being into out about over after before same other another there here where who whom whose some any most such own too yes ok like get got gets make makes made way thing things ';
function toks(x){return qTokens(String(x||'').replace(/<[^>]*>/g,' ').replace(/&[a-z]+;/g,' ')).map(function(t){t=t.replace(/^[.\-]+|[.\-]+$/g,'');return t.length>3&&/[^s]s$/.test(t)?t.slice(0,-1):t}).filter(function(t){return t.length>1&&STOP2.indexOf(' '+t+' ')<0})}
function setOf(a){var o={};a.forEach(function(t){o[t]=1});return o}
function sset(k){return RX.sv[k]||(RX.sv[k]=setOf(toks(hay(S[k]))))}
function idf(t){if(!RX.df){RX.df={};RX.N=S.length;for(var k=0;k<S.length;k++)Object.keys(sset(k)).forEach(function(x){RX.df[x]=(RX.df[x]||0)+1})}return Math.log((RX.N+1)/((RX.df[t]||0)+1))+0.1}
function vec(parts){var v={};parts.forEach(function(p){toks(p[0]).forEach(function(t){v[t]=Math.max(v[t]||0,p[1])})});
  Object.keys(v).forEach(function(t){var sy=SYN[t];if(sy)toks(sy).forEach(function(u){if(!(u in v))v[u]=v[t]*0.3})});return v}
/* known: count only words that occur somewhere in the slides (his casual words like "cuz" cannot match a slide); two words at least */
function fit(v,set,known){var a=0,b=0,n=0;idf('');Object.keys(v).forEach(function(t){if(known&&!RX.df[t])return;var w=v[t]*idf(t);b+=w;if(set[t]){a+=w;n++}});return b&&n>=2?a/b:0}
function nvec(n){var key=n.id+':'+(n.u||0);if(RX.nv[n.id]&&RX.nv[n.id].key===key)return RX.nv[n.id];var k=slideK(n.at);
  var o={key:key,v:vec([[words(n)+' '+(n.cue||''),1],[sTitle(k,n.at)+' '+(k>=0?plain(S[k].key||''):n.at.key||''),0.5]]),set:setOf(toks(words(n)+' '+(n.cue||'')+' '+sTitle(k,n.at))),rel:null};RX.nv[n.id]=o;return o}
function relSlides(n){var o=nvec(n);if(o.rel)return o.rel;var k0=slideK(n.at),r=[];
  for(var k=0;k<S.length;k++){var s=S[k];if(k===k0||s.finish||s.hero)continue;var f=fit(o.v,sset(k),true);if(f>=REL_T||(f>=0.3&&k0>=0&&Math.abs(k-k0)<=4&&s.ch===S[k0].ch))r.push([k,f])}
  r.sort(function(a,b){return b[1]-a[1]});o.rel=r.slice(0,REL_N);return o.rel}
/* notes written elsewhere that are about slide k, best first */
function relatedTo(k){var o=[];list().forEach(function(n){if(slideK(n.at)===k)return;relSlides(n).forEach(function(x){if(x[0]===k)o.push([n,x[1]])})});
  return o.sort(function(a,b){return b[1]-a[1]}).map(function(x){return x[0]})}
/* notes about a book question: written on it, or whose words the question and its answer hold */
function qPage(q){if(!q)return -1;var si=q.lsec!=null?q.lsec:q.sec,k=IDX[q.ch+':practice-s'+SECLOC[si]];return k==null?(CHI[q.ch]?CHI[q.ch].first:-1):k}
function relatedQ(q){var set=setOf(toks(plain(q.prompt||'')+' '+plain(q.why||'')+' '+(q.orig||''))),pk=qPage(q),o=[];
  list().forEach(function(n){var f=n.at.q===q.id?2:fit(nvec(n).v,set,true)+(slideK(n.at)===pk?0.15:0);if(f>=REL_T)o.push([n,f])});
  return o.sort(function(a,b){return b[1]-a[1]}).map(function(x){return x[0]})}
/* the search: most of the query's (weighted) words in his note, or in the slide it is on (by meaning, at a lower weight) */
function searchNotes(q){var v=vec([[q,1]]);if(!Object.keys(v).length)return [];var o=[];
  list().forEach(function(n){var k=slideK(n.at),f=Math.max(fit(v,nvec(n).set),k>=0?0.7*fit(v,sset(k)):0);if(f>=0.6)o.push([n,f])});
  return o.sort(function(a,b){return b[1]-a[1]}).map(function(x){return x[0]})}
/* for a tutor reply: notes on this slide or question, or about it, whose words the reply also uses */
function forReply(o){var pool=o.qid?relatedQ(qItem(o.qid)||{}):o.k!=null&&o.k>=0?notesAt({ch:S[o.k].ch,sl:S[o.k].id}).concat(relatedTo(o.k)):[];
  var set=setOf(toks(o.text||''));return pool.filter(function(n){return fit(nvec(n).v,set,true)>=0.3}).slice(0,o.max||1)}

/* for the tutor (design/tutor2.js) */
function compose(k,qid){if(k==null||!S[k])return;openPanel(k,{qid:qid,fresh:true,force:true,focusText:true})}
function forTutor(ch){return list(ch).slice(-20).map(function(n){return {slide:sTitle(slideK(n.at),n.at),kind:KINDS[n.kind],question:n.cue||'',note:words(n).slice(0,400),status:STL[st(n)]}})}
var api={list:list,get:get,status:st,words:words,guard:guard,guardFix:guardFix,applyFix:applyFix,compose:compose,openPanel:openPanel,closePanel:closePanel,
  openBook:function(ch){showBook({p:'book',ch:ch||curCh().id,f:'all'})},closeBook:closeBook,isOpen:bookOpen,panelOpen:function(){return P.open},forTutor:forTutor,
  count:function(ch){return list(ch).length},session:function(){return V.sess},route:function(){return V.r},start:startSession,oldList:oldList,key:bkey,
  /* for tests/notes_check (the exact prompt the page sends) */
  open:function(id){var n=get(id);if(n)openNote(n)},rel:{slides:relSlides,to:relatedTo,q:relatedQ,search:searchNotes,reply:forReply},
  qa:{atFor:atFor,checkPrompt:checkPrompt,fixPrompt:fixPrompt,slideText:function(k){return sText(S[k])}}};
window.__notes=api;
return api;
})();
