/* SWE 316 Chapter 14: Facade and Least Knowledge. Models and hooks. Every figure opens on the professor's example
   (home theater, Car.start, WeatherApp, CarApp). UML figures use the shared svg.uml classes; violating dependencies are red. No calculator ops. */
var ch14_MOTION=!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);

if(!document.getElementById('ch14-css')){var ch14_st=document.createElement('style');ch14_st.id='ch14-css';ch14_st.textContent=[
'.ch14-names{display:flex;align-items:center;gap:10px;justify-content:center;margin:4px 0 0;flex-wrap:wrap}',
'.ch14-names select{min-height:44px;font-size:15px;max-width:100%}',
'.ch14-choice pre.code{margin:10px 0 0}',
'.ch14-sum{font-size:15px;margin:8px 0 0}',
'.ch14-rules{list-style:none;padding:0;margin:8px 0 0;font-size:14.5px}',
'.ch14-rules li{padding:2px 8px;border-radius:4px;margin:2px 0;border:1px solid transparent;color:var(--muted,#777)}',
'.ch14-rules li.on{border-color:currentColor;color:inherit;font-weight:700}',
'.ch14-verdict{font-weight:700;margin:8px 0 0;font-size:15.5px}',
'svg.uml .ch14-bad{stroke:#C62828;stroke-width:1.8;fill:none}',
'svg.uml .ch14-good{stroke:#2E7D32;stroke-width:1.8;fill:none}',
'svg.uml .ch14-mk-bad{fill:none;stroke:#C62828;stroke-width:1.4}',
'svg.uml .ch14-mk-good{fill:none;stroke:#2E7D32;stroke-width:1.4}',
'svg.uml text.ch14-badt{fill:#C62828;font-weight:700}',
'svg.uml text.ch14-goodt{fill:#2E7D32;font-weight:700}',
'svg.uml .ch14-sub{fill:none;stroke:var(--u-hair);stroke-width:1;stroke-dasharray:5 4}',
'svg.uml .ch14-fac{fill:var(--u-note)}',
'@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) svg.uml .ch14-bad,:root:not([data-theme="light"]) svg.uml .ch14-mk-bad{stroke:#FF8A80}:root:not([data-theme="light"]) svg.uml text.ch14-badt{fill:#FF8A80}:root:not([data-theme="light"]) svg.uml .ch14-good,:root:not([data-theme="light"]) svg.uml .ch14-mk-good{stroke:#8BD38F}:root:not([data-theme="light"]) svg.uml text.ch14-goodt{fill:#8BD38F}}',
':root[data-theme="dark"] svg.uml .ch14-bad,:root[data-theme="dark"] svg.uml .ch14-mk-bad{stroke:#FF8A80}:root[data-theme="dark"] svg.uml text.ch14-badt{fill:#FF8A80}:root[data-theme="dark"] svg.uml .ch14-good,:root[data-theme="dark"] svg.uml .ch14-mk-good{stroke:#8BD38F}:root[data-theme="dark"] svg.uml text.ch14-goodt{fill:#8BD38F}'
].join('');document.head.appendChild(ch14_st)}

/* ---------- generic helpers ---------- */
function ch14_t(x,y,s,cls,anchor){return '<text x="'+x+'" y="'+y+'"'+(cls?' class="'+cls+'"':'')+(anchor?' text-anchor="'+anchor+'"':'')+'>'+s+'</text>'}
function ch14_fig(id,o){var host=document.getElementById(id);if(!host)return null;
  var f=FIGK.figure(host,{viewBox:o.vb,html:o.html,max:o.max||540,title:o.title,desc:o.desc,caption:o.caption,src:o.src});
  if(f.svg){if(o.uml)f.svg.classList.add('uml');f.svg.innerHTML+=(o.uml?ch14_UDEFS:ch14_ARROW)+(o.svg||'')}return f}
function ch14_bar(f,id,label,opts,before){var bar=document.createElement('div');bar.className='ch14-names';
  bar.innerHTML='<label for="'+id+'">'+label+'</label><select id="'+id+'">'+opts.map(function(o,i){return '<option value="'+i+'">'+o+'</option>'}).join('')+'</select>';
  f.fig.insertBefore(bar,before||f.cap);return bar.querySelector('select')}
