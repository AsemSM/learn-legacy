/* SWE 316 Chapter 13: Observer. Models and hooks (docs/BRIEF-NEW-CHAPTER.md sections 5.4 and 5.5).
   Every figure opens on the professor's PollData example (votes 50, 30, 20 and the 300 ms timer). No calculator ops. */
var ch13_MOTION=!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);

if(!document.getElementById('ch13-css')){var ch13_st=document.createElement('style');ch13_st.id='ch13-css';ch13_st.textContent=[
'.ch13-names{display:flex;align-items:center;gap:10px;justify-content:center;margin:4px 0 0;flex-wrap:wrap}',
'.ch13-names select{min-height:44px;font-size:15px;max-width:100%}',
'.ch13-names button{min-height:44px;font-size:15px;padding:0 16px}',
'.ch13-choice .ch13-sum{font-size:15px;margin:8px 0 0}',
'.ch13-choice pre.code{margin:10px 0 0}',
'.ch13-log{font-size:15px;margin:10px 0 0;min-height:3em}',
'.ch13-log code{white-space:normal;word-break:break-word}',
'.ch13-out{margin:8px 0 0;min-height:5.5em;max-height:9.5em;overflow:auto;font-size:14px}'
].join('');document.head.appendChild(ch13_st)}

function ch13_fig(id,o){var host=document.getElementById(id);if(!host)return null;
  var f=FIGK.figure(host,{viewBox:o.vb,max:o.max||520,title:o.title,desc:o.desc,caption:o.caption,src:o.src});
  f.svg.innerHTML+=o.svg;return f}
function ch13_t(x,y,s,cls,anchor){return '<text x="'+x+'" y="'+y+'"'+(cls?' class="'+cls+'"':'')+(anchor?' text-anchor="'+anchor+'"':'')+'>'+s+'</text>'}
function ch13_box(x,y,w,h,a,b,hot,faded){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="4" class="dev"'+(hot?' style="stroke-width:3"':faded?' style="opacity:.4"':'')+'/>'+
  ch13_t(x+w/2,y+(b?h/2-2:h/2+5),a,'b','middle')+(b?ch13_t(x+w/2,y+h/2+18,b,'s','middle'):'')}
var ch13_ARROW='<defs><marker id="ch13-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--fk-ink)"/></marker>'+
  '<marker id="ch13-ahr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--fk-hit,#c0391f)"/></marker></defs>';
function ch13_line(d,hot,dash){return '<path d="'+d+'" fill="none" class="ink"'+(hot?' style="stroke:var(--fk-hit,#c0391f);stroke-width:2"':'')+(dash?' stroke-dasharray="5 4"':'')+' marker-end="url(#ch13-'+(hot?'ahr':'ah')+')"/>'}
function ch13_steps(id,s){var h=document.getElementById(id);if(h&&s&&s.steps)stepPlayer(h,s.steps);return h}
function ch13_bar(f,id,label,opts,btn){var bar=document.createElement('div');bar.className='ch13-names';
  bar.innerHTML='<label for="'+id+'">'+label+'</label><select id="'+id+'">'+opts.map(function(o,i){return '<option value="'+i+'">'+o+'</option>'}).join('')+'</select>'+(btn?'<button type="button">'+btn+'</button>':'');
  f.fig.insertBefore(bar,f.cap);return bar}
function ch13_logp(f){var log=document.createElement('p');log.className='ch13-log';log.setAttribute('aria-live','polite');f.fig.appendChild(log);return log}

/* ---------- journey: one PollData, many views ---------- */
function ch13_journey(){
  var s=ch13_ARROW+
    ch13_box(10,20,130,50,'client','wires it up')+
    ch13_box(10,150,150,64,'poll : PollData','Subject')+
    ch13_box(360,20,150,50,'table','Observer')+ch13_box(360,118,150,50,'bars','Observer')+ch13_box(360,216,150,50,'pie','Observer')+
    ch13_line('M75 70 L 75 148',1)+ch13_t(84,104,'attach(view)','s')+ch13_t(84,124,'setVotes(...)','s')+
    ch13_line('M160 168 L 358 48')+ch13_line('M160 178 L 358 140')+ch13_line('M160 190 L 358 236')+
    ch13_t(250,92,'update()','s','middle')+
    '<path d="M358 154 L 162 196" fill="none" class="ink" stroke-dasharray="5 4" marker-end="url(#ch13-ah)"/>'+ch13_t(214,232,'getA(), getB(), getC()','s');
  ch13_fig('ch13-journey',{vb:'0 0 520 280',title:'One PollData tells many views',
    desc:'The client attaches the views table, bars and pie to poll : PollData and calls setVotes. PollData (the Subject) calls update() on each attached view (Observers). A dashed arrow shows a view reading getA(), getB(), getC() back from PollData.',
    caption:'Solid arrows: PollData says "something changed". Dashed arrow: a view <b>pulls</b> the new votes. The red arrow is the client, who decides which views listen.',
    src:'Ch13 slides, slides 2, 8 and 17',svg:s})}

