/* SWE 316 Chapter 11: State. Models and hooks (docs/BRIEF-NEW-CHAPTER.md sections 5.4 and 5.5).
   Every figure opens complete on the professor's Gumball example. No calculator ops. */
var ch11_MOTION=!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);

if(!document.getElementById('ch11-css')){var ch11_st=document.createElement('style');ch11_st.id='ch11-css';ch11_st.textContent=[
'.ch11-trace{display:grid;grid-template-columns:12em 1fr;gap:0 12px;padding:3px 0;border-bottom:1px dashed var(--fk-hair,#ccc);font-size:15px}',
'.ch11-trace code{white-space:normal;word-break:break-word}',
'.ch11-out{font-family:var(--f-mono,monospace);font-weight:700}',
'.ch11-names{display:flex;align-items:center;gap:10px;justify-content:center;margin:4px 0 0;flex-wrap:wrap}',
'.ch11-names select{min-height:44px;font-size:15px}',
'.ch11-names button{min-height:44px;font-size:15px;padding:0 16px}',
'.ch11-choice .ch11-sum{font-size:15px;margin:8px 0 0}',
'.ch11-choice pre.code{margin:10px 0 0}',
'.ch11-log{font-size:15px;margin:10px 0 0;min-height:4.5em}',
'.ch11-log .ch11-out{display:block}',
'@media (max-width:520px){.ch11-trace{grid-template-columns:8em 1fr;font-size:14px}}'
].join('');document.head.appendChild(ch11_st)}

function ch11_fig(id,o){var host=document.getElementById(id);if(!host)return null;
  var f=FIGK.figure(host,{viewBox:o.vb,max:o.max||520,title:o.title,desc:o.desc,caption:o.caption,src:o.src});
  f.svg.innerHTML+=o.svg;return f}
function ch11_t(x,y,s,cls,anchor){return '<text x="'+x+'" y="'+y+'"'+(cls?' class="'+cls+'"':'')+(anchor?' text-anchor="'+anchor+'"':'')+'>'+s+'</text>'}
var ch11_ARROW='<defs><marker id="ch11-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--fk-ink)"/></marker>'+
  '<marker id="ch11-ahr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--fk-hit,#c0391f)"/></marker></defs>';
function ch11_line(d,hot,extra){return '<path d="'+d+'" fill="none" class="ink"'+(hot?' style="stroke:var(--fk-hit,#c0391f);stroke-width:2"':'')+' marker-end="url(#ch11-'+(hot?'ahr':'ah')+')"'+(extra||'')+'/>'}
function ch11_steps(id,s){var h=document.getElementById(id);if(h&&s&&s.steps)stepPlayer(h,s.steps);return h}

/* ---------- the state diagram ---------- */
var ch11_SP={NQ:[170,205,'No Quarter'],HQ:[370,60,'Has Quarter'],SD:[420,205,'Gumball Sold'],SO:[110,60,'Out of Gumballs']};
function ch11_stateSvg(cur){
  var s=ch11_ARROW;
  Object.keys(ch11_SP).forEach(function(k){var p=ch11_SP[k],w=p[2].length*9+26,on=k===cur;
    s+='<rect x="'+(p[0]-w/2)+'" y="'+(p[1]-20)+'" width="'+w+'" height="40" rx="20" class="dev"'+(on?' style="fill:rgba(240,184,60,.45);stroke-width:2.6"':'')+'/>'+ch11_t(p[0],p[1]+6,p[2],'b','middle')});
  s+=ch11_line('M150 185 C 170 120, 250 70, 300 64')+ch11_t(178,112,'inserts quarter','s','end')+
     ch11_line('M360 82 C 340 150, 290 185, 240 196')+ch11_t(330,150,'ejects quarter','s')+
     ch11_line('M440 60 C 500 80, 500 150, 450 184')+ch11_t(496,120,'turns crank','s','end')+
     ch11_line('M352 212 L 238 212')+ch11_t(295,236,'dispense','s','middle')+ch11_t(295,254,'gumballs &gt; 0','s','middle')+
     ch11_line('M430 226 C 430 300, 30 300, 60 82')+ch11_t(230,296,'dispense, gumballs = 0','s','middle');
  return s}