function ch14_steps(id,s){var h=document.getElementById(id);if(h&&s&&s.steps)stepPlayer(h,s.steps);return h}
/* code with highlighted lines (0-based) */
function ch14_pre(lines,hl){return '<pre class="code">'+lines.map(function(l,i){return (hl&&hl.indexOf(i)>=0)?'<span class="hl">'+l+'</span>':l+'\n'}).join('')+'</pre>'}
/* one select, one code block at a time: vars=[{k,code:[lines],hl:[idx],note}] */
function ch14_switch(id,o){var host=document.getElementById(id);if(!host)return null;
  var f=FIGK.figure(host,{html:'<div class="ch14-choice"><div data-code></div><p class="ch14-sum" aria-live="polite"></p></div>',max:o.max||560,title:o.title,caption:o.caption,src:o.src});
  var box=f.fig.querySelector('[data-code]'),sum=f.fig.querySelector('.ch14-sum');
  var sel=ch14_bar(f,id+'-sel',o.label||'Version',o.vars.map(function(v){return v.k}),f.fig.querySelector('.ch14-choice'));
  function draw(i){var v=o.vars[i];box.innerHTML=v.html||ch14_pre(v.code,v.hl);sum.innerHTML=v.note||''}
  draw(0);sel.onchange=function(){draw(+this.value)};if(o.orig)ch14_orig(f,o.orig);return f}

/* ---------- kit flow figures (non-UML) ---------- */
var ch14_ARROW='<defs><marker id="ch14-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--fk-ink)"/></marker></defs>';
function ch14_kline(d,dash){return '<path d="'+d+'" fill="none" class="ink"'+(dash?' stroke-dasharray="5 4"':'')+' marker-end="url(#ch14-ah)"/>'}
function ch14_kbox(x,y,w,h,a,b,hot){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="4" class="dev"'+(hot?' style="stroke-width:2.4"':'')+'/>'+
  ch14_t(x+w/2,y+(b?h/2-4:h/2+5),a,'b','middle')+(b?ch14_t(x+w/2,y+h/2+15,b,'s','middle'):'')}

/* journey: MovieNight -> theater -> five devices, the calls numbered per facade method */
var ch14_GOALS=[
 {k:'theater.watchMovie("Inception")',m:'watchMovie(movie)',calls:['1: dim(10)','2: down()','3: on()','4-5: on(), setVolume(5)','6: play(movie)']},
 {k:'theater.endMovie()',m:'endMovie()',calls:['5: on()','4: up()','3: off()','2: off()','1: stop()']}];
function ch14_journeySvg(g){var s='',i,X=360,W=232;
  s+=ch14_kbox(6,120,138,52,'MovieNight','1 call')+ch14_kbox(170,114,166,64,'theater','HomeTheaterFacade',1)+ch14_t(253,196,g.m,'s','middle');
  s+=ch14_kline('M144 146L168 146');
  ['Lights','Screen','Projector','Amplifier','Player'].forEach(function(n,k){var y=6+k*58;s+=ch14_kbox(X,y,W,50,n,g.calls[k]);s+=ch14_kline('M336 146L'+(X-2)+' '+(y+25))});
  s+='<rect x="'+(X-8)+'" y="1" width="'+(W+16)+'" height="292" rx="6" fill="none" class="hair" stroke-dasharray="4 4"/>';
  return s}
function ch14_journey(){var f=ch14_fig('ch14-journey',{vb:'0 0 600 296',max:560,title:'One call in, many calls out',
  desc:'MovieNight makes one call on theater, a HomeTheaterFacade. The facade calls the five subsystem classes in order. For watchMovie: 1 lights dim(10), 2 screen down(), 3 projector on(), 4 and 5 amplifier on() and setVolume(5), 6 player play(movie). For endMovie: 1 player stop(), 2 amplifier off(), 3 projector off(), 4 screen up(), 5 lights on().',
  caption:'The numbers are the order of the calls inside the facade. The client never sees them.',src:'Ch14 slides 7 and 8',svg:ch14_journeySvg(ch14_GOALS[0])});if(!f)return;
  var sel=ch14_bar(f,'ch14-journey-sel','Client calls',ch14_GOALS.map(function(g){return g.k}));
  sel.onchange=function(){f.svg.innerHTML='<title>One call in, many calls out</title>'+ch14_ARROW+ch14_journeySvg(ch14_GOALS[+this.value])}}

