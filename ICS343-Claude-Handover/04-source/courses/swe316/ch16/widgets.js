/* SWE 316 Chapter 16: Template Method. Figures and models; every one opens on the professor's registration example
   (Registration, Undergrad/Grad/Summer/Visiting, Sara: 6 credits, SWE 206 waived, limit 12). No calculator ops. */
var ch16_MOTION=!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);

if(!document.getElementById('ch16-css')){var ch16_st=document.createElement('style');ch16_st.id='ch16-css';ch16_st.textContent=[
'.ch16-bar{display:flex;align-items:center;gap:10px;justify-content:center;margin:6px 0 0;flex-wrap:wrap}',
'.ch16-bar select{min-height:44px;font-size:15px;max-width:100%}',
'.ch16-sw .ch16-note{font-size:15px;margin:8px 0 0}',
'.ch16-sw pre.code{margin:8px 0 0}',
'.ch16-tag{display:inline-block;padding:0 6px;border-radius:4px;font-size:13px;font-weight:700;border:1.5px solid}',
'.ch16-abs{color:#2a62b8;border-color:#2a62b8}',
'.ch16-con{color:#2b7a3d;border-color:#2b7a3d}',
'.dark .ch16-abs,[data-theme="dark"] .ch16-abs{color:#86b2f0;border-color:#86b2f0}',
'.dark .ch16-con,[data-theme="dark"] .ch16-con{color:#8fd19e;border-color:#8fd19e}',
'.fk svg .ch16-g{stroke:#2b7a3d}.fk svg text.ch16-g{fill:#2b7a3d;stroke:none}',
'.fk svg .ch16-bl{stroke:#2a62b8}.fk svg text.ch16-bl{fill:#2a62b8;stroke:none}',
'.fk svg .ch16-hit{stroke:var(--fk-hit,#c0391f)}.fk svg text.ch16-hit{fill:var(--fk-hit,#c0391f);stroke:none}',
'.fk svg text.ch16-ok{fill:var(--fk-ok,#2b7a3d)}'
].join('');document.head.appendChild(ch16_st)}

/* ---------- shared helpers ---------- */
function ch16_t(x,y,s,cls,anchor){return '<text x="'+x+'" y="'+y+'"'+(cls?' class="'+cls+'"':'')+(anchor?' text-anchor="'+anchor+'"':'')+'>'+s+'</text>'}
var ch16_ARROW='<defs><marker id="ch16-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--fk-ink)"/></marker></defs>';
function ch16_line(d,cls,dash){return '<path d="'+d+'" fill="none" class="ink'+(cls?' '+cls:'')+'"'+(dash?' stroke-dasharray="5 4"':'')+' marker-end="url(#ch16-ah)"/>'}
function ch16_fig(id,o){var host=document.getElementById(id);if(!host)return null;
  var f=FIGK.figure(host,{viewBox:o.vb,max:o.max||540,title:o.title,desc:o.desc,caption:o.caption,src:o.src});
  if(o.uml)f.svg.classList.add('uml');f.svg.innerHTML+=(o.uml?ch16_UDEFS:ch16_ARROW)+o.svg;return f}
function ch16_steps(id,s){var h=document.getElementById(id);if(h&&s&&s.steps)stepPlayer(h,s.steps);return h}
function ch16_bar(parent,before,id,label,opts){var bar=document.createElement('div');bar.className='ch16-bar';
  bar.innerHTML='<label for="'+id+'">'+label+'</label><select id="'+id+'">'+opts.map(function(o,i){return '<option value="'+i+'">'+o+'</option>'}).join('')+'</select>';
  parent.insertBefore(bar,before||null);return bar.querySelector('select')}
/* one select, one block shown at a time: items=[{name, html}] */
function ch16_switch(id,label,items){var host=document.getElementById(id);if(!host)return;host.className='ch16-sw';host.innerHTML='';
  var sel=ch16_bar(host,null,id+'-sel',label,items.map(function(x){return x.name})),box=document.createElement('div');box.setAttribute('aria-live','polite');host.appendChild(box);
  function show(){box.innerHTML=items[+sel.value].html}sel.onchange=show;show()}

