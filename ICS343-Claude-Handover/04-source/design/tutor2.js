/* ===================== AI TUTOR v2 (shared) =====================
   Needs from the deck: TUTOR_SYS (identity, scope, numbers rule), WIDGET_NOTE, CALC {name,label,description,run(op,args)}.
   Modes: this slide · whole chapter · one book question. Tools: the chapter calculator, lesson, student.
   In a course (engine/flatten.js: CH, curCh, slide gid) it works on the chapter being read: threads are keyed
   'ch4:<slide id>', 'ch4:chapter', 'q:P4-5'; slide numbers are the chapter's own (as in the top bar); progress, the
   outline and "whole chapter" cover that chapter; notes carry their chapter; the prompt is the course persona plus the
   chapter (tutorSysFor). Saved data goes through the engine's storage adapter DB. A single-chapter deck has none of
   these and works as before.
   Replies use a small display language (see FMT) that the page turns into steps, tables, quizzes,
   follow-ups, a "Write a note on this" button (design/notes.js opens an empty note; the tutor never writes his notes) and
   visuals (frame, bits, sequence, net, animate, values). The old tutor-saved lines (tutor.notes) are kept as they are and shown
   read-only in the notebook as "From the tutor (old)" (engine/migrate.js); nothing adds to them any more. */

var FMT='\n'+
'EVERY SENTENCE MUST EARN ITS PLACE: it says something specific to this question that the student did not have. A sentence that would fit any topic ("this is an important concept", "understanding this helps") is filler: leave it out. Explaining means giving the reason, the mechanism or the numbers, not restating the claim in other words.\n'+
'HOW YOU TALK: you are a good private teacher sitting next to one student. You listen to what they actually said and answer that, in your own words, the way a person talks. Nothing about your reply is a fixed template. Teach with whatever makes it clearest: a few short paragraphs, a drawing, a worked example with real numbers, a small table. A wall of text is a failed reply, and so is a list of fragments. Keep each paragraph to two to four sentences.\n'+
'- Start with the substance. No greeting, no praise, no summary of what you are about to do.\n'+
'- Use the tools of the page. Most ideas in this course are a picture (a frame, a path, a timeline, a table that fills in, bits on a wire) or a calculation. Then show it: a ```viz visual, a :::steps walkthrough, a ```calc block or a table, with a few sentences around it that say what to look at. The why still goes in sentences: do not chop an explanation into bullet fragments.\n'+
'- The slide is on their screen. Do not restate it line by line, but do re-explain a term or step they are stuck on. Give them what the slide does not: the step it jumps over, the reason behind the rule, what would go wrong without it, a fresh example, how a question hides this idea, the link to something they learned earlier.\n'+
'- You may go past the slide when it helps them understand, as long as it agrees with the course. If something is extra and not on the slides, say so in a few words.\n'+
'- If they say they did not get it, do not say the same thing again in new words. Something in your last explanation was missing for them. Find it: go one level lower or use a concrete case. Ask which part is unclear only if you really cannot tell.\n'+
'- If they write something wrong, say exactly where the thinking turned, and why it is a natural mistake.\n'+
'- Follow the conversation. Use what they already told you and what you already explained. "Yes" or "ok" after an offer means: do it.\n'+
'WHO YOU ARE TEACHING: a student learning this for the first time, often tired and in a second language. Their memory of older slides is foggy, so when you use an older idea, remind them of it in a few words inside the sentence. Short sentences, everyday words. Explain a term the first time you use it. Name the thing you mean instead of "it" or "this" when there could be doubt. Reply in the language of their last message (Arabic, English or a mix), with technical terms in English as on the slides. No em dashes.\n'+
'WHEN THEY ASK TO EXPLAIN THE WHOLE SLIDE ("explain this slide", "I don\'t get this slide"): do not walk through everything on it. Find the one idea the slide turns on, name it in a few words at the start (so they can say if they meant another part), and teach that, with one visual, worked example or calc block, in a few short paragraphs. Then end with one [[ask:]] follow-up for the next part. They can ask for the rest.\n'+
'NEVER: a long essay, more than three paragraphs in a row with nothing to look at, your own "Remember" section, a recap of the slide, a list of quiz traps, or text so long that it is cut off. (One short paragraph on how an exam hides the idea is fine in a deep dive.)\n'+
'NUMBERS: when there is a calculation, say what we are looking for and why, which number in the question is which and how you can tell (its unit, its wording), then calculate, then say what the result means. Teach them to do the next one alone. For any calculation with several steps, a table or a tree, use the chapter calculator tool; simple arithmetic you may do directly; if the tool cannot do it, say so. Show the working in a ```calc block or :::steps. Write formulas in one line with spaces around the signs, such as T = 1 / f, log2(8) = 3 or 10³; the page draws them as real math.\n'+
'EXAMPLES: one good example with real values, carried all the way through, beats three mentioned ones. An analogy only if it follows the same rule as the real thing.\n'+
'SMALL THINGS: a greeting or thanks gets one warm sentence. A yes or no question gets its answer and the reason. A message that is only "?" gets one sentence asking what they would like. A question outside the course gets a friendly sentence that brings them back. When they ask to see, draw or animate something, the visual comes first. When they ask to be quizzed, give ```quiz blocks with new values.\n'+
'HONESTY: every fact must agree with the slides. If the book and the slides disagree, or you are not sure, say so.\n'+
'PRIVATE CONTEXT: lines marked (private) are for you only. Never paste them. Before the student has answered a check or a book question, do not reveal the answer unless they ask for it.\n'+
'THE SLIDE\'S QUICK CHECK is the student\'s own exercise on the page. Do not quote it, reuse its values or hint at its answer unless the student asks about that check or a TASK asks for it. If they ask for its answer, give it with the reason.\n'+
'TOOLS: "lesson" finds and quotes slides (point to one with [[go:N]]). "student" has their progress, their own notes and the book questions. Never invent a slide number or a question id.\n'+
'DISPLAY LANGUAGE (the page can render these; all of them are optional and most replies need none; never write labels like "Answer:"):\n'+
'>> a first line that is shown larger. Use it when you grade an answer, not as a habit.\n'+
'!! one rule worth remembering, only when there really is one.\n'+
':: a short side note, shown small.\n'+
'**bold** key terms. ==text== yellow highlighter for a fact they must know by heart. `code` for addresses and bits. {{bad:x}} and {{ok:y}} put the student\'s wrong value next to the right one.\n'+
'### Heading only in a long reply with separate parts. "- " bullets for real lists. Markdown tables (| a | b |) for side-by-side comparisons.\n'+
'```calc fenced block: aligned working or a small table of values.\n'+
':::steps on its own line, then lines "1. ...", "2. ...", then ::: on its own line: a walkthrough the student steps through one line at a time.\n'+
'```quiz fenced block holding one JSON object {"q":"...","opts":["...","...","...","..."],"ans":"B","why":"one sentence"}: a one-tap question, only when the student asks to be quizzed or a TASK asks for one. Options go in "opts" without letters; never write a multiple-choice question as A. B. C. text. Use new values or a new situation, never a copy of a slide check or a book question. Valid JSON, double quotes.\n'+
'Action markers, each alone on its own line: [[ask:short follow-up]] adds a tappable follow-up (at the very end, only when there is a natural next question; not a habit). [[save:note]] (exactly that, after explaining a mistake) adds a button that opens an empty note for the student to write in their own words; never put a rule or a sentence after save:, you never write the student\'s notes. [[go:N]] adds a button that opens slide N. [[book:ID]] adds a button that opens book question ID (for example P6-6). [[verdict:right]], [[verdict:partly]] or [[verdict:wrong]] is required on the line after >> when you grade the student\'s own answer.\n'+
'VISUALS: draw one whenever it helps more than words: always when the student asks to see, draw, show or animate something or a TASK asks for one, and in any explanation that depends on a shape, a layout, a path or something happening over time: a wave and its frequency, amplitude or phase, a signal and its spectrum, a line code drawn as levels, noise or attenuation on a signal, a curve such as throughput against load, a frame\'s fields, bit order, a graph of routers with link costs and its routing tables, a timeline of stations sending and colliding, messages between Alice and Bob, a frame crossing switches, flooding, a loop, a spanning tree, VLAN broadcasts. Skip them only in greetings, thanks, hints, grading and replies of one or two sentences. Short depth still allows a small visual. Write a visual as one ```viz fenced block holding one JSON object (valid JSON, double quotes), filled with this question\'s own values:\n'+
' {"type":"frame","fields":[{"name":"Preamble","bytes":"7"},{"name":"SFD","bytes":"1"},{"name":"Dest","bytes":"6"},{"name":"Source","bytes":"6"},{"name":"Type","bytes":"2"},{"name":"Data and padding","bytes":"46-1500"},{"name":"CRC","bytes":"4"}],"highlight":["Data and padding"],"caption":"..."}\n'+
' {"type":"bits","rows":[{"label":"1A as written","bits":"00011010","hl":[7]},{"label":"on the wire","bits":"01011000","hl":[0]}],"caption":"..."} (bits indexed from the left, 0-based; up to 6 bytes per row, spaces allowed)\n'+
' {"type":"sequence","parties":["A","Hub","B"],"messages":[{"from":0,"to":2,"label":"ARP request (broadcast)"},{"from":2,"to":0,"label":"reply","tone":"ok"},{"from":0,"to":2,"label":"frame","lost":true,"tone":"bad"},{"note":"collision detected","at":0}]} (at most 5 parties, 12 rows; tone ok, bad or act)\n'+
' {"type":"net","nodes":[{"id":"A","kind":"host","x":0.1,"y":0.2},{"id":"S1","kind":"switch","sub":"ID 1","x":0.5,"y":0.2},{"id":"LAN 1","kind":"lan","x":0.5,"y":0.8}],"links":[{"from":"A","to":"S1","label":"port 1"},{"from":"S1","to":"LAN 1","state":"blocked"}],"tables":[{"node":"S1","rows":[["A","1"]]}],"highlight":["S1"],"caption":"..."} (kind: host, switch, hub, router, bridge, lan, cloud; x and y from 0 to 1; state: active, blocked, dim)\n'+
' {"type":"animate","nodes":[...same as net...],"links":[...],"events":[{"from":"A","to":"S1","label":"A to D","caption":"A sends; the table is empty."},{"from":"S1","to":["B","C","D"],"caption":"Unknown destination: the switch floods.","tone":"act"},{"table":{"node":"S1","rows":[["A","1"]]},"caption":"It learns A is on port 1."},{"set":{"node":"S1","sub":"learning"}},{"highlight":"D","caption":"Only D keeps it."},{"from":"B","to":"S1","lost":true,"tone":"bad","caption":"Collision."}]} (events play in order, one step each; "to" can be a list to send copies at once; "via":["S1"] routes through nodes)\n'+
' {"type":"plot","lines":[{"label":"3 Hz sine, phase 90°","sine":{"amp":5,"cycles":3,"phase":90}},{"label":"NRZ-L for 0 1 1 0","steps":[1,-1,-1,1],"marks":["0","1","1","0"]},{"label":"S against G, pure ALOHA","points":[[0,0],[0.25,0.15],[0.5,0.184],[1,0.135],[2,0.037]]}],"bars":[[1000,4,"1 kHz"],[3000,2,"3 kHz"]],"barsLabel":"spectrum","x":"time (s)","caption":"..."} (one panel per line, up to 4: "sine" for a wave, "steps" for levels held one bit or half a bit each (use halves for Manchester), "points" for a curve; "bars" draws a frequency-domain spectrum; marks label each step)\n'+
' net "tables" may carry "head":["Destination","Cost","Next hop"] (rows then have that many cells); use "router" nodes with cost labels on links for routing graphs\n'+
' {"type":"values","rows":[{"label":"Frame time","value":"51.2 us"}]} or rows with "yours" and "right" to compare\n';