/* ---------- UML helpers (from ch8/ch15, renamed) ---------- */
var ch14_UDEFS='<defs><marker id="ch14-u-open" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto"><path d="M1 1L9 5L1 9" class="mk-open"/></marker>'+
  '<marker id="ch14-u-bad" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto"><path d="M1 1L9 5L1 9" class="ch14-mk-bad"/></marker>'+
  '<marker id="ch14-u-good" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto"><path d="M1 1L9 5L1 9" class="ch14-mk-good"/></marker></defs>';
/* o={name,attrs,ops,nameOnly,fac}; returns svg; ch14_uh gives the height */
function ch14_uh(o){var lh=20;return o.nameOnly?34:30+(o.noAttr?0:Math.max(26,(o.attrs||[]).length*lh+10))+Math.max(26,(o.ops||[]).length*lh+10)}
function ch14_ucls(x,y,w,o){var lh=20,hh=o.nameOnly?34:30,ah=o.nameOnly||o.noAttr?0:Math.max(26,(o.attrs||[]).length*lh+10),h=ch14_uh(o),cx=x+w/2,s='';
  s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" class="cls'+(o.fac?' ch14-fac':'')+'"/>';
  s+='<text x="'+cx+'" y="'+(y+(o.nameOnly?22:21))+'" class="cn">'+o.name+'</text>';
  if(o.nameOnly)return s;
  s+='<line x1="'+x+'" y1="'+(y+hh)+'" x2="'+(x+w)+'" y2="'+(y+hh)+'" class="cmp"/>';
  if(ah)s+='<line x1="'+x+'" y1="'+(y+hh+ah)+'" x2="'+(x+w)+'" y2="'+(y+hh+ah)+'" class="cmp"/>';
  (o.attrs||[]).forEach(function(m,i){s+='<text x="'+(x+8)+'" y="'+(y+hh+20+i*lh)+'">'+m+'</text>'});
  (o.ops||[]).forEach(function(m,i){var hot=m.charAt(0)==='*';s+='<text x="'+(x+8)+'" y="'+(y+hh+ah+20+i*lh)+'"'+(hot?' class="ch14-goodt"':'')+'>'+(hot?m.slice(1):m)+'</text>'});
  return s}
function ch14_uline(d,kind){if(kind==='bad')return '<path d="'+d+'" class="ch14-bad u-dash" marker-end="url(#ch14-u-bad)"/>';
  if(kind==='badsolid')return '<path d="'+d+'" class="ch14-bad" style="stroke-width:1.2" marker-end="url(#ch14-u-bad)"/>';
  if(kind==='good')return '<path d="'+d+'" class="ch14-good" marker-end="url(#ch14-u-good)"/>';
  return '<path d="'+d+'" class="u-ln'+(kind==='dep'?' u-dash':'')+'"'+(kind==='plain'?'':' marker-end="url(#ch14-u-open)"')+'/>'}
function ch14_utx(x,y,s,cls,anchor){return '<text x="'+x+'" y="'+y+'" class="'+(cls||'u-lbl')+'"'+(anchor?' text-anchor="'+anchor+'"':'')+'>'+s+'</text>'}

/* ---------- before / after (slide 6 layout: clients on top, subsystem below) ---------- */
var ch14_SUB=['Lights','Screen','Projector','Amplifier','Player'];
function ch14_fanSvg(after){var s='',i,bx=function(k){return 8+k*118},by=236;
  s+='<rect x="2" y="'+(by-36)+'" width="596" height="92" rx="2" class="ch14-sub"/>'+ch14_utx(10,by-20,'subsystem');
  ch14_SUB.forEach(function(n,k){s+=ch14_ucls(bx(k),by,108,{name:n,nameOnly:1})});
  s+=ch14_ucls(40,10,150,{name:'MovieNight',nameOnly:1})+ch14_ucls(410,10,150,{name:'RemoteApp',nameOnly:1});
  if(!after){[115,485].forEach(function(cx){for(i=0;i<5;i++)s+=ch14_uline('M'+cx+' 44L'+(bx(i)+54)+' '+(by-1),'badsolid')})}
  else{s+=ch14_ucls(205,110,190,{name:'HomeTheaterFacade',nameOnly:1,fac:1});
    s+=ch14_uline('M115 44L270 109')+ch14_uline('M485 44L330 109');
    for(i=0;i<5;i++)s+=ch14_uline('M300 144L'+(bx(i)+54)+' '+(by-1))}
  return s}