/* ---------- the timer: waste and delay ---------- */
var ch13_TICK=[{k:'Timer every 300 ms',T:300},{k:'Timer every 100 ms',T:100},{k:'Timer every 1000 ms',T:1000},{k:'Observer: no timer',T:0}];
function ch13_tickCalc(T){
  if(!T)return {marks:[{t:0,n:1},{t:1350,n:1}],ticks:0,redraws:6,need:6,wasted:0,delay:0};
  var marks=[],need=0,seenChange=false,delay=0;
  for(var k=1;k*T<3100;k++){var t=k*T,n=false;if(k===1)n=true;if(!seenChange&&t>=1350){n=true;seenChange=true;delay=t-1350}if(n)need++;marks.push({t:t,n:n})}
  return {marks:marks,ticks:marks.length,redraws:marks.length*3,need:need*3,wasted:(marks.length-need)*3,delay:delay}}
function ch13_ticks(){
  var host=document.getElementById('ch13-ticks');if(!host)return;
  var f=FIGK.figure(host,{viewBox:'0 0 520 150',max:520,title:'Who redraws, and when',
    desc:'A timeline from 0 to 3.1 seconds. The votes are set at 0 s and change once at 1.35 s. With a 300 ms timer the app redraws all three views at 10 ticks (30 redraws); only ticks 1 and 5 show new data, so 24 redraws are wasted and the change appears 150 ms late. 100 ms gives 30 ticks, 90 redraws, 84 wasted, 50 ms late. 1000 ms gives 3 ticks, 9 redraws, 3 wasted, 650 ms late. Observer redraws only at 0 s and 1.35 s: 6 redraws, none wasted, no delay.',
    caption:'Filled mark = a redraw with new votes. Hollow mark = a redraw of votes that had not changed. Same run as above: votes set at 0 s, changed once at 1.35 s, stop at 3.1 s.',src:'Ch13 slides, slides 6 and 7; Lecture 13 Timers handout, Step 4'});
  var bar=ch13_bar(f,'ch13-tick-sel','Who updates the views',ch13_TICK.map(function(x){return x.k}));
  var log=ch13_logp(f);
  function X(t){return 20+t/3100*480}
  function draw(i){var T=ch13_TICK[i].T,r=ch13_tickCalc(T),s=ch13_ARROW;
    s+='<line x1="20" y1="80" x2="500" y2="80" class="ink"/>';
    [0,1000,2000,3000].forEach(function(t){s+='<line x1="'+X(t)+'" y1="80" x2="'+X(t)+'" y2="86" class="ink"/>'+ch13_t(X(t),102,(t/1000)+' s','s','middle')});
    s+='<line x1="'+X(0)+'" y1="20" x2="'+X(0)+'" y2="80" class="hair" stroke-dasharray="3 3"/>'+ch13_t(X(0)+4,18,'votes set','s');
    s+='<line x1="'+X(1350)+'" y1="20" x2="'+X(1350)+'" y2="80" class="hair" stroke-dasharray="3 3"/>'+ch13_t(X(1350)+4,18,'votes change (1.35 s)','s');
    r.marks.forEach(function(m){var x=X(m.t);s+='<circle cx="'+x+'" cy="62" r="'+(T&&T<300?4:6)+'" style="stroke:var(--fk-ink);stroke-width:1.5;fill:'+(m.n?'var(--fk-hit,#c0391f)':'var(--fk-paper)')+'"/>'});
    s+=ch13_t(260,136,T?r.ticks+' ticks × 3 views = '+r.redraws+' redraws':'2 notifications × 3 views = 6 redraws','b','middle');
    f.svg.innerHTML='<title>Who redraws, and when</title>'+s;
    log.innerHTML=T?'Needed: <b>'+r.need+'</b> of '+r.redraws+' redraws. Wasted: <b>'+r.wasted+'</b>. The change appears <b>'+r.delay+' ms</b> late. '+(T<300?'Shorter interval: less delay, far more waste.':T>300?'Longer interval: less waste, older data on screen.':'There is no good interval.'):
      'PollData calls <code>notifyObservers()</code> inside <code>setVotes()</code>, so the views redraw exactly when the votes change: <b>no wasted checks, no wasted redraws, no delay</b>.'}
  draw(0);bar.querySelector('select').onchange=function(){draw(+this.value)};
}