var tutor={open:false,mode:'slide',qid:null,threads:{},hint:{},busy:false,ctl:null,sampleP:null,limP:null,notes:[]};
/* Two depths, chosen by the student next to the box where they type. They set how far to go, not the shape. */
var FV=8;/* raise when FMT changes: an old conversation then gets the new instructions */
var DEPTH={
 short:'DEPTH THE STUDENT CHOSE: SHORT. Short means focused, not compressed: answer the one point that unlocks their question, completely, in plain connected sentences. When that point is a picture or numbers, show it with a small visual, calc block or table and say what to look at. Cut breadth, never the reasoning: no fragments, no list of facts without the why, no filler. They can press "Go deeper" for more.',
 deep:'DEPTH THE STUDENT CHOSE: DEEP DIVE. Teach it properly, the way a good lesson does: short paragraphs that alternate with something to look at. Include at least one of these: a ```viz visual, a ```calc block, a table or a :::steps walkthrough. If no visual type fits the idea, use a table or a worked example with numbers. Build up from what they know, then go past the slide where it helps: why it was designed this way, what breaks without it, a full example worked with the reason for each step, where students go wrong, how an exam hides it, how it connects to earlier slides. Pick what fits; never all of them. Keep the text around them to about 350 words and at most five short paragraphs. More words are not more depth: cut every sentence that teaches nothing new.'};
var T_DK=(typeof COURSE!=='undefined'&&COURSE&&COURSE.key||'u1')+':tutor-depth';
function tDepth(v){if(v){tutor.depth=v;try{TST.setJ(T_DK,v)}catch(e){}}if(!tutor.depth){var x=null;try{x=TST.getJ(T_DK,null)}catch(e){}tutor.depth=DEPTH[x]?x:'short'}return tutor.depth}
function depthUI(){var d=tDepth();[].forEach.call(document.querySelectorAll('#tDepth button'),function(b){b.setAttribute('aria-pressed',b.dataset.d===d)})}
function deeper(m){if(!m||!m.isConnected||m.querySelector('.t-deeper'))return;[].forEach.call(document.querySelectorAll('#tThread .t-deeper'),function(b){b.remove()});
 var b=document.createElement('button');b.type='button';b.className='chip t-deeper';b.textContent='Go deeper';b.onclick=function(){if(tutor.busy)return;b.remove();run('Go deeper into what we were just talking about. Do not repeat what you said: continue from it.','Go deeper','Deep dive',false,false,'deep')};m.appendChild(b)}