var ch14_FAN=[
 {k:'After: 1 class for each client',cap:'After: each client depends on one class, the facade. The facade depends on the five classes, so the steps live in one place. The arrows only go down.'},
 {k:'Before: 5 classes for each client',cap:'Before: every client depends on all five classes, 10 arrows with only two clients.'}];
function ch14_problem(){ch14_fig('ch14-problem',{vb:'0 0 600 300',uml:1,max:560,title:'Before the facade',
  desc:'MovieNight and RemoteApp each have an arrow to all five subsystem classes: Lights, Screen, Projector, Amplifier, Player. Ten dependencies.',
  caption:'Before: every client depends on all five classes (10 arrows for 2 clients).',src:'Ch14 slide 6',svg:ch14_fanSvg(0)})}
function ch14_after(){var f=ch14_fig('ch14-after',{vb:'0 0 600 300',uml:1,max:560,title:'After the facade',
  desc:'MovieNight and RemoteApp each have one arrow to HomeTheaterFacade, which has arrows to the five subsystem classes. The select switches back to the before picture with ten arrows.',
  caption:ch14_FAN[0].cap,src:'Ch14 slide 6',svg:ch14_fanSvg(1)});if(!f)return;
  var sel=ch14_bar(f,'ch14-after-sel','Show',ch14_FAN.map(function(x){return x.k}));ch14_orig(f,'before');
  var cap=f.cap.firstChild;
  sel.onchange=function(){var v=+this.value;f.svg.innerHTML='<title>Before and after the facade</title>'+ch14_UDEFS+ch14_fanSvg(v?0:1);if(cap&&cap.nodeType===3)cap.nodeValue=ch14_FAN[v].cap}}

/* ---------- structure (slide 12): generic boxes with lines between them, or home theater names ---------- */
var ch14_SB=[[40,250],[240,200],[440,250],[110,390],[370,415]];
function ch14_structSvg(ht){var s='',W=133;
  s+='<rect x="6" y="150" width="608" height="345" rx="2" class="ch14-sub"/>'+ch14_utx(16,172,'subsystem classes','u-lbl');
  s+=ch14_ucls(30,10,150,ht?{name:'MovieNight',nameOnly:1}:{name:'Client',nameOnly:1});
  if(ht)s+=ch14_ucls(300,8,210,{name:'HomeTheaterFacade',noAttr:1,ops:['+ watchMovie(movie)','+ endMovie()'],fac:1});
  else s+=ch14_ucls(320,10,160,{name:'Facade',nameOnly:1,fac:1});
  s+=ch14_uline(ht?'M180 27L298 27':'M180 27L318 27');
  var fy=ht?84:44,fx=ht?405:400;
  ch14_SB.forEach(function(b,k){var n=ht?ch14_SUB[k]:'';
    s+='<rect x="'+b[0]+'" y="'+b[1]+'" width="'+W+'" height="50" class="cls"/>'+(n?ch14_t(b[0]+W/2,b[1]+30,n,'cn'):'');
    if(ht||k<3)s+=ch14_uline('M'+fx+' '+fy+'L'+(b[0]+W/2)+' '+(b[1]-1))});
  if(!ht)[[0,3,'M113 300L150 390'],[1,3,'M290 250L200 390'],[1,4,'M330 250L420 415'],[2,4,'M490 300L455 415'],[3,4,'M243 425L370 440']].forEach(function(l){s+=ch14_uline(l[2],'plain')});
  return s}
var ch14_STRUCT=[
 {k:'GoF structure',cap:'Arrows go one way. The facade knows the subsystem; the subsystem does not know the facade. The subsystem classes may use each other (the plain lines).'},
 {k:'Home theater names',cap:'The same structure with the home theater: MovieNight is the client, HomeTheaterFacade the facade, and the five devices are the subsystem classes. No arrow comes back to the facade.'}];
function ch14_uml(){var f=ch14_fig('ch14-uml',{vb:'0 0 620 500',uml:1,max:560,title:'Facade structure',
  desc:'Client has an arrow to Facade. Below, a dashed box labelled subsystem classes holds five unnamed boxes. The facade has arrows to three of them; the five boxes are linked to each other by plain lines. The select renames the boxes to MovieNight, HomeTheaterFacade (watchMovie, endMovie) and Lights, Screen, Projector, Amplifier, Player, with an arrow from the facade to each.',
  caption:ch14_STRUCT[0].cap,src:'Ch14 slides 12 and 14',svg:ch14_structSvg(0)});if(!f)return;
  var sel=ch14_bar(f,'ch14-uml-sel','Names',ch14_STRUCT.map(function(x){return x.k}));ch14_orig(f,'uml');
  var cap=f.cap.firstChild;
  sel.onchange=function(){var v=+this.value;f.svg.innerHTML='<title>Facade structure</title>'+ch14_UDEFS+ch14_structSvg(v);if(cap&&cap.nodeType===3)cap.nodeValue=ch14_STRUCT[v].cap}}

