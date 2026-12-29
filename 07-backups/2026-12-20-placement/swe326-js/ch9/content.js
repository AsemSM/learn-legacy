/* SWE 326 Chapter 9: Graphs from use cases, activity graphs and scenarios (deck 9 of the course).
   Story: STORY.md. A use case's text hides a graph: steps become action states, alternatives become branches. The ATM
   Withdraw Funds graph is built sentence by sentence, covered by nodes and edges, its paths turned into test cases, and
   its 3-PIN loop shows a test path that cannot run. Scenarios are complete paths; specified path coverage uses them.
   Slide ids are stable; never rename them. Every count and path is checked in _verify/keys.js.
   Writing rules: short paragraphs, notation as tokens (systems/reading) and on display lines (ch9_eq), one <b> per slide,
   each definition followed by the same definition worked on the ATM graph. Beats only on edge-cov and scenarios. */
var LESSON={name:'Graphs from use cases: activity graphs and scenarios',
  sections:['Start','Use cases','From text to graph','Covering the graph','Scenarios'],
  keyPoints:[
   'A use case diagram (actors and ovals) is a graph, but node coverage on it only means "try each use case once".',
   'A use case is elaborated in text: numbered steps (the description) and alternatives (choices and conditions during execution), with a precondition and a postcondition.',
   'Find a graph, then cover it: description steps become action states, alternatives become sequential branches with guards, the flow between steps becomes edges.',
   'Activity graphs from use cases have few loops (tightly bounded), simple predicates and no du-pairs, so node and edge coverage are the criteria that apply.',
   'Test values come from the node labels and the guards on the path, read as inputs; the expected result comes from the use case text.',
   'A test path in the graph may be infeasible: [1, 2, 4, 5, 6, 7, 9, 10, 11, 8] confiscates the card after one wrong PIN, which the 3-try rule forbids.',
   'A scenario is a complete path through the use case graph that makes sense to users. Specified path coverage with S = the scenarios; all paths as scenarios is complete path coverage.',
   'Specified path coverage does not necessarily subsume edge coverage, but scenarios should be chosen so that it does.'],
  reading:'Introduction to Software Testing, 2nd edition: section 7.6'};

function ch9_tab(head,rows,cls){return '<table class="plain ch9-tab'+(cls?' '+cls:'')+'">'+(head?'<tr>'+head.map(function(h){return '<th>'+h+'</th>'}).join('')+'</tr>':'')+
  rows.map(function(r){return '<tr>'+r.map(function(c){return '<td>'+c+'</td>'}).join('')+'</tr>'}).join('')+'</table>'}
function ch9_eq(s){return '<p class="nt-disp">'+s+'</p>'}
function ch9_def(term,text){return '<p class="ch9-def"><span class="ch9-dt">'+term+':</span> '+text+'</p>'}
/* notation tokens, linked words, term peeks and beats (systems/reading; ch8/content.js is the model). Kinds used here:
   path (a path, or an edge written (a, b)), node (a node of the activity graph), pred (a guard in brackets, lighting its
   edge), sym (TR, S), val (a test input). Figure keys: node:N, edge:a,b and path:... on the ATM activity graph (widgets
   mark <g data-n> and <g data-e>), row:<first cell> on tables. */
function ch9_n(k,h,v,ln,t){return '<span class="nt" data-k="'+k+'"'+(t?' data-t="'+t+'"':'')+(v?' data-v="'+v+'"':'')+(ln?' data-ln="'+ln+'"':'')+'>'+h+'</span>'}
function ch9_pa(a,ln){return ch9_n('path','['+a.join(', ')+']','',ln||'path:'+a.join(','))}
function ch9_ed(a,b){return ch9_n('path','('+a+', '+b+')','','edge:'+a+','+b)}
function ch9_nd(n){return ch9_n('node',String(n),'','node:'+n)}
function ch9_g(h,e){return ch9_n('pred','['+h+']','',e?'edge:'+e:'')}
function ch9_s(h,t,ln,v){return ch9_n('sym',h,v,ln,t)}
function ch9_v(h){return ch9_n('val',h)}
function ch9_lk(h,ln){return '<span class="lk" data-ln="'+ln+'">'+h+'</span>'}
function ch9_tm(h,t,ln,v){return '<span class="'+(ln?'lk ':'')+'tm" data-t="'+(t||h)+'"'+(v?' data-v="'+v+'"':'')+(ln?' data-ln="'+ln+'"':'')+'>'+h+'</span>'}
function ch9_para(h){var m=h.search(/<(p|div|ol|ul)\b/);return m<0?'<p>'+h+'</p>':m===0?h:'<p>'+h.slice(0,m)+'</p>'+h.slice(m)}
function ch9_beats(list){return '<ol class="beats">'+list.map(function(b){return '<li class="beat"'+(b.show?' data-show="'+b.show+'"':'')+(b.build?' data-build="'+b.build+'"':'')+(b.press?' data-press="'+b.press+'"':'')+'><p class="bt">'+b.t+'</p><div class="bb">'+ch9_para(b.p)+'</div></li>'}).join('')+'</ol>'}
/* The ATM Withdraw Funds activity graph as SVG markup (no DOM), shared by the slides (widgets.js draws it into figures)
   and by Practice items (ch9_svg puts it inline in a prompt). Node numbers 1 to 23 are ours, in reading order. */
var ch9_DEFS='<defs>'+[['ch9-ah','var(--fk-ink)'],['ch9-ahA','var(--fk-a)'],['ch9-ahH','var(--fk-hit)'],['ch9-ahB','var(--fk-b)'],['ch9-ahD','var(--fk-hair)']].map(function(m){
  return '<marker id="'+m[0]+'" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="'+m[1]+'"/></marker>'}).join('')+'</defs>';