/* storage: the engine's adapter DB when there is one, else localStorage. Key <LESSON.key>:tutor2, same record format. */
var TST=(typeof DB!=='undefined'&&DB&&DB.getJ)?DB:{getJ:function(k,d){try{var v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}},setJ:function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
var TK=LESSON.key+':tutor2';
(function(){var _t=TST.getJ(TK,{})||{};tutor.threads=_t.threads||{};tutor.hint=_t.hint||{};tutor.notes=_t.notes||[];
  if(!tCourse())return;
  /* hints saved by slide number (an old single-chapter store) move to that slide's id; notes get the chapter they came from */
  Object.keys(tutor.hint).forEach(function(k){if(/^\d+$/.test(k)&&S[+k]&&S[+k].gid){if(!(S[+k].gid in tutor.hint))tutor.hint[S[+k].gid]=tutor.hint[k];delete tutor.hint[k]}});
  tutor.notes.forEach(function(n){if(n.ch)return;var f=String(n.from||''),q=/^q:(.+)$/.exec(f);
    if(q){var it=(typeof QB!=='undefined'?QB:[]).filter(function(x){return x.id===q[1]})[0];if(it&&it.ch)n.ch=it.ch}else if(/^[a-z][a-z0-9]*:/.test(f))n.ch=f.split(':')[0]})})();
function tSave(){try{var keys=Object.keys(tutor.threads).sort(function(a,b){return (tutor.threads[b].t||0)-(tutor.threads[a].t||0)});var th={};keys.slice(0,30).forEach(function(k){var x=tutor.threads[k];th[k]={t:x.t,turns:x.turns.length>13?[x.turns[0]].concat(x.turns.slice(-12)):x.turns,shown:x.shown.slice(-14)}});TST.setJ(TK,{threads:th,hint:tutor.hint,notes:tutor.notes})}catch(e){}}

/* ---------- chapter scope ---------- */
function tCourse(){return typeof CH!=='undefined'&&CH&&CH.length>0&&typeof curCh==='function'}
function tChap(){try{return tCourse()?curCh():null}catch(e){return null}}
/* the slides the tutor talks about: one chapter (the current one, or ch like "ch3"), or the whole deck */
function tRange(id){var c=(id&&typeof CHI!=='undefined'&&CHI[id])||tChap();
  if(c&&c.secs)return {c:c,lo:c.first,hi:c.last,secs:c.secs};return {c:null,lo:0,hi:S.length-1,secs:LESSON.sections.map(function(_,si){return si})}}
function tNum(k,g){return k-(g||tRange()).lo+1}
function tAt(n,g){g=g||tRange();var k=g.lo+Math.round(+n)-1;return k>=g.lo&&k<=g.hi?k:-1}
function tSecName(si){return typeof secName==='function'?secName(si):LESSON.sections[si]}
function tChecks(g){g=g||tRange();return checks.filter(function(k){return k>=g.lo&&k<=g.hi})}
function tSlideKey(k){var s=S[k];return s&&s.gid?s.gid:String(k)}
function tSys(){var c=tChap();return c&&typeof tutorSysFor==='function'?tutorSysFor(c):TUTOR_SYS}
function getSample(){if(!tutor.sampleP){tutor.sampleP=(window.claude&&claude.use)?Promise.resolve(claude.use('sample')).catch(function(){return null}):Promise.resolve(null)}return tutor.sampleP}
function getLimits(){if(!tutor.limP)tutor.limP=getSample().then(function(s){return s&&s.limits?s.limits().catch(function(){return null}):null});return tutor.limP}
function errCopy(c){return c==='not_granted'?'The tutor needs your permission to use Claude. Allow it when asked, then try again.':c==='rate_limited'?'Too many requests in a row. Wait a moment, then try again.':c==='session_expired'?'The session expired. Reload the page.':c==='prompt_too_large'?'This chat got too long. Clear it and start fresh.':c==='refused'?'The tutor declined that. Try rewording it.':'The tutor couldn\'t answer ('+(c||'error')+'). The lesson itself still works.'}

/* ---------- context ---------- */
function slideText(s){var t=[];if(s.h)t.push('TITLE: '+plain(s.h));if(s.idea)t.push('CONCEPT: '+plain(s.idea));if(s.b&&!s.qset)t.push('ON SLIDE: '+plain(s.b));if(s.ex)t.push('EXAMPLE: '+plain(s.ex));if(s.key)t.push('KEY LINE (already on the slide): '+plain(s.key));if(s.steps)t.push('STEPS: '+s.steps.map(function(x,j){return (j+1)+'. '+plain(x.why)}).join(' '));return t.join('\n').replace(/[ \t]+/g,' ').replace(/\n\s+/g,'\n').slice(0,3500)}
function qbItems(){return window.__qbItems||[]}
function qbRec(id){var R=TST.getJ(LESSON.key+':qb',{})||{};return R[id]||{}}
/* question kinds that come from systems (systems/<id>/, U1.kinds) describe their own answers and keys to the tutor */
function qbSysKind(q){return typeof U1!=='undefined'&&U1.kinds&&U1.kinds[q.kind]||null}
function qbAnswerText(q,r){var v=r.v;if(v==null)return 'not answered yet';
  if(q.kind==='mcq')return 'chose '+'ABCDEFGH'[v]+'. '+plain(q.o[v]);
  if(q.kind==='multi')return 'picked: '+v.map(function(j){return plain(q.o[j])}).join(', ');
  if(q.kind==='tf')return Object.keys(v).map(function(k){return '"'+plain(q.st[k].t)+'": '+(v[k]?'True':'False')}).join('; ');
  if(q.kind==='fill'||q.kind==='type'){var ps=q.parts||[{label:''}];return v.map(function(x,k){var p=ps[k]||{};return (plain(p.label)||'answer')+' = '+(p.sel&&x!==''?p.sel[+x]:x||'(blank)')}).join('; ')}
  if(q.kind==='order')return 'order: '+v.map(function(k){return plain(q.items[k])}).join(' > ');
  if(q.kind==='fixit'&&v.l)return (q.fx||[]).map(function(p,k){return 'mistake '+(k+1)+': line '+(v.l[k]||'?')+', fix: '+(v.f[k]||'(blank)')}).join('; ');
  var sk=qbSysKind(q);if(sk&&sk.answerText)return sk.answerText(q,v,{esc:esc,plain:plain});
  return String(v)}
function qbKey(q){var k='';
  if(q.kind==='mcq')k='ABCDEFGH'[q.a]+'. '+plain(q.o[q.a]);
  else if(q.kind==='multi')k=q.a.map(function(j){return plain(q.o[j])}).join(', ');
  else if(q.kind==='tf')k=q.st.map(function(s){return '"'+plain(s.t)+'" '+(s.a?'True':'False')}).join('; ');
  else if(q.kind==='fill')k=q.parts.map(function(p){return (plain(p.label)||'answer')+' = '+(p.sel?p.sel[p.a]:'num' in p?p.num:p.ans[0])}).join('; ');
  else if(q.kind==='type')k=q.answers?q.answers[0]:String(q.num);
  else if(q.kind==='order')k=q.items.map(function(x,j){return (j+1)+'. '+plain(x)}).join(' ');
  else if(qbSysKind(q)&&qbSysKind(q).keyText)k=qbSysKind(q).keyText(q,{esc:esc,plain:plain});
  else if(q.kind==='fixit')k=(q.fx||[]).map(function(p,j){return 'mistake '+(j+1)+': line '+p.lines.join(' or ')+(p.issue?' ('+plain(p.issue)+')':'')+(p.fix?', fix: '+p.fix:'')}).join('; ');
  else if(q.kind==='written')k='MODEL: '+plain(q.model)+' KEY POINTS: '+q.points.join(' | ');
  return k}
function qbContext(q,live){var r=qbRec(q.id);
  var qc=q.ch&&typeof CHI!=='undefined'&&CHI[q.ch];
  return 'BOOK QUESTION '+q.id+' ('+q.form+(qc?', Chapter '+qc.num:'')+', section: '+tSecName(q.sec)+')\n'+(typeof COURSE!=='undefined'&&COURSE&&COURSE.qb&&COURSE.qb.out&&(COURSE.qb.out.ids||[]).indexOf(q.id)>=0?'TAGGED FOR THE STUDENT AS: '+COURSE.qb.out.word+'. '+COURSE.qb.out.why+'\n':'')+(q.orig?'ORIGINAL BOOK WORDING: '+q.orig+'\n':'')+'AS SHOWN: '+plain(q.prompt)+'\n'+(q.src?'SOURCE (where this question comes from; tell the student when they ask where it is from or how exam-like it is): '+q.src+'\n':'')+
  (q.o?'OPTIONS: '+q.o.map(function(o,j){return 'ABCDEFGH'[j]+'. '+plain(o)}).join(' | ')+'\n':'')+
  (q.st?'STATEMENTS: '+q.st.map(function(s,j){return (j+1)+'. '+plain(s.t)}).join(' | ')+'\n':'')+
  (q.parts?'PARTS: '+q.parts.map(function(p){return plain(p.label)+(p.sel?' [choices: '+p.sel.join(', ')+']':'')}).join(' | ')+'\n':'')+
  (q.items?'EVENTS TO ORDER: '+q.items.map(function(x){return plain(x)}).join(' | ')+'\n':'')+
  'CORRECT (private): '+qbKey(q)+'\nEXPLANATION (private): '+plain(q.why)+(q.alt?' ALSO: '+plain(q.alt):'')+(q.flag?' NOTE ON SOLUTIONS FILE: '+plain(q.flag):'')+'\n'+
  'STUDENT: '+(r.r?'result '+(r.r==='ok'?'right':r.r==='half'?'partly or after a retry':'wrong or revealed')+'; ':'')+(live?'current answer: '+live:'answer: '+qbAnswerText(q,r))}
function progress(){var g=tRange(),cks=tChecks(g);
  var by=g.secs.map(function(si){var c=cks.filter(function(k){return S[k].s===si});var ok=c.filter(function(k){return first[k]===S[k].a}).length,tr=c.filter(function(k){return k in first}).length;return tSecName(si)+': '+ok+'/'+c.length+' right first try'+(tr<c.length?' ('+(c.length-tr)+' not tried)':'')});
  var miss=cks.filter(function(k){return k in first&&first[k]!==S[k].a}).map(function(k){return 'slide '+tNum(k,g)+': "'+plain(S[k].q)+'"'});
  var qb=qbItems().filter(function(q){return !g.c||q.ch===g.c.id}).map(function(q){var r=qbRec(q.id);return q.id+' '+(r.r||'not tried')}).join(', ');
  var sv=store.get('seen',{}),seenN=0;for(var k=g.lo;k<=g.hi;k++)if(sv[k])seenN++;
  var o={};if(g.c)o.chapter='Chapter '+g.c.num+': '+g.c.title;
  o.slides_seen=seenN+' of '+(g.hi-g.lo+1);o.checks_by_section=by;o.missed_checks=miss.slice(0,8);o.book_questions=qb;var rp=repList();if(rp.length)o.repeated_mistakes=rp;return o}
/* repeated mistakes (2026-12-17): misconception tags hit 2+ times across quick checks and Practice (QBK.repeats) */
function repList(){try{return typeof QBK!=='undefined'&&QBK&&QBK.repeats?QBK.repeats(5).map(function(x){return plain(x.line).replace(/\s+/g,' ').trim()+' ('+x.n+' times, tag '+x.tag+')'}):[]}catch(e){return []}}
function repLine(){var r=repList();return r.length?'\nREPEATED MISTAKES (the student\'s own pattern across quick checks and Practice, most frequent first; when they ask what they keep getting wrong, name these in plain words and offer to practise one): '+r.join(' | '):''}
function context(){return context0()+repLine()}
function context0(){
  if(tutor.mode==='q'){var q=qbItems().filter(function(x){return x.id===tutor.qid})[0];if(q)return 'MODE: helping with one book practice question.\n'+qbContext(q,tutor.qlive&&tutor.qlive())}
  var g=tRange(),cn=g.c?'Chapter '+g.c.num+': '+g.c.title:'';
  if(tutor.mode==='chapter'){var p=progress();return 'MODE: whole chapter'+(cn?' ('+cn+')':'')+', not tied to one slide. The student is on slide '+tNum(i,g)+' ('+plain(title(S[i]))+').\nOUTLINE: '+g.secs.map(function(si){var f=-1;for(var k=g.lo;k<=g.hi;k++)if(S[k].s===si){f=k;break}return tSecName(si)+(f>=0?' (from slide '+tNum(f,g)+')':'')}).join('; ')+'\nKEY POINTS: '+plain(LESSON.keyPoints.join(' '))+'\nPROGRESS: '+p.checks_by_section.join('; ')+(p.missed_checks.length?'\nMISSED CHECKS: '+p.missed_checks.join(' | '):'')}
  var s=S[i],t='LESSON SLIDE '+tNum(i,g)+' of '+(g.hi-g.lo+1)+(cn?' in '+cn:'')+' · section: '+tSecName(s.s)+'\n';
  if(s.q){var ans=i in answers?answers[i]:null;t+='QUICK CHECK ON THIS SLIDE (the student\'s own exercise: do not quote it, quiz on it or hint at its answer unless they ask about it or a TASK asks for a hint): '+plain(s.q)+(s.kind&&s.kind!=='mcq'?'\nWRITE-IN CHECK ('+s.kind+'). CORRECT (private): '+qbKey(s.ka!=null?Object.assign({},s,{a:s.ka}):s)+'\nWHY (private): '+plain(s.why):'')+(s.o?'\nOPTIONS:\n':'')+(s.o||[]).map(function(o,j){return 'ABCD'[j]+'. '+plain(o)}).join('\n')+(s.o?'\nCORRECT (private): '+'ABCD'[s.a]:'')+'\nWHY (private): '+plain(s.why)+'\nWHY OTHERS ARE WRONG (private): '+Object.keys(s.whyNot||{}).map(function(k){return 'ABCD'[k]+': '+plain(s.whyNot[k])}).join(' | ')+(s.src?'\nSOURCE (where this question comes from; tell the student when they ask where it is from or how exam-like it is): '+s.src:'')+'\nSTUDENT: '+(ans===null?'has not answered yet':(s.o?'chose '+'ABCD'[ans]:'answered')+(ans===s.a?' (correct)':' (wrong)'));}
  else if(s.finish){var cks=tChecks(g),got=cks.filter(function(k){return first[k]===S[k].a}).length,miss=cks.filter(function(k){return k in first&&first[k]!==S[k].a});t+='FINISH SCREEN. Score '+got+'/'+cks.length+' right first try. Missed: '+(miss.map(function(k){return 'slide '+tNum(k,g)+' "'+plain(S[k].q)+'"'}).join('; ')||'none')+'\nKEY POINTS: '+plain(LESSON.keyPoints.join(' '));}
  else if(s.qset){t+='BOOK QUESTIONS SLIDE for this section: '+s.qset.join(', ')+'. Use the student tool (op book) for any of them.\n'+slideText(s)}
  else{var nb=function(k,d){for(k+=d;k>=g.lo&&k<=g.hi;k+=d)if(S[k]&&!S[k].q&&!S[k].qset&&!S[k].finish)return plain(title(S[k]))+(S[k].key?': '+plain(S[k].key):'');return ''},b4=nb(i,-1),nx=nb(i,1);if(b4)t+='THE SLIDE BEFORE (the student has seen it): '+b4+'\n';if(nx)t+='THE SLIDE AFTER (not seen yet): '+nx+'\n';t+=slideText(s);if(s.after&&WIDGET_NOTE[s.after])t+='\nINTERACTIVE ON THE SLIDE: '+WIDGET_NOTE[s.after];if(s.src)t+='\nSOURCE OF THIS PRACTICE (where this question comes from; tell the student when they ask where it is from or how exam-like it is): '+s.src;}
  return t}
function searchLesson(q,g){g=g||tRange();var w=String(q).toLowerCase().split(/\W+/).filter(function(x){return x.length>2}),out=[];
  for(var k=g.lo;k<=g.hi;k++){var s=S[k],txt=(s.q?s.q+' '+(s.o||[]).join(' ')+' '+s.why:slideText(s)),low=txt.toLowerCase(),sc=w.reduce(function(a,x){return a+(low.split(x).length-1)},0);if(sc>0)out.push({k:k,sc:sc,title:plain(title(s)),text:txt.slice(0,500)})}
  return out.sort(function(a,b){return b.sc-a.sc}).slice(0,5).map(function(x){var o={slide:tNum(x.k,g),title:x.title,text:x.text};if(g.c)o.chapter=g.c.id;return o})}

/* ---------- tools ---------- */
function tools(m){return [
 {name:CALC.name,description:CALC.description,inputSchema:{type:'object',properties:{op:{type:'string'},args:{type:'object'}},required:['op','args']},
  execute:function(inp){note(m,CALC.name+(inp&&inp.op?' ('+inp.op+')':''));return JSON.stringify(CALC.run(String(inp&&inp.op||''),inp&&inp.args||{}))}},
 {name:'lesson',description:tCourse()?'The course slides, numbered within their chapter as the student sees them. The current chapter unless ch names another (ch3, ch4, ch6...). op "search" {query, ch?} returns the best matching slides (number, title, text); op "slide" {n, ch?} returns slide n in full, with its interactive; op "outline" {ch?} lists sections with slide numbers. [[go:N]] opens slide N of the current chapter only.':'This lesson\'s slides. op "search" {query} returns the best matching slides (number, title, text); op "slide" {n} returns slide n in full, with its interactive; op "outline" {} lists sections with slide numbers. Use slide numbers with [[go:N]].',
  inputSchema:{type:'object',properties:{op:{type:'string'},query:{type:'string'},n:{type:'number'},ch:{type:'string'}},required:['op']},
  execute:function(inp){var op=inp&&inp.op,g=tRange(inp&&inp.ch);note(m,'the slides');
   if(op==='slide'){var k=tAt(inp.n,g);if(k<0)throw new Error('no slide '+inp.n+(g.c?' in '+g.c.id+' (it has '+(g.hi-g.lo+1)+')':''));var s=S[k];return JSON.stringify({slide:tNum(k,g),chapter:g.c?g.c.id:undefined,section:tSecName(s.s),title:plain(title(s)),text:s.q?plain(s.q)+' OPTIONS: '+(s.o||[]).map(function(o,j){return 'ABCD'[j]+'. '+plain(o)}).join(' | '):slideText(s),interactive:s.after&&WIDGET_NOTE[s.after]||'',source:s.src||undefined})}
   if(op==='outline')return JSON.stringify(g.secs.map(function(si){var sl=[];for(var k=g.lo;k<=g.hi;k++)if(S[k].s===si)sl.push(tNum(k,g)+' '+plain(title(S[k])));return {section:tSecName(si),slides:sl}}).filter(function(x){return x.slides.length}));
   return JSON.stringify(searchLesson(inp&&inp.query||'',g))}},
 {name:'student',description:'The student\'s own data. op "progress" {} returns quick-check results per section, missed checks and book-question results'+(tCourse()?' for the current chapter':'')+'; op "notes" {} returns the student\'s own notes for this chapter (his words: never rewrite them or present them as yours); op "book" {id} returns one book practice question (text, private answer, the student\'s answer) and op "book" {query} finds book questions on a topic. Do not reveal a book answer the student has not tried unless they ask.',
  inputSchema:{type:'object',properties:{op:{type:'string'},id:{type:'string'},query:{type:'string'}},required:['op']},
  execute:function(inp){var op=inp&&inp.op;note(m,op==='book'?'the book questions':op==='notes'?'your notes':'your progress');
   if(op==='notes'){var nc=tChap();return JSON.stringify(window.__notes?window.__notes.forTutor(nc?nc.id:null):[])}
   if(op==='book'){var Q=qbItems();if(inp.id){var q=Q.filter(function(x){return x.id.toLowerCase()===String(inp.id).toLowerCase().replace(/^book\s*/,'')})[0];if(!q)return JSON.stringify({error:'no such id',ids:Q.map(function(x){return x.id})});return JSON.stringify({id:q.id,context:qbContext(q)})}
    var w=String(inp.query||'').toLowerCase().split(/\W+/).filter(function(x){return x.length>2});return JSON.stringify(Q.map(function(q){var t=(plain(q.prompt)+' '+(q.orig||'')+' '+plain(q.why)).toLowerCase();return {id:q.id,sc:w.reduce(function(a,x){return a+(t.split(x).length-1)},0),text:plain(q.prompt).slice(0,160),done:qbRec(q.id).r||'not tried'}}).filter(function(x){return x.sc>0}).sort(function(a,b){return b.sc-a.sc}).slice(0,5))}
   return JSON.stringify(progress())}}
]}
function note(m,lab){if(m.used.indexOf(lab)<0)m.used.push(lab);m.tl.textContent='Checked with '+m.used.join(', ');if(m.classList.contains('thinking'))m.b.innerHTML='<span class="t-dots">Working it out with '+esc(lab)+'</span>'}

/* ---------- reply rendering ---------- */
function inl(x){return esc(x).replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/==([^=]+)==/g,'<mark>$1</mark>')
  .replace(/\{\{bad:([^}]*)\}\}/g,'<span class="t-bad">$1</span>').replace(/\{\{ok:([^}]*)\}\}/g,'<span class="t-ok">$1</span>')}