/* ---------- UML (shared slide-like style) ---------- */
var ch16_UDEFS='<defs><marker id="ch16-u-open" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto"><path d="M1 1L9 5L1 9" class="mk-open"/></marker>'+
  '<marker id="ch16-u-tri" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="12" markerHeight="12" orient="auto"><path d="M1 1L11 6L1 11z" class="mk-hollow"/></marker>'+
  '<marker id="ch16-u-dia" viewBox="0 0 16 10" refX="1" refY="5" markerWidth="15" markerHeight="10" orient="auto"><path d="M1 5L8 1L15 5L8 9z" class="mk-hollow"/></marker></defs>';
/* two-compartment class box (name, operations) like the lecture's diagrams; o={name,abs,iface,ops:[{t,abs}]}; returns {s,h} */
function ch16_ucls(x,y,w,o){var hh=o.iface?46:30,ops=o.ops||[],oh=Math.max(22,ops.length*21+10),h=hh+oh,cx=x+w/2,s='';
  s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" class="cls"/><line x1="'+x+'" y1="'+(y+hh)+'" x2="'+(x+w)+'" y2="'+(y+hh)+'" class="cmp"/>';
  if(o.iface)s+='<text x="'+cx+'" y="'+(y+16)+'" class="st">«interface»</text>';
  s+='<text x="'+cx+'" y="'+(y+(o.iface?37:21))+'" class="cn'+(o.abs?' abs':'')+'">'+o.name+'</text>';
  ops.forEach(function(m,i){s+='<text x="'+(x+8)+'" y="'+(y+hh+21+i*21)+'"'+(m.abs?' class="abs"':'')+'>'+m.t+'</text>'});
  return {s:s,h:h}}
function ch16_uline(d,kind){var m={assoc:' marker-end="url(#ch16-u-open)"',dep:' marker-end="url(#ch16-u-open)"',inh:' marker-end="url(#ch16-u-tri)"',real:' marker-end="url(#ch16-u-tri)"',agg:' marker-start="url(#ch16-u-dia)" marker-end="url(#ch16-u-open)"'};
  return '<path d="'+d+'" class="u-ln'+(kind==='dep'||kind==='real'?' u-dash':'')+'" fill="none"'+(m[kind]||'')+'/>'}
function ch16_ulbl(x,y,s,anchor){return '<text x="'+x+'" y="'+y+'" class="u-lbl"'+(anchor?' text-anchor="'+anchor+'"':'')+'>'+s+'</text>'}

/* ---------- journey: Sara's call, calls down ---------- */
function ch16_journeySvg(){var s=ch16_t(10,20,'client: r.register(sara, swe316)','s mono'),
  rows=['1  hold on record?','2  prerequisitesMet(s, sec)','3  seat free?','4  credits &gt; maxCredits()?','5  enroll(s, sec)','6  notify(s, sec)'];
  s+='<rect x="10" y="34" width="300" height="270" rx="6" class="dev"/>'+ch16_t(160,58,'Registration.register()','b','middle')+ch16_t(160,78,'written once, final','s','middle');
  rows.forEach(function(r,k){var y=92+k*34,v=(k===1||k===3);
    s+='<rect x="22" y="'+y+'" width="276" height="28" rx="4" class="cell"'+(v?' stroke-dasharray="5 4" style="stroke-width:1.8"':'')+'/>'+ch16_t(30,y+19,r,'s')});
  s+='<rect x="350" y="34" width="200" height="270" rx="6" class="dev"/>'+ch16_t(450,58,'GradRegistration','b','middle')+ch16_t(450,78,'fills in two steps','s','middle');
  [[1,'prerequisitesMet()','waived: true'],[3,'maxCredits()','returns 12']].forEach(function(a){var y=92+a[0]*34;
    s+='<rect x="360" y="'+(y-6)+'" width="180" height="40" rx="4" class="cell"/>'+ch16_t(450,y+9,a[1],'s','middle')+ch16_t(450,y+28,a[2],'s ch16-g','middle');
    s+=ch16_line('M298 '+(y+14)+' L 358 '+(y+14),'ch16-g')});
  return s}