/* ---------- UML class diagrams ---------- */
var ch13_UDEFS='<defs><marker id="ch13-u-open" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto"><path d="M1 1L9 5L1 9" class="mk-open"/></marker>'+
  '<marker id="ch13-u-tri" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="12" markerHeight="12" orient="auto"><path d="M1 1L11 6L1 11z" class="mk-hollow"/></marker></defs>';
function ch13_ucls(x,y,w,o){var lh=20,ah=Math.max(22,(o.attrs||[]).length*lh+10),oh=Math.max(22,(o.ops||[]).length*lh+10),hh=o.iface?46:30,h=hh+ah+oh,cx=x+w/2,s='';
  s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" class="cls"/><line x1="'+x+'" y1="'+(y+hh)+'" x2="'+(x+w)+'" y2="'+(y+hh)+'" class="cmp"/><line x1="'+x+'" y1="'+(y+hh+ah)+'" x2="'+(x+w)+'" y2="'+(y+hh+ah)+'" class="cmp"/>';
  if(o.iface)s+='<text x="'+cx+'" y="'+(y+16)+'" class="st">«interface»</text>';
  s+='<text x="'+cx+'" y="'+(y+(o.iface?36:21))+'" class="cn'+(o.abs?' abs':'')+'"'+(o.abs||o.iface?' style="font-style:italic"':'')+'>'+o.name+'</text>';
  (o.attrs||[]).forEach(function(m,i){s+='<text x="'+(x+8)+'" y="'+(y+hh+20+i*lh)+'">'+m+'</text>'});
  (o.ops||[]).forEach(function(m,i){s+='<text x="'+(x+8)+'" y="'+(y+hh+ah+20+i*lh)+'"'+(o.iface?' style="font-style:italic"':'')+'>'+m+'</text>'});
  return s}
function ch13_utx(x,y,s,cls){return '<text x="'+x+'" y="'+y+'" class="'+(cls||'u-lbl')+'">'+s+'</text>'}

/* slide 8: the poll redesign */
function ch13_uml(){
  var host=document.getElementById('ch13-uml');if(!host)return;
  var f=FIGK.figure(host,{viewBox:'0 0 720 400',max:560,title:'The new design: views subscribe',
    desc:'Abstract class Subject (+ attach(o : Observer), + detach(o : Observer), # notifyObservers()) has an association named observers, multiplicity 0..*, to the interface Observer (+ update()). PollData (- a, b, c : int; + setVotes(a, b, c); + getA(), getB(), getC()) extends Subject. TableView, BarChartView, PieChartView and AlertView each have - poll : PollData and + update(), and implement Observer. Each view has an association poll to PollData.',
    caption:'PollData depends only on <code>Observer</code>. Adding AlertView changes nothing in Subject, Observer or PollData. Every view has the <code>poll</code> reference (drawn once).',src:'Ch13 slides, slide 8'});
  f.svg.classList.add('uml');
  var s=ch13_UDEFS+ch13_ucls(10,10,240,{name:'Subject',abs:1,ops:['+ attach(o : Observer)','+ detach(o : Observer)','# notifyObservers()']})+
    ch13_ucls(440,10,180,{name:'Observer',iface:1,ops:['+ update()']})+
    '<path d="M250 50 L 438 50" class="u-ln" marker-end="url(#ch13-u-open)"/>'+ch13_utx(258,42,'observers')+ch13_utx(400,42,'0..*')+
    ch13_ucls(10,150,250,{name:'PollData',attrs:['- a, b, c : int'],ops:['+ setVotes(a, b, c)','+ getA(), getB(), getC()']})+
    '<path d="M130 150 V 132" class="u-ln" marker-end="url(#ch13-u-tri)"/>'+
    '<path d="M530 270 V 110" class="u-ln u-dash" marker-end="url(#ch13-u-tri)"/><path d="M95 300 V 270 H 625" class="u-ln u-dash"/>';
  ['TableView','BarChartView','PieChartView','AlertView'].forEach(function(c,i){var x=10+i*178;s+=ch13_ucls(x,300,170,{name:c,attrs:['- poll : PollData'],ops:['+ update()']});if(i)s+='<path d="M'+(x+85)+' 300 V 270" class="u-ln u-dash"/>'});
  s+='<path d="M30 300 V 264" class="u-ln" marker-end="url(#ch13-u-open)"/>'+ch13_utx(36,290,'poll');
  f.svg.innerHTML='<title>The new design: views subscribe</title>'+s;
}