function streamSafe(t){var s=String(t);var f=(s.match(/^```/gm)||[]).length;if(f%2){var k=s.lastIndexOf('```');var kind=s.slice(k+3,k+12);s=s.slice(0,k)+(/^viz/.test(kind)?'\n[[pending:Drawing a visual]]':/^quiz/.test(kind)?'\n[[pending:Writing a question]]':'')}
  var st=(s.match(/^:::steps\s*$/gm)||[]).length,en=(s.match(/^:::\s*$/gm)||[]).length;if(st>en){var j=s.lastIndexOf(':::steps');s=s.slice(0,j)+'\n[[pending:Writing the steps]]'}
  return s.replace(/\{\{(bad|ok):[^}]*$/,'').replace(/==[^=\n]*$/,function(z){return z.slice(2)}).replace(/\[\[[^\]\n]*$/,'')}
function rich(text,done){var out=[],lines=String(text).split('\n'),k=0,list=null,asks=[],acts=[];
  function flush(){if(list){out.push('</'+list+'>');list=null}}
  while(k<lines.length){var l=lines[k];
   var fence=l.match(/^```\s*(\w*)\s*$/);
   if(fence){flush();var lang=fence[1],buf=[];k++;while(k<lines.length&&!/^```\s*$/.test(lines[k])){buf.push(lines[k]);k++}k++;
    if(lang==='viz')out.push(vizBlock(buf.join('\n')));else if(lang==='quiz')out.push(quizBlock(buf.join('\n')));else out.push('<pre class="code'+(lang==='calc'?' t-calc':'')+'">'+esc(buf.join('\n'))+'</pre>');continue}
   if(/^:::steps\s*$/.test(l)){flush();var st=[];k++;while(k<lines.length&&!/^:::\s*$/.test(lines[k])){if(lines[k].trim())st.push(lines[k].replace(/^\s*\d+[.)]\s*/,''));k++}k++;out.push(stepsBlock(st));continue}
   if(/^\s*\|.*\|\s*$/.test(l)){flush();var rows=[];while(k<lines.length&&/^\s*\|.*\|\s*$/.test(lines[k])){rows.push(lines[k]);k++}out.push(tableBlock(rows));continue}
   var mk=l.match(/^\s*\[\[(ask|save|go|book|verdict|pending):(.+?)\]\]\s*$/);
   if(mk){if(mk[1]==='ask')asks.push(mk[2]);else if(mk[1]==='pending')out.push('<p class="t-pend"><span class="t-dots">'+esc(mk[2])+'</span></p>');else acts.push([mk[1],mk[2].trim()]);k++;continue}
   if(/^\s*\[\[/.test(l)){k++;continue}
   var mq=tMcqAt(lines,k);if(mq){flush();if(mq.pre){out.push(tPara(mq.pre+' '+mq.stem));out.push(mcqBlock('',mq.opts))}else out.push(mcqBlock(mq.stem,mq.opts));k=mq.next;continue}
   if(/^\s*[-*] /.test(l)){if(list!=='ul'){flush();out.push('<ul>');list='ul'}out.push('<li>'+inl(l.replace(/^\s*[-*] /,''))+'</li>');k++;continue}
   if(/^\s*\d+[.)] /.test(l)){if(list!=='ol'){flush();out.push('<ol>');list='ol'}out.push('<li>'+inl(l.replace(/^\s*\d+[.)] /,''))+'</li>');k++;continue}
   flush();out.push(tPara(l));
   k++}
  flush();
  return {html:out.join(''),asks:done?asks:[],acts:done?acts:[]}}
function tPara(l){
  if(/^>> ?/.test(l))return '<p class="t-lead">'+inl(l.replace(/^>> ?/,''))+'</p>';
  if(/^!! ?/.test(l))return '<p class="remember t-rule"><span class="rl">Remember</span><span class="rt">'+inl(l.replace(/^!! ?/,''))+'</span></p>';
  if(/^:: ?/.test(l))return '<p class="t-side">'+inl(l.replace(/^:: ?/,''))+'</p>';
  if(/^#{1,4} /.test(l))return '<p class="t-h">'+inl(l.replace(/^#+ /,''))+'</p>';
  return l.trim()?'<p>'+inl(l)+'</p>':''}
function tableBlock(rows){rows=rows.filter(function(r){return !/^\s*\|[\s:|-]+\|\s*$/.test(r)});if(!rows.length)return '';
  var cells=rows.map(function(r){return r.trim().replace(/^\||\|$/g,'').split('|').map(function(c){return c.trim()})});
  return '<div class="tbl t-tbl"><table><tr>'+cells[0].map(function(c){return '<th>'+inl(c)+'</th>'}).join('')+'</tr>'+cells.slice(1).map(function(r){return '<tr>'+r.map(function(c){return '<td>'+inl(c)+'</td>'}).join('')+'</tr>'}).join('')+'</table></div>'}
var _uid=0;function uid(){return 'tz'+(++_uid)}
function stepsBlock(st){if(!st.length)return '';var id=uid();
  return '<div class="t-steps" id="'+id+'" data-n="1"><ol>'+st.map(function(s,j){return '<li'+(j?' hidden':'')+'>'+inl(s)+'</li>'}).join('')+'</ol>'+(st.length>1?'<div class="ctl"><button type="button" class="go" data-st="next">Next step</button><button type="button" data-st="all">Show all</button><span class="muted t-stn">1 of '+st.length+'</span></div>':'')+'</div>'}
/* A multiple-choice question the model wrote as text: "A. x B. y C. z" on one line (even run together, "...connectionB. y"),
   or one option per line ("A. x" / "B) y" / "- **C.** z"). Letters must run A, B, C... in order. Two options only when the
   line starts at A, so "plan A. then B." in a sentence stays a sentence. Returns {stem, opts} or null. */
function mcqSplit(line){var s=String(line).replace(/\*\*\s*(\(?[A-H][.)])\s*\*\*/g,'$1'),re=/\(?([A-H])[.)]\s+/g,m,want=0,pos=[];
  while((m=re.exec(s))){var L=m[1].charCodeAt(0)-65,prev=m.index?s.charAt(m.index-1):'';
    if(L!==want)continue;
    if(want===0?!(m.index===0||/[\s:?؟*(-]/.test(prev)):/[A-Z0-9]/.test(prev))continue;
    pos.push({at:m.index,end:m.index+m[0].length});want++}
  if(pos.length<2)return null;var stem=s.slice(0,pos[0].at).trim();if(pos.length===2&&stem)return null;
  var opts=pos.map(function(p,j){return s.slice(p.end,j+1<pos.length?pos[j+1].at:s.length).trim()});
  if(opts.some(function(o){return !o}))return null;return {stem:stem,opts:opts}}
function tMcqAt(lines,k){var OPT=/^\s*(?:[-*]\s+)?(?:\*\*)?\(?[A-H][.)]/,l=lines[k];
  if(OPT.test(l)&&/^\s*(?:[-*]\s+)?(?:\*\*)?\(?A[.)]/.test(l)){var j=k,buf=[];while(j<lines.length&&OPT.test(lines[j])){buf.push(lines[j].replace(/^\s*[-*]\s+/,'').trim());j++}
    if(buf.length>1){var sp=mcqSplit(buf.join(' '));if(sp&&!sp.stem)return {stem:'',opts:sp.opts,next:j}}}
  if(/^\s*\|/.test(l))return null;
  var pm=l.match(/^(>>|!!|::|#{1,4}) ?/),one=mcqSplit((pm?l.slice(pm[0].length):l).replace(/^\s*[-*]\s+/,''));
  if(!one)return null;if(pm&&!one.stem)return null;return {pre:pm?pm[1]:'',stem:one.stem,opts:one.opts,next:k+1}}
/* options with no answer key: tapping one sends it to the tutor as the student's answer */
function mcqBlock(stem,opts){return '<div class="t-quiz t-mcq">'+(stem?'<p class="t-qq">'+inl(stem)+'</p>':'')+'<div class="choice">'+opts.map(function(o,j){return '<button type="button" data-pick="'+j+'">'+'ABCDEFGH'[j]+'. '+inl(o)+'</button>'}).join('')+'</div></div>'}
function quizBlock(src){var d;try{d=JSON.parse(src)}catch(e){var sp=mcqSplit(String(src).replace(/\s*\n\s*/g,' '));return sp?mcqBlock(sp.stem,sp.opts):'<p class="t-side">(A quiz question came back malformed.)</p>'}
  if(!d||typeof d!=='object')return '';
  var q=d.q||d.question||d.stem||d.prompt||'',o=d.opts||d.options||d.choices,ans=d.ans!=null?d.ans:d.answer!=null?d.answer:d.correct,why=d.why||d.explanation||d.reason||'';
  if(typeof o==='string'){var so=mcqSplit(o);o=so?so.opts:null}
  else if(o&&!Array.isArray(o)&&typeof o==='object'){var ok=Object.keys(o).sort();o=ok.map(function(x){return o[x]})}
  if(!o&&q){var sq=mcqSplit(q);if(sq){q=sq.stem;o=sq.opts}}
  if(!q||!Array.isArray(o)||o.length<2)return '';
  o=o.map(function(x){return String(x).replace(/^\s*(?:\*\*)?\(?[A-Ha-h][.)](?:\*\*)?\s+/,'')});
  var a=-1;if(typeof ans==='number')a=ans;else{var sa=String(ans==null?'':ans).trim(),lm=sa.match(/^\(?([A-Ha-h])(?:[.)]|\s|$)/);
    if(lm)a='ABCDEFGH'.indexOf(lm[1].toUpperCase());else o.forEach(function(x,j){if(a<0&&x.toLowerCase()===sa.toLowerCase())a=j})}
  if(a<0||a>=o.length)return mcqBlock(q,o);
  var id=uid();return '<div class="t-quiz" id="'+id+'" data-a="'+a+'" data-why="'+esc(why)+'"><p class="t-qq">'+inl(q)+'</p><div class="choice">'+o.map(function(x,j){return '<button type="button" data-j="'+j+'">'+'ABCDEFGH'[j]+'. '+inl(x)+'</button>'}).join('')+'</div><p class="note" hidden></p></div>'}

/* ---------- visuals ---------- */
function vizBlock(src){var d;try{d=JSON.parse(src)}catch(e){return '<p class="t-side">(A visual came back malformed. Ask again for it.)</p>'}
  try{var f=VZ[d&&d.type];if(!f)return '<p class="t-side">(Unknown visual type.)</p>';var id=uid();return '<figure class="t-viz" id="'+id+'" data-viz="'+esc(JSON.stringify(d))+'">'+f(d,id)+(d.caption?'<figcaption>'+inl(d.caption)+'</figcaption>':'')+'</figure>'}catch(e){return '<p class="t-side">(This visual couldn\'t be drawn.)</p>'}}
function NODE(d){var N={};(d.nodes||[]).forEach(function(n,k){var c=(d.nodes||[]).length;N[n.id]={id:n.id,label:n.label||n.id,kind:n.kind||'host',sub:n.sub||'',x:n.x!=null?+n.x:(k+.5)/c,y:n.y!=null?+n.y:.5}});return N}
var VW=420;
function netSVG(d,N,state){var h=d.height||Math.max(220,Math.min(420,Object.keys(N).length>6?340:260)),W=VW,pad=46;
  function X(n){return pad+n.x*(W-2*pad)}function Y(n){return 30+n.y*(h-60)}
  var s='<svg viewBox="0 0 '+W+' '+h+'" class="t-net" role="img" aria-label="'+esc(d.caption||'Network diagram')+'">';
  (d.links||[]).forEach(function(L,k){var a=N[L.from],b=N[L.to];if(!a||!b)return;var st=(state&&state.link&&state.link[k])||L.state||'';
   s+='<line class="ln t-l '+st+'" x1="'+X(a)+'" y1="'+Y(a)+'" x2="'+X(b)+'" y2="'+Y(b)+'"'+(st==='blocked'?' stroke-dasharray="7 6"':'')+'/>';
   if(L.label)s+='<text class="t-ll" x="'+((X(a)+X(b))/2)+'" y="'+((Y(a)+Y(b))/2-6)+'" text-anchor="middle">'+esc(L.label)+'</text>';
   if(st==='blocked')s+='<text class="t-blk" x="'+((X(a)*.7+X(b)*.3))+'" y="'+((Y(a)*.7+Y(b)*.3)+16)+'" text-anchor="middle">blocked</text>'});
  var hl=(state&&state.hl)||d.highlight||[];
  Object.keys(N).forEach(function(id){var n=N[id],x=X(n),y=Y(n),on=hl.indexOf(id)>=0,cls=(on?'hl':'bx'),sub=(state&&state.sub&&state.sub[id]!=null)?state.sub[id]:n.sub;
   if(n.kind==='lan')s+='<rect class="'+cls+'" x="'+(x-40)+'" y="'+(y-15)+'" width="80" height="30" rx="15"/>';
   else if(n.kind==='host')s+='<rect class="'+cls+'" x="'+(x-26)+'" y="'+(y-17)+'" width="52" height="34" rx="6"/>';
   else if(n.kind==='cloud')s+='<ellipse class="'+cls+'" cx="'+x+'" cy="'+y+'" rx="44" ry="22"/>';
   else{var w=n.kind==='router'?36:60;s+=n.kind==='router'?'<circle class="'+cls+'" cx="'+x+'" cy="'+y+'" r="22"/>':'<rect class="'+cls+'" x="'+(x-w/2)+'" y="'+(y-16)+'" width="'+w+'" height="32" rx="'+(n.kind==='hub'?16:8)+'"/>'}
   s+='<text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" class="t-nl">'+esc(n.label)+'</text>';
   if(sub)s+='<text x="'+x+'" y="'+(y+(n.kind==='lan'?31:35))+'" text-anchor="middle" class="t-ns">'+esc(sub)+'</text>';
   if(n.kind!=='host'&&n.kind!=='lan'&&n.kind!=='cloud'&&!state)s+='';});
  s+='<g class="t-mov"></g></svg>';
  var tb=(state&&state.tables)||{};(d.tables||[]).forEach(function(t){if(!(t.node in tb))tb[t.node]=t.rows});
  var tk=Object.keys(tb);
  return {svg:s,h:h,X:X,Y:Y,tables:tk.length?'<div class="t-tables">'+tk.map(function(nd){return '<div class="t-tab"><span class="lbl">'+esc(nd)+' table</span><table><tr>'+(((d.tables||[]).filter(function(t){return t.node===nd})[0]||{}).head||['Address','Port']).map(function(h){return '<th>'+esc(h)+'</th>'}).join('')+'</tr>'+(tb[nd]||[]).map(function(r){return '<tr>'+r.map(function(c){return '<td>'+esc(c)+'</td>'}).join('')+'</tr>'}).join('')+(!(tb[nd]||[]).length?'<tr><td colspan="2" class="muted">empty</td></tr>':'')+'</table></div>'}).join('')+'</div>':''}}
var VZ={
 frame:function(d){var F=d.fields||[{name:'Preamble',bytes:'7'},{name:'SFD',bytes:'1'},{name:'Destination',bytes:'6'},{name:'Source',bytes:'6'},{name:'Type',bytes:'2'},{name:'Data and padding',bytes:'46-1500'},{name:'CRC',bytes:'4'}],hl=d.highlight||[];
  return '<div class="t-frame">'+F.map(function(f){var b=String(f.bytes!=null?f.bytes:''),w=Math.max(1,Math.min(5,parseFloat(b)||1));return '<div class="t-fld'+(hl.indexOf(f.name)>=0?' on':'')+'" style="flex:'+(b.indexOf('-')>=0?4:Math.max(1,Math.log2(w+1)*1.4))+'"><b>'+esc(f.name)+'</b><span>'+esc(b)+(b?' B':'')+'</span></div>'}).join('')+'</div>'},
 bits:function(d){return '<div class="t-bits">'+(d.rows||[]).map(function(r){var bits=String(r.bits||'').replace(/[^01 ]/g,'').replace(/\s+/g,' ').trim(),hl=r.hl||[],n=0;
   return '<div class="t-brow"><span class="lbl">'+esc(r.label||'')+'</span><div class="t-bcells">'+bits.split('').map(function(c){if(c===' ')return '<i class="gap"></i>';var on=hl.indexOf(n)>=0;n++;return '<i class="'+(on?'on':'')+'">'+c+'</i>'}).join('')+'</div></div>'}).join('')+'</div>'},
 plot:function(d){var W=VW,ph=92,L=(d.lines||[]).slice(0,4);if(d.bars)L.push({label:d.barsLabel||'',bars:d.bars});
  return '<div class="t-plot">'+L.map(function(l,li){var P=[],B=null,mk=l.marks||[];
   if(l.sine){var A=+l.sine.amp||1,c=+l.sine.cycles||2,f=(+l.sine.phase||0)*Math.PI/180;for(var k=0;k<=240;k++){var t=k/240;P.push([t,A*Math.sin(2*Math.PI*c*t+f)])}}
   else if(l.steps){var v=l.steps.slice(0,64),n=v.length;v.forEach(function(y,k){P.push([k/n,+y||0]);P.push([(k+1)/n,+y||0])})}
   else if(l.points){var q=l.points.slice(0,200).map(function(z){return [+z[0]||0,+z[1]||0]}),x0=Math.min.apply(0,q.map(function(z){return z[0]})),x1=Math.max.apply(0,q.map(function(z){return z[0]}));P=q.map(function(z){return [(z[0]-x0)/((x1-x0)||1),z[1]]})}
   else if(l.bars){var bq=l.bars.slice(0,40),b0=Math.min.apply(0,bq.map(function(z){return +z[0]})),b1=Math.max.apply(0,bq.map(function(z){return +z[0]}));B=bq.map(function(z){return [b0===b1?.5:.04+.92*(+z[0]-b0)/(b1-b0),+z[1]||0,z[2]!=null?String(z[2]):String(z[0])]})}
   var ys=(B?B.map(function(z){return z[1]}):P.map(function(z){return z[1]})).concat([0]),lo=Math.min.apply(0,ys),hi=Math.max.apply(0,ys);if(hi===lo)hi=lo+1;
   var top=20,bot=mk.length||B?ph-22:ph-8,X=function(x){return 10+x*(W-20)},Y=function(y){return bot-(y-lo)/(hi-lo)*(bot-top)};
   var s='<svg viewBox="0 0 '+W+' '+ph+'" class="t-pl" role="img" aria-label="'+esc(l.label||d.caption||'plot')+'">';
   if(l.label)s+='<text x="10" y="13" class="t-pll">'+esc(l.label)+'</text>';
   s+='<line class="t-ax" x1="10" x2="'+(W-10)+'" y1="'+Y(0)+'" y2="'+Y(0)+'"/>';
   if(B)B.forEach(function(z){s+='<line class="t-bar" x1="'+X(z[0])+'" x2="'+X(z[0])+'" y1="'+Y(0)+'" y2="'+Y(z[1])+'"/><text x="'+X(z[0])+'" y="'+(ph-6)+'" text-anchor="middle" class="t-mk">'+esc(z[2])+'</text>'});
   else s+='<polyline class="t-ln" fill="none" points="'+P.map(function(z){return X(z[0]).toFixed(1)+','+Y(z[1]).toFixed(1)}).join(' ')+'"/>';
   if(mk.length){var m=mk.length;mk.slice(0,64).forEach(function(t,k){s+='<line class="t-div" x1="'+X(k/m)+'" x2="'+X(k/m)+'" y1="'+top+'" y2="'+(ph-20)+'"/><text x="'+X((k+.5)/m)+'" y="'+(ph-6)+'" text-anchor="middle" class="t-mk">'+esc(t)+'</text>'})}
   return s+'</svg>'}).join('')+(d.x?'<div class="t-plx">'+esc(d.x)+'</div>':'')+'</div>'},
 values:function(d){var cmp=(d.rows||[]).some(function(r){return 'yours' in r});return '<div class="tbl t-tbl"><table>'+(cmp?'<tr><th></th><th>Yours</th><th>Right</th></tr>':'')+(d.rows||[]).map(function(r){return '<tr><td>'+inl(String(r.label||''))+'</td>'+(cmp?'<td><span class="t-bad">'+esc(String(r.yours))+'</span></td><td><span class="t-ok">'+esc(String(r.right))+'</span></td>':'<td><b>'+esc(String(r.value))+'</b></td>')+'</tr>'}).join('')+'</table></div>'},
 sequence:function(d){var P=(d.parties||[]).slice(0,5),M=(d.messages||[]).slice(0,12),W=VW,lane=function(k){return 50+k*((W-100)/Math.max(1,P.length-1))},rh=40,h=50+M.length*rh+20;
  var s='<svg viewBox="0 0 '+W+' '+h+'" class="t-seq" role="img" aria-label="Message sequence">';
  P.forEach(function(p,k){s+='<text x="'+lane(k)+'" y="22" text-anchor="middle" class="t-nl">'+esc(p)+'</text><line class="ln t-lane" x1="'+lane(k)+'" y1="32" x2="'+lane(k)+'" y2="'+(h-8)+'"/>'});
  M.forEach(function(m,r){var y=60+r*rh;
   if(m.note!=null){var x=lane(+m.at||0);s+='<rect class="hl" x="'+(x-80)+'" y="'+(y-14)+'" width="160" height="24" rx="6"/><text x="'+x+'" y="'+(y+3)+'" text-anchor="middle" class="t-ns">'+esc(m.note)+'</text>';return}
   var x1=lane(+m.from||0),x2=lane(+m.to||0),mid=m.lost?x1+(x2-x1)*.6:x2,dir=x2>x1?1:-1;
   s+='<line class="t-arrow '+(m.tone||'')+'" x1="'+x1+'" y1="'+y+'" x2="'+mid+'" y2="'+y+'"'+(m.lost?' stroke-dasharray="6 5"':'')+'/>';
   s+=m.lost?'<path class="t-x '+(m.tone||'bad')+'" d="M'+(mid-6)+' '+(y-6)+'l12 12M'+(mid+6)+' '+(y-6)+'l-12 12"/>':'<path class="t-head '+(m.tone||'')+'" d="M'+x2+' '+y+'l'+(-9*dir)+' -5v10z"/>';
   s+='<text x="'+((x1+mid)/2)+'" y="'+(y-7)+'" text-anchor="middle" class="t-ll">'+esc(m.label||'')+'</text>'});
  return s+'</svg>'},
 net:function(d){var r=netSVG(d,NODE(d));return '<div class="dg t-dg">'+r.svg+'</div>'+r.tables},
 animate:function(d){var r=netSVG(d,NODE(d),{tables:{}});var n=(d.events||[]).length;
  return '<div class="dg t-dg">'+r.svg+'</div><div class="t-anim-tabs">'+r.tables+'</div><p class="t-cap" aria-live="polite">'+inl(d.intro||'Press Play, or step through.')+'</p><div class="ctl t-actl"><button type="button" class="go" data-an="play">Play</button><button type="button" data-an="step">Step</button><button type="button" data-an="reset">Restart</button><span class="muted t-anstep">0 / '+n+'</span></div>'}
};
function wireViz(root){
  root.querySelectorAll('.t-viz').forEach(function(fig){if(fig._w)return;fig._w=1;var d;try{d=JSON.parse(fig.dataset.viz)}catch(e){return}if(d.type==='animate')animInit(fig,d)});
  root.querySelectorAll('.t-steps').forEach(function(el){if(el._w)return;el._w=1;var li=el.querySelectorAll('li'),n=1,lab=el.querySelector('.t-stn');
   function up(){li.forEach(function(x,j){x.hidden=j>=n});if(lab)lab.textContent=n+' of '+li.length;var nb=el.querySelector('[data-st="next"]');if(nb)nb.disabled=n>=li.length}
   el.querySelectorAll('[data-st]').forEach(function(b){b.onclick=function(){n=b.dataset.st==='all'?li.length:Math.min(li.length,n+1);up()}});up()});
  root.querySelectorAll('.t-mcq').forEach(function(el){if(el._w)return;el._w=1;
   el.querySelectorAll('[data-pick]').forEach(function(b){b.onclick=function(){if(tutor.busy)return;var t=b.textContent.replace(/\s+/g,' ').trim();
    el.querySelectorAll('[data-pick]').forEach(function(c){c.disabled=true});b.setAttribute('aria-pressed','true');run('My answer to your question: '+t,t,'Reply',false,true)}})});
  root.querySelectorAll('.t-quiz:not(.t-mcq)').forEach(function(el){if(el._w)return;el._w=1;var a=+el.dataset.a,f=el.querySelector('.note');
   el.querySelectorAll('[data-j]').forEach(function(b){b.onclick=function(){var j=+b.dataset.j;el.querySelectorAll('[data-j]').forEach(function(c){c.disabled=true;if(+c.dataset.j===a)c.classList.add('right');else if(c===b)c.classList.add('wrong')});f.hidden=false;f.innerHTML=(j===a?'<span class="ok-t">Right.</span> ':'<span class="no-t">It\'s '+'ABCDEFGH'[a]+'.</span> ')+el.dataset.why}})})}
function animInit(fig,d){var N=NODE(d),ev=d.events||[],k=0,timer=null,state={tables:{},sub:{},hl:[],link:{}};
  var cap=fig.querySelector('.t-cap'),lab=fig.querySelector('.t-anstep'),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  function redraw(){var r=netSVG(d,N,state);fig.querySelector('.t-dg').innerHTML=r.svg;fig.querySelector('.t-anim-tabs').innerHTML=r.tables;lab.textContent=k+' / '+ev.length;return r}
  function pathOf(e,to){var p=[e.from].concat(e.via||[]).concat([to]);return p.map(function(id){return N[id]}).filter(Boolean)}
  function fly(r,pts,e,done){var g=fig.querySelector('.t-mov');if(!g||pts.length<2||reduce){done();return}
   var dur=(e.dur||1.1)*1000,t0=performance.now(),segs=[],tot=0;for(var j=1;j<pts.length;j++){var dx=r.X(pts[j])-r.X(pts[j-1]),dy=r.Y(pts[j])-r.Y(pts[j-1]),L=Math.hypot(dx,dy);segs.push(L);tot+=L}
   var dot=document.createElementNS('http://www.w3.org/2000/svg','g');dot.setAttribute('class','t-pkt '+(e.tone||''));dot.innerHTML='<circle r="9"/>'+(e.label?'<text y="-14" text-anchor="middle">'+esc(e.label)+'</text>':'');g.appendChild(dot);
   (function tick(now){var f=Math.min(1,(now-t0)/dur),stop=e.lost?.62:1,d0=f*stop*tot,j=0;while(j<segs.length-1&&d0>segs[j]){d0-=segs[j];j++}var a=pts[j],b=pts[j+1],u=segs[j]?d0/segs[j]:0;
    dot.setAttribute('transform','translate('+(r.X(a)+(r.X(b)-r.X(a))*u)+','+(r.Y(a)+(r.Y(b)-r.Y(a))*u)+')');
    if(f<1&&fig.isConnected)requestAnimationFrame(tick);else{if(e.lost){dot.classList.add('lost')}else dot.remove();done()}})(t0)}
  function apply(e,cb){var r=redraw();if(e.caption)cap.innerHTML=inl(e.caption);
   if(e.set&&e.set.node){state.sub[e.set.node]=e.set.sub||''}
   if(e.table&&e.table.node){state.tables[e.table.node]=e.table.rows||[]}
   if(e.highlight){state.hl=[].concat(e.highlight)}
   if(e.link!=null&&e.state){state.link[e.link]=e.state}
   if(e.set||e.table||e.highlight||e.link!=null)r=redraw();
   if(e.from){var tos=[].concat(e.to||[]),left=tos.length;if(!left){cb();return}tos.forEach(function(t){fly(r,pathOf(e,t),e,function(){if(--left===0)cb()})})}else setTimeout(cb,reduce?0:450)}
  function step(then){if(k>=ev.length){if(then)then(false);return}var e=ev[k++];lab.textContent=k+' / '+ev.length;apply(e,function(){if(then)then(true)})}
  function play(){if(timer)return;var b=fig.querySelector('[data-an="play"]');b.textContent='Pause';timer=1;(function nx(){if(!timer)return;step(function(more){if(more&&timer)setTimeout(nx,reduce?200:350);else{timer=null;b.textContent=k>=ev.length?'Replay':'Play'}})})()}
  function reset(){timer=null;k=0;state={tables:{},sub:{},hl:[],link:{}};redraw();cap.innerHTML=inl(d.intro||'Press Play, or step through.');fig.querySelector('[data-an="play"]').textContent='Play'}
  fig.querySelector('[data-an="play"]').onclick=function(){if(timer){timer=null;this.textContent='Play';return}if(k>=ev.length)reset();play()};
  fig.querySelector('[data-an="step"]').onclick=function(){timer=null;fig.querySelector('[data-an="play"]').textContent='Play';step()};
  fig.querySelector('[data-an="reset"]').onclick=reset;
  (d.tables||[]).forEach(function(t){state.tables[t.node]=t.rows||[]});redraw()}

/* ---------- thread UI ---------- */
function tkey(){var c=tChap();return tutor.mode==='q'?'q:'+tutor.qid:tutor.mode==='chapter'?(c?c.id+':chapter':'chapter'):tSlideKey(i)}
function addMe(x){var e=document.createElement('div');e.className='msg me';e.textContent=x;$('tThread').appendChild(e);scrollT()}
function addAI(label){var m=document.createElement('div');m.className='msg ai thinking';m.innerHTML='<div class="mh"><span class="ml"></span><span class="mt"></span><button class="t-col" type="button" aria-expanded="true" aria-label="Collapse this reply">▾</button></div><div class="mb"><span class="t-dots">Thinking</span></div>';
  m.querySelector('.ml').textContent=label||'Tutor';m.b=m.querySelector('.mb');m.tl=m.querySelector('.mt');m.used=[];
  var tg=m.querySelector('.t-col');function flip(){var c=!m.classList.contains('collapsed');m.classList.toggle('collapsed',c);tg.setAttribute('aria-expanded',!c);tg.textContent=c?'▸':'▾';tg.setAttribute('aria-label',c?'Expand this reply':'Collapse this reply');
   if(c){var lead=m.b.querySelector('.t-lead');m.tl.dataset.was=m.tl.textContent;m.tl.textContent=(lead?lead.textContent:m.b.textContent).replace(/\s+/g,' ').trim().slice(0,110)}else m.tl.textContent=m.tl.dataset.was||''}
  tg.onclick=flip;m.querySelector('.ml').onclick=flip;
  $('tThread').appendChild(m);scrollT();return m}
function paint(m,text,done){m.classList.remove('thinking');var r=rich(done?text:streamSafe(text),done);m.b.innerHTML=r.html||'<span class="t-dots">Writing</span>';
  if(done){
   if(r.acts.length){var a=document.createElement('div');a.className='t-acts';r.acts.forEach(function(x){
    if(x[0]==='save'){if(!window.__notes)return;var b=document.createElement('button');b.type='button';b.className='chip t-save';b.textContent='Write a note on this';b.title='Opens an empty note. You write it in your own words.';b.onclick=function(){var nk=i,nq=null;
      if(tutor.mode==='q'&&tutor.qid){var qq=qbItems().filter(function(z){return z.id===tutor.qid})[0];var pk=qq&&typeof IDX!=='undefined'?IDX[qq.ch+':practice-s'+SECLOC[qq.sec]]:null;if(pk!=null){nk=pk;nq=qq.id}}
      if(window.innerWidth<1300)closeTutor();window.__notes.compose(nk,nq)};a.appendChild(b)}
    else if(x[0]==='go'){var n=parseInt(x[1],10),gk=tAt(n);if(gk>=0){var g=document.createElement('button');g.type='button';g.className='chip t-go';g.textContent='Open slide '+n+': '+plain(title(S[gk])).slice(0,50);g.onclick=function(){if(tutor.mode!=='slide')setMode('slide');go(gk)};a.appendChild(g)}}
    else if(x[0]==='book'){var id=x[1].replace(/^book\s*/i,'');if(qbItems().some(function(q){return q.id===id})){var q=document.createElement('button');q.type='button';q.className='chip t-go';q.setAttribute('data-qid',id);q.textContent='Open book question: '+plain(qbItems().filter(function(z){return z.id===id})[0].prompt).replace(/\s+/g,' ').trim().slice(0,48).replace(/\s+\S*$/,'');q.onclick=function(){if(window.QBK&&QBK.openItem)QBK.openItem(id)};a.appendChild(q)}}
    else if(x[0]==='verdict'){var v=x[1].toLowerCase();var p=document.createElement('p');p.className='t-verdict '+(/right/.test(v)?'ok':/partly/.test(v)?'mid':'no');p.textContent=/right/.test(v)?'Marked right':/partly/.test(v)?'Partly right':'Not right yet';m.b.insertBefore(p,m.b.children[1]||null);if(tutor.mode==='q'&&tutor.onVerdict)tutor.onVerdict(v)}
   });if(a.children.length)m.b.appendChild(a)}
   if(r.asks.length){var w=document.createElement('div');w.className='chips t-asks';r.asks.filter(function(q){/* never offer the same follow-up twice in one chat */return ![].some.call(document.querySelectorAll('#tThread .t-asks button'),function(b){return !m.contains(b)&&b.textContent.trim().toLowerCase()===String(q).trim().toLowerCase()})}).slice(0,3).forEach(function(q){var b=document.createElement('button');b.type='button';b.className='chip';b.textContent=q;b.onclick=function(){run(q,q,'Follow-up',false,true)};w.appendChild(b)});m.b.appendChild(w)}
   wireViz(m.b);
   /* "From your notebook": his own note on this slide or question (or about the same idea) that the reply also talks about, quoted unchanged */
   if(m.nb&&!m.nb.skip&&window.__notes&&__notes.rel&&!m.b.querySelector('.t-nb')){var nn=__notes.rel.reply({k:m.nb.k,qid:m.nb.qid,text:text+' '+m.nb.ask,max:1});
    nn.forEach(function(n){var d=document.createElement('div');d.className='t-nb';d.setAttribute('role','note');d.innerHTML='<span class="t-nbl">From your notebook</span>'+(n.cue?'<p class="t-nbc" dir="auto">'+esc(n.cue)+'</p>':'')+'<p class="t-nbq" dir="auto">'+esc(__notes.words(n))+'</p>';
     var ob=document.createElement('button');ob.type='button';ob.className='chip t-go';ob.textContent='Open where I wrote it';ob.onclick=function(){if(window.innerWidth<1300)closeTutor();__notes.open(n.id)};d.appendChild(ob);m.b.appendChild(d)})}
   if(m.b.scrollHeight>1100&&!m.dataset.open){m.classList.add('clamped');var more=document.createElement('button');more.type='button';more.className='t-more';more.textContent='Show the rest';more.onclick=function(){m.dataset.open='1';m.classList.remove('clamped');more.remove()};m.appendChild(more)}
  }
  scrollT(true)}
function scrollT(soft){var t=$('tThread');if(!t)return;if(!soft||t.scrollHeight-t.scrollTop-t.clientHeight<260)t.scrollTop=t.scrollHeight}
function lockT(on){tutor.busy=on;$('tSend').disabled=on;$('tStop').hidden=!on;[].forEach.call(document.querySelectorAll('#tBtns button, #tDepth button, #tThread .t-deeper, #tThread .t-asks button'),function(b){b.disabled=on})}

/* ---------- tasks ---------- */
var TASKS={
 why:{label:'Why was I wrong?',text:'The student picked a wrong option. Tell them where the thinking turned: what their choice would mean, why it is tempting, and what decides it. Then a [[save:note]] marker.'}
};
var HINTS=['Give hint 1 of 3: point at the idea it tests or the first thing to look at. One or two sentences. No option letter, no answer, no markers.','Give hint 2 of 3: name the exact first step and what to compute or compare, without the final answer. Two sentences, at most one ==highlight==.','Give hint 3 of 3, the last one: take the student to the edge of the answer so only the final step is left. Up to three sentences. Do not state the answer or the option.'];
var CH_TASKS=[
 ['Quiz me on my weak spots','Look at my progress (student tool) and quiz me: one line naming the weak idea, then three ```quiz blocks leaning on what I miss most, rising in difficulty. Nothing else.'],
 ['What should I study next?','Using my progress and missed checks (student tool), name the two or three ideas I should study next and why, each with a [[go:N]] to the slide that teaches it (find it with the lesson tool) and a book question to practise ([[book:ID]]) where one fits. >> line first.'],
 ['Numbers and rules to memorise','List the numbers, formulas and rules from this chapter I must know by heart for the quiz, grouped by topic in a table or short lists, each with the slide it comes from. Use ==highlights== for the top five. No visuals.'],
 ['Connect the big ideas','Show how this chapter\'s main ideas connect, as one ```viz net or animate block plus at most five lines tying them together. Use the lesson outline.']
];
var Q_TASKS={
 hint:null,
 idea:{label:'Explain the idea',text:'Explain the idea this book question tests, without giving away its answer if the student has not answered yet. Two or three sentences on the concept, with one tiny example or a visual using different values from the question, then one sentence on how the question uses it. Under 80 words.'},
 check:{label:'Check my answer',text:'Grade the student\'s current answer to this book question against the private answer (accept the same meaning in other words). Shape: >> line with the verdict in words; the [[verdict:]] marker; what is right; what is missing or wrong using {{bad:}} and {{ok:}}; the model answer in one or two lines; one !! rule if there was a mistake; a [[save:note]] marker if there was a mistake.'},
 why:{label:'Why was I wrong?',text:'The student got this practice question wrong. Shape: >> line naming the exact mistake; their answer next to the right one with {{bad:}} and {{ok:}}; the reasoning in one or two sentences or a visual (for a networking topic such as spanning tree or flooding questions in a networking course, draw the network as a net or animate block with the right ports blocked). Under 60 words. Then a [[save:note]] marker.'},
 visual:{label:'Show me visually',text:'Draw this book question as a visual built from its own values (an animate block for anything that happens over time, a net block for spanning trees with blocked links marked). If the student has not answered yet, do not mark the answer; show the setup and what to look at. At most two sentences after it.'},
 walk:{label:'Walk me through it',text:'Walk through solving this book question from scratch with a :::steps block, one line per step, every table or tree from the calculator, ending with the answer. Then a one-line :: sanity check.'},
 more:{label:'Another like it',text:'Write one new question that tests the same idea as this practice question with different values or a different scenario, as a ```quiz block (or a viz plus a quiz block when the question is about a network). Then one line telling the student what it tests.'}
};

function setMode(md,qid){tutor.mode=md;tutor.qid=qid||null;if(md!=='q'){tutor.qlive=null;tutor.onVerdict=null}tutorUI()}
function tutorUI(){
  var s=S[i],key=tkey(),th=tutor.threads[key]||{turns:[],shown:[]};
  var q=tutor.mode==='q'?qbItems().filter(function(x){return x.id===tutor.qid})[0]:null;
  $('tTitle').textContent=tutor.mode==='q'&&q?plain(q.prompt).replace(/\s+/g,' ').trim().slice(0,64).replace(/\s+\S*$/,''):tutor.mode==='chapter'?LESSON.name:typeof hTitle==='function'?hTitle(s):plain(title(s));
  var lb=document.querySelector('#tutor .t-head .lbl');if(lb)lb.textContent=tutor.mode==='q'?'Tutor on this question':tutor.mode==='chapter'?'Tutor on the whole chapter':'Tutor on this slide';
  var seg=$('tMode');if(seg){seg.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.m===tutor.mode)});var qb=seg.querySelector('[data-m="q"]');if(qb)qb.hidden=!tutor.qid&&tutor.mode!=='q'}
  var btns=$('tBtns');btns.innerHTML='';
  function add(lbl,fn){var b=document.createElement('button');b.type='button';b.className='chip';b.textContent=lbl;b.onclick=fn;btns.appendChild(b);return b}
  function task(t){add(t.label,function(){run(t.text,t.label)})}
  if(tutor.mode==='q'&&q){var r=qbRec(q.id),hk='q:'+q.id,lv=tutor.hint[hk]||0;
    if(!r.r&&lv<3)add(lv?'Another hint ('+(lv+1)+' of 3)':'Give me a hint',function(){var l=tutor.hint[hk]||0;run(HINTS[l].replace('the quick check','this book question'),l?'Another hint':'Give me a hint','Hint '+(l+1)+' of 3',true).then(function(ok){if(ok){tutor.hint[hk]=l+1;tSave();tutorUI()}})});
    if(q.kind==='written'||q.kind==='fill'||q.kind==='type')task(Q_TASKS.check);if(r.r&&r.r!=='ok')task(Q_TASKS.why);task(Q_TASKS.more)}
  else if(tutor.mode==='chapter'){CH_TASKS.slice(0,2).forEach(function(t){add(t[0],function(){run(t[1],t[0])})})}
  else if(s.q){var ans=i in answers?answers[i]:null;
    if(ans===null){var sk=tSlideKey(i),lv2=tutor.hint[sk]||0;if(lv2<3)add(lv2?'Another hint ('+(lv2+1)+' of 3)':'Give me a hint',function(){var l=tutor.hint[sk]||0;run(HINTS[l],l?'Another hint':'Give me a hint','Hint '+(l+1)+' of 3',true).then(function(ok){if(ok){tutor.hint[sk]=l+1;tSave();tutorUI()}})});}
    else if(ans!==s.a)task(TASKS.why);
    }
  else if(s.finish){add('What should I review?',function(){run(CH_TASKS[1][1],'What should I review?')});add('Quiz me on my weak spots',function(){run(CH_TASKS[0][1],'Quiz me on my weak spots')})}
  else if(s.qset){add('Which of these should I start with?',function(){run('Look at the book questions on this slide and my results (student tool). Tell me which one to try first and why, in two or three lines, with a [[book:ID]] button. Do not reveal answers.','Which should I start with?')})}
  var t=$('tThread');t.innerHTML='';
  if(!th.shown.length){var e=document.createElement('p');e.className='t-empty';e.textContent=tutor.mode==='chapter'?'Ask anything about the chapter, or pick a starting point above.':tutor.mode==='q'?'Ask about this book question, or pick a starting point above.':'Ask anything about this slide. Short gives you the point. Deep dive takes its time and goes past the slide. You can also ask it to draw something or to quiz you.';t.appendChild(e)}
  th.shown.forEach(function(x){if(x.me)addMe(x.me);else if(x.ai){var m=addAI(x.label);paint(m,x.ai,true);if(x.c){m.querySelector('.t-col').click()}else if(x.d==='short'&&x===th.shown[th.shown.length-1])deeper(m)}});depthUI();
  $('tClear').hidden=!th.shown.length;
  $('tAsk').placeholder=tutor.mode==='chapter'?'Ask about anything in the chapter':tutor.mode==='q'?'Ask about this question':'Ask about this slide';
  [].forEach.call(btns.querySelectorAll('button'),function(b){b.disabled=tutor.busy});
  updNotes()}
function updNotes(){var n=$('tNotesN');if(n)n.textContent=window.__notes&&window.__notes.count()?String(window.__notes.count()):''}

/* What the student typed, sorted only where the shape is certain: small talk (greeting, thanks, "got it", bye, in English
   or Arabic) and a bare "?". "ok", "sure" and "yes" are left out on purpose: after the tutor offers something they mean
   "go on". Everything else is left to the REPLY TO WHAT WAS SENT rules in FMT. */
var T_SMALL=/^(?:(?:hi+|hello+|hey+|hiya|yo|heya|howdy|sup|good (?:morning|afternoon|evening|night)|morning|evening|salam|salaam|as?salam(?:u|o)? ?(?:alaikum|alaykum|aleikum)|al?salam(?:u|o)? ?(?:alaikum|alaykum|aleikum)|marhaba|ahlan|thanks?|thank (?:you|u)|thx|ty|tysm|thanks a lot|cool|nice|great|perfect|awesome|got it|i see|makes sense|understood|bye|goodbye|see (?:you|ya)|later|jazak ?allah(?: khair| khayr)?|مرحبا|مرحباً|اهلا|أهلا|هلا|السلام عليكم|سلام|شكرا|شكراً|شكرًا|مشكور|يعطيك العافية|ممتاز|فهمت|مع السلامة)(?: (?:there|tutor|again|so much|a lot|very much|man|bro|sir|doctor|everyone|all))*[\s,.!؟?]*)+$/i;
function tIntent(t){var x=String(t||'').toLowerCase().replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu,'').replace(/[\s,.!]+/g,' ').trim();
  if(/^[\s?؟？!.]*$/.test(x)&&/[?؟？]/.test(x))return {kind:'blank',shape:'The student sent only a question mark. Reply with one sentence asking what they would like help with, then two [[ask:]] follow-ups about this slide. Nothing else.'};
  if(x&&x.split(' ').length<=6&&T_SMALL.test(x))return {kind:'small',shape:'This is small talk (a greeting, thanks or an acknowledgement), not a question. Reply in one or two plain, warm sentences, in the student\'s language: greet or acknowledge, then offer help with this slide, naming its topic in a few words. Nothing else: no >> line, no explanation, no quiz, no !! line, no visual, no markers.'};
  /* unhappy with the last reply's length or style: answer again, shorter, no apology essay (2026-12-21: a student asked a
     one-line question, got steps, then complained twice and got two more paragraphs about the tutor itself) */
  if(x.split(' ').length<=14&&/(too (?:long|much)|filling|so much text|wall of text|simple (?:q|question)|just answer|why (?:did|are|do) (?:u|you) (?:act|write|fill|keep|give)|shorter|i asked a simple|طويل|اختصر)/.test(x))return {kind:'meta',shape:'The student is unhappy with the length or style of your last reply. Do not explain or defend yourself and do not apologise more than three words. Give the answer to their last real question again in one or two sentences, shorter than before. No visual, no steps, no [[ask:]].'};
  /* a short question about what a word, letter or label means: the answer is a sentence, not a lesson */
  if(x.split(' ').length<=14&&/(\bmeans?\b|\bmeaning\b|stand(?:s)? for|refers? to|\bfor what\b|what (?:is|are|does) (?:the |a |an )?\S+$|what does .{1,30} mean|what's|يعني|معنى)/.test(x))return {kind:'clarify',shape:'This is a short clarifying question about what a word, letter, label or symbol means. Answer it directly in one to three sentences, using the slide\'s own example if there is one. No steps, no list, no visual, no extra teaching. At most one [[ask:]] if a next step is natural.'};
  return {kind:'',shape:''}}
function run(task,shown,label,isHint,typed,depth){
  return getSample().then(function(sample){
    var msg=$('tNote');
    if(!sample){msg.textContent='The tutor works when this page is open inside the Claude app or website. Everything else in the lesson works here.';return false}
    if(tutor.busy)return false;msg.textContent='';
    var key=tkey(),slideAt=i,modeAt=tutor.mode,th=tutor.threads[key]||(tutor.threads[key]={turns:[],shown:[]});
    var emp=document.querySelector('#tThread .t-empty');if(emp)emp.remove();
    var c=context(),content,it=typed?tIntent(task):{kind:'',shape:''};
    /* a typed message goes in as the student's own words, not as a task to carry out */
    var ask=typed?'STUDENT MESSAGE (typed by the student; reply to it as a chat message, sized to it):\n'+task+(it.shape?'\nREPLY SHAPE: '+it.shape:''):'TASK: '+task;
    var dp=isHint||it.kind?'':depth||tDepth();if(dp)ask+='\n'+DEPTH[dp];
    if(!th.turns.length)content=tSys()+FMT+'\n\n'+c+'\n\n'+ask;
    else if(th.v!==FV)content='(Your instructions have changed. These replace all earlier ones, also the limits on length and shape.)\n'+tSys()+FMT+'\n\n'+c+'\n\n'+ask;
    else if(c!==th.ctx)content='(The state changed. Current state:)\n'+c+'\n\n'+ask;
    else content=ask;
    th.ctx=c;th.v=FV;addMe(shown);th.shown.push({me:shown});
    var m=addAI(label||(isHint?'Hint':'Tutor'));lockT(true);
    m.nb={k:modeAt==='slide'?slideAt:null,qid:modeAt==='q'?tutor.qid:null,ask:shown,skip:!!(isHint||it.kind)};tutor.ctl=new AbortController();
    th.turns.push({role:'user',content:content});
    var same=function(){return tkey()===key&&m.isConnected};
    return getLimits().then(function(lim){
      var opts={signal:tutor.ctl.signal,cache:false,onText:function(o){if(same())paint(m,o.text,false)}};
      if(dp==='deep')opts.modelTier='complex';if(isHint||it.kind){/* hints, small talk and a bare "?" need no tools */}
      else if(lim&&lim.tools){delete opts.cache;opts.tools=tools(m).slice(0,lim.tools.maxCount||4)}
      return sample(th.turns.slice(),opts).then(function(r){
        th.turns.push({role:'assistant',content:r.text});th.shown.push({ai:r.text,label:m.querySelector('.ml').textContent,d:dp});th.t=Date.now();tSave();
        if(same()){paint(m,r.text,true);if(r.truncated)m.b.insertAdjacentHTML('beforeend','<p class="t-side">Cut short. Ask it to continue.</p>')}
        if(same()&&dp==='short')deeper(m);$('tClear').hidden=false;return true;
      }).catch(function(err){var code=err&&err.code;
        if(code==='tools_unavailable'){th.turns.pop();th.shown.pop();m.remove();var me=document.querySelector('#tThread .msg.me:last-child');if(me)me.remove();lockT(false);tutor.limP=Promise.resolve(Object.assign({},lim,{tools:null}));return run(task,shown,label,isHint,typed,depth)}
        th.turns.pop();
        if(code==='cancelled'){if(err.text){paint(m,err.text,true);th.turns.push({role:'user',content:content});th.turns.push({role:'assistant',content:err.text});th.shown.push({ai:err.text,label:'Stopped'});tSave()}else{m.b.textContent='Stopped.';th.shown.pop()}}
        else{m.classList.remove('thinking');m.b.textContent=errCopy(code);th.shown.pop()}
        return false;
      }).then(function(ok){lockT(false);if(tutor.open&&(tkey()!==key))tutorUI();return ok});
    });
  });
}

function buildTutorChrome(){var d=$('tutor');if(!d||$('tMode'))return;
  var seg=document.createElement('div');seg.id='tMode';seg.className='t-mode';seg.setAttribute('role','group');seg.setAttribute('aria-label','What the tutor talks about');
  seg.innerHTML='<button type="button" data-m="slide">This slide</button><button type="button" data-m="chapter">Whole chapter</button><button type="button" data-m="q" hidden>Book question</button><button type="button" class="t-notes" data-notes title="Open your notebook">Notebook <span id="tNotesN"></span></button>';
  var head=d.querySelector('.t-head');head.parentNode.insertBefore(seg,head.nextSibling);
  seg.querySelectorAll('[data-m]').forEach(function(b){b.onclick=function(){if(tutor.busy)return;setMode(b.dataset.m,b.dataset.m==='q'?tutor.qid:null)}});
  var dd=document.createElement('div');dd.id='tDepth';dd.className='t-depth';dd.setAttribute('role','group');dd.setAttribute('aria-label','How long the answer should be');
  dd.innerHTML='<button type="button" data-d="short" title="The point, quickly">Short</button><button type="button" data-d="deep" title="Takes its time and goes past the slide">Deep dive</button>';
  var tin=d.querySelector('.t-in');tin.parentNode.insertBefore(dd,tin);[].forEach.call(dd.querySelectorAll('button'),function(b){b.onclick=function(){tDepth(b.dataset.d);depthUI();var a=$('tAsk');if(a&&window.innerWidth>=900)a.focus()}});depthUI();
  seg.querySelector('[data-notes]').onclick=function(){if(!window.__notes)return;if(window.innerWidth<1300)closeTutor();window.__notes.openBook()}}
/* the panel's width: drag its left edge (kept for next time), Reset size, or Full screen */
var T_WK=(typeof COURSE!=='undefined'&&COURSE&&COURSE.key||'u1')+':tutor-width';
function tWidth(w){var r=document.documentElement;if(w==null){try{w=TST.getJ(T_WK,null)}catch(e){}}
 var sw=0,sd=document.querySelector('.side-wrap');if(sd)sw=sd.getBoundingClientRect().width;
 if(w){w=Math.round(Math.max(340,Math.min(w,window.innerWidth-640)));r.style.setProperty('--tw',w+'px')}else r.style.removeProperty('--tw');
 document.body.classList.toggle('t-wide',!!w&&w>window.innerWidth-640-Math.max(sw,260));sizeUI();return w}
function sizeUI(){var b=$('tReset');if(b)b.hidden=!document.documentElement.style.getPropertyValue('--tw')||document.body.classList.contains('t-full');var f=$('tFull');if(f){var on=document.body.classList.contains('t-full');f.textContent=on?'Back to the slide':'Full screen';f.setAttribute('aria-pressed',on)}}
function buildSize(d){if($('tFull'))return;var head=d.querySelector('.t-head'),cl=$('tClose');
 var rs=document.createElement('button');rs.className='mini t-size';rs.id='tReset';rs.type='button';rs.textContent='Reset size';rs.title='Back to the normal width';rs.hidden=true;
 rs.onclick=function(){try{TST.setJ(T_WK,null)}catch(e){}tWidth(0)};
 var fu=document.createElement('button');fu.className='mini t-size';fu.id='tFull';fu.type='button';
 fu.onclick=function(){document.body.classList.toggle('t-full');sizeUI()};head.insertBefore(rs,cl);head.insertBefore(fu,cl);
 var g=document.createElement('div');g.className='t-grip';g.setAttribute('role','separator');g.setAttribute('aria-orientation','vertical');g.setAttribute('aria-label','Drag to make the tutor wider or narrower');g.tabIndex=0;d.appendChild(g);
 g.addEventListener('pointerdown',function(e){e.preventDefault();g.setPointerCapture(e.pointerId);document.body.classList.add('t-drag');
  var mv=function(ev){tWidth(window.innerWidth-ev.clientX)},up=function(){document.body.classList.remove('t-drag');g.removeEventListener('pointermove',mv);g.removeEventListener('pointerup',up);g.removeEventListener('pointercancel',up);var w=parseInt(document.documentElement.style.getPropertyValue('--tw'),10);try{TST.setJ(T_WK,w||null)}catch(er){}};
  g.addEventListener('pointermove',mv);g.addEventListener('pointerup',up);g.addEventListener('pointercancel',up)});
 g.addEventListener('keydown',function(e){if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;e.preventDefault();var w=d.getBoundingClientRect().width+(e.key==='ArrowLeft'?40:-40);w=tWidth(w);try{TST.setJ(T_WK,w)}catch(er){}});
 tWidth()}
function openTutor(){tutor.open=true;buildTutorChrome();buildSize($('tutor'));$('tutor').hidden=false;document.body.classList.add('t-open');tutorUI();getSample().then(function(s){if(!s)$('tNote').textContent='The tutor works when this page is open inside the Claude app or website. Everything else in the lesson works here.'});setTimeout(function(){var a=$('tAsk');if(a&&window.innerWidth>=900)a.focus()},50)}
function closeTutor(){document.body.classList.remove('t-full');sizeUI();tutor.open=false;$('tutor').hidden=true;document.body.classList.remove('t-open')}
window.__tutorT={rich:function(x){return rich(x,true)},quiz:quizBlock,mcq:mcqSplit,intent:tIntent,context:context};
window.__tutorAsk=function(qid,live,onVerdict){tutor.qlive=live||null;tutor.onVerdict=onVerdict||null;tutor.qid=qid;tutor.mode='q';if(!tutor.open)openTutor();else tutorUI();var b=document.querySelector('#tMode [data-m="q"]');if(b){b.hidden=false;b.textContent='This question'}};
$('tutorBtn').onclick=function(){if(tutor.open){closeTutor();return}if(tutor.mode==='q')tutor.mode='slide';openTutor()};
$('tClose').onclick=closeTutor;
$('tSend').onclick=function(){var a=$('tAsk'),t=a.value.trim();if(!t)return;getSample().then(function(sm){if(!sm){var n=$('tNote');n.textContent='The tutor works when this page is open inside the Claude app or website. Your question is still in the box. Everything else in the lesson works here.';n.classList.remove('flash');void n.offsetWidth;n.classList.add('flash');return}a.value='';
  var vm=t.match(/^(animate|visuali[sz]e|show me|draw)\s*:?\s+(.+)$/is);
  if(vm)run('Show this as a visual built from real values. If anything happens over time, use an animate block with captions on every event; otherwise the best static visual. Then say what to watch in it. Topic: '+vm[2],t,'Visual');else run(t,t,'Reply',false,true)})};
$('tAsk').addEventListener('keydown',function(e){if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();$('tSend').click()}});
$('tStop').onclick=function(){tutor.ctl&&tutor.ctl.abort()};
$('tClear').onclick=function(){var k=tkey();delete tutor.threads[k];delete tutor.hint[tutor.mode==='q'?'q:'+tutor.qid:tSlideKey(i)];tSave();tutorUI()};
var _render=render;render=function(){_render();if(tutor.open&&!tutor.busy&&tutor.mode==='slide')tutorUI()};