function ch11_journey(){
  ch11_fig('ch11-journey',{vb:'0 0 520 310',title:'The Gumball machine has four states',
    desc:'State diagram: No Quarter goes to Has Quarter on inserts quarter; Has Quarter goes back to No Quarter on ejects quarter, or to Gumball Sold on turns crank; Gumball Sold goes to No Quarter after dispense if gumballs > 0, or to Out of Gumballs if gumballs = 0.',
    caption:'Each <b>circle</b> is a state; each <b>arrow</b> is an action that moves the machine to another state. <code>dispense</code> is internal: the machine calls it on itself after the crank turns.',
    src:'Ch11 slides, slides 2 and 3 (Head First Design Patterns)',svg:ch11_stateSvg('NQ')})}

/* ---------- run the machine: one select (action) + one button (call it) ---------- */
var ch11_MSG={
 NQ:{insertQuarter:['You inserted a quarter','HQ'],ejectQuarter:["You haven't inserted a quarter"],turnCrank:["You turned, but there's no quarter"],dispense:['You need to pay first']},
 HQ:{insertQuarter:["You can't insert another quarter"],ejectQuarter:['Quarter returned','NQ'],turnCrank:['You turned...','SD'],dispense:['No gumball dispensed']},
 SD:{insertQuarter:['Please wait...'],ejectQuarter:['Sorry, already turned'],turnCrank:["Turning twice won't help"]},
 SO:{insertQuarter:["You can't insert a quarter, the machine is sold out"],ejectQuarter:["You can't eject, you haven't inserted a quarter yet"],turnCrank:['You turned, but there are no gumballs'],dispense:['No gumball dispensed']}};
var ch11_CLS={NQ:'NoQuarterState',HQ:'HasQuarterState',SD:'SoldState',SO:'SoldOutState'};
function ch11_run(){
  var host=document.getElementById('ch11-run');if(!host)return;
  var f=FIGK.figure(host,{viewBox:'0 0 520 310',max:520,title:'Run the Gumball machine',
    desc:'The state diagram of the Gumball machine with the current state highlighted. Choose an action and call it; the log shows which state object handled it, what it printed and the new state. The machine starts with 2 gumballs.',
    caption:'The machine starts as <code>new GumballMachine(2)</code>. The highlighted circle is the current <code>state</code> object.',
    src:'Ch11 slides, slides 11 to 14 (the state classes and GumballMachine)'});
  var bar=document.createElement('div');bar.className='ch11-names';
  bar.innerHTML='<label for="ch11-run-sel">Call</label><select id="ch11-run-sel"><option value="insertQuarter">machine.insertQuarter()</option><option value="ejectQuarter">machine.ejectQuarter()</option><option value="turnCrank">machine.turnCrank()</option><option value="reset">start over: new GumballMachine(2)</option></select><button type="button">Call it</button>';
  f.fig.insertBefore(bar,f.cap);
  var log=document.createElement('div');log.className='ch11-log';log.setAttribute('aria-live','polite');f.fig.appendChild(log);
  var st='NQ',count=2;
  function draw(){f.svg.innerHTML='<title>Run the Gumball machine</title>'+ch11_stateSvg(st)}
  function act(a){
    if(a==='reset'){st='NQ';count=2;draw();log.innerHTML='New machine: <b>2</b> gumballs, state = <code>noQuarterState</code>.';return}
    var lines=[],who=ch11_CLS[st],m=ch11_MSG[st][a];
    lines.push('<code>state.'+a+'()</code> runs in <b>'+who+'</b>:');lines.push('<span class="ch11-out">'+m[0]+'</span>');
    if(m[1])st=m[1];
    if(a==='turnCrank'){ /* the machine also calls state.dispense() */
      var w2=ch11_CLS[st];lines.push('then <code>state.dispense()</code> runs in <b>'+w2+'</b>:');
      if(st==='SD'){count--;lines.push('<span class="ch11-out">A gumball comes rolling out the slot...</span>');
        if(count>0)st='NQ';else{lines.push('<span class="ch11-out">Oops, out of gumballs!</span>');st='SO'}}
      else lines.push('<span class="ch11-out">'+ch11_MSG[st].dispense[0]+'</span>')}
    lines.push('Now: state = <b>'+ch11_CLS[st]+'</b>, count = <b>'+count+'</b>. No if/else ran anywhere.');
    draw();log.innerHTML=lines.join('<br>')}
  draw();log.innerHTML='State = <b>NoQuarterState</b>, count = <b>2</b>. Pick an action and call it.';
  bar.querySelector('button').onclick=function(){act(bar.querySelector('select').value)};
}