/* slide 15: GoF structure, renamed to the poll example and to the past-exam names */
var ch13_GOF=[
 {k:'Java names',sub:'Subject',sops:['+ attach(o : Observer)','+ detach(o : Observer)','+ notifyObservers()'],obs:'Observer',oop:'+ update()',
  cs:'ConcreteSubject',csa:['- subjectState'],cso:['+ getState()','+ setState()'],co:'ConcreteObserver',coa:['- observerState'],coo:['+ update()'],rel:'subject',
  n1:'for each o in observers: o.update();',n2:'subjectState = ...; notifyObservers();',n3:'observerState = subject.getState();'},
 {k:'Poll example',sub:'Subject',sops:['+ attach(o : Observer)','+ detach(o : Observer)','# notifyObservers()'],obs:'Observer',oop:'+ update()',
  cs:'PollData',csa:['- a, b, c : int'],cso:['+ getA(), getB(), getC()','+ setVotes(a, b, c)'],co:'BarChartView',coa:['- poll : PollData'],coo:['+ update()'],rel:'poll',
  n1:'for (Observer o : observers) o.update();',n2:'this.a = a; ...; notifyObservers();',n3:'print poll.getA(), getB(), getC()'},
 {k:'GoF names',sub:'Subject',sops:['+ Attach(Observer)','+ Detach(Observer)','+ Notify()'],obs:'Observer',oop:'+ Update()',
  cs:'ConcreteSubject',csa:['- subjectState'],cso:['+ GetState()','+ SetState()'],co:'ConcreteObserver',coa:['- observerState'],coo:['+ Update()'],rel:'subject',
  n1:'for all o in observers: o->Update()',n2:'SetState: change, then Notify()',n3:'observerState = subject->GetState()'}];
function ch13_gof(){
  var host=document.getElementById('ch13-gof');if(!host)return;
  var f=FIGK.figure(host,{viewBox:'0 0 560 420',max:540,title:'Observer structure',
    desc:'Abstract Subject (+ attach(o : Observer), + detach(o : Observer), + notifyObservers()) has observers 0..* of interface Observer (+ update()). ConcreteSubject (- subjectState; + getState(), + setState()) extends Subject. ConcreteObserver (- observerState; + update()) implements Observer and has an association subject to ConcreteSubject. Notes: notifyObservers loops over observers calling update(); setState changes subjectState then calls notifyObservers(); update sets observerState = subject.getState(). A select renames the boxes to the poll example (PollData, BarChartView) and to the past-exam names (Attach, Detach, Notify, Update, GetState, SetState).',
    caption:'Two arrows carry the pattern: Subject to Observer (the list, 0..*) and ConcreteObserver to ConcreteSubject (the reference used to pull).',src:'Ch13 slides, slides 8, 15 and 16; past exams O1 and O2'});
  f.svg.classList.add('uml');
  var bar=ch13_bar(f,'ch13-gof-sel','Names from',ch13_GOF.map(function(n){return n.k}));
  function draw(i){var n=ch13_GOF[i],s=ch13_UDEFS;
    s+=ch13_ucls(10,10,230,{name:n.sub,abs:1,ops:n.sops})+ch13_ucls(340,10,200,{name:n.obs,iface:1,ops:[n.oop]});
    s+='<path d="M240 50 L 338 50" class="u-ln" marker-end="url(#ch13-u-open)"/>'+ch13_utx(246,42,'observers')+ch13_utx(312,42,'0..*');
    s+=ch13_ucls(10,170,230,{name:n.cs,attrs:n.csa,ops:n.cso})+ch13_ucls(340,170,200,{name:n.co,attrs:n.coa,ops:n.coo});
    s+='<path d="M125 170 V 132" class="u-ln" marker-end="url(#ch13-u-tri)"/><path d="M440 170 V 110" class="u-ln u-dash" marker-end="url(#ch13-u-tri)"/>';
    s+='<path d="M340 230 L 242 230" class="u-ln" marker-end="url(#ch13-u-open)"/>'+ch13_utx(282,222,n.rel);
    [[n.n1,'notify'],[n.n2,'setState'],[n.n3,'update']].forEach(function(t,j){var y=310+j*36;
      s+='<rect x="10" y="'+y+'" width="530" height="28" style="fill:#fffbe6;stroke:currentColor;stroke-width:1"/>'+'<text x="18" y="'+(y+19)+'" class="u-lbl" style="fill:#555">'+t[1]+':</text><text x="100" y="'+(y+19)+'" class="u-mono" style="fill:#1a1a1a">'+t[0]+'</text>'});
    f.svg.innerHTML='<title>Observer structure</title>'+s}
  ch13_orig(f,'uml');
  draw(0);bar.querySelector('select').onchange=function(){draw(+this.value)};
}