function ch9_t(x,y,s,cls,anchor){var L=String(s).split('\n');return '<text x="'+x+'" y="'+y+'"'+(cls?' class="'+cls+'"':'')+' text-anchor="'+(anchor||'middle')+'">'+
  (L.length===1?L[0]:L.map(function(l,i){return '<tspan x="'+x+'" dy="'+(i?17:0)+'">'+l+'</tspan>'}).join(''))+'</text>'}

/* ================= The ATM Withdraw Funds activity graph (slide layout) ================= */
/* id: [x, y, kind 'a' action | 'b' branch, label] */
var ch9_N={1:[356,245,'a','Insert ATM Card'],2:[488,245,'b'],3:[488,330,'a','Eject Card'],4:[670,245,'a','Prompt for PIN'],5:[840,245,'a','Enter PIN'],
 6:[961,245,'b'],7:[961,397,'b'],8:[860,330,'a','Confiscate Card'],9:[815,397,'a','Check PIN'],10:[674,397,'b'],11:[674,330,'b'],
 12:[394,397,'a','Prompt for Transaction'],13:[368,487,'b'],14:[520,487,'a','Select Acct #'],15:[641,487,'b'],16:[740,487,'b'],17:[847,487,'b'],18:[940,487,'b'],
 19:[740,600,'a','Eject Card'],20:[912,679,'a','Dispense Cash'],21:[727,679,'a','Print Receipt'],22:[560,679,'a','Eject Card'],23:[395,679,'a','Print Welcome\nMessage']};
function ch9_box(id){var n=ch9_N[id],two=n[3].indexOf('\n')>=0,lw=Math.max.apply(null,n[3].split('\n').map(function(s){return s.length}));return {w:Math.round(lw*9.1+42),h:two?50:36}}
function ch9_port(id,side,off){var n=ch9_N[id],x=n[0],y=n[1];off=off||0;
  if(n[2]==='b')return side==='l'?[x-18,y]:side==='r'?[x+18,y]:side==='t'?[x,y-18]:[x,y+18];
  var b=ch9_box(id);return side==='l'?[x-b.w/2,y+off]:side==='r'?[x+b.w/2,y+off]:side==='t'?[x+off,y-b.h/2]:[x+off,y+b.h/2]}
/* edges: [from, to, fromSide, toSide, via, guard, [lx, ly, anchor], toOffset, fromOffset] */
var ch9_E=[
 [1,2,'r','l'],[2,4,'r','l',null,'[card\nrecognized]',[544,220]],[2,3,'b','t',null,'[card not\nrecognized]',[436,276]],
 [4,5,'r','l'],[5,6,'r','l'],
 [6,8,'b','r',[[961,322]],'[card\nexpired]',[926,284],-8],[6,7,'r','r',[[1018,245],[1018,397]],'[card not\nexpired]',[1024,312,'start']],
 [7,8,'t','r',[[961,340]],'[card\nlost]',[967,356,'start'],10],[7,9,'l','r',null,'[card not\nlost]',[911,371]],
 [9,10,'l','r'],[10,12,'l','r',null,'[valid PIN]',[584,418]],[10,11,'t','b',null,'[invalid PIN]',[664,372,'end']],
 [11,4,'t','b',null,'[< 3 tries]',[664,296,'end'],4],[11,8,'r','l',null,'[>= 3 tries]',[726,316]],
 [12,13,'b','t',null,null,null,0,-26],[13,14,'r','l',null,'[select\nwithdraw]',[414,447]],
 [14,15,'r','l'],[15,16,'r','l',null,'[valid\naccount]',[690,450]],[16,17,'r','l',null,'[not\nexceeded]',[793,450]],[17,18,'r','l',null,'[sufficient\nfunds]',[893,450]],
 [15,19,'b','l',[[641,600]],'[invalid\naccount]',[634,530,'end']],[16,19,'b','t',null,'[daily\namount\nexceeded]',[734,524,'end']],
 [17,19,'b','r',[[847,594]],'[insufficient\nfunds]',[841,530,'end'],-6],[18,19,'b','r',[[940,606]],'[ATM out\nof funds]',[934,530,'end'],6],
 [18,20,'r','r',[[1005,487],[1005,679]],'[not out\nof funds]',[1012,584,'start']],
 [20,21,'l','r'],[21,22,'l','r'],[22,23,'l','r']];
var ch9_EDGES=ch9_E.map(function(e){return [e[0],e[1]]});
var ch9_FINAL=[3,8,19,23];
function ch9_key(a,b){return a+','+b}
function ch9_edgeD(e){var a=ch9_port(e[0],e[2],e[8]||0),b=ch9_port(e[1],e[3],e[7]||0),pts=[a].concat(e[4]||[]).concat([b]);
  return 'M'+pts.map(function(p){return p[0]+' '+p[1]}).join('L')}