/* ---------- UML helpers (copied from ch8, prefix renamed) ---------- */
var ch11_UDEFS='<defs><marker id="ch11-u-open" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto"><path d="M1 1L9 5L1 9" class="mk-open"/></marker>'+
  '<marker id="ch11-u-tri" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="12" markerHeight="12" orient="auto"><path d="M1 1L11 6L1 11z" class="mk-hollow"/></marker>'+
  '<marker id="ch11-u-dia" viewBox="0 0 18 10" refX="1" refY="5" markerWidth="18" markerHeight="10" orient="auto"><path d="M1 5L9 1L17 5L9 9z" class="mk-hollow"/></marker></defs>';
function ch11_ucls(x,y,w,o){var lh=20,ah=Math.max(22,(o.attrs||[]).length*lh+10),oh=Math.max(22,(o.ops||[]).length*lh+10),hh=o.iface?46:30,h=hh+ah+oh,cx=x+w/2,s='';
  s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" class="cls"'+(o.hot?' style="stroke-width:3.5"':'')+'/><line x1="'+x+'" y1="'+(y+hh)+'" x2="'+(x+w)+'" y2="'+(y+hh)+'" class="cmp"/><line x1="'+x+'" y1="'+(y+hh+ah)+'" x2="'+(x+w)+'" y2="'+(y+hh+ah)+'" class="cmp"/>';
  if(o.iface)s+='<text x="'+cx+'" y="'+(y+16)+'" class="st">«interface»</text>';
  s+='<text x="'+cx+'" y="'+(y+(o.iface?36:21))+'" class="cn"'+(o.iface?' style="font-style:italic"':'')+'>'+o.name+'</text>';
  (o.attrs||[]).forEach(function(m,i){s+='<text x="'+(x+8)+'" y="'+(y+hh+20+i*lh)+'">'+m+'</text>'});
  (o.ops||[]).forEach(function(m,i){s+='<text x="'+(x+8)+'" y="'+(y+hh+ah+20+i*lh)+'"'+(o.iface?' style="font-style:italic"':'')+'>'+m+'</text>'});
  return s}
function ch11_uline(d,kind){var m={assoc:' marker-end="url(#ch11-u-open)"',real:' marker-end="url(#ch11-u-tri)"',none:''};
  return '<path d="'+d+'" class="u-ln'+(kind==='real'||kind==='none-dash'?' u-dash':'')+'"'+(m[kind]||'')+'/>'}
function ch11_utx(x,y,s,cls){return '<text x="'+x+'" y="'+y+'" class="'+(cls||'u-lbl')+'">'+s+'</text>'}

/* Gumball or GoF structure: context, state interface, 2 or 4 concrete states in a 2x2 grid */
var ch11_NAMES=[
 {k:'Gumball',ctx:'GumballMachine',cattrs:['state : State','count : int'],cops:['insertQuarter()','ejectQuarter()','turnCrank()','setState(s)'],
  st:'State',sops:['insertQuarter()','ejectQuarter()','turnCrank()','dispense()'],
  cs:['NoQuarterState','HasQuarterState','SoldState','SoldOutState'],cattr:'gumballMachine',note:'turnCrank() { state.turnCrank(); }'},
 {k:'GoF names',ctx:'Context',cattrs:[],cops:['+request()'],st:'State',sops:['+handle()'],
  cs:['ConcreteStateA','ConcreteStateB'],cattr:'',note:'request() { state.handle(); }'}];