/* ---------- the client wires it up: live model ---------- */
var ch13_ACT=[
 {k:'line 10: poll.setVotes(50, 30, 20)',d:'set',v:[50,30,20]},
 {k:'line 12: poll.detach(table)',d:'detach',o:'table'},
 {k:'line 13: poll.setVotes(40, 40, 20)',d:'set',v:[40,40,20]},
 {k:'poll.attach(new AlertView(poll))',d:'attach',o:'alert'},
 {k:'poll.setVotes(20, 30, 50)',d:'set',v:[20,30,50]},
 {k:'poll.attach(table)',d:'attach',o:'table'},
 {k:'start over (after line 8)',d:'reset'}];
var ch13_VIEW={table:{n:'table',c:'TableView'},bars:{n:'bars',c:'BarChartView'},alert:{n:'alert',c:'AlertView'}};
function ch13_live(){
  var host=document.getElementById('ch13-live');if(!host)return;
  var f=FIGK.figure(host,{viewBox:'0 0 520 250',max:520,title:'Attach, detach, setVotes',
    desc:'PollData holds the votes and an observers list. Three views: table (TableView), bars (BarChartView), alert (AlertView). It opens after lines 7 and 8 of PollDemo: observers = [table, bars]. Choose a client call and run it: attach and detach change the list; setVotes calls update() on each view in the list, in order, and the output panel prints what each view prints.',
    caption:'Only views in the list get <code>update()</code>. PollData never names a view; the client decides.',src:'Ch13 slides, slides 11 and 12'});
  var bar=ch13_bar(f,'ch13-live-sel','Client calls',ch13_ACT.map(function(a){return a.k}),'Run it');
  var out=document.createElement('pre');out.className='code ch13-out';out.setAttribute('data-lang','plain');out.setAttribute('aria-live','polite');f.fig.appendChild(out);
  var st;
  function reset(){st={v:[0,0,0],list:['table','bars'],lines:[],hot:[]}}
  function draw(){var s=ch13_ARROW;
    s+='<rect x="10" y="60" width="200" height="120" rx="4" class="dev"/>'+ch13_t(110,84,'poll : PollData','b','middle')+
      ch13_t(110,112,'a='+st.v[0]+'  b='+st.v[1]+'  c='+st.v[2],'s','middle')+ch13_t(110,140,'observers =','s','middle')+
      ch13_t(110,162,'['+st.list.join(', ')+']','s','middle');
    ['table','bars','alert'].forEach(function(k,i){var y=14+i*80,on=st.list.indexOf(k)>=0,v=ch13_VIEW[k];
      s+=ch13_box(330,y,180,56,v.n+' : '+v.c,on?'attached':'not attached',st.hot.indexOf(k)>=0,!on);
      if(on)s+=ch13_line('M210 120 L 328 '+(y+28),st.hot.indexOf(k)>=0)});
    s+=ch13_t(270,244,st.hot.length?'update() calls: red':'','s','middle');
    f.svg.innerHTML='<title>Attach, detach, setVotes</title>'+s;
    out.textContent=st.lines.length?st.lines.join('\n'):'Output (nothing printed yet)'}
  function run(i){var a=ch13_ACT[i];st.hot=[];
    if(a.d==='reset'){reset()}
    else if(a.d==='attach'){st.list.push(a.o)}
    else if(a.d==='detach'){var j=st.list.indexOf(a.o);if(j>=0)st.list.splice(j,1)}
    else{st.v=a.v.slice();st.list.forEach(function(k){st.hot.push(k);var v=st.v;
      if(k==='table')st.lines.push('Table: a='+v[0]+' b='+v[1]+' c='+v[2]);
      if(k==='bars')st.lines.push('Bars:  '+v[0]+' | '+v[1]+' | '+v[2]);
      if(k==='alert'&&v[2]>v[0])st.lines.push('Alert: c has overtaken a!')})}
    draw();out.scrollTop=out.scrollHeight;
    var sel=bar.querySelector('select');if(i<ch13_ACT.length-2)sel.value=String(i+1)}
  reset();draw();
  bar.querySelector('button').onclick=function(){run(+bar.querySelector('select').value)};
}

