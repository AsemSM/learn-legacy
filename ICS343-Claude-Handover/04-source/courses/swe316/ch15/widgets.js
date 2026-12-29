/* SWE 316 Chapter 15: Command. Models and hooks. Every figure opens on the professor's switch and light example
   (lamp, LightOnCommand, LightOffCommand, Switch). UML figures use the shared svg.uml classes. No calculator ops. */
var ch15_MOTION=!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);

if(!document.getElementById('ch15-css')){var ch15_st=document.createElement('style');ch15_st.id='ch15-css';ch15_st.textContent=[
'.ch15-names{display:flex;align-items:center;gap:10px;justify-content:center;margin:4px 0 0;flex-wrap:wrap}',
'.ch15-names select{min-height:44px;font-size:15px;max-width:100%}',
'.ch15-choice .ch15-sum{font-size:15px;margin:8px 0 0}',
'.ch15-choice pre.code{margin:10px 0 0}',
'.ch15-stack{display:flex;flex-direction:column;gap:4px;max-width:220px;margin:8px 0 4px}',
'.ch15-stack span{display:block;border:1.5px solid var(--line,#999);border-radius:4px;padding:4px 10px;font-family:var(--f-mono,monospace);font-size:14px}',
'.ch15-stack span:first-child{border-color:currentColor;font-weight:700}',
'.ch15-stack em{font-size:14px;color:var(--muted,#777)}',
'.ch15-trace{border-collapse:collapse;font-size:14px;margin:10px 0 0;width:100%}',
'.ch15-trace th,.ch15-trace td{border-bottom:1px solid var(--line,#ccc);padding:5px 6px;text-align:left;vertical-align:top}',
'.ch15-trace td code{white-space:nowrap}',
'.ch15-trace tr.bad td{font-weight:700}'
].join('');document.head.appendChild(ch15_st)}

/* ---------- kit helpers (non-UML flow figures) ---------- */
function ch15_t(x,y,s,cls,anchor){return '<text x="'+x+'" y="'+y+'"'+(cls?' class="'+cls+'"':'')+(anchor?' text-anchor="'+anchor+'"':'')+'>'+s+'</text>'}
function ch15_box(x,y,w,h,a,b){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="4" class="dev"/>'+
  ch15_t(x+w/2,y+(b?h/2-3:h/2+5),a,'b','middle')+(b?ch15_t(x+w/2,y+h/2+17,b,'s','middle'):'')}
var ch15_ARROW='<defs><marker id="ch15-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--fk-ink)"/></marker></defs>';
function ch15_line(d,dash){return '<path d="'+d+'" fill="none" class="ink"'+(dash?' stroke-dasharray="5 4"':'')+' marker-end="url(#ch15-ah)"/>'}
function ch15_fig(id,o){var host=document.getElementById(id);if(!host)return null;
  var f=FIGK.figure(host,{viewBox:o.vb,max:o.max||540,title:o.title,desc:o.desc,caption:o.caption,src:o.src});
  if(o.uml)f.svg.classList.add('uml');f.svg.innerHTML+=o.svg;return f}
function ch15_steps(id,s){var h=document.getElementById(id);if(h&&s&&s.steps)stepPlayer(h,s.steps);return h}
function ch15_bar(f,id,label,opts){var bar=document.createElement('div');bar.className='ch15-names';
  bar.innerHTML='<label for="'+id+'">'+label+'</label><select id="'+id+'">'+opts.map(function(o,i){return '<option value="'+i+'">'+o+'</option>'}).join('')+'</select>';
  f.fig.insertBefore(bar,f.cap);return bar.querySelector('select')}
/* one select that shows one block at a time */
function ch15_switch(id,items,label){var host=document.getElementById(id);if(!host||!items)return;
  host.innerHTML='<div class="ch15-choice"><div class="ch15-names"><label for="'+id+'-sel">'+label+'</label><select id="'+id+'-sel">'+
    items.map(function(c,i){return '<option value="'+i+'">'+c.k+'</option>'}).join('')+'</select></div><div data-code></div><p class="ch15-sum" aria-live="polite"></p></div>';
  var code=host.querySelector('[data-code]'),sum=host.querySelector('.ch15-sum');
  function draw(i){code.innerHTML=items[i].show;sum.innerHTML=items[i].why}
  draw(0);host.querySelector('select').onchange=function(){draw(+this.value)}}
/* history stack picture, top first */
function ch15_stack(items){return '<div class="ch15-stack" aria-label="history stack, top first">'+(items.length?items.map(function(x){return '<span>'+x+'</span>'}).join(''):'<em>history is empty</em>')+'</div>'}