/* ---------- the four copies after the change request ---------- */
function ch16_copiesSvg(){var B=[[10,10,'UndergradRegistration','the original','capacity: &gt;= fixed',1,''],[285,10,'GradRegistration','the original','capacity: &gt; still buggy',0,''],
   [10,170,'SummerRegistration','copied from Undergrad','capacity: &gt;= fixed',1,''],[285,170,'VisitingRegistration','copied from Grad','capacity: &gt; still buggy',0,'emails before credit check']],s='';
  B.forEach(function(b){s+='<rect x="'+b[0]+'" y="'+b[1]+'" width="265" height="134" rx="5" class="dev"/>'+ch16_t(b[0]+132,b[1]+24,b[2],'b','middle')+
    ch16_t(b[0]+12,b[1]+50,'register(): steps 1-6','s')+ch16_t(b[0]+12,b[1]+74,b[3],'s')+ch16_t(b[0]+12,b[1]+98,b[4],'s '+(b[5]?'ch16-ok':'ch16-hit'))+(b[6]?ch16_t(b[0]+12,b[1]+120,b[6],'s ch16-hit'):'')});
  s+=ch16_line('M142 144 L 142 168','',1)+ch16_line('M417 144 L 417 168','',1)+ch16_t(150,158,'copy','s')+ch16_t(425,158,'copy','s');
  return s}

/* ---------- before/after class diagrams ---------- */
function ch16_redesignSvg(after){var s='';
  if(!after){[[40,20,'UndergradRegistration'],[380,20,'GradRegistration'],[40,190,'SummerRegistration'],[380,190,'VisitingRegistration']].forEach(function(b){
      s+=ch16_ucls(b[0],b[1],300,{name:b[2],ops:[{t:'+ register()'}]}).s+ch16_ulbl(b[0]+150,b[1]+100,'steps 1-6, copied','middle')});
    return s+ch16_ulbl(360,340,'6 steps × 4 classes','middle')}
  var R=ch16_ucls(240,10,240,{name:'Registration',abs:1,ops:[{t:'+ register()  {final}'},{t:'# prerequisitesMet()',abs:1},{t:'# maxCredits()',abs:1}]});
  s+=R.s;var sub=[[5,'UndergradRegistration'],[247,'GradRegistration'],[490,'VisitingRegistration']];
  sub.forEach(function(b){s+=ch16_ucls(b[0],170,225,{name:b[1],ops:[{t:'# prerequisitesMet()'},{t:'# maxCredits()'}]}).s+'<path d="M'+(b[0]+112)+' 170 V 148" class="u-ln"/>'});
  s+='<path d="M117 148 H 602" class="u-ln"/>'+ch16_uline('M360 148 V '+(10+R.h),'inh');
  s+=ch16_ucls(5,290,225,{name:'SummerRegistration',ops:[{t:'# maxCredits()'}]}).s+ch16_uline('M117 290 V 254','inh');
  s+=ch16_ulbl(250,320,'register() is written once and is final.')+ch16_ulbl(250,340,'Each subclass fills in only the steps that vary.');
  return s}

/* ---------- GoF structure with three namings ---------- */
var ch16_NAMES=[
 {k:'GoF names',A:'AbstractClass',tm:'+ templateMethod()',p1:'# primitiveOperation1()',p2:'# primitiveOperation2()',C:'ConcreteClass',n1:'primitiveOperation1()',n2:'primitiveOperation2()'},
 {k:'Registration example',A:'Registration',tm:'+ register()  {final}',p1:'# prerequisitesMet()',p2:'# maxCredits()',C:'GradRegistration',n1:'prerequisitesMet()',n2:'maxCredits()'},
 {k:'DataExporter example',A:'DataExporter',tm:'+ export()  {final}',p1:'# writeHeader()',p2:'# writeData()',C:'CsvExporter',n1:'writeHeader()',n2:'writeData()'}];