/* ---------- collaborations: sequence diagram + step player ---------- */
function ch13_seqSvg(L,M,X,h){var g=ch13_ARROW;
  L.forEach(function(l,i){var x=X[i];g+='<rect x="'+(x-62)+'" y="4" width="124" height="44" rx="4" class="dev"/>'+ch13_t(x,l[1]?22:31,l[0],'s','middle')+(l[1]?ch13_t(x,40,l[1],'s','middle'):'')+
    '<line x1="'+x+'" y1="48" x2="'+x+'" y2="'+h+'" class="hair" stroke-dasharray="4 4"/>'});
  M.forEach(function(m,j){var y=80+j*28,a=X[m[0]],b=X[m[1]],gg='<g data-g="'+m[4]+'">';
    if(a===b)gg+='<path d="M'+(a+4)+' '+(y-8)+' H '+(a+34)+' V '+(y+6)+' H '+(a+6)+'" fill="none" class="ink" marker-end="url(#ch13-ah)"/>'+ch13_t(a+40,y+2,m[2],'s');
    else if(b>a)gg+=ch13_line('M'+(a+4)+' '+y+' L '+(b-4)+' '+y,m[3])+ch13_t(a+8,y-7,m[2],'s');
    else gg+=ch13_line('M'+(a-4)+' '+y+' L '+(b+4)+' '+y,m[3])+ch13_t(b+8,y-7,m[2],'s');
    g+=gg+'</g>'});
  return g}
function ch13_seq(s){
  var X=[64,200,346,492],L=[['client'],['poll :','PollData'],['table :','TableView'],['bars :','BarChartView']];
  var M=[[0,1,'setVotes(50, 30, 20)',1,0],[1,1,'notifyObservers()',0,0],[1,2,'update()',0,1],[2,1,'getA(), getB(), ...',0,1],[1,3,'update()',0,2],[3,1,'getA(), getB(), ...',0,2]];
  var f=ch13_fig('ch13-seq',{vb:'0 0 560 250',max:500,title:'Collaborations: notify, then pull',
    desc:'Sequence diagram with client, poll : PollData, table : TableView and bars : BarChartView. The client calls setVotes(50, 30, 20) on poll. poll calls notifyObservers() on itself, then update() on table; table calls getA(), getB(), ... back on poll. Then poll calls update() on bars, and bars calls getA(), getB(), ... on poll.',
    caption:'<code>update()</code> carries no data; each view then asks PollData for what it needs. That second call is what makes this <b>pull</b>.',src:'Ch13 slides, slide 17',svg:ch13_seqSvg(L,M,X,250)});
  var h=ch13_steps('ch13-trace',s);if(!f||!h)return;
  function hl(){var pips=h.querySelectorAll('.pips i'),k=-1;[].forEach.call(pips,function(p,j){if(p.className==='c')k=j});
    [].forEach.call(f.svg.querySelectorAll('[data-g]'),function(e){e.style.opacity=(k<0||+e.getAttribute('data-g')===k)?1:.25})}
  hl();h.addEventListener('click',function(){setTimeout(hl,0)});
}