/* ---------- collaborations: sequence diagram + step player (slide 15) ---------- */
function ch14_seqSvg(L,M,X,h,bw){var g='';
  L.forEach(function(l,i){var x=X[i];g+='<rect x="'+(x-bw/2)+'" y="4" width="'+bw+'" height="44" rx="4" class="dev"/>'+ch14_t(x,l[1]?22:31,l[0],'s','middle')+(l[1]?ch14_t(x,40,l[1],'s','middle'):'')+
    '<line x1="'+x+'" y1="48" x2="'+x+'" y2="'+h+'" class="hair" stroke-dasharray="4 4"/>'});
  M.forEach(function(m){var y=m[3],a=X[m[0]],b=X[m[1]],gg='<g data-g="'+m[4]+'">';
    if(m[1]<0)gg+=ch14_t(a+8,y,m[2],'s');
    else gg+=ch14_kline('M'+(a+4)+' '+y+' L '+(b-4)+' '+y)+ch14_t(a+8,y-7,m[2],'s');
    g+=gg+'</g>'});
  return g}
function ch14_sync(f,h){if(!f||!h)return;
  function hl(){var pips=h.querySelectorAll('.pips i'),k=-1;[].forEach.call(pips,function(p,j){if(p.className==='c')k=j});
    [].forEach.call(f.svg.querySelectorAll('[data-g]'),function(e){e.style.opacity=(k<0||+e.getAttribute('data-g')===k)?1:.25})}
  hl();h.addEventListener('click',function(){setTimeout(hl,0)})}
function ch14_collab(s){
  var X=[56,190,324,458,592],L=[['client'],['theater :','HomeTheaterFacade'],['lights :','Lights'],['amp :','Amplifier'],['player :','Player']];
  var M=[[0,1,'watchMovie("Inception")',82,0],[1,2,'dim(10)',114,1],[1,-1,'... screen, projector',140,1],[1,3,'on()',172,2],[1,3,'setVolume(5)',202,2],[1,4,'play("Inception")',236,3]];
  var f=ch14_fig('ch14-collab',{vb:'-12 0 676 252',max:560,title:'Collaborations',
    desc:'Sequence diagram with client, theater : HomeTheaterFacade, lights : Lights, amp : Amplifier and player : Player. The client calls watchMovie("Inception") on theater. The facade calls dim(10) on lights, then screen and projector (not drawn), then on() and setVolume(5) on amp, then play("Inception") on player. No arrow goes back to the facade.',
    caption:'One call in, several calls out. Every arrow leaves the facade; none comes back to it.',src:'Ch14 slide 15',svg:ch14_seqSvg(L,M,X,248,128)+[[190,74,246],[324,106,124],[458,164,212],[592,228,246]].map(function(a){return '<rect x="'+(a[0]-5)+'" y="'+a[1]+'" width="10" height="'+(a[2]-a[1])+'" class="dev"/>'}).join('')});
  ch14_orig(f,'collab');ch14_sync(f,ch14_steps('ch14-collabtrace',s))}

/* ---------- Least Knowledge: pick a call, see which friend it is ---------- */
var ch14_RULES=['The object itself','A parameter of the method','An object the method creates','A component of the object (HAS-A)'];
var ch14_CALLS=[
 {k:'key.turns()  (in Car.start)',code:ch14_CAR,hl:[5],r:1,v:'Allowed: <code>key</code> is a parameter of <code>start(Key key)</code>.'},
 {k:'engine.start()',code:ch14_CAR,hl:[7],r:3,v:'Allowed: <code>engine</code> is a field of Car, a component (Car HAS-A Engine).'},
 {k:'updateDashboard()',code:ch14_CAR,hl:[8],r:0,v:'Allowed: a method of the object itself (<code>this.updateDashboard()</code>).'},
 {k:'doors.lock()',code:ch14_CAR,hl:[9],r:2,v:'Allowed: <code>doors</code> was created by this method on line 5.'},
 {k:'station.getThermometer()  (in WeatherApp)',code:ch14_WAPP,hl:[4],r:3,v:'Allowed on its own: <code>station</code> is a component of WeatherApp. The trouble starts on the next line.'},
 {k:'.getTemperature()',code:ch14_WAPP,hl:[5],r:-1,v:'Not allowed: called on the Thermometer that <code>getThermometer()</code> returned. A stranger, matching none of the four rules.'},
 {k:'.getCelsius()',code:ch14_WAPP,hl:[6],r:-1,v:'Not allowed: called on the Temperature returned by another call. WeatherApp now depends on Thermometer and Temperature.'}];