function ch16_umlSvg(k){var n=ch16_NAMES[k],A=ch16_ucls(20,20,300,{name:n.A,abs:1,ops:[{t:n.tm},{t:n.p1,abs:1},{t:n.p2,abs:1}]}),
  C=ch16_ucls(20,240,300,{name:n.C,ops:[{t:n.p1},{t:n.p2}]}),s=A.s+C.s;
  s+=ch16_uline('M170 240 V '+(20+A.h),'inh');
  s+='<path d="M380 10 H 590 V 140 L 570 160 H 380 Z" class="cls"/><path d="M570 160 V 140 H 590" class="u-ln"/>';
  ['...',n.n1,'...',n.n2,'...'].forEach(function(l,i){s+='<text x="392" y="'+(36+i*25)+'" class="u-mono">'+l+'</text>'});
  s+='<path d="M320 52 H 380" class="u-ln u-dash" fill="none"/>';
  return s}

/* ---------- sequence diagram (collaborations) ---------- */
function ch16_seqSvg(){var X=[85,300,510],L=[['client :','Main'],['reg :','GradRegistration'],['swe316 :','Section']],s='';
  L.forEach(function(l,i){var x=X[i];s+='<rect x="'+(x-80)+'" y="4" width="160" height="44" rx="4" class="dev"/>'+ch16_t(x,22,l[0],'s','middle')+ch16_t(x,40,l[1],'s','middle')+
    '<line x1="'+x+'" y1="48" x2="'+x+'" y2="330" class="hair" stroke-dasharray="4 4"/>'});
  var M=[[0,1,'register(sara, swe316)','',0],[1,1,'prerequisitesMet()','ch16-g',1],[1,2,'size(), capacity()','',0],[1,1,'maxCredits()','ch16-g',1],[1,1,'enroll()','ch16-bl',2],[1,2,'add(sara)','ch16-bl',2],[1,1,'notify()','ch16-bl',2],[1,0,'"Enrolled"','',2]];
  M.forEach(function(m,j){var y=78+j*32,a=X[m[0]],b=X[m[1]],g='<g data-g="'+m[4]+'">',c=m[3];
    if(a===b)g+='<path d="M'+(a+4)+' '+(y-8)+' H '+(a+34)+' V '+(y+6)+' H '+(a+6)+'" fill="none" class="ink '+c+'" marker-end="url(#ch16-ah)"/>'+ch16_t(a+40,y+3,m[2],'s '+c);
    else if(b>a)g+=ch16_line('M'+(a+4)+' '+y+' L '+(b-4)+' '+y,c)+ch16_t(a+10,y-6,m[2],'s '+c);
    else g+=ch16_line('M'+(a-4)+' '+y+' L '+(b+4)+' '+y,c,1)+ch16_t(b+10,y-6,m[2],'s');
    s+=g+'</g>'});
  s+=ch16_t(390,360,'green: GradRegistration code','s ch16-g','middle')+ch16_t(390,382,'blue: inherited from Registration','s ch16-bl','middle');
  return s}

/* ---------- Hollywood ---------- */
function ch16_hollySvg(){var s='<rect x="170" y="10" width="260" height="56" rx="6" class="dev"/>'+ch16_t(300,34,'Registration (high level)','b','middle')+ch16_t(300,55,'decides when each step runs','s','middle');
  [[10,'Undergrad'],[215,'Grad'],[420,'Visiting']].forEach(function(b,i){s+='<rect x="'+b[0]+'" y="180" width="170" height="56" rx="6" class="dev"/>'+ch16_t(b[0]+85,204,b[1],'b','middle')+ch16_t(b[0]+85,225,'plugs in two steps','s','middle');
    s+=ch16_line('M'+(250+i*50)+' 66 L '+(b[0]+85)+' 178','ch16-g')});
  s+=ch16_t(300,112,'calls prerequisitesMet(), maxCredits()','s ch16-g ko','middle')+ch16_t(300,130,'when it needs them','s ch16-g ko','middle');
  s+=ch16_line('M560 178 C 590 130 560 80 434 50','ch16-hit',1)+'<path d="M560 108 l 14 14 M574 108 l -14 14" class="ink ch16-hit" style="stroke-width:2.5"/>'+ch16_t(596,150,'never calls','s ch16-hit','end')+ch16_t(596,166,'the steps','s ch16-hit','end');
  return s}