/* draw: o = {nodes: list shown (default all), edge: {key: role}, node: {id: role}, newN, newE (keys), lit guards, dimRest, out: show dashed exit} */
function ch9_agSvg(o){o=o||{};var show=o.nodes?o.nodes.reduce(function(m,k){m[k]=1;return m},{}):null,vis=function(id){return !show||show[id]},s='';
  var col={a:'var(--fk-a)',b:'var(--fk-b)',hit:'var(--fk-hit)',ok:'var(--fk-a)'},mk={a:'ch9-ahA',b:'ch9-ahB',hit:'ch9-ahH',ok:'ch9-ahA'};
  if(o.ends){var es=o.ends.s,ee=o.ends.e;
    if(vis(es[2]))s+='<circle cx="'+es[0]+'" cy="'+es[1]+'" r="11" fill="var(--fk-ink)"/><path d="M'+es[0]+' '+(es[1]+11)+'L'+es[0]+' '+(ch9_port(es[2],'t')[1]-1)+'" stroke="var(--fk-ink)" stroke-width="1.5" marker-end="url(#ch9-ah)"/>';
    if(vis(ee[2]))s+='<circle cx="'+ee[0]+'" cy="'+ee[1]+'" r="15" fill="none" stroke="var(--fk-ink)" stroke-width="2"/><circle cx="'+ee[0]+'" cy="'+ee[1]+'" r="9.5" fill="var(--fk-ink)"/><path d="M'+ee[0]+' '+(ch9_port(ee[2],'b')[1])+'L'+ee[0]+' '+(ee[1]-16)+'" stroke="var(--fk-ink)" stroke-width="1.5" marker-end="url(#ch9-ah)"/>'}
  else{
  if(vis(1))s+='<circle cx="356" cy="181" r="11" fill="var(--fk-ink)"/><path d="M356 192L356 '+(ch9_port(1,'t')[1]-1)+'" stroke="var(--fk-ink)" stroke-width="1.5" marker-end="url(#ch9-ah)"/>';
  if(vis(23))s+='<circle cx="283" cy="679" r="15" fill="none" stroke="var(--fk-ink)" stroke-width="2"/><circle cx="283" cy="679" r="9.5" fill="var(--fk-ink)"/><path d="M'+ch9_port(23,'l')[0]+' 679L299 679" stroke="var(--fk-ink)" stroke-width="1.5" marker-end="url(#ch9-ah)"/>';
  if(vis(13)&&o.out!==false)s+='<path d="M368 505L368 566" stroke="var(--fk-ink2)" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#ch9-ah)"/>'+ch9_t(368,588,'[select balance\nor transfer]','g');}
  ch9_E.forEach(function(e){if(!vis(e[0])||!vis(e[1]))return;var k=ch9_key(e[0],e[1]),r=o.edge&&o.edge[k],isNew=o.newE&&o.newE.indexOf(k)>=0;
    var c=r?col[r]:isNew?'var(--fk-a)':(o.dimRest?'var(--fk-hair)':'var(--fk-ink)'),m=r?mk[r]:isNew?'ch9-ahA':(o.dimRest?'ch9-ahD':'ch9-ah');
    s+='<g data-e="'+k+'"><path d="'+ch9_edgeD(e)+'" fill="none" stroke="'+c+'" stroke-width="'+(r||isNew?2.6:1.5)+'"'+(r==='hit'?' stroke-dasharray="7 5"':'')+' marker-end="url(#'+m+')"/>';
    if(e[5]){var L=e[6];s+=ch9_t(L[0],L[1],e[5],'g ko'+((r==='a'||r==='ok')||isNew||(o.lit&&o.lit.indexOf(k)>=0)?' on':r==='b'?' onb':''),L[2]||'middle')}s+='</g>'});
  Object.keys(ch9_N).forEach(function(id){if(!vis(id))return;var n=ch9_N[id],r=o.node&&o.node[id],isNew=o.newN&&o.newN.indexOf(+id)>=0;
    var st=r?col[r]:isNew?'var(--fk-a)':(o.dimRest?'var(--fk-hair)':'var(--fk-ink)'),fill=r==='hit'?'var(--fk-paper)':(r||isNew)?'var(--fk-a-fill)':'var(--fk-paper)';
    if(r==='b')fill='var(--fk-b-fill,var(--fk-paper))';var sw=r||isNew?2.6:1.5;s+='<g data-n="'+id+'">';
    if(n[2]==='b'){s+='<path d="M'+n[0]+' '+(n[1]-18)+'L'+(n[0]+18)+' '+n[1]+'L'+n[0]+' '+(n[1]+18)+'L'+(n[0]-18)+' '+n[1]+'Z" fill="'+fill+'" stroke="'+st+'" stroke-width="'+sw+'"'+(r==='hit'?' stroke-dasharray="5 3"':'')+'/>'+
      ch9_t(n[0],n[1]+5,id,'nm')}
    else{var b=ch9_box(id),x0=n[0]-b.w/2;if((o.finals||ch9_FINAL).indexOf(+id)>=0)s+='<rect x="'+(x0-4)+'" y="'+(n[1]-b.h/2-4)+'" width="'+(b.w+8)+'" height="'+(b.h+8)+'" rx="15" fill="none" stroke="'+st+'" stroke-width="1.5"/>';s+='<rect x="'+x0+'" y="'+(n[1]-b.h/2)+'" width="'+b.w+'" height="'+b.h+'" rx="12" fill="'+fill+'" stroke="'+st+'" stroke-width="'+sw+'"'+(r==='hit'?' stroke-dasharray="5 3"':'')+'/>'+
      ch9_t(x0+14,n[1]+(n[3].indexOf('\n')>=0?-3:5),id,'nm')+ch9_t(n[0]+10,n[1]+(n[3].indexOf('\n')>=0?-3:6),n[3],'lb'+(o.dimRest&&!r&&!isNew?' s':''))}s+='</g>'});
  return s}
/* ch9_svg({N, E, ends}) draws another activity graph with the same kit (used to pre-render problem set figures):
   N {id: [x, y, 'a'|'b', label]}, E as ch9_E, ends {s: [x, y, first node], e: [x, y, last node]}. */