function ch14_friends(){var host=document.getElementById('ch14-friends');if(!host)return;
  var f=FIGK.figure(host,{html:'<div data-code></div><p class="ch14-verdict" aria-live="polite"></p><ul class="ch14-rules">'+ch14_RULES.map(function(r){return '<li>'+r+'</li>'}).join('')+'</ul>',max:560,title:'Pick a call',
    caption:'Only call methods that belong to one of the four friends. Everything else is a stranger.',src:'Ch14 slides 22 and 23'});
  var box=f.fig.querySelector('[data-code]'),ver=f.fig.querySelector('.ch14-verdict'),lis=f.fig.querySelectorAll('.ch14-rules li');
  var sel=ch14_bar(f,'ch14-friends-sel','Call',ch14_CALLS.map(function(c){return c.k}),box);
  function draw(i){var c=ch14_CALLS[i];box.innerHTML=ch14_pre(c.code,c.hl);ver.innerHTML=c.v;
    [].forEach.call(lis,function(li,j){li.className=j===c.r?'on':''})}
  draw(0);sel.onchange=function(){draw(+this.value)}}

/* ---------- the chain diagrams: WeatherApp (slides 23, 24), CarApp, Application ---------- */
/* d={caller:{..},chain:[{..},..],links:[labels],bad:[chain index], fixed:{caller,chain}}; caller at the left, chain down the right */
function ch14_chainSvg(d,fix,cw,rw){var s='',x0=10,x1=10+cw+110,y=10,gap=48,ys=[],i,c=fix&&d.fix?d.fix:d;
  var chain=c.chain;
  chain.forEach(function(o,k){ys.push(y);s+=ch14_ucls(x1,y,rw,o);y+=ch14_uh(o)+gap});
  var hc=ch14_uh(c.caller);s+=ch14_ucls(x0,10,cw,c.caller)+ch14_utx(x0,hc+28,'the caller');
  var cy=10+Math.min(26,hc/2);
  s+=(fix?ch14_uline('M'+(x0+cw)+' '+cy+'L'+(x1-2)+' '+cy,'good'):ch14_uline('M'+(x0+cw)+' '+cy+'L'+(x1-2)+' '+cy,d.numbered?'badsolid':''))+(d.lbl?ch14_utx(x0+cw+10,cy-6,d.lbl[0]):'')+(d.numbered?ch14_utx(x0+cw+50,cy-6,'1',fix?'ch14-goodt':'ch14-badt'):'');
  for(i=1;i<chain.length;i++){var ya=ys[i-1]+ch14_uh(chain[i-1]),cx=x1+rw/2;s+=ch14_uline('M'+cx+' '+ya+'L'+cx+' '+(ys[i]-2))+ch14_utx(cx+8,ya+28,d.lbl?d.lbl[i]:'has a')}
  if(!fix){d.bad.forEach(function(k,n){var ty=ys[k]+16;s+=ch14_uline('M'+(x0+cw-30-n*24)+' '+(10+hc)+'L'+(x1-2)+' '+ty,d.numbered?'badsolid':'bad')+
      ch14_utx((x0+cw+x1)/2+n*8-10,(10+hc+ty)/2+(d.numbered?14:6),d.numbered?String(n+2):'«uses»',d.numbered?'ch14-badt':'u-lbl ch14-badt')});
    var last=ys[ys.length-1]+ch14_uh(chain[chain.length-1]);
    if(d.badNote)s+=ch14_utx(x0,Math.max(10+hc+70,last-30),d.badNote[0],'u-lbl ch14-badt')+ch14_utx(x0,Math.max(10+hc+90,last-10),d.badNote[1],'u-lbl ch14-badt')}
  else if(d.goodNote)s+=ch14_utx(x0,10+hc+70,d.goodNote,'u-lbl ch14-goodt');
  return {s:s,h:ys[ys.length-1]+ch14_uh(chain[chain.length-1])+12}}