/* ---------- Template Method vs Strategy ---------- */
function ch16_vsSvg(k){var s='';
  if(!k){var R=ch16_ucls(150,10,300,{name:'Registration',abs:1,ops:[{t:'+ register()  {final}'},{t:'# maxCredits()',abs:1}]});
    s+=R.s+ch16_ucls(150,190,300,{name:'GradRegistration',ops:[{t:'# maxCredits(): 12'}]}).s+ch16_uline('M300 190 V '+(10+R.h),'inh');
    s+=ch16_ulbl(300,300,'inheritance: the step is fixed when the class is chosen','middle')}
  else{var C=ch16_ucls(10,10,270,{name:'Registration',ops:[{t:'- rule : CreditRule'},{t:'+ register()'},{t:'+ setRule(r : CreditRule)'}]});
    var I=ch16_ucls(340,10,250,{name:'CreditRule',iface:1,ops:[{t:'+ maxCredits() : int'}]});
    s+=C.s+I.s+ch16_uline('M280 50 H 340','agg')+ch16_ulbl(310,40,'rule','middle');
    s+=ch16_ucls(330,180,130,{name:'GradRule',ops:[{t:'returns 12'}]}).s+ch16_ucls(475,180,145,{name:'ExchangeRule',ops:[{t:'returns 15'}]}).s;
    s+=ch16_uline('M395 180 V 160 H 465 V '+(10+I.h),'real')+ch16_uline('M547 180 V 160 H 465','real');
    s+=ch16_ulbl(300,300,'composition: swap the rule object at run time','middle')}
  return s}