function ch11_umlSvg(n){
  var s=ch11_UDEFS,cw=235,X=[10,275],Y=[214,376];
  s+=ch11_ucls(10,10,220,{name:n.ctx,attrs:n.cattrs,ops:n.cops});
  s+=ch11_ucls(300,10,210,{name:n.st,iface:1,ops:n.sops});
  s+='<path d="M230 70 L 298 70" class="u-ln" marker-start="url(#ch11-u-dia)" marker-end="url(#ch11-u-open)"/>'+ch11_utx(250,62,'state');
  if(!n.cattr)s+='<path d="M64 104 V 140" class="u-ln u-dash"/><rect x="8" y="140" width="112" height="30" style="fill:#fffbe6;stroke:currentColor;stroke-width:1"/><text x="64" y="160" class="u-mono" text-anchor="middle">state.handle()</text>';
  var stH=46+22+Math.max(22,n.sops.length*20+10),bus=stH+24;
  var dc=n.cattr?' u-dash':'';
  s+='<path d="M405 '+bus+' V '+(10+stH)+'" class="u-ln'+dc+'" marker-end="url(#ch11-u-tri)"/>';
  n.cs.forEach(function(c,i){var x=X[i%2],y=Y[Math.floor(i/2)];
    s+=ch11_ucls(x,y,cw,{name:c,attrs:n.cattr?[n.cattr]:[],ops:n.sops,hot:n.hot&&n.hot.indexOf(c)>=0});
    if(i<2)s+='<path d="M'+(x+cw/2)+' '+y+' V '+bus+' H 405" class="u-ln'+dc+'"/>';
    else s+='<path d="M'+(i===2?x+cw:x)+' '+(y+20)+' H 260 V '+bus+'" class="u-ln'+dc+'"/>'});
  return s}
function ch11_uml(){
  var host=document.getElementById('ch11-uml');if(!host)return;
  var f=FIGK.figure(host,{viewBox:'0 0 520 530',title:'State pattern class diagram',max:520,
    desc:'GumballMachine has a state field of type State (an interface with insertQuarter, ejectQuarter, turnCrank, dispense) and a count. NoQuarterState, HasQuarterState, SoldState and SoldOutState implement State, and each keeps a gumballMachine reference. A select switches to the GoF names: Context with request(), State with handle(), ConcreteStateA and ConcreteStateB.',
    caption:'The machine <b>has</b> one current <code>State</code> and forwards every action to it: <code>'+'turnCrank() { state.turnCrank(); }</code>. Every state class <b>implements</b> all four actions (dashed line, hollow triangle) and keeps a reference back to the machine.',
    src:'Ch11 slides, slides 8 to 10 and 19 (Structure)'});
  f.svg.classList.add('uml');
  var sel=document.createElement('div');sel.className='ch11-names';
  sel.innerHTML='<label for="ch11-uml-sel">Names from</label><select id="ch11-uml-sel">'+ch11_NAMES.map(function(n,i){return '<option value="'+i+'">'+n.k+'</option>'}).join('')+'</select>';
  f.fig.insertBefore(sel,f.cap);
  function draw(i){f.svg.innerHTML='<title>State pattern class diagram</title>'+ch11_umlSvg(ch11_NAMES[i]);f.svg.setAttribute('viewBox','0 0 520 '+(i?312:530))}
  ch11_orig(f,'uml');
  draw(0);sel.querySelector('select').onchange=function(){draw(+this.value)};
}