function ch9_svg(o){o=o||{};if(o.N){var N0=ch9_N,E0=ch9_E;ch9_N=o.N;ch9_E=o.E;try{return ch9_svg0(o)}finally{ch9_N=N0;ch9_E=E0}}return ch9_svg0(o)}
function ch9_svg0(o){return '<svg class="ch9-ag ch9-inl" viewBox="'+(o.vb||'262 160 842 552')+'" role="img" aria-label="'+(o.title||'Activity graph for ATM Withdraw Funds, nodes numbered 1 to 23')+'" style="width:100%;max-width:'+(o.max||640)+'px;height:auto;display:block;margin:8px auto">'+ch9_DEFS+ch9_agSvg(o)+'</svg>'}
/* paths of the ATM graph used in the prose (checked in _verify/keys.js) */
var ch9_pP=[1,2,4,5,6,7,9,10],ch9_pT=[12,13,14,15];
var ch9_INF=ch9_pP.concat([11,8]);
var ch9_INTO='edge:2,3 edge:6,8 edge:7,8 edge:11,8 edge:15,19 edge:16,19 edge:17,19 edge:18,19 edge:22,23';
var ch9_TR=ch9_s('TR','TR'),ch9_S=ch9_s('S','S (paths)');

S.push(
/* ===================== 0 Start ===================== */
{id:'start',s:0,t:'SWE 326 · Chapter 9',h:'Graphs from use cases: testing from the requirements',hero:true,
 idea:'<p>The last chapter took its graphs from design specifications. This one goes earlier still, to the requirements, which are written before any design or code.</p>'+
  '<p>Requirements are often written as <b>use cases</b>: what a user does with the software, step by step, and what can go differently. Their text hides a graph.</p>'+
  '<p>You will turn the text of one use case, taking cash from an ATM, into that graph, sentence by sentence. Then you will cover it with criteria you already know, turn its paths into test cases, and see why one path in it can never run.</p>',
 b:ch9_tab(['Section','What you will be able to do'],[
   ['Use cases','Read a use case diagram and its written text: steps, alternatives, pre- and postconditions'],
   ['From text to graph','Draw the activity graph of a use case: action states, branches, guards'],
   ['Covering the graph','Give test paths for node and edge coverage, turn them into test cases, spot infeasible paths'],
   ['Scenarios','Count the scenarios of a use case and use them for specified path coverage']]),
 key:'A use case\'s text becomes an activity graph; node coverage, edge coverage and scenarios cover it.'},

/* ===================== 1 Use cases ===================== */
{id:'use-cases',s:1,t:'Use cases',h:'A use case diagram is a graph, but a thin one',
 idea:'<p>UML, the Unified Modeling Language, is a standard set of diagrams for describing software designs. UML '+ch9_tm('use cases','use case')+' are often used to express software requirements. They describe the workflow of an application: what happens, and in which order, as a user works with it.</p>'+
  '<p>The diagram on the right has two kinds of element. An '+ch9_tm('actor','actor','fig:actor')+' is a human or a software component that uses the software being modelled; it is drawn as a stick figure. Here the actor is '+ch9_lk('the ATM user','fig:actor')+'.</p>'+
  '<p>Each use case is one thing the actor does with the software, drawn as an oval. This ATM has three: '+ch9_lk('Withdraw Funds, Get Balance and Transfer Funds','fig:uc')+'.</p>'+
  '<p>The diagram is a graph: its nodes are '+ch9_lk('the actor','fig:actor')+' and '+ch9_lk('the three ovals','fig:uc')+', joined by lines, with no start and no end. A tester could ask for node coverage, tests that visit every node at least once. Here that means "try each use case once": three tests, and nothing about what can go wrong inside one. <b>Use case diagrams by themselves are not useful for testing.</b></p>',
 b:'<div id="ch9-ucd"></div>',after:'ch9_ucd',
 key:'Actors (stick figures) and use cases (ovals). Node coverage on the diagram is only "try each use case once".'},

{id:'elaboration',s:1,t:'Use cases',h:'The text behind a use case',
 idea:'<p>Use cases are usually <i>elaborated</i>: written out in text, step by step, as the user and the system take turns. That text, the details of how one use of the software goes, is what makes it a use case and not just an oval. On the right is the elaboration of Withdraw Funds, steps 1 to 8; the next slide has the rest.</p>'+
  '<p>It opens with a name, a one-line summary and the actor. A '+ch9_tm('precondition')+' says what must hold before it starts: the ATM shows its welcome message.</p>'+
  '<p>The <i>description</i> is the main run, numbered steps. Steps 1 to 8 are shared by all three ATM use cases.</p>'+
  '<p>Under some steps, in grey, is an '+ch9_tm('alternative')+': a choice or condition during execution that takes the run off the main steps, such as '+ch9_lk('a card the ATM cannot read','step:2')+' under step 2, or '+ch9_lk('a wrong PIN','step:6')+' under step 6. <b>The steps and the alternatives together are what we turn into a graph.</b></p>',
 b:'<div id="ch9-uc"></div>',after:'ch9_uc',
 key:'Elaboration: numbered steps (the description), each with its alternatives (choices and conditions), plus a precondition.'},

{id:'elaboration-2',s:1,t:'Use cases',h:'The rest of the text: the withdrawal itself',
 idea:'<p>Steps 9 to 14 on the right belong to Withdraw Funds only. The customer asks for an amount, the ATM runs '+ch9_lk('four checks in step 10','step:10')+', and then pays, prints a receipt, returns the card and shows the welcome message again.</p>'+
  '<p>Each of the four checks can fail, and the alternatives under steps 9 and 10 say what happens then: a message, and the card comes back.</p>'+
  '<p>One alternative belongs to no single step: '+ch9_lk('Cancel','step:cancel')+', which the customer may enter at any time.</p>'+
  '<p>The text closes with a '+ch9_tm('postcondition')+', what holds after a successful run: <b>funds have been withdrawn from the customer\'s account.</b></p>',
 b:'<div id="ch9-uc2"></div>',after:'ch9_uc2',
 key:'Steps 9 to 14 are the withdrawal; the alternatives under steps 9 and 10 are its failed checks; the postcondition says what a successful run leaves.'},

/* ===================== 2 From text to graph ===================== */
{id:'find-graph',s:2,t:'From text to graph',h:'Find a graph, then cover it',
 idea:'<p>What does a page of text have to do with graphs? Testers follow a rule of thumb: <i>find a graph, then cover it</i>. Here the graph is an '+ch9_tm('activity diagram')+': a UML drawing, much like a flowchart, of the order in which things happen. For a use case, each thing is a step the user sees. Testers call the same picture an <i>activity graph</i>; from here on we use that name.</p>'+
  '<p>It has two kinds of node, and the text says which is which. An '+ch9_tm('action state','action state','node:1')+' is a box for one thing the actor or the system does; each step of the description becomes one, a rounded box such as '+ch9_lk('Insert ATM Card','node:1')+'. Each alternative becomes a '+ch9_tm('sequential branch','sequential branch','node:2')+', '+ch9_lk('a diamond','node:2')+' that picks one way out. The flow from one step to the next is an edge.</p>'+
  '<p>An "if" step and its alternative merge into one diamond, whose two exits are the two outcomes. Each edge out of a diamond carries a '+ch9_tm('guard','guard (activity)')+', the condition for taking it, written in brackets. '+ch9_lk('This diamond','node:2')+', from step 2 and its alternative, has two:</p>'+
  ch9_eq(ch9_g('card recognized','2,4')+'&emsp;'+ch9_g('card not recognized','2,3'))+
  '<p>On the right, '+ch9_lk('step 1','node:1')+' gives the box, and '+ch9_lk('step 2 and its alternative','node:2 edge:2,3 edge:2,4 node:3')+' give the diamond and its two guarded edges. The small numbers name the nodes. <b>Steps become boxes, alternatives become diamonds with guards.</b></p>',
 after:'ch9_mini',
 b:'<div id="ch9-mini"></div>'+ch9_tab(['In the use case text','In the activity graph'],[
   ['<span data-ln="node:1">1. Customer inserts an ATM Card into the ATM Card Reader.</span>','the action state Insert ATM Card'],
   ['<span data-ln="node:2 edge:2,3 edge:2,4 node:3">2. If the system can recognize the card, it reads the card number. <i>Alternative:</i> if not, it is ejected.</span>','a branch: one guard goes on, the other to Eject Card'],
   ['The order of the steps','an edge from each node to the next']]),
 key:'Description steps become action states (boxes); alternatives become sequential branches (diamonds) with guards; the flow becomes edges.'},

{id:'build-graph',s:2,t:'From text to graph',h:'The ATM text becomes a graph, sentence by sentence',
 idea:'<p>On the right is the whole use case drawn as an activity graph. The buttons above it go back through the text: each shows a sentence and, in blue, what it adds.</p>'+
  '<p>The method is the same at every sentence:</p>'+
  '<ol class="ch9-ol"><li>A step the actor or the system performs: add an action box.</li><li>An "if" with alternatives: add a diamond, with one guarded edge per outcome.</li><li>Connect it to the step before.</li></ol>'+
  '<p>The small numbers in the nodes are not part of UML. <b>We number the nodes so that paths can be written</b>: a run whose card is not recognized passes nodes 1, 2 and 3, written '+ch9_pa([1,2,3])+'.</p>'+
  '<p>Node numbers follow the drawing, not the steps, so below a step is always written "step" and a node always "node". Step 5 checks the expiry date and a lost or stolen report, so it becomes '+ch9_lk('node 6 and node 7','node:6 node:7')+', two diamonds. Step 7 and step 8 merge into one box, '+ch9_lk('node 12','node:12')+'. The four checks of step 10 become '+ch9_lk('nodes 15 to 18','node:15 node:16 node:17 node:18')+'.</p>'+
  '<p>A dashed arrow marks a way out to another use case. '+ch9_lk('The one from node 13','node:13')+', '+ch9_g('select balance or transfer')+', leads to Get Balance or Transfer Funds, so it is not an edge of this graph. Node 13 is therefore not a final node, and paths that leave by that arrow are not counted in this use case.</p>',
 b:'<div id="ch9-build"></div>',after:'ch9_build',
 key:'Read the text in order: a step adds a box, an alternative adds a diamond with guards; number the nodes to write paths.'},

{id:'graph-traits',s:2,t:'From text to graph',h:'What a use case graph looks like, and what that rules out',
 idea:'<p>Activity graphs built from use cases usually share three traits, and each one decides which criteria are worth using.</p>'+
  '<p><i>Few loops</i>, and those tightly bounded. The ATM graph has one: '+ch9_lk('a wrong PIN goes back to Prompt for PIN','path:4,5,6,7,9,10,11,4')+', at most three times. So the number of complete paths, the paths from the start to an end, is often finite, and complete path coverage (CPC), which asks for every one of them, is often feasible.</p>'+
  '<p><i>Simple predicates</i>. Each guard is one condition in the users\' words, such as '+ch9_g('card expired','6,8')+', so the logic criteria of later chapters add little.</p>'+
  '<p><i>No du-pairs</i>. The nodes are user steps; no variable is defined in one and used in another, so data flow criteria do not apply.</p>'+
  '<p><b>What is left is node coverage and edge coverage, plus scenarios.</b> Switch between the loop and the predicates on the right.</p>',
 b:'<div id="ch9-full"></div>',after:'ch9_full',
 key:'Few, bounded loops; one-condition guards; no du-pairs. So node and edge coverage (and scenarios) apply; logic and data flow do not.'},

{id:'check-build',s:2,t:'Check · From text to graph',h:'Box or diamond?',
 q:'<p>A use case for a ticket machine has the step "5. System checks that the ticket is valid." and the alternative "If the ticket has expired, the system displays an error and returns the ticket." How does this go into the activity graph?</p>',
 o:['One action box for step 5 and another action box for the alternative, joined by one edge','An action box for the check, then a diamond with [ticket valid] and [ticket expired] edges','A diamond only, since an alternative is the same thing as a step','Nothing new: alternatives stay in the text and only the steps are drawn'],a:1,
 why:'The check itself is something the system does, so it is an action state, like Check PIN in the ATM graph. The alternative is a decision with two outcomes, so it becomes a sequential branch with one guarded edge each.',
 whyNot:{0:'An alternative is a decision, not a step; it needs a diamond with two ways out.',2:'The check is an action the system performs; the branch only decides where to go after it.',3:'Alternatives are what give the graph its branches; without them there would be one path.'},
 miss:{0:{why:'That draws the alternative as a step. An alternative is a choice between outcomes, so it becomes a diamond with one guarded edge per outcome.',tag:'uc-alt-as-step'},2:{why:'That merges the action into the decision. Checking is a step the system performs (a box, like Check PIN); the diamond only splits on its result.',tag:'uc-alt-as-step'},3:{why:'That leaves out the alternatives. They are exactly what make the graph branch; a graph of the steps alone has a single path to test.',tag:'uc-alt-dropped'}},
 hint:'In the ATM graph, what is Check PIN, and what comes right after it?',src:'Use case text to activity graph'},

/* ===================== 3 Covering the graph ===================== */
{id:'node-cov',s:3,t:'Covering the graph',h:'Node coverage: one test per way the run can end',
 idea:'<p>Node coverage (NC) asks for test paths that visit every node. Recall that a '+ch9_tm('test path')+' is one run drawn on the graph: it starts at the initial node, '+ch9_lk('Insert ATM Card','node:1')+', and ends at a '+ch9_tm('final node')+'. This graph has four, the nodes with no way out, drawn with a double border: '+ch9_nd(3)+', '+ch9_nd(8)+', '+ch9_nd(19)+' and '+ch9_nd(23)+'. Node 13 is not one: its dashed exit leads to other use cases, not to a node here.</p>'+
  '<p>A test path ends at exactly one of them, so node coverage needs at least four tests. The four on the right are enough. Two diamonds handle the PIN: '+ch9_lk('node 10','node:10')+' checks whether the PIN is valid, and '+ch9_lk('node 11','node:11')+' counts the wrong tries. Three tests are short. The fourth, t4, must also pass '+ch9_lk('branch 11','node:11')+', so it enters one wrong PIN before the right one:</p>'+
  ch9_eq('<span class="ch9-wrapq">t4 = '+ch9_pa(ch9_pP.concat([11,4,5,6,7,9,10],ch9_pT,[16,17,18,20,21,22,23]))+'</span>')+
  '<p><b>Node coverage on a use case graph: one test per final node, routed so that every box and diamond is passed.</b></p>'+
  '<p>Leave a test out on the right: the nodes only it reaches turn red.</p>',
 b:'<div id="ch9-nc"></div>',after:'ch9_nc',
 key:'NC on the ATM graph: four final nodes, so at least four tests; t4 takes the wrong-PIN loop once to pass node 11.'},

{id:'edge-cov',s:3,t:'Covering the graph',h:'Edge coverage: the main path plus one test per alternative',
 idea:ch9_beats([
  {t:'Count the ends',show:ch9_INTO,p:'Edge coverage (EC) asks for test paths that take every one of the 28 edges. Start with '+ch9_lk('the edges that end at a final node',ch9_INTO)+': one into '+ch9_nd(3)+', three into '+ch9_nd(8)+', four into '+ch9_nd(19)+', one into '+ch9_nd(23)+'. The dashed exit at 13 leads to other use cases and is not counted. Every test path ends on exactly one of these 9 edges, so no test can cover two of them, and 9 tests is the minimum:'+ch9_eq('1 + 3 + 4 + 1 = 9 tests at least')},
  {t:'Nine tests are enough',p:'The nine tests on the right cover all 28 edges. Read their names: one is the main success path (t9, cash), and every other one is an alternative from the use case text, such as a lost card or an empty ATM.'},
  {t:'The loop edge rides along',show:'edge:11,4',p:'The wrong-PIN edge '+ch9_ed(11,4)+' needs no test of its own: t4, three wrong PINs, takes it twice on its way to '+ch9_lk('Confiscate Card','node:8')+'.'},
  {t:'What node coverage missed',show:'edge:7,8 edge:18,19',p:'<b>On a use case graph, edge coverage means testing every alternative at least once.</b> Node coverage did not: its four tests never tried '+ch9_lk('a lost card','edge:7,8')+' or '+ch9_lk('an empty ATM','edge:18,19')+'. Leave out t6 on the right and see which edge only it covers.'}]),
 b:'<div id="ch9-ec"></div>',after:'ch9_ec',
 key:'EC on the ATM graph: 9 edges end at final nodes, so 9 tests: the main path plus one per alternative.'},

{id:'test-values',s:3,t:'Covering the graph',h:'From a test path to a test case',
 idea:'<p>A test path is a route on paper. To run it, a tester needs a '+ch9_tm('test case')+': the inputs to give the ATM, and the results to expect.</p>'+
  '<p>Test case values come from <i>interpreting the nodes and the guards as inputs</i>. Start from the precondition, the ATM showing its welcome message, and walk the path. At each node, ask what the user does there; at each guard, ask which input makes it true. The table on the right does this for t6 of the edge coverage set, the path that ends at '+ch9_lk('the daily limit','edge:16,19')+'.</p>'+
  '<p>The guard '+ch9_g('daily amount exceeded','16,19')+' needs an amount above the limit, such as '+ch9_v('600')+' when the limit is '+ch9_v('500')+'. The amounts are our own illustration; any amount above the limit works.</p>'+
  '<p><b>The expected result comes from the use case text.</b> Its alternative for this path reads:</p>'+
  '<p class="ch9-def">If the request for withdraw exceeds the maximum allowable daily withdrawal amount, the system displays an apology message, ejects the card and the welcome message is displayed.</p>'+
  '<p>Pick the other tests to see their cases.</p>',
 b:'<div id="ch9-vals"></div>',after:'ch9_vals',
 key:'Test case: walk the path; each node and guard gives an input; the use case text gives the expected result.'},

{id:'pin-limit',s:3,t:'Covering the graph',h:'The 3-PIN limit: a path the ATM never runs',
 idea:'<p>For the three-wrong-PINs alternative, the shortest test path in the graph seems to be</p>'+
  ch9_eq(ch9_pa(ch9_INF))+
  '<p>Every edge on it exists, so it is a test path. But '+ch9_lk('branch 11','node:11')+' decides with '+ch9_g('&lt; 3 tries','11,4')+' and '+ch9_g('&gt;= 3 tries','11,8')+', and the number of tries is a variable inside the ATM, not something the graph records. On the first visit it is 1, so the edge '+ch9_ed(11,8)+' cannot be taken.</p>'+
  '<p>The path is '+ch9_tm('infeasible')+': no input makes the software follow it. <b>A path in the graph is not always a run of the software.</b> The feasible test goes round the loop three times, which is why t4 for edge coverage is so long.</p>'+
  '<p>Switch to the run on the right to see the count go up at each visit.</p>',
 b:'<div id="ch9-pin"></div>',after:'ch9_pin',
 key:'A test path in the graph can be infeasible: the try count is not in the graph, so reaching node 8 from node 11 needs three visits to 11.'},

{id:'check-ec',s:3,t:'Check · Covering the graph',h:'How many tests for edge coverage?',
 q:'<p>A use case graph has one initial node and three final nodes. Two edges end at the first final node, three at the second and one at the third. What is the fewest test paths that can meet edge coverage?</p>',
 o:['3','4','6','5'],a:2,
 why:'A test path ends at a final node, so it takes exactly one edge into a final node. Six such edges, so at least six tests; edge coverage on a use case graph is one test per edge into the end.',
 whyNot:{0:'Three tests reach every final node, which is node coverage of the ends, not every edge into them.',1:'One test cannot take two different edges into the same final node.',3:'Every edge into a final node needs its own test, including the one into the third node.'},
 miss:{0:{why:'That counts final nodes, the bound for node coverage. Edge coverage needs every edge into them, and each test takes only one.',tag:'uc-ec-final-count'},1:{why:'That lets one test reuse a final node it already ended at. A test path ends at its final node, so it takes one edge into one final node.',tag:'uc-ec-final-count'},3:{why:'That forgets one group. Two plus three plus one is six edges into the ends, and each needs its own test.',tag:'uc-ec-final-count'}},
 hint:'How many edges into a final node can one test path take?',src:'Edge coverage on use case graphs'},

{id:'check-feas',s:3,t:'Check · Covering the graph',h:'Why can that path not run?',
 q:'<p>In the ATM graph, branch 11 has the guards <code>[&lt; 3 tries]</code> back to Prompt for PIN and <code>[&gt;= 3 tries]</code> to Confiscate Card (node 8). Why is the test path <code>[1, 2, 4, 5, 6, 7, 9, 10, 11, 8]</code> infeasible?</p>',
 o:['There is no edge from 11 to 8 in the graph','A test path may not end at Confiscate Card, which is not a final node','At node 11 the try count is 1, so [>= 3 tries] is false','It skips Check PIN, so the PIN is never checked'],a:2,
 why:'The graph has every edge on the path, so it is a test path. But the guard on (11, 8) needs three tries, and on the first visit to 11 the count is 1. The count lives in the software, not in the graph.',
 whyNot:{0:'The edge (11, 8) is in the graph; that is what [>= 3 tries] labels.',1:'Confiscate Card has no edge out, so it is a final node.',3:'Node 9, Check PIN, is on the path.'},
 miss:{0:{why:'That confuses infeasible with not a path. The edge exists; the run cannot take it because the guard is false at that moment.',tag:'uc-infeasible-vs-nopath'},1:{why:'That misreads the drawing. Nothing leaves Confiscate Card, so a test path may end there.',tag:'uc-infeasible-vs-nopath'},3:{why:'That misreads the path. 9 is Check PIN and it is on the path; the problem is the try count at 11.',tag:'uc-infeasible-vs-nopath'}},
 hint:'What is the try count the first time a run reaches node 11?',src:'The 3-PIN limit'},

/* ===================== 4 Scenarios ===================== */
{id:'scenarios',s:4,t:'Scenarios',h:'Scenarios: complete paths that make sense to users',
 idea:ch9_beats([
  {t:'The definition',p:ch9_def(ch9_tm('Use case scenario','scenario'),'an instance of a use case: a complete path through the use case graph. It should make sense to the users, and it is often written down when the use case is.')},
  {t:'Why they can be listed',show:'node:11',p:'Without the 3-try rule the wrong-PIN loop could run for ever, and the complete paths could not be counted. With it, '+ch9_lk('branch 11','node:11')+' is passed at most three times, so the list is finite: the run takes 0, 1 or 2 wrong PINs before a right one, or 3 and loses the card. A wrong PIN takes the edge '+ch9_ed(11,4)+' back to Prompt for PIN, so the run passes the expiry and lost-card checks, branches 6 and 7, again before the next PIN check; that is why an expired or lost card can end a run after a wrong PIN.'},
  {t:'Count by how the run ends',show:'row:Cardnotrecognized row:ThreewrongPINs,cardconfiscated row:Invalidaccount,dailylimit,accountfunds,ATMfunds,orcashdispensed',p:'The table on the right groups the paths by their end. After a right PIN a withdrawal ends in one of five ways: invalid account, daily limit exceeded, not enough in the account, ATM out of cash, or cash dispensed. Each can come after 0, 1 or 2 wrong PINs, so 5 × 3:'+ch9_eq('1 + 2 + 4 + 1 + 5 × 3 = 23 complete paths')},
  {t:'Domain knowledge',show:'row:Cardexpired,orcardlost,ontry2or3',p:'<b>Domain knowledge drops the paths that make no sense to users.</b> Four of the 23 have '+ch9_lk('the card turn expired or lost between two PIN tries','row:Cardexpired,orcardlost,ontry2or3')+'. That leaves '+ch9_v('19')+' scenarios. These counts are worked out here, not given by the use case.'}]),
 b:ch9_tab(['How the run ends','Why this many','Paths'],[
   ['Card not recognized','ends before any PIN','1'],
   ['Card expired, or card lost','two endings, no wrong PIN first','2'],
   ['Card expired, or card lost, on try 2 or 3','two endings, after 1 or 2 wrong PINs: 2 × 2','4, dropped'],
   ['Three wrong PINs, card confiscated','only the third wrong PIN ends here','1'],
   ['Invalid account, daily limit, account funds, ATM funds, or cash dispensed','five endings, each after 0, 1 or 2 wrong PINs: 5 × 3','15'],
   ['All complete paths','1 + 2 + 4 + 1 + 15','23'],
   ['Scenarios','23 minus the 4 dropped','19']]),
 key:'Scenario: a complete path through the use case graph that makes sense to users. ATM: 23 complete paths, 19 scenarios.'},

{id:'spc',s:4,t:'Scenarios',h:'Specified path coverage, with the scenarios as S',
 idea:'<p><i>Specified path coverage</i> (SPC) hands the tester a list of whole paths chosen in advance, called '+ch9_S+', and asks the tests to take every path on it. Its test requirements, '+ch9_TR+', the list of things the tests must do, are exactly those paths. For a use case, the list is the set of scenarios:</p>'+
  ch9_eq('SPC: '+ch9_TR+' = '+ch9_S+' = the scenarios')+
  '<p>If the tester takes every complete path as a scenario, SPC is the same as complete path coverage.</p>'+
  '<p>But people choose scenarios. On the right are the three that people name first: cash with the right PIN, cash after one wrong PIN, and a card the ATM cannot read. They miss seven edges, every failed check. So <b>SPC does not necessarily subsume edge coverage</b> (one criterion subsumes another when every test set that meets the first also meets the second): a test set can meet SPC and still miss edges. Nor does it subsume node coverage.</p>'+
  '<p>Choosing scenarios that skip edges would probably be a mistake; in practice they are chosen so that they cover every edge. Put the others back on the right.</p>',
 b:'<div id="ch9-spc"></div>',after:'ch9_spc',
 key:'SPC with '+ch9_S+' = the scenarios; every complete path as a scenario gives CPC. SPC need not subsume edge coverage, but scenarios should be chosen so that it does.'},

{id:'levels',s:4,t:'Scenarios',h:'Where each graph of the course sits',
 idea:'<p>Use case graphs close a series. Every graph so far comes from one level of software design, and each level\'s graph feeds the test level that checks it.</p>'+
  '<p>Read each row of the table on the right from the left. '+ch9_lk('Requirements analysis','row:Requirementsanalysis')+' writes the use cases, and their activity graphs drive acceptance tests: does the software do what its users asked?</p>'+
  '<p>At the other end, '+ch9_lk('implementation','row:Implementation')+' writes the code, and its control flow graphs drive unit tests.</p>'+
  '<p><b>The criteria never changed: nodes, edges, paths. Only the source of the graph did.</b></p>',
 b:ch9_tab(['Design level','Test level','Graph coverage on'],[
   ['Requirements analysis','Acceptance test: is it what the users asked for?','activity diagrams (this chapter)'],
   ['Architectural design','System test: does the whole system meet its specification?','finite state machines'],
   ['Subsystem design','Integration test: do the subsystems work together through their interfaces?','specifications'],
   ['Detailed design','Module test: does each module (a class or file) work on its own?','call graphs'],
   ['Implementation','Unit test: does each unit (a method) work on its own?','control flow graphs']]),
 key:'Activity diagrams for acceptance tests, state machines for system tests, specifications for integration tests, call graphs for module tests, control flow graphs for unit tests.'},

{id:'check-spc',s:4,t:'Check · Scenarios',h:'Scenarios and edge coverage',
 q:'<p>A tester meets specified path coverage on a use case graph, with S = the scenarios the users wrote. Does the test set also meet edge coverage?</p>',
 o:['Yes, because SPC subsumes edge coverage, as complete path coverage does','Yes, because every scenario is a complete path through the graph','No, because scenarios never include the alternatives','Only if the chosen scenarios together take every edge'],a:3,
 why:'People choose the scenarios, so a set may skip edges, as the three favourite ATM scenarios skip every failed check. SPC subsumes edge coverage only when the scenarios cover every edge, which is how they should be chosen.',
 whyNot:{0:'Only SPC with every complete path in S is CPC; a chosen S may skip edges.',1:'Each scenario is complete, but the set may still leave edges out.',2:'Scenarios can include alternatives; a card not recognized is one.'},
 miss:{0:{why:'That treats any SPC like CPC. Only when S holds every complete path is it CPC; people pick S, and it can miss edges.',tag:'uc-spc-subsumes'},1:{why:'That reads complete as covering. A complete path runs from start to end, but a few of them can still miss many edges.',tag:'uc-spc-subsumes'},2:{why:'That is too strong. Scenarios may follow alternatives, as the card-not-recognized one does; the risk is only that some are left out.',tag:'uc-spc-subsumes'}},
 hint:'Who chooses the set S, and what could they leave out?',src:'Specified path coverage with scenarios'},

{id:'finish',s:4,t:'Finish',finish:true}
);