/* ---------- UML helpers (from ch8, renamed) ---------- */
var ch15_UDEFS='<defs><marker id="ch15-u-open" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto"><path d="M1 1L9 5L1 9" class="mk-open"/></marker>'+
  '<marker id="ch15-u-tri" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="12" markerHeight="12" orient="auto"><path d="M1 1L11 6L1 11z" class="mk-hollow"/></marker>'+
  '<marker id="ch15-u-dia" viewBox="0 0 16 10" refX="1" refY="5" markerWidth="15" markerHeight="10" orient="auto"><path d="M1 5L8 1L15 5L8 9z" class="mk-hollow"/></marker></defs>';
/* o={name,abs,iface,attrs:[text],ops:[text],noAttr,nameOnly}; returns {s,h} */
function ch15_ucls(x,y,w,o){var lh=20,hh=o.iface?46:30,ah=o.noAttr||o.nameOnly?0:Math.max(26,(o.attrs||[]).length*lh+10),oh=o.nameOnly?0:Math.max(26,(o.ops||[]).length*lh+10),h=hh+ah+oh,cx=x+w/2,s='';
  s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" class="cls"/>';
  if(!o.nameOnly)s+='<line x1="'+x+'" y1="'+(y+hh)+'" x2="'+(x+w)+'" y2="'+(y+hh)+'" class="cmp"/>';
  if(ah)s+='<line x1="'+x+'" y1="'+(y+hh+ah)+'" x2="'+(x+w)+'" y2="'+(y+hh+ah)+'" class="cmp"/>';
  if(o.iface)s+='<text x="'+cx+'" y="'+(y+16)+'" class="st">«interface»</text>';
  s+='<text x="'+cx+'" y="'+(y+(o.iface?36:21))+'" class="cn'+(o.abs?' abs':'')+'">'+o.name+'</text>';
  (o.attrs||[]).forEach(function(m,i){s+='<text x="'+(x+8)+'" y="'+(y+hh+20+i*lh)+'">'+m+'</text>'});
  (o.ops||[]).forEach(function(m,i){s+='<text x="'+(x+8)+'" y="'+(y+hh+ah+20+i*lh)+'">'+m+'</text>'});
  return s}
function ch15_uline(d,kind){var m={assoc:' marker-end="url(#ch15-u-open)"',dep:' marker-end="url(#ch15-u-open)"',real:' marker-end="url(#ch15-u-tri)"',agg:' marker-start="url(#ch15-u-dia)" marker-end="url(#ch15-u-open)"',plain:''};
  return '<path d="'+d+'" class="u-ln'+(kind==='dep'||kind==='real'||kind==='dplain'?' u-dash':'')+'"'+(m[kind]||'')+'/>'}
function ch15_utx(x,y,s,cls,anchor){return '<text x="'+x+'" y="'+y+'" class="'+(cls||'u-lbl')+'"'+(anchor?' text-anchor="'+anchor+'"':'')+'>'+s+'</text>'}

/* ---------- journey: one flip, three objects ---------- */
function ch15_journey(){
  var s=ch15_ARROW+
    ch15_box(10,10,170,52,'client (main)','creates and wires')+
    ch15_box(10,150,150,60,'s : Switch','Invoker')+
    ch15_box(205,150,190,60,'LightOnCommand','ConcreteCommand')+
    ch15_box(440,150,130,60,'lamp : Light','Receiver')+
    ch15_line('M60 62 L 60 148',1)+ch15_t(68,112,'gives it the command','s')+
    ch15_line('M180 40 L 298 148',1)+ch15_t(250,82,'new LightOnCommand(lamp)','s')+
    ch15_line('M160 180 L 203 180')+ch15_t(182,236,'execute()','s','middle')+
    ch15_line('M395 180 L 438 180')+ch15_t(416,236,'turnOn()','s','middle')+
    '<path d="M182 222 L 182 184 M416 222 L 416 184" class="hair"/>'+
    ch15_line('M60 262 L 60 212')+ch15_t(70,252,'user: flipUp()','s')+
    ch15_t(300,288,'Command interface: one method, execute()','s','middle');
  ch15_fig('ch15-journey',{vb:'0 0 580 300',title:'One flip, three objects',
    desc:'The client (main) creates LightOnCommand with the lamp and gives it to s : Switch (dashed arrows). Later the user calls flipUp() on the switch. The switch (Invoker) calls execute() on LightOnCommand (ConcreteCommand), which calls turnOn() on lamp : Light (Receiver).',
    caption:'Dashed arrows: set-up, done once by the client. Solid arrows: what happens on every flip. The switch never touches the lamp.',
    src:'Ch15 slides, slides 8 and 18',svg:s})}

