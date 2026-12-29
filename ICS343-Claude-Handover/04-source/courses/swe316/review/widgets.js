/* SWE 316 Chapter 17: Exam-eve review. One static UML figure per topic slide, redrawn from each chapter's
   structure diagram (same names, same arrows) with the shared svg.uml classes. One hook: review_uml. No calculator ops. */
var review_MOTION=!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);

if(!document.getElementById('review-css')){var review_st=document.createElement('style');review_st.id='review-css';review_st.textContent=[
'.review-pair{margin:8px 0 0}',
'.review-pair b{white-space:nowrap}',
'.review-code{margin:10px 0 0}',
'.review-code pre.code{margin:0;font-size:13.5px}',
'.review-trap td:first-child{white-space:nowrap}'
].join('');document.head.appendChild(review_st)}

/* UML helpers (copied from ch8/ch15 widgets.js, prefix renamed) */
var review_UDEFS='<defs><marker id="review-u-open" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto"><path d="M1 1L9 5L1 9" class="mk-open"/></marker>'+
  '<marker id="review-u-tri" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="12" markerHeight="12" orient="auto"><path d="M1 1L11 6L1 11z" class="mk-hollow"/></marker>'+
  '<marker id="review-u-dia" viewBox="0 0 16 10" refX="1" refY="5" markerWidth="15" markerHeight="10" orient="auto"><path d="M1 5L8 1L15 5L8 9z" class="mk-hollow"/></marker></defs>';
/* o={name,abs,iface,attrs,ops,noAttr,nameOnly}; members are text or {t,stat,abs} */
function review_ucls(x,y,w,o){var lh=20,hh=o.iface?46:30,ah=o.noAttr||o.nameOnly?0:Math.max(26,(o.attrs||[]).length*lh+10),oh=o.nameOnly?0:Math.max(26,(o.ops||[]).length*lh+10),h=hh+ah+oh,cx=x+w/2,s='';
  function m(v,yy){var t=typeof v==='string'?{t:v}:v;var c=(t.stat?'stat ':'')+(t.abs?'abs':'');return '<text x="'+(x+8)+'" y="'+yy+'"'+(c?' class="'+c.trim()+'"':'')+'>'+t.t+'</text>'}
  s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" class="cls"/>';
  if(!o.nameOnly)s+='<line x1="'+x+'" y1="'+(y+hh)+'" x2="'+(x+w)+'" y2="'+(y+hh)+'" class="cmp"/>';
  if(ah)s+='<line x1="'+x+'" y1="'+(y+hh+ah)+'" x2="'+(x+w)+'" y2="'+(y+hh+ah)+'" class="cmp"/>';
  if(o.iface)s+='<text x="'+cx+'" y="'+(y+16)+'" class="st">«interface»</text>';
  s+='<text x="'+cx+'" y="'+(y+(o.iface?36:21))+'" class="cn'+(o.abs?' abs':'')+'">'+o.name+'</text>';
  (o.attrs||[]).forEach(function(a,i){s+=m(a,y+hh+20+i*lh)});
  (o.ops||[]).forEach(function(a,i){s+=m(a,y+hh+ah+20+i*lh)});
  return s}
function review_uline(d,kind){var mk={assoc:' marker-end="url(#review-u-open)"',dep:' marker-end="url(#review-u-open)"',inh:' marker-end="url(#review-u-tri)"',real:' marker-end="url(#review-u-tri)"',agg:' marker-start="url(#review-u-dia)" marker-end="url(#review-u-open)"',plain:'',dplain:''};
  return '<path d="'+d+'" class="u-ln'+(kind==='dep'||kind==='real'||kind==='dplain'?' u-dash':'')+'"'+(mk[kind]||'')+'/>'}
function review_utx(x,y,s,cls,anchor){return '<text x="'+x+'" y="'+y+'" class="'+(cls||'u-lbl')+'"'+(anchor?' text-anchor="'+anchor+'"':'')+'>'+s+'</text>'}
/* folded-corner note: drawn with class cls (class note is hidden when empty) */
function review_note(x,y,w,h,lines){var s='<path d="M'+x+' '+y+' H '+(x+w-12)+' L '+(x+w)+' '+(y+12)+' V '+(y+h)+' H '+x+' Z" class="cls"/><path d="M'+(x+w-12)+' '+y+' V '+(y+12)+' H '+(x+w)+'" class="u-ln"/>';
  lines.forEach(function(l,i){s+='<text x="'+(x+8)+'" y="'+(y+19+i*19)+'" class="u-mono">'+l+'</text>'});return s}