Object.assign(AFTER,{
 ch16_journey:function(){ch16_fig('ch16-journey',{vb:'0 0 560 312',max:540,title:'Sara\'s registration: calls down',
   desc:'Left: Registration.register(), written once and final, with six steps: hold on record, prerequisitesMet, seat free, credits over maxCredits, enroll, notify. Steps 2 and 4 are dashed and have arrows to the right box, GradRegistration, which answers prerequisitesMet() with waived: true and maxCredits() with 12.',
   caption:'Dashed steps vary; the arrows are calls down. The superclass runs every step in order and calls down into the subclass only for those two.',src:'Lecture 16, registration example',svg:ch16_journeySvg()})},
 ch16_first:function(){var note='<p class="ch16-note">Highlighted: the only lines that differ between the two classes.</p>';
   ch16_switch('ch16-first','File:',[{name:'UndergradRegistration.java',html:ch16_code(ch16_UG1,[5,9,10])+note},{name:'GradRegistration.java',html:ch16_code(ch16_GR1,[5,9,10])+note}])},
 ch16_copies:function(){ch16_fig('ch16-copies',{vb:'0 0 560 306',title:'Four copies after the change request',
   desc:'Four boxes. UndergradRegistration: capacity fixed to >=. GradRegistration: capacity still >, buggy. SummerRegistration, copied from Undergrad: fixed. VisitingRegistration, copied from Grad: still buggy and emails before the credit check.',
   caption:'The fix reached only the copies made from the fixed class. Nothing protected the order of the steps.',src:'Lecture 16, the change request',svg:ch16_copiesSvg()})},
 ch16_redesign:function(){var f=ch16_fig('ch16-redesign',{vb:'0 0 720 360',max:640,uml:1,title:'Before and after the redesign',
   desc:'After: abstract class Registration with + register() {final} and abstract # prerequisitesMet() and # maxCredits(). UndergradRegistration, GradRegistration and VisitingRegistration inherit from it and implement both steps. SummerRegistration inherits from UndergradRegistration and overrides only maxCredits(). Before: four separate classes, each with + register() and steps 1-6 copied.',
   caption:'Italic = abstract. Switch to Before to see the four copies this design replaces.',src:'Lecture 16, the new design',svg:ch16_redesignSvg(1)});if(!f)return;
   var sel=ch16_bar(f.fig,f.cap,'ch16-redesign-sel','Design:',['After: one skeleton','Before: four copies']);
   sel.onchange=function(){f.svg.innerHTML=ch16_UDEFS+ch16_redesignSvg(sel.value==='0')}},
 ch16_reg:function(){var V=[
   ['The template method',[2],'<b>final</b>: subclasses cannot change the steps or their order.'],
   ['Calls down',[5,9,10],'<code>register()</code> calls methods it does not implement.'],
   ['Abstract, protected steps',[16,17,18],'Every subclass must fill these in. Clients cannot call them.'],
   ['Private fixed steps',[20,21],'The steps that never vary. Subclasses cannot touch them.']];
   ch16_switch('ch16-reg','Show:',V.map(function(v){return {name:v[0],html:'<p class="ch16-note">'+v[2]+'</p>'+ch16_code(ch16_REG,v[1])}}))},
 ch16_sara:function(s){ch16_steps('ch16-sara',s)},
 ch16_subs:function(){var out='<pre class="code" data-lang="plain">Email to Ali: enrolled in SWE 316\nEnrolled\nEmail to Sara: enrolled in SWE 316\nEnrolled</pre>';
   ch16_switch('ch16-subs','File:',[{name:'UndergradRegistration.java',html:ch16_code(ch16_UG2,[5,10])},{name:'GradRegistration.java',html:ch16_code(ch16_GR2,[5,10])},{name:'Main.java and its output',html:ch16_code(ch16_MAIN,[2,3])+out}])},
 ch16_uml:function(){var f=ch16_fig('ch16-uml',{vb:'0 0 610 330',max:600,uml:1,title:'Template Method structure',
   desc:'AbstractClass, italic, with + templateMethod() and abstract # primitiveOperation1() and # primitiveOperation2(). A note attached to it shows the template method body: ..., primitiveOperation1(), ..., primitiveOperation2(), .... ConcreteClass inherits from AbstractClass and implements # primitiveOperation1() and # primitiveOperation2(). A select renames the roles to Registration (register, prerequisitesMet, maxCredits, GradRegistration) or DataExporter (export, writeHeader, writeData, CsvExporter).',
   caption:'Italic = abstract, <code>#</code> = protected. The only relationship is inheritance.',src:'Lecture 16, Structure',svg:ch16_umlSvg(0)});if(!f)return;
   var sel=ch16_bar(f.fig,f.cap,'ch16-uml-sel','Names:',ch16_NAMES.map(function(n){return n.k}));
   sel.onchange=function(){f.svg.innerHTML=ch16_UDEFS+ch16_umlSvg(+sel.value)};ch16_orig(f,'uml')},
 ch16_seq:function(s){var f=ch16_fig('ch16-seq',{vb:'0 0 600 392',max:540,title:'Collaborations: Sara\'s registration',
   desc:'Sequence diagram with client : Main, reg : GradRegistration and swe316 : Section. Main calls register(sara, swe316) on reg. reg calls prerequisitesMet() on itself (green, GradRegistration code), size() and capacity() on swe316, maxCredits() on itself (green), enroll() on itself (blue, inherited), add(sara) on swe316, notify() on itself (blue), and returns "Enrolled".',
   caption:'One object, <code>reg</code>. Green self-calls run subclass code; blue ones run inherited code.',src:'Lecture 16, Collaborations',svg:ch16_seqSvg()});
   var h=ch16_steps('ch16-seqsteps',s);if(!f||!h)return;
   function hl(){var pips=h.querySelectorAll('.pips i'),k=-1;[].forEach.call(pips,function(p,j){if(p.className==='c')k=j});
     [].forEach.call(f.svg.querySelectorAll('[data-g]'),function(e){e.style.opacity=(k<0||+e.getAttribute('data-g')===k)?1:.25})}
   hl();h.addEventListener('click',function(){setTimeout(hl,0)})},
 ch16_holly:function(){ch16_fig('ch16-holly',{vb:'0 0 600 250',max:540,title:'The Hollywood Principle in registration',
   desc:'Registration, the high-level component, at the top decides when each step runs and calls prerequisitesMet() and maxCredits() on Undergrad, Grad and Visiting below, which plug in two steps each. A crossed-out arrow from the subclasses back up shows they never call the steps.',
   caption:'Low-level components plug in. High-level components decide when to call them.',src:'Lecture 16, the Hollywood Principle',svg:ch16_hollySvg()})},
 ch16_hookrun:function(){var R=[
   ['Ali (UndergradRegistration)','Overrides no hook: needsAdvisorApproval() keeps false, afterEnroll() stays empty.','','Email to Ali: enrolled in SWE 316\nEnrolled'],
   ['Sara (GradRegistration)','Overrides needsAdvisorApproval() to return true, so register() stops before enrolling.',['@Override','protected boolean needsAdvisorApproval() { return true; }'],'Pending: advisor approval'],
   ['Huda (SummerRegistration)','Overrides afterEnroll() to send an invoice; the approval hook keeps its default.',['@Override','protected void afterEnroll(Student s, Section sec) {','    System.out.println("Summer fee invoice sent to "','            + s.name());','}'],'Email to Huda: enrolled in SWE 316\nSummer fee invoice sent to Huda\nEnrolled']];
   ch16_switch('ch16-hookrun','Run register() for:',R.map(function(r){return {name:r[0],html:'<p class="ch16-note">'+r[1]+'</p>'+(r[2]?ch16_code(r[2]):'')+'<pre class="code" data-lang="plain">'+r[3]+'</pre>'}}))},
 ch16_sort:function(){var V=[
   ['sort()',[1],'<b>Template method.</b> public final, and it runs the steps in a fixed order: check, prepare, doSort, complete.'],
   ['prepare()',[9],'<b>Hook.</b> Protected, not final, with an empty default body: a subclass <b>may</b> override it. This is what the user can override to extend the class.'],
   ['doSort()',[12],'<b>Fixed step, not a primitive.</b> protected final with a body: no subclass can change it.'],
   ['complete()',[15],'<b>Hook.</b> Same as prepare(): empty default body, may be overridden.']];
   ch16_switch('ch16-sort','Method:',V.map(function(v){return {name:v[0],html:'<p class="ch16-note">'+v[2]+'</p>'+ch16_code(ch16_SORT,v[1])}}))},
 ch16_vs:function(){var f=ch16_fig('ch16-vs',{vb:'0 0 630 310',max:600,uml:1,title:'Template Method vs Strategy',
   desc:'Template Method: abstract Registration with + register() {final} and abstract # maxCredits(); GradRegistration inherits and returns 12. Strategy: Registration has a field rule : CreditRule (aggregation to the CreditRule interface with + maxCredits() : int), plus register() and setRule(r); GradRule (12) and ExchangeRule (15) implement CreditRule.',
   caption:'Same varying step, two mechanisms: a subclass overrides it, or an object supplies it.',src:'Lecture 16, activity; Lecture 12 (Strategy)',svg:ch16_vsSvg(0)});if(!f)return;
   var sel=ch16_bar(f.fig,f.cap,'ch16-vs-sel','Pattern:',['Template Method (inheritance)','Strategy (composition)']);
   sel.onchange=function(){f.svg.innerHTML=ch16_UDEFS+ch16_vsSvg(+sel.value)}}
});