/* ---------- before and after: who knows whom ---------- */
function ch15_beforeSvg(){var s=ch15_ucls(225,14,130,{name:'Switch',ops:['+ flipUp()','+ flipDown()'],noAttr:1});
  s+=ch15_ucls(20,190,140,{name:'Light',ops:['+ turnOn()','+ turnOff()'],noAttr:1})+ch15_ucls(220,190,140,{name:'Fan',ops:['+ start()','+ stop()','+ setSpeed(s)','+ getSpeed()'],noAttr:1})+ch15_ucls(420,190,150,{name:'GarageDoor',ops:['+ open()','+ close()'],noAttr:1});
  s+=ch15_uline('M250 100 L 95 188','assoc')+ch15_uline('M290 100 L 290 188','assoc')+ch15_uline('M330 100 L 490 188','assoc');
  return s+ch15_utx(20,40,'calls turnOn(),')+ch15_utx(20,58,'start(), open(), ...')+ch15_utx(300,332,'every new device: one more arrow from Switch','u-lbl','middle')}
function ch15_afterSvg(){var s=ch15_ucls(10,26,110,{name:'Switch',nameOnly:1})+ch15_ucls(220,10,170,{name:'Command',iface:1,abs:1,ops:['+ execute()']});
  s+=ch15_uline('M120 43 L 218 43','assoc');
  s+=ch15_ucls(5,140,180,{name:'LightOnCommand',nameOnly:1})+ch15_ucls(205,140,170,{name:'FanOnCommand',nameOnly:1})+ch15_ucls(395,140,190,{name:'DoorOpenCommand',nameOnly:1});
  s+=ch15_uline('M95 140 V 118 H 490 V 140','dplain')+ch15_uline('M290 140 V 118','dplain')+ch15_uline('M305 118 V 88','real');
  s+=ch15_ucls(35,240,120,{name:'Light',nameOnly:1})+ch15_ucls(230,240,120,{name:'Fan',nameOnly:1})+ch15_ucls(420,240,140,{name:'GarageDoor',nameOnly:1});
  s+=ch15_uline('M95 170 V 238','assoc')+ch15_uline('M290 170 V 238','assoc')+ch15_uline('M490 170 V 238','assoc');
  s+=ch15_utx(101,212,'receiver')+ch15_utx(296,212,'receiver')+ch15_utx(496,212,'receiver');
  return s+ch15_utx(300,312,'Switch knows one interface; devices are unchanged','u-lbl','middle')}
function ch15_before(){
  var f=ch15_fig('ch15-before',{vb:'0 0 600 342',max:580,uml:1,title:'Who the switch knows, before and after',
    desc:'Before: Switch has arrows to Light (turnOn, turnOff), Fan (start, stop, setSpeed, getSpeed) and GarageDoor (open, close). After: Switch has one arrow to the Command interface (execute). LightOnCommand, FanOnCommand and DoorOpenCommand implement Command, and each has a receiver arrow to its device: Light, Fan, GarageDoor.',
    caption:'The select switches between the two designs. After the change, the switch depends on <b>one interface</b>. Each command holds one device (its receiver) and one action. The Off commands look the same and are left out.',
    src:'Ch15 slides, slide 6',svg:''});if(!f)return;
  var sel=ch15_bar(f,'ch15-before-sel','Design',['Before: the switch knows every device','After: the switch knows only Command']);
  function draw(i){f.svg.innerHTML='<title>Who the switch knows</title>'+ch15_UDEFS+(i?ch15_afterSvg():ch15_beforeSvg())}
  draw(0);sel.onchange=function(){draw(+this.value)}}

