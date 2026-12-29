/* SWE 316 Chapter 8: Singleton. Models and hooks (docs/BRIEF-NEW-CHAPTER.md sections 5.4 and 5.5).
   Every figure opens complete on the professor's example; step players open on the whole figure. No calculator ops:
   this chapter has nothing to compute. */
var ch8_MOTION=!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);

if(!document.getElementById('ch8-css')){var ch8_st=document.createElement('style');ch8_st.id='ch8-css';ch8_st.textContent=[
'.ch8-row{display:grid;grid-template-columns:1fr 1fr 7.5em;gap:0 10px;align-items:center;padding:5px 0;border-bottom:1px dashed var(--fk-hair,#ccc);font-size:14.5px}',
'.ch8-row.ch8-head{font-weight:700;border-bottom:1.5px solid var(--fk-ink,#222)}',
'.ch8-row code{font-size:13px;white-space:normal;word-break:break-word}',
'.ch8-row .ch8-v{text-align:center;font-family:var(--f-mono,monospace);font-size:13.5px}',
'.ch8-row .ch8-bad{color:var(--fk-hit,#c0391f);font-weight:700}',
'.ch8-row .ch8-ok{color:var(--fk-ok,#2b7149);font-weight:700}',
'.ch8-t1{background:rgba(240,184,60,.28);border-radius:4px;padding:2px 5px}',
'.ch8-t2{background:rgba(45,101,147,.18);border-radius:4px;padding:2px 5px}',
'.ch8-wait{color:var(--fk-ink2,#666);font-style:italic}',
'.ch8-trace{display:grid;grid-template-columns:9em 1fr;gap:0 12px;padding:5px 0;border-bottom:1px dashed var(--fk-hair,#ccc);font-size:15px}',
'.ch8-trace b{font-family:var(--f-mono,monospace);font-weight:600}',
'.ch8-names{display:flex;align-items:center;gap:10px;justify-content:center;margin:4px 0 0;flex-wrap:wrap}',
'.ch8-names select{min-height:44px;font-size:15px}',
'.ch8-gui{display:flex;gap:16px;align-items:flex-start;justify-content:center;flex-wrap:wrap;margin:16px 0 4px}',
'.ch8-win{border:1.5px solid var(--line);border-radius:8px;min-width:220px;background:var(--card);color:var(--ink);overflow:hidden;box-shadow:var(--shadow)}',
'.ch8-win .ch8-bar{font-size:13.5px;font-weight:600;padding:7px 12px;border-bottom:1px solid var(--line);background:var(--soft);color:var(--ink);font-family:var(--f-ui,sans-serif)}',
'.ch8-win .ch8-body{padding:12px;display:flex;flex-direction:column;gap:10px;min-height:60px}',
'.ch8-win button{min-height:44px;font-size:14.5px;padding:0 12px;background:var(--fill);color:var(--fill-ink);border:0;border-radius:8px;cursor:pointer}.ch8-win button:hover{background:var(--fill-hover)}',
'.ch8-gui .ch8-note{font-size:14.5px;max-width:520px;margin:6px auto 0;text-align:center}',
'@media (max-width:520px){.ch8-row{grid-template-columns:1fr 1fr 5.6em;font-size:13.5px}.ch8-trace{grid-template-columns:7em 1fr}}'
].join('');document.head.appendChild(ch8_st)}

/* one static kit figure from an SVG string */
function ch8_fig(id,o){var host=document.getElementById(id);if(!host)return null;
  var f=FIGK.figure(host,{viewBox:o.vb,max:o.max||520,title:o.title,desc:o.desc,caption:o.caption,src:o.src});
  f.svg.innerHTML+=o.svg;return f}