/* ---------- push vs pull ---------- */
var ch13_PP=[
 {k:'Pull (our example)',sig:'void update();',M:[[0,0,'setVotes(...), notifyObservers()',0,0],[0,1,'update()',1,0],[1,0,'getA(), getB(), getC()',0,0],[0,2,'update()',1,0],[2,0,'getA(), getB(), getC()',0,0]],
  sum:'"Something changed." Simple interface, each view takes only what it needs. Price: a <b>second call</b> per observer, and the view must <b>know the concrete subject</b> (<code>poll : PollData</code>).'},
 {k:'Push',sig:'void update(int a, int b, int c);',M:[[0,0,'setVotes(...), notifyObservers()',0,0],[0,1,'update(50, 30, 20)',1,0],[0,2,'update(50, 30, 20)',1,0]],
  sum:'"Here is what changed." No second call and no reference to the subject. Price: <b>costly if the data is large and unused</b>, and the interface is shaped by what observers need.'},
 {k:'Pull: update(Subject source)',sig:'void update(Subject source);',M:[[0,0,'setVotes(...), notifyObservers()',0,0],[0,1,'update(this)',1,0],[1,0,'source.getA(), ...',0,0],[0,2,'update(this)',1,0],[2,0,'source.getA(), ...',0,0]],
  sum:'Still the <b>pull</b> model: the subject sends <b>itself</b> and the observer pulls with getters. One observer can now watch <b>several subjects</b> and pull from the right one.'}];
function ch13_push(){
  var host=document.getElementById('ch13-push');if(!host)return;
  var f=FIGK.figure(host,{viewBox:'0 0 520 230',max:520,title:'How the data reaches the views',
    desc:'Three lifelines: poll : PollData, table and bars. Pull: poll calls update() on each view, and each view calls getA(), getB(), getC() back. Push: poll calls update(50, 30, 20) on each view and there are no calls back. Pull with the subject sent along: poll calls update(this) and each view calls source.getA() and so on.',
    caption:'Count the arrows: pull needs a call back per observer; push needs none.',src:'Ch13 slides, slide 19; past exam O4'});
  var bar=ch13_bar(f,'ch13-push-sel','Notification',ch13_PP.map(function(p){return p.k}));
  var log=ch13_logp(f);
  function draw(i){var p=ch13_PP[i];
    f.svg.innerHTML='<title>How the data reaches the views</title>'+ch13_seqSvg([['poll :','PollData'],['table :','TableView'],['bars :','BarChartView']],p.M,[90,280,440],226);
    log.innerHTML='<code>'+p.sig+'</code> '+p.sum}
  draw(0);bar.querySelector('select').onchange=function(){draw(+this.value)};
}

/* one select that shows one block at a time (copied from ch12_switch) */
function ch13_switch(id,items,label){var host=document.getElementById(id);if(!host||!items)return;
  host.innerHTML='<div class="ch13-choice"><div class="ch13-names"><label for="'+id+'-sel">'+label+'</label><select id="'+id+'-sel">'+
    items.map(function(c,i){return '<option value="'+i+'">'+c.k+'</option>'}).join('')+'</select></div><div data-code></div><p class="ch13-sum" aria-live="polite"></p></div>';
  var code=host.querySelector('[data-code]'),sum=host.querySelector('.ch13-sum');
  function draw(i){code.innerHTML=items[i].show;sum.innerHTML=items[i].why}
  draw(0);host.querySelector('select').onchange=function(){draw(+this.value)}}

Object.assign(AFTER,{
  ch13_journey:function(){ch13_journey()},
  ch13_ticks:function(){ch13_ticks()},
  ch13_uml:function(){ch13_uml()},
  ch13_gof:function(){ch13_gof()},
  ch13_live:function(){ch13_live()},
  ch13_seq:function(s){ch13_seq(s)},
  ch13_push:function(){ch13_push()},
  ch13_concrete:function(s){ch13_switch('ch13-concrete',s.classes,'Show')},
  ch13_trigger:function(s){ch13_switch('ch13-trigger',s.classes,'Option')},
  ch13_pitfall:function(s){ch13_switch('ch13-pitfall',s.classes,'Pitfall')},
  ch13_srp:function(s){ch13_switch('ch13-srp',s.classes,'Show')},
  ch13_activity:function(s){ch13_switch('ch13-activity',s.classes,'Question')}
});