/* ---------- sequence diagrams with a step player ---------- */
function ch15_seqSvg(L,M,X,h,bw){var g=ch15_ARROW;bw=bw||128;
  L.forEach(function(l,i){var x=X[i];g+='<rect x="'+(x-bw/2)+'" y="4" width="'+bw+'" height="44" rx="4" class="dev"/>'+ch15_t(x,l[1]?22:31,l[0],'s','middle')+(l[1]?ch15_t(x,40,l[1],'s','middle'):'')+
    '<line x1="'+x+'" y1="48" x2="'+x+'" y2="'+h+'" class="hair" stroke-dasharray="4 4"/>'});
  M.forEach(function(m,j){var y=m[5]||80+j*30,a=m[0]<0?0:X[m[0]],b=X[m[1]],gg='<g data-g="'+m[4]+'">';
    if(m[0]<0){gg+='<circle cx="'+(b-70)+'" cy="'+y+'" r="4" fill="var(--fk-ink)"/>'+ch15_line('M'+(b-66)+' '+y+' L '+(b-4)+' '+y)+ch15_t(b-68,y-7,m[2],'s')}
    else if(b>a)gg+=ch15_line('M'+(a+4)+' '+y+' L '+(b-4)+' '+y,m[3])+ch15_t(a+8,y-7,m[2],'s');
    else gg+=ch15_line('M'+(a-4)+' '+y+' L '+(b+4)+' '+y,m[3])+ch15_t(b+8,y-7,m[2],'s');
    g+=gg+'</g>'});
  return g}
function ch15_sync(f,h){if(!f||!h)return;
  function hl(){var pips=h.querySelectorAll('.pips i'),k=-1;[].forEach.call(pips,function(p,j){if(p.className==='c')k=j});
    [].forEach.call(f.svg.querySelectorAll('[data-g]'),function(e){e.style.opacity=(k<0||+e.getAttribute('data-g')===k)?1:.25})}
  hl();h.addEventListener('click',function(){setTimeout(hl,0)})}
function ch15_lightSeq(s){
  var X=[82,228,374,520],L=[['s :','Switch'],['up :','LightOnCommand'],['down :','LightOffCommand'],['lamp :','Light']];
  var M=[[-1,0,'flipUp()',0,0],[0,1,'execute()',0,0],[1,3,'turnOn()',0,0],[-1,0,'flipDown()',0,1,190],[0,2,'execute()',0,1,220],[2,3,'turnOff()',0,1,250]];
  var f=ch15_fig('ch15-lightseq',{vb:'0 0 590 270',max:540,title:'Flip up and flip down',
    desc:'Sequence diagram with s : Switch, up : LightOnCommand, down : LightOffCommand and lamp : Light. flipUp() reaches the switch, which calls execute() on up; up calls turnOn() on lamp. Below, flipDown() reaches the switch, which calls execute() on down; down calls turnOff() on lamp.',
    caption:'The switch only ever calls <code>execute()</code>. Which device method runs is decided inside the command.',src:'Ch15 slides, slide 8',svg:ch15_seqSvg(L,M,X,262,140)});
  ch15_sync(f,ch15_steps('ch15-lighttrace',s))}
function ch15_collab(s){
  var X=[75,225,375,520],L=[['client'],['s :','Switch'],['cmd :','LightOnCommand'],['lamp :','Light']];
  var M=[[0,2,'new LightOnCommand(lamp)',0,0,84],[0,1,'new Switch(cmd, ...)',0,0,118],[-1,1,'flipUp()',0,1,196],[1,2,'execute()',0,1,226],[2,3,'turnOn()',0,1,256]];
  var svg=ch15_seqSvg(L,M,X,272,140)+'<line x1="6" y1="150" x2="584" y2="150" class="hair" stroke-dasharray="2 5"/>'+ch15_t(295,166,'... later, the user flips the switch ...','s','middle');
  var f=ch15_fig('ch15-collab',{vb:'0 0 590 280',max:540,title:'Collaborations: set up now, run later',
    desc:'Sequence diagram with client, s : Switch, cmd : LightOnCommand and lamp : Light. Set-up: the client creates cmd with the lamp, then creates the switch with cmd. A dotted line marks a time gap. Later, the user calls flipUp() on the switch, the switch calls execute() on cmd, and cmd calls turnOn() on lamp.',
    caption:'Two phases. The request is created long before it is carried out, and the client is gone by the time it runs.',src:'Ch15 slides, slide 18',svg:svg});
  ch15_sync(f,ch15_steps('ch15-collabtrace',s))}