function ch8_box(x,y,w,h,extra){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="4" class="dev"'+(extra||'')+'/>'}
function ch8_t(x,y,s,cls,anchor){return '<text x="'+x+'" y="'+y+'"'+(cls?' class="'+cls+'"':'')+(anchor?' text-anchor="'+anchor+'"':'')+'>'+s+'</text>'}
var ch8_ARROW='<defs><marker id="ch8-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--fk-ink)"/></marker>'+
  '<marker id="ch8-dia" viewBox="0 0 16 10" refX="1" refY="5" markerWidth="14" markerHeight="9" orient="auto"><path d="M1 5L8 1L15 5L8 9z" fill="var(--fk-paper)" stroke="var(--fk-ink)" stroke-width="1.3"/></marker></defs>';
function ch8_line(d,dash){return '<path d="'+d+'" class="ink" marker-end="url(#ch8-ah)"'+(dash?' stroke-dasharray="5 4"':'')+'/>'}

/* journey: Employee and Task both ask the one IDGenerator */
function ch8_journey(){
  var s=ch8_ARROW+
   ch8_box(4,30,156,46)+ch8_t(82,59,'new Employee()','mono','middle')+
   ch8_box(4,214,156,46)+ch8_t(82,243,'new Task()','mono','middle')+
   ch8_line('M160 60 C 195 60, 195 130, 222 135')+ch8_line('M160 230 C 195 230, 195 165, 222 158')+
   ch8_t(166,44,'1. asks','s')+ch8_t(166,266,'3. asks','s')+
   '<rect x="224" y="104" width="236" height="84" rx="4" class="dev" style="stroke-width:2.2"/>'+
   ch8_t(342,128,'IDGenerator','b','middle')+ch8_t(342,150,'getInstance()','mono','middle')+ch8_t(342,172,'nextID: 1000, 1001, ...','s','middle')+
   ch8_t(342,94,'the one object','n','middle')+
   ch8_line('M300 188 L 300 214',0)+ch8_t(342,232,'2. first call only:','s','middle')+ch8_t(342,252,'new IDGenerator()','mono','middle')+
   ch8_t(80,98,'gets ID 1001','n','middle')+ch8_t(80,200,'gets ID 1002','n','middle')+
   ch8_t(342,290,'4. later calls return the same object','s','middle');
  ch8_fig('ch8-journey',{vb:'0 0 480 300',title:'Employee and Task get IDs from one IDGenerator',
    desc:'Employee and Task both call IDGenerator.getInstance(); the first call creates the object, every later call returns the same one, so IDs 1001 and 1002 never repeat.',
    caption:'Two classes, one <b>IDGenerator</b>. The first <code>getInstance()</code> call creates it; every later call gets the same object back.',
    src:'Course example: the unique ID generator',svg:s})}

/* motivation: each class owns a generator (duplicates) versus one shared generator */
function ch8_twogen(){
  function panel(x,title,rows,bad){var h=ch8_t(x+105,24,title,'b','middle');
    rows.forEach(function(r,i){var y=48+i*34;h+=ch8_box(x+6,y,96,26)+ch8_t(x+54,y+18,r[0],'s','middle')+ch8_t(x+116,y+18,r[1],'mono'+(r[2]?' b':''))+(r[2]?ch8_t(x+176,y+18,'repeat!','s'):'')});
    return h}
  var s=panel(0,'Each class makes its own',[['Class A','1001'],['Class A','1002'],['Class B','1001',1],['Class B','1002',1]])+
    '<line x1="242" y1="10" x2="242" y2="190" class="hair"/>'+
    panel(250,'One shared generator',[['Employee','1001'],['Task','1002'],['Employee','1003'],['Task','1004']]);
  var f=ch8_fig('ch8-twogen',{vb:'0 0 480 200',title:'Two generators give duplicate IDs; one shared generator does not',
    desc:'Left: Class A and Class B each create an IDGenerator, so both hand out 1001 and 1002. Right: one shared IDGenerator hands out 1001, 1002, 1003, 1004.',
    caption:'Left, two <code>IDGenerator</code> objects keep two sequences, so 1001 is handed out twice. Right, one shared object keeps one sequence.',
    src:'Course example: the unique ID generator, the problem',svg:s});
  if(f)[].forEach.call(f.svg.querySelectorAll('text.b'),function(t){if(/repeat/.test(t.textContent))t.style.fill='var(--fk-hit)'});
  if(f)[].forEach.call(f.svg.querySelectorAll('text'),function(t){if(t.textContent==='repeat!')t.style.fill='var(--fk-hit)'});
}

/* structure: the GoF Singleton class with its static self-association; one select renames it */
var ch8_NAMES=[
 {k:'Singleton diagram',cls:'Singleton',f:'instance : Singleton',c:'Singleton()',m:'Instance() : Singleton'},
 {k:'MyClass code',cls:'MyClass',f:'singletonOfMyClass : MyClass',c:'MyClass()',m:'getSingletonOfMyClass() : MyClass'},
 {k:'Lazy Singleton code',cls:'Singleton',f:'m_instance : Singleton',c:'Singleton()',m:'getInstance() : Singleton'},
 {k:'IDGenerator code',cls:'IDGenerator',f:'instance : IDGenerator',c:'IDGenerator()',m:'getInstance() : IDGenerator'}];
/* UML helpers (copy for other chapters, rename the prefix): styling comes from the shared svg.uml classes in design/lesson.css */
var ch8_UDEFS='<defs><marker id="ch8-u-open" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto"><path d="M1 1L9 5L1 9" class="mk-open"/></marker>'+
  '<marker id="ch8-u-tri" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="12" markerHeight="12" orient="auto"><path d="M1 1L11 6L1 11z" class="mk-hollow"/></marker>'+
  '<marker id="ch8-u-dia" viewBox="0 0 16 10" refX="1" refY="5" markerWidth="15" markerHeight="10" orient="auto"><path d="M1 5L8 1L15 5L8 9z" class="mk-hollow"/></marker>'+
  '<marker id="ch8-u-diaf" viewBox="0 0 16 10" refX="1" refY="5" markerWidth="15" markerHeight="10" orient="auto"><path d="M1 5L8 1L15 5L8 9z" class="mk-solid"/></marker></defs>';
/* class box: o={name,abs:bool,iface:bool,attrs:[{t,stat,abs}],ops:[{t,stat,abs}]}; returns svg string; ops/attrs use "+ name(): Type" text */
function ch8_ucls(x,y,w,o){var lh=20,ah=Math.max(26,(o.attrs||[]).length*lh+10),oh=Math.max(26,(o.ops||[]).length*lh+10),hh=o.iface?46:30,h=hh+ah+oh,cx=x+w/2,s='';
  s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" class="cls"/><line x1="'+x+'" y1="'+(y+hh)+'" x2="'+(x+w)+'" y2="'+(y+hh)+'" class="cmp"/><line x1="'+x+'" y1="'+(y+hh+ah)+'" x2="'+(x+w)+'" y2="'+(y+hh+ah)+'" class="cmp"/>';
  if(o.iface)s+='<text x="'+cx+'" y="'+(y+16)+'" class="st">\u00ABinterface\u00BB</text>';
  s+='<text x="'+cx+'" y="'+(y+(o.iface?36:21))+'" class="cn'+(o.abs?' abs':'')+'">'+o.name+'</text>';
  (o.attrs||[]).forEach(function(m,i){s+='<text x="'+(x+8)+'" y="'+(y+hh+20+i*lh)+'" class="'+(m.stat?'stat ':'')+(m.abs?'abs':'')+'">'+m.t+'</text>'});
  (o.ops||[]).forEach(function(m,i){s+='<text x="'+(x+8)+'" y="'+(y+hh+ah+20+i*lh)+'" class="'+(m.stat?'stat ':'')+(m.abs?'abs':'')+'">'+m.t+'</text>'});
  return s}
/* line: d = path; kind 'assoc' (open arrow), 'dep' (dashed open arrow), 'inh' (hollow triangle), 'real' (dashed hollow triangle), 'agg'/'comp' (diamond at the start, open arrow at the end) */
function ch8_uline(d,kind){var m={assoc:' marker-end="url(#ch8-u-open)"',dep:' marker-end="url(#ch8-u-open)"',inh:' marker-end="url(#ch8-u-tri)"',real:' marker-end="url(#ch8-u-tri)"',agg:' marker-start="url(#ch8-u-dia)" marker-end="url(#ch8-u-open)"',comp:' marker-start="url(#ch8-u-diaf)" marker-end="url(#ch8-u-open)"'};
  return '<path d="'+d+'" class="u-ln'+(kind==='dep'||kind==='real'?' u-dash':'')+'"'+(m[kind]||'')+'/>'}
function ch8_utx(x,y,s,cls){return '<text x="'+x+'" y="'+y+'" class="'+(cls||'u-lbl')+'">'+s+'</text>'}
function ch8_uml(){
  var host=document.getElementById('ch8-uml');if(!host)return;
  var f=FIGK.figure(host,{viewBox:'0 0 480 300',title:'Singleton class diagram',max:520,
    desc:'Client depends on the Singleton class. Singleton has a private static field instance of its own type, a private constructor and a public static Instance operation. A line from the class back to itself, marked static and 1, holds the one instance.',
    caption:'The whole pattern is <b>one class</b>. The underlined members are <b>static</b> (class members). The line from the class back to itself is the static field that holds its own one instance.',
    src:'Ch8 slides, slide 6 (Structure); slides 8 and 10 code; the IDGenerator example'});
  f.svg.classList.add('uml');
  var sel=document.createElement('div');sel.className='ch8-names';
  sel.innerHTML='<label for="ch8-uml-sel">Names from</label><select id="ch8-uml-sel">'+ch8_NAMES.map(function(n,i){return '<option value="'+i+'">'+n.k+'</option>'}).join('')+'</select>';
  f.fig.insertBefore(sel,f.cap);ch8_orig(f,'uml');
  function draw(i){var n=ch8_NAMES[i];
    f.svg.innerHTML='<title>Singleton class diagram</title>'+ch8_UDEFS+
     '<rect x="30" y="14" width="96" height="38" class="cls"/>'+'<text x="78" y="39" class="cn">Client</text>'+
     ch8_uline('M78 52 L 78 118','dep')+ch8_utx(86,90,'uses')+
     ch8_ucls(20,120,300,{name:n.cls,attrs:[{t:'\u2212 '+n.f,stat:1}],ops:[{t:'\u2212 '+n.c},{t:'+ '+n.m,stat:1}]})+
     ch8_uline('M320 168 H 410 V 280 H 250 V 232','agg')+
     ch8_utx(418,200,'\u00ABstatic\u00BB')+ch8_utx(258,272,'1','cn')+
     ch8_utx(338,44,'private constructor:')+ch8_utx(338,62,'no new from outside')+
     ch8_utx(338,96,'Instance is a')+ch8_utx(338,114,'class operation')}
  draw(0);
  sel.querySelector('select').onchange=function(){draw(+this.value)};
}

/* the three ingredients of slide 8, then the lazy and activity traces */
function ch8_steps(id,s){var h=document.getElementById(id);if(h&&s&&s.steps)stepPlayer(h,s.steps)}

/* GUI example: two buttons, one frame */
function ch8_gui(){
  var host=document.getElementById('ch8-gui');if(!host)return;var clicks=1,which='Show Singleton Frame';
  host.innerHTML='<div class="ch8-gui"><div class="ch8-win"><div class="ch8-bar">Main window</div><div class="ch8-body">'+
   '<button type="button" data-b="Show Singleton Frame">Show Singleton Frame</button><button type="button" data-b="Show the same Singleton Frame">Show the same Singleton Frame</button></div></div>'+
   '<div class="ch8-win"><div class="ch8-bar">Singleton Frame. Timestamp:1298957399388</div><div class="ch8-body"></div></div></div>'+
   '<p class="ch8-note" aria-live="polite"></p>';
  var note=host.querySelector('.ch8-note');
  function say(){note.innerHTML='Calls to <code>getInstance()</code> so far: <b>'+clicks+'</b>. Objects created: <b>1</b>. Last button: '+which+'. The timestamp never changes, because the constructor ran only on the first call.'}
  say();
  [].forEach.call(host.querySelectorAll('button'),function(b){b.onclick=function(){clicks++;which=b.getAttribute('data-b');say()}});
}

Object.assign(AFTER,{
  ch8_journey:function(){ch8_journey()},
  ch8_twogen:function(){ch8_twogen()},
  ch8_uml:function(){ch8_uml()},
  ch8_code3:function(s){ch8_steps('ch8-code3',s)},
  ch8_lazy:function(s){ch8_steps('ch8-lazy',s)},
  ch8_idgen:function(s){ch8_steps('ch8-idgen',s)},
  ch8_gui:function(){ch8_gui()},
  ch8_jvm:function(s){ch8_steps('ch8-jvm',s)},
  ch8_sync:function(s){ch8_steps('ch8-sync',s)},
  ch8_dcl:function(s){ch8_steps('ch8-dcl',s)}
});