/* ---------- maintenance: which classes change? one select ---------- */
var ch11_CHG=[
 {k:'Add a new state: WinnerState',rows:[['GumballMachine','edited','+ winnerState field, + getWinnerState()'],['State (interface)','untouched',''],['NoQuarterState','untouched',''],['HasQuarterState','edited','turnCrank() may go to Winner'],['SoldState','untouched',''],['SoldOutState','untouched',''],['WinnerState','new','one new class']],
  sum:'<b>Easy.</b> One new class, one changed method, one new getter. The other states are untouched.'},
 {k:'Add a new action: refill()',rows:[['GumballMachine','edited','+ refill() { state.refill(); }'],['State (interface)','edited','+ void refill();'],['NoQuarterState','edited','must implement refill()'],['HasQuarterState','edited','must implement refill()'],['SoldState','edited','must implement refill()'],['SoldOutState','edited','must implement refill()']],
  sum:'<b>Difficult.</b> The interface changes, so <b>every</b> state class must be edited, even where refill() means nothing.'}];
function ch11_change(){
  var host=document.getElementById('ch11-change');if(!host)return;
  var f=FIGK.figure(host,{viewBox:'0 0 520 300',max:520,title:'Which classes change?',
    desc:'A list of the Gumball classes, each marked new, edited or untouched. For a new state (WinnerState): one new class, HasQuarterState and GumballMachine edited. For a new action (refill): the State interface, GumballMachine and all four state classes are edited.',
    caption:'Thick box = must change. Compare the two requests.',src:'Ch11 slides, slides 17 and 22; past quizzes P21 (d) and P22'});
  var sel=document.createElement('div');sel.className='ch11-names';
  sel.innerHTML='<label for="ch11-chg-sel">Change request</label><select id="ch11-chg-sel">'+ch11_CHG.map(function(c,i){return '<option value="'+i+'">'+c.k+'</option>'}).join('')+'</select>';
  f.fig.insertBefore(sel,f.cap);
  var sum=document.createElement('p');sum.className='ch11-log';sum.setAttribute('aria-live','polite');f.fig.appendChild(sum);
  function draw(i){var c=ch11_CHG[i],s='';
    c.rows.forEach(function(r,j){var y=8+j*41,hot=r[1]!=='untouched';
      s+='<rect x="8" y="'+y+'" width="190" height="34" rx="3" class="dev"'+(hot?' style="stroke-width:3"':' style="opacity:.55"')+'/>'+ch11_t(103,y+22,r[0],'b','middle')+
        ch11_t(212,y+16,r[1],hot?'b':'s')+(r[2]?ch11_t(212,y+32,r[2],'s'):'')});
    f.svg.innerHTML='<title>Which classes change?</title>'+s;sum.innerHTML=c.sum}
  draw(0);sel.querySelector('select').onchange=function(){draw(+this.value)};
}

/* ---------- slide 16 sequence diagram, highlighted by a 3-step player ---------- */
function ch11_seq(s){
  var X=[40,160,285,410,535],L=[['client'],[':Gumball','Machine'],[':NoQuarter','State'],[':HasQuarter','State'],[':SoldState']];
  var g=ch11_ARROW;
  L.forEach(function(l,i){var x=X[i];g+='<rect x="'+(x-56)+'" y="4" width="112" height="44" rx="4" class="dev"/>'+ch11_t(x,l[1]?22:31,l[0],'s','middle')+(l[1]?ch11_t(x,40,l[1],'s','middle'):'')+
    '<line x1="'+x+'" y1="48" x2="'+x+'" y2="350" class="hair" stroke-dasharray="4 4"/>'});
  var M=[[0,1,'1: insertQuarter()',0],[1,2,'2: insertQuarter()',0],[2,1,'3: setState(hasQuarterState)',1],
         [0,1,'4: turnCrank()',0],[1,3,'5: turnCrank()',0],[3,1,'6: setState(soldState)',1],
         [1,4,'7: dispense()',0],[4,1,'8: releaseBall()',0],[4,1,'9: setState(noQuarterState)',1]];
  M.forEach(function(m,j){var y=80+j*30+Math.floor(j/3)*12,a=X[m[0]],b=X[m[1]],dir=b>a?1:-1,grp=Math.floor(j/3);
    g+='<g data-g="'+grp+'">'+ch11_line('M'+(a+dir*4)+' '+y+' L '+(b-dir*4)+' '+y,m[3])+ch11_t(Math.min(a,b)+8,y-6,m[2],'s')+'</g>'});
  var f=ch11_fig('ch11-seq',{vb:'-20 0 615 356',max:560,title:'Tracing a purchase',
    desc:'Sequence diagram: client calls insertQuarter() on GumballMachine, which calls insertQuarter() on NoQuarterState, which calls setState(hasQuarterState). Client calls turnCrank(); the machine calls turnCrank() on HasQuarterState, which calls setState(soldState). The machine calls dispense() on SoldState, which calls releaseBall() and setState(noQuarterState).',
    caption:'Red arrows are state transitions (messages 3, 6, 9). The client only ever talks to GumballMachine.',src:'Ch11 slides, slide 16',svg:g});
  var h=ch11_steps('ch11-trace',s);if(!f||!h)return;
  function hl(){var pips=h.querySelectorAll('.pips i'),k=-1;[].forEach.call(pips,function(p,j){if(p.className==='c')k=j});
    [].forEach.call(f.svg.querySelectorAll('[data-g]'),function(e){e.style.opacity=(k<0||+e.getAttribute('data-g')===k)?1:.25})}
  hl();h.addEventListener('click',function(){setTimeout(hl,0)});
}