function review_code(lines){return '<div class="review-code"><pre class="code">'+lines.join('\n')+'</pre></div>'}

/* one entry per topic slide: viewBox, title, description, caption, svg */
var review_FIGS={
 'ocp':{vb:'0 0 540 296',max:460,title:'BookDiscount class diagram',
  desc:'DiscountManager with processBookDiscount(BookDiscount) uses the interface BookDiscount with getBookDiscount(): String. CookbookDiscount and BiographyDiscount implement BookDiscount (dashed lines with hollow triangle).',
  cap:'DiscountManager knows only the interface; a new discount is one new class.',
  svg:function(){var s='';
   s+='<rect x="10" y="8" width="330" height="58" class="cls"/><text x="175" y="29" class="cn">DiscountManager</text><line x1="10" y1="38" x2="340" y2="38" class="cmp"/><text x="20" y="57">processBookDiscount(BookDiscount)</text>';
   s+=review_ucls(140,110,260,{name:'BookDiscount',iface:1,abs:1,ops:['getBookDiscount(): String'],noAttr:1});
   s+=review_uline('M175 66L230 108','dep')+review_utx(214,86,'uses');
   [[6,'CookbookDiscount'],[274,'BiographyDiscount']].forEach(function(c){s+=review_ucls(c[0],232,260,{name:c[1],ops:['getBookDiscount(): String'],noAttr:1})+review_uline('M'+(c[0]+130)+' 232L'+(c[0]+130)+' 208','dplain')});
   s+=review_uline('M136 208H404','dplain')+review_uline('M270 208L270 187','real');
   return s}},
 'singleton':{vb:'0 0 480 300',max:430,title:'Singleton class diagram',
  desc:'Client depends on the Singleton class. Singleton has a private static field instance of its own type, a private constructor and a public static Instance operation. A line from the class back to itself, marked static and 1, holds the one instance.',
  cap:'One class. Underlined members are static; the self-line is the field that holds the one instance.',
  svg:function(){return '<rect x="30" y="14" width="96" height="38" class="cls"/><text x="78" y="39" class="cn">Client</text>'+
   review_uline('M78 52 L 78 118','dep')+review_utx(86,90,'uses')+
   review_ucls(20,120,300,{name:'Singleton',attrs:[{t:'− instance : Singleton',stat:1}],ops:[{t:'− Singleton()'},{t:'+ Instance() : Singleton',stat:1}]})+
   review_uline('M320 168 H 410 V 280 H 250 V 232','agg')+review_utx(418,200,'«static»')+review_utx(258,272,'1','cn')+
   review_utx(338,44,'private constructor:')+review_utx(338,62,'no new from outside')+review_utx(338,96,'Instance is a')+review_utx(338,114,'class operation')}},
 'composite':{vb:'0 0 480 420',max:380,title:'Composite class diagram',
  desc:'Client uses the abstract Component, which declares Operation, Add, Remove and GetChild. Leaf and Composite both inherit from Component. Composite holds many children of type Component (aggregation, many). A note on Composite reads: forall g in children, g.Operation().',
  cap:'Leaf and Composite <b>are</b> Components (triangle); Composite also <b>has</b> many (diamond).',
  svg:function(){var s='<rect x="4" y="22" width="76" height="34" class="cls"/><text x="42" y="44" class="cn">Client</text>'+review_uline('M80 39 L 118 39','assoc');
   s+=review_ucls(120,10,250,{name:'Component',abs:1,noAttr:1,ops:['Operation()','Add(Component)','Remove(Component)','GetChild(int)']});
   s+=review_ucls(10,186,170,{name:'Leaf',noAttr:1,ops:['Operation()']});
   s+=review_ucls(214,186,226,{name:'Composite',attrs:['children'],ops:['Operation()','Add(Component)','Remove(Component)','GetChild(int)']});
   s+=review_uline('M95 186 V 156 H 327 V 186','plain')+review_uline('M245 156 V 131','inh');
   s+=review_uline('M440 206 H 468 V 26 H 372','agg')+review_utx(452,230,'*','cn')+review_utx(462,110,'children','u-lbl','end');
   s+=review_uline('M327 336 V 372','dplain')+review_note(232,372,224,46,['forall g in children','  g.Operation();']);
   return s}},
 'state':{vb:'0 0 520 312',max:470,title:'State pattern class diagram (GoF names)',
  desc:'Context with request() has a state field of type State (abstract, with handle()). A note on Context reads state.handle(). ConcreteStateA and ConcreteStateB inherit from State and implement handle().',
  cap:'Context forwards to its current state. Each concrete state (in Java) keeps a reference back to the context so it can call setState().',
  svg:function(){var s=review_ucls(10,10,220,{name:'Context',noAttr:1,ops:['+ request()']});
   s+=review_ucls(300,10,210,{name:'State',abs:1,noAttr:1,ops:[{t:'+ handle()',abs:1}]});
   s+=review_uline('M230 50 L 298 50','agg')+review_utx(250,42,'state');
   s+=review_uline('M64 70 V 126','dplain')+review_note(8,126,150,32,['state.handle()']);
   s+=review_uline('M405 190 V 71','inh');
   [[10,'ConcreteStateA'],[275,'ConcreteStateB']].forEach(function(c){s+=review_ucls(c[0],214,235,{name:c[1],noAttr:1,ops:['+ handle()']})+review_uline('M'+(c[0]+117)+' 214 V 190 H 405','plain')});
   return s}},
 'strategy':{vb:'0 0 600 280',max:500,title:'Strategy structure (GoF)',
  desc:'Context with contextInterface() has a strategy of type Strategy (interface with algorithmInterface()). ConcreteStrategyA, B and C implement algorithmInterface(). Note on Context: strategy.algorithmInterface().',
  cap:'Context <b>has</b> a strategy and calls it; concrete strategies hold <b>no</b> reference back.',
  svg:function(){var s=review_ucls(10,10,220,{name:'Context',noAttr:1,ops:['+contextInterface()']})+review_ucls(330,10,240,{name:'Strategy',iface:1,noAttr:1,ops:['+algorithmInterface()']});
   s+=review_uline('M230 50 L 328 50','agg')+review_utx(258,42,'strategy');
   s+=review_uline('M60 70 V 120','dplain')+review_note(5,120,250,32,['strategy.algorithmInterface()']);
   s+=review_uline('M450 170 V 87','real')+review_uline('M100 192 V 170 H 500 M300 192 V 170 M500 192 V 170','dplain');
   ['ConcreteStrategyA','ConcreteStrategyB','ConcreteStrategyC'].forEach(function(c,i){s+=review_ucls(5+i*200,192,190,{name:c,noAttr:1,ops:['+algorithmInterface()']})});
   return s}},
 'observer':{vb:'0 0 560 300',max:470,title:'Observer structure',
  desc:'Abstract Subject (+ attach(o : Observer), + detach(o : Observer), + notifyObservers()) has observers 0..* of interface Observer (+ update()). ConcreteSubject (- subjectState; + getState(), + setState()) extends Subject. ConcreteObserver (- observerState; + update()) implements Observer and has an association subject to ConcreteSubject.',
  cap:'Two arrows carry the pattern: the list of observers (0..*) and the reference each observer uses to pull.',
  svg:function(){var s=review_ucls(10,10,230,{name:'Subject',abs:1,noAttr:1,ops:['+ attach(o : Observer)','+ detach(o : Observer)','+ notifyObservers()']})+review_ucls(340,10,200,{name:'Observer',iface:1,noAttr:1,ops:['+ update()']});
   s+=review_uline('M240 50 L 338 50','assoc')+review_utx(246,42,'observers')+review_utx(312,42,'0..*');
   s+=review_ucls(10,170,230,{name:'ConcreteSubject',attrs:['- subjectState'],ops:['+ getState()','+ setState()']})+review_ucls(340,170,200,{name:'ConcreteObserver',attrs:['- observerState'],ops:['+ update()']});
   s+=review_uline('M125 170 V 112','inh')+review_uline('M440 170 V 87','real');
   s+=review_uline('M340 230 L 242 230','assoc')+review_utx(282,222,'subject');
   return s}},
 'facade':{vb:'0 0 620 500',max:400,title:'Facade structure',
  desc:'Client has an arrow to Facade. Below, a box labelled subsystem classes holds five unnamed boxes. The facade has arrows to three of them; the five boxes are linked to each other by plain lines. No arrow comes back to the facade.',
  cap:'Arrows go one way: the facade knows the subsystem; the subsystem does not know the facade.',
  svg:function(){var s='<rect x="6" y="150" width="608" height="345" rx="2" class="u-ln u-dash" style="fill:none"/>'+review_utx(16,172,'subsystem classes');
   s+=review_ucls(30,10,150,{name:'Client',nameOnly:1})+review_ucls(320,10,160,{name:'Facade',nameOnly:1});
   s+=review_uline('M180 27L318 27','assoc');
   [[40,250],[240,200],[440,250],[110,390],[370,415]].forEach(function(b,k){s+='<rect x="'+b[0]+'" y="'+b[1]+'" width="133" height="50" class="cls"/>';if(k<3)s+=review_uline('M400 44L'+(b[0]+66.5)+' '+(b[1]-1),'assoc')});
   ['M113 300L150 390','M290 250L200 390','M330 250L420 415','M490 300L455 415','M243 425L370 440'].forEach(function(d){s+=review_uline(d,'plain')});
   return s}},
 'command':{vb:'0 0 600 436',max:420,title:'Command structure',
  desc:'Client has arrows to Invoker, to Receiver and, labelled creates, to ConcreteCommand. Invoker has a hollow diamond to the Command interface (execute). ConcreteCommand (state, execute) implements Command with a dashed hollow triangle and has an arrow labelled receiver to Receiver (action). A note on ConcreteCommand says receiver.action().',
  cap:'The invoker only calls <code>execute()</code>; only the concrete command knows the receiver.',
  svg:function(){var cy=250,cmdB=40+46+30,ccB=cy+90,ny=ccB+50;
   var s=review_ucls(10,60,110,{name:'Client'})+review_ucls(165,60,150,{name:'Invoker'})+review_ucls(390,40,200,{name:'Command',iface:1,abs:1,noAttr:1,ops:['+ execute()']});
   s+=review_ucls(150,cy+12,160,{name:'Receiver',noAttr:1,ops:['+ action()']})+review_ucls(390,cy,200,{name:'ConcreteCommand',attrs:['- state'],ops:['+ execute()']});
   s+=review_uline('M120 80 L 163 80','assoc')+review_uline('M316 80 L 388 80','agg')+review_uline('M490 '+cy+' L 490 '+(cmdB+1),'real');
   s+=review_uline('M390 '+(cy+40)+' L 312 '+(cy+40),'assoc')+review_utx(322,cy+33,'receiver');
   s+=review_uline('M40 142 L 40 '+(cy+40)+' L 148 '+(cy+40),'assoc');
   s+=review_uline('M85 142 L 85 '+(ccB+34)+' L 450 '+(ccB+34)+' L 450 '+(ccB+2),'assoc')+review_utx(92,ccB+52,'creates');
   s+='<line x1="560" y1="'+ccB+'" x2="560" y2="'+ny+'" class="u-ln u-dash"/>';
   s+='<path d="M440 '+ny+' H 592 V '+(ny+26)+' L 586 '+(ny+32)+' H 440 Z" class="cls"/>'+review_utx(516,ny+21,'receiver.action()','u-lbl','middle');
   return s}},
 'template':{vb:'0 0 600 340',max:500,title:'Template Method structure',
  desc:'Abstract class AbstractClass with templateMethod() and the abstract primitiveOperation1() and primitiveOperation2(). ConcreteClass inherits from it and implements both primitive operations. A note on templateMethod lists its body: ..., primitiveOperation1(), ..., primitiveOperation2(), ...',
  cap:'Italic = abstract. The template method is concrete and calls the steps that subclasses fill in.',
  svg:function(){var s=review_ucls(20,20,300,{name:'AbstractClass',abs:1,noAttr:1,ops:['+ templateMethod()',{t:'# primitiveOperation1()',abs:1},{t:'# primitiveOperation2()',abs:1}]});
   s+=review_ucls(20,240,300,{name:'ConcreteClass',noAttr:1,ops:['# primitiveOperation1()','# primitiveOperation2()']});
   s+=review_uline('M170 240 V 122','inh');
   s+='<path d="M380 10 H 570 L 590 30 V 160 H 380 Z" class="cls"/><path d="M570 10 V 30 H 590" class="u-ln"/>';
   ['...','primitiveOperation1()','...','primitiveOperation2()','...'].forEach(function(l,i){s+='<text x="392" y="'+(36+i*25)+'" class="u-mono">'+l+'</text>'});
   s+=review_uline('M320 72 H 380','dplain');
   return s}}
};

Object.assign(AFTER,{
 review_uml:function(s){var d=review_FIGS[s.fig],host=document.getElementById('review-'+s.fig);if(!d||!host)return;
  var f=FIGK.figure(host,{viewBox:d.vb,max:d.max,title:d.title,desc:d.desc,caption:d.cap});
  f.svg.classList.add('uml');f.svg.innerHTML+=review_UDEFS+d.svg()}
});