var ch14_WEATHER={numbered:1,bad:[1,2],badNote:['The caller only has a Station,','yet it depends on 3 other classes!'],goodNote:'Only one arrow leaves the caller.',
 caller:{name:'WeatherApp',noAttr:1,ops:['getTemp()']},
 chain:[{name:'Station',noAttr:1,ops:['getThermometer()']},{name:'Thermometer',noAttr:1,ops:['getTemperature()']},{name:'Temperature',noAttr:1,ops:['getCelsius()']}],
 fix:{caller:{name:'WeatherApp',noAttr:1,ops:['getTemp()']},chain:[{name:'Station',noAttr:1,ops:['*getTemperature()']},{name:'Thermometer',noAttr:1,ops:['*getCelsius()']},{name:'Temperature',noAttr:1,ops:['getCelsius()']}]}};
var ch14_CARAPP={bad:[1,2],lbl:['- car','- engine','- fuelInjector'],badNote:['red dashed: extra dependencies','that break Least Knowledge'],goodNote:'CarApp depends on Car only.',
 caller:{name:'CarApp',attrs:['- car : Car'],ops:['+ getFuelLevel() : float']},
 chain:[{name:'Car',attrs:['- engine : Engine'],ops:['+ getEngine() : Engine']},{name:'Engine',attrs:['- fuelInjector : FuelInjector'],ops:['+ getFuelInjector() : FuelInjector']},{name:'FuelInjector',attrs:['- fuelLevel : float'],ops:['+ readFuelLevel() : float']}],
 fix:{caller:{name:'CarApp',attrs:['- car : Car'],ops:['+ getFuelLevel() : float']},chain:[{name:'Car',attrs:['- engine : Engine'],ops:['+ getEngine() : Engine','*+ readFuelLevel() : float']},{name:'Engine',attrs:['- fuelInjector : FuelInjector'],ops:['+ getFuelInjector() : FuelInjector','*+ readFuelLevel() : float']},{name:'FuelInjector',attrs:['- fuelLevel : float'],ops:['+ readFuelLevel() : float']}]}};
var ch14_APP={bad:[1],lbl:['- station','- thermometer'],badNote:['red dashed: the extra link','from Application to Thermometer'],goodNote:'Application depends on WeatherStation only.',
 caller:{name:'Application',attrs:['- station : WeatherStation'],ops:['+ getTemp() : float']},
 chain:[{name:'WeatherStation',attrs:['- thermometer : Thermometer'],ops:['+ getThermometer() : Thermometer']},{name:'Thermometer',attrs:['- temperature : float'],ops:['+ getTemperature() : float']}],
 fix:{caller:{name:'Application',attrs:['- station : WeatherStation'],ops:['+ getTemp() : float']},chain:[{name:'WeatherStation',attrs:['- thermometer : Thermometer'],ops:['+ getThermometer() : Thermometer','*+ getTemperature() : float']},{name:'Thermometer',attrs:['- temperature : float'],ops:['+ getTemperature() : float']}]}};
function ch14_chainFig(id,d,o){var r0=ch14_chainSvg(d,0,o.cw,o.rw),W=10+o.cw+110+o.rw+10;
  var f=ch14_fig(id,{vb:'0 0 '+W+' '+r0.h,uml:1,max:o.max||580,title:o.title,desc:o.desc,caption:o.caps[0],src:o.src,svg:r0.s});if(!f)return;
  var sel=ch14_bar(f,id+'-sel','Version',o.opts),cap=f.cap.firstChild,img=null;
  if(o.orig){ch14_orig(f,o.orig[0]);img=f.fig.querySelector('.orig-fig img')}
  sel.onchange=function(){var v=+this.value,r=ch14_chainSvg(d,v,o.cw,o.rw);f.svg.setAttribute('viewBox','0 0 '+W+' '+r.h);f.svg.innerHTML='<title>'+o.title+'</title>'+ch14_UDEFS+r.s;
    if(cap&&cap.nodeType===3)cap.nodeValue=o.caps[v];
    if(img&&o.orig){var g=ch14_ORIG[o.orig[v]];img.src=g.src;img.alt=g.alt;var t=img.nextSibling;if(t)t.textContent='Original: Lecture 14, slide '+g.slide+' (for comparison)'}}}