/* ---------- State vs Strategy: the same diagram twice ---------- */
function ch11_vs(){
  var host=document.getElementById('ch11-vs');if(!host)return;
  var f=FIGK.figure(host,{viewBox:'0 0 520 200',max:520,title:'State and Strategy have the same class diagram',
    desc:'Left: Context with request() holds a State with handle(). Right: Context with request() holds a Strategy with execute(). The shapes are identical.',
    caption:'Same shape, different <b>intent</b>. What differs is who switches the object and whether the concrete classes know each other.',src:'Ch11 slides, slide 23'});
  f.svg.classList.add('uml');
  f.svg.innerHTML='<title>State and Strategy have the same class diagram</title>'+ch11_UDEFS+
    ch11_ucls(10,10,150,{name:'Context',ops:['request()']})+ch11_ucls(10,120,150,{name:'State',ops:['handle()']})+ch11_uline('M85 92 L 85 118','assoc')+ch11_utx(94,110,'state')+
    ch11_ucls(300,10,150,{name:'Context',ops:['request()']})+ch11_ucls(300,120,150,{name:'Strategy',ops:['execute()']})+ch11_uline('M375 92 L 375 118','assoc')+ch11_utx(384,110,'strategy')+
    ch11_utx(176,60,'State')+ch11_utx(466,60,'Strategy');
}

/* one select that shows one block at a time (copied from ch9_switch) */
function ch11_switch(id,items,label){var host=document.getElementById(id);if(!host||!items)return;
  host.innerHTML='<div class="ch11-choice"><div class="ch11-names"><label for="'+id+'-sel">'+label+'</label><select id="'+id+'-sel">'+
    items.map(function(c,i){return '<option value="'+i+'">'+c.k+'</option>'}).join('')+'</select></div><div data-code></div><p class="ch11-sum" aria-live="polite"></p></div>';
  var code=host.querySelector('[data-code]'),sum=host.querySelector('.ch11-sum');
  function draw(i){code.innerHTML=items[i].show;sum.innerHTML=items[i].why}
  draw(0);host.querySelector('select').onchange=function(){draw(+this.value)}}

Object.assign(AFTER,{
  ch11_journey:function(){ch11_journey()},
  ch11_run:function(){ch11_run()},
  ch11_uml:function(){ch11_uml()},
  ch11_change:function(){ch11_change()},
  ch11_seq:function(s){ch11_seq(s)},
  ch11_vs:function(){ch11_vs()},
  ch11_winner:function(s){ch11_switch('ch11-winner',s.classes,'Show')},
  ch11_appear:function(s){ch11_switch('ch11-appear',s.classes,'If state is')},
  ch11_code:function(s){ch11_switch('ch11-code',s.classes,'Show')}
});