/* ---------- the structure diagram, renamed for each example ---------- */
var ch15_NAMES=[
 {k:'GoF names',c:'Client',i:'Invoker',cmd:'Command',cops:['+ execute()'],cc:'ConcreteCommand',st:'- state',ccops:['+ execute()'],r:'Receiver',rops:['+ action()'],note:'receiver.action()',lbl:'receiver'},
 {k:'Switch and light',c:'Main',i:'Switch',cmd:'Command',cops:['+ execute()'],cc:'LightOnCommand',st:'- light : Light',ccops:['+ execute()'],r:'Light',rops:['+ turnOn()'],note:'light.turnOn()',lbl:'light'},
 {k:'Button example',c:'MyFrame',i:'Button',cmd:'ActionListener',cops:['+ actionPerformed()'],cc:'MyActionListener',st:'- t : TextField',ccops:['+ actionPerformed()'],r:'TextField',rops:['+ setText(...)'],note:'t.setText(...)',lbl:'t'},
 {k:'Remote control example',c:'Main',i:'RemoteControl',cmd:'Command',cops:['+ execute()','+ undo()'],cc:'LightOnCommand',st:'- light : Light',ccops:['+ execute()','+ undo()'],r:'Light',rops:['+ on()','+ off()'],note:'light.on()',lbl:'light'}];
function ch15_umlSvg(n){var two=n.cops.length>1,cy=two?262:250;
  var s=ch15_ucls(10,60,110,{name:n.c})+ch15_ucls(165,60,150,{name:n.i})+ch15_ucls(390,40,200,{name:n.cmd,iface:1,abs:1,ops:n.cops,noAttr:1});
  var cmdB=40+46+Math.max(26,n.cops.length*20+10);
  s+=ch15_ucls(150,cy+12,160,{name:n.r,ops:n.rops,noAttr:1})+ch15_ucls(390,cy,200,{name:n.cc,attrs:[n.st],ops:n.ccops});
  var ccB=cy+30+30+Math.max(26,n.ccops.length*20+10);
  s+=ch15_uline('M120 80 L 163 80','assoc')+ch15_uline('M316 80 L 388 80','agg');
  s+=ch15_uline('M490 '+cy+' L 490 '+(cmdB+1),'real');
  s+=ch15_uline('M390 '+(cy+40)+' L 312 '+(cy+40),'assoc')+ch15_utx(322,cy+33,n.lbl);
  s+=ch15_uline('M40 142 L 40 '+(cy+40)+' L 148 '+(cy+40),'assoc');
  s+=ch15_uline('M85 142 L 85 '+(ccB+34)+' L 450 '+(ccB+34)+' L 450 '+(ccB+2),'assoc')+ch15_utx(92,ccB+52,'creates');
  var ny=ccB+50;s+='<line x1="560" y1="'+ccB+'" x2="560" y2="'+ny+'" class="u-ln u-dash"/>';
  s+='<path d="M440 '+ny+' H 592 V '+(ny+26)+' L 586 '+(ny+32)+' H 440 Z" class="cls"/>'+ch15_utx(516,ny+21,n.note,'u-lbl','middle');
  return {s:s,h:ny+40}}
function ch15_uml(){
  var f=ch15_fig('ch15-uml',{vb:'0 0 600 440',max:580,uml:1,title:'Command structure',
    desc:'Client has arrows to Invoker, to Receiver and, labelled creates, to ConcreteCommand. Invoker has a hollow diamond to the Command interface (execute). ConcreteCommand (state, execute) implements Command with a dashed hollow triangle and has an arrow labelled receiver to Receiver (action). A note on ConcreteCommand says receiver.action(). The select renames the boxes for the switch, the button of past exam FC3 and the remote control of the practice final.',
    caption:'Read it from the invoker: it holds a <b>Command</b> and only calls <code>execute()</code>. Only the concrete command has an arrow to the receiver. The select puts other examples\' names on the same boxes.',
    src:'Ch15 slides, slide 14',svg:''});if(!f)return;
  var sel=ch15_bar(f,'ch15-uml-sel','Names from',ch15_NAMES.map(function(n){return n.k}));ch15_orig(f,'uml');
  function draw(i){var r=ch15_umlSvg(ch15_NAMES[i]);f.svg.setAttribute('viewBox','0 0 600 '+r.h);f.svg.innerHTML='<title>Command structure</title>'+ch15_UDEFS+r.s}
  draw(0);sel.onchange=function(){draw(+this.value)}}

Object.assign(AFTER,{
  ch15_journey:function(){ch15_journey()},
  ch15_before:function(){ch15_before()},
  ch15_lightseq:function(s){ch15_lightSeq(s)},
  ch15_uml:function(){ch15_uml()},
  ch15_collab:function(s){ch15_collab(s)},
  ch15_undorun:function(s){ch15_steps('ch15-undorun',s)},
  ch15_swing:function(s){ch15_switch('ch15-swing',s.classes,'Version')},
  ch15_fanrun:function(s){ch15_switch('ch15-fanrun',s.classes,'Run')}
});