function ch14_weather(){ch14_chainFig('ch14-weather',ch14_WEATHER,{cw:170,rw:210,title:'WeatherApp: how many classes?',
  desc:'WeatherApp (getTemp) at the left. Down the right: Station (getThermometer) has a Thermometer (getTemperature), which has a Temperature (getCelsius). In the violation, three red arrows numbered 1, 2, 3 go from WeatherApp to Station, Thermometer and Temperature. In the fix, one green arrow goes to Station (getTemperature), and Thermometer gets getCelsius().',
  caps:['Violation: one line of code, 4 classes involved, including the caller.','Fix: each class talks only to its immediate friend. The cost is two new wrapper methods (green).'],
  opts:['Violation: station.getThermometer()...','Fix: station.getTemperature()'],src:'Ch14 slides 23 and 24',orig:['weather','weatherfix']})}
function ch14_demeter(){ch14_chainFig('ch14-demeter',ch14_CARAPP,{cw:220,rw:290,max:600,title:'CarApp detailed class diagram',
  desc:'CarApp (attribute car : Car, method getFuelLevel() : float) has an association to Car (engine : Engine, getEngine() : Engine), which has an association to Engine (fuelInjector : FuelInjector, getFuelInjector() : FuelInjector), which has an association to FuelInjector (fuelLevel : float, readFuelLevel() : float). In the violation, red dashed dependency arrows go from CarApp to Engine and to FuelInjector. In the fix, Car and Engine get readFuelLevel() : float and the red arrows are gone.',
  caps:['Violation: the solid chain is fine. The red dashed arrows are the extra dependencies line 4 creates: CarApp now knows Engine and FuelInjector.','Fix: Car and Engine each get a readFuelLevel() wrapper (green). CarApp talks only to Car.'],
  opts:['Violation: car.getEngine().getFuelInjector()...','Fix: car.readFuelLevel()'],src:'Past exam FC2'})}
function ch14_ex6(){ch14_chainFig('ch14-ex6',ch14_APP,{cw:230,rw:290,max:600,title:'Application detailed class diagram',
  desc:'Application (attribute station : WeatherStation, method getTemp() : float) has an association to WeatherStation (thermometer : Thermometer, getThermometer() : Thermometer), which has an association to Thermometer (temperature : float, getTemperature() : float). In the violation a red dashed dependency goes from Application to Thermometer. In the fix WeatherStation gets getTemperature() : float.',
  caps:['Violation: Application owns only a station, yet it depends on Thermometer (red dashed).','Fix: WeatherStation gets getTemperature() (green); getTemp() returns station.getTemperature().'],
  opts:['Violation: station.getThermometer()...','Fix: station.getTemperature()'],src:'Past exam FC6'})}

/* ---------- compiler: roles table plus the GoF figure ---------- */
function ch14_compiler(){var host=document.getElementById('ch14-compiler');if(!host)return;
  var f=FIGK.figure(host,{html:'<table class="plain"><tr><th>Role</th><th>In a compiler</th></tr><tr><td><b>Facade</b></td><td>Compiler, with just Compile()</td></tr><tr><td><b>Subsystem classes</b></td><td>Scanner, Parser, ProgramNode, ProgramNodeBuilder, code generators, ...</td></tr><tr><td>Client</td><td>Your program, or your IDE</td></tr></table>',
    max:560,title:'A compiler is a facade',caption:'Most clients just want their code compiled. A few tools need the parser or the program tree, so those classes stay available.',src:'Ch14 slide 13 (figure from GoF)'});
  ch14_orig(f,'compiler')}

Object.assign(AFTER,{
 ch14_journey:function(){ch14_journey()},
 ch14_problem:function(){ch14_problem()},
 ch14_after:function(){ch14_after()},
 ch14_uml:function(){ch14_uml()},
 ch14_collab:function(s){ch14_collab(s)},
 ch14_compiler:function(){ch14_compiler()},
 ch14_friends:function(){ch14_friends()},
 ch14_weather:function(){ch14_weather()},
 ch14_demeter:function(){ch14_demeter()},
 ch14_ex6:function(){ch14_ex6()},
 ch14_code:function(s){ch14_switch('ch14-code',s.sw)},
 ch14_payoff:function(s){ch14_switch('ch14-payoff',s.sw)},
 ch14_hide:function(s){ch14_switch('ch14-hide',s.sw)},
 ch14_compare:function(s){ch14_switch('ch14-compare',s.sw)},
 ch14_shop:function(s){ch14_switch('ch14-shop',s.sw)}
});
