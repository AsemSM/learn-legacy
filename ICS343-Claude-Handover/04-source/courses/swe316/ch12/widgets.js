/* SWE 316 Chapter 12: Strategy. Models and hooks (docs/BRIEF-NEW-CHAPTER.md sections 5.4 and 5.5).
   Every figure opens complete on the professor's Swing border example. No calculator ops. */
var ch12_MOTION=!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);

if(!document.getElementById('ch12-css')){var ch12_st=document.createElement('style');ch12_st.id='ch12-css';ch12_st.textContent=[
'.ch12-names{display:flex;align-items:center;gap:10px;justify-content:center;margin:4px 0 0;flex-wrap:wrap}',
'.ch12-names select{min-height:44px;font-size:15px;max-width:100%}',
'.ch12-names button{min-height:44px;font-size:15px;padding:0 16px}',
'.ch12-choice .ch12-sum{font-size:15px;margin:8px 0 0}',
'.ch12-choice pre.code{margin:10px 0 0}',
'.ch12-log{font-size:15px;margin:10px 0 0;min-height:4.5em}',
'.ch12-log code{white-space:normal;word-break:break-word}'
].join('');document.head.appendChild(ch12_st)}

function ch12_fig(id,o){var host=document.getElementById(id);if(!host)return null;
  var f=FIGK.figure(host,{viewBox:o.vb,max:o.max||520,title:o.title,desc:o.desc,caption:o.caption,src:o.src});
  f.svg.innerHTML+=o.svg;return f}
function ch12_t(x,y,s,cls,anchor){return '<text x="'+x+'" y="'+y+'"'+(cls?' class="'+cls+'"':'')+(anchor?' text-anchor="'+anchor+'"':'')+'>'+s+'</text>'}
function ch12_box(x,y,w,h,a,b,hot){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="4" class="dev"'+(hot?' style="stroke-width:3"':'')+'/>'+
  ch12_t(x+w/2,y+(b?h/2-2:h/2+5),a,'b','middle')+(b?ch12_t(x+w/2,y+h/2+18,b,'s','middle'):'')}
var ch12_ARROW='<defs><marker id="ch12-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--fk-ink)"/></marker>'+
  '<marker id="ch12-ahr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--fk-hit,#c0391f)"/></marker>'+
  '<marker id="ch12-tri" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="11" markerHeight="11" orient="auto"><path d="M1 1L11 6L1 11z" fill="var(--fk-paper)" stroke="var(--fk-ink)"/></marker></defs>';
function ch12_line(d,hot,dash,tri){return '<path d="'+d+'" fill="none" class="ink"'+(hot?' style="stroke:var(--fk-hit,#c0391f);stroke-width:2"':'')+(dash?' stroke-dasharray="5 4"':'')+' marker-end="url(#ch12-'+(tri?'tri':hot?'ahr':'ah')+')"/>'}
function ch12_steps(id,s){var h=document.getElementById(id);if(h&&s&&s.steps)stepPlayer(h,s.steps);return h}
function ch12_bar(f,id,label,opts,btn){var bar=document.createElement('div');bar.className='ch12-names';
  bar.innerHTML='<label for="'+id+'">'+label+'</label><select id="'+id+'">'+opts.map(function(o,i){return '<option value="'+i+'">'+o+'</option>'}).join('')+'</select>'+(btn?'<button type="button">'+btn+'</button>':'');
  f.fig.insertBefore(bar,f.cap);return bar}
function ch12_logp(f){var log=document.createElement('p');log.className='ch12-log';log.setAttribute('aria-live','polite');f.fig.appendChild(log);return log}

/* ---------- journey: client, context, strategy, concrete strategies ---------- */
function ch12_journey(){
  var s=ch12_ARROW+
    ch12_box(10,30,110,60,'Client','chooses')+ch12_box(190,30,140,60,'ok : JButton','Context')+ch12_box(400,30,110,60,'Border','Strategy')+
    ch12_line('M120 60 L 188 60',1)+ch12_t(154,22,'setBorder(...)','s','middle')+
    ch12_line('M330 60 L 398 60')+ch12_t(364,52,'border','s','middle')+
    ch12_box(10,205,160,50,'LineBorder')+ch12_box(180,205,160,50,'EtchedBorder')+ch12_box(350,205,160,50,'TitledBorder')+
    '<path d="M90 205 V 165 H 430 M260 205 V 165" fill="none" class="ink" stroke-dasharray="5 4"/>'+ch12_line('M430 205 V 92',0,1,1)+
    ch12_t(260,155,'implements','s','middle')+ch12_t(260,282,'ConcreteStrategies: one class per algorithm','s','middle');
  ch12_fig('ch12-journey',{vb:'0 0 520 295',title:'A button holds one border object',
    desc:'The client calls setBorder on the button ok (the Context). The button holds a field border of type Border (the Strategy interface) and delegates painting to it. LineBorder, EtchedBorder and TitledBorder implement Border.',
    caption:'The red arrow is the <b>choice</b>, made by the client. The button only knows <code>Border</code>; on paint it calls <code>border.paintBorder(this, g, ...)</code>.',
    src:'Ch12 slides, slides 7 and 10',svg:s})}

/* ---------- second attempt: subclass explosion ---------- */
var ch12_EXP=[
 {k:'3 components × 3 borders',b:['Line','Etched','Titled'],c:['Button','Panel','Label'],sum:'3 × 3 = <b>9 subclasses</b>, each with its border fixed at compile time.'},
 {k:'Add DashedBorder',b:['Line','Etched','Titled','Dashed'],c:['Button','Panel','Label'],hotB:'Dashed',sum:'3 × 4 = <b>12</b>: one new border means <b>one new subclass per component</b> (3 thick boxes), each with a copy of the dashed drawing code.'},
 {k:'Make ok etched while running',b:['Line','Etched','Titled'],c:['Button','Panel','Label'],hotC:'LineButton',sum:'Impossible: <code>ok</code> is a LineBorderButton object, and an object cannot change its class. The border is <b>fixed at compile time</b>.'}];
function ch12_explode(){
  var host=document.getElementById('ch12-explode');if(!host)return;
  var f=FIGK.figure(host,{viewBox:'0 0 520 180',max:520,title:'One subclass per component and border',
    desc:'A grid of subclasses: rows Button, Panel, Label; columns LineBorder, EtchedBorder, TitledBorder (9 classes). Adding DashedBorder adds a fourth column of 3 new classes (12 in all). Changing a LineBorderButton to etched at run-time is impossible.',
    caption:'Each box is a whole class, such as <code>LineBorderButton extends JButton</code>.',src:'Ch12 slides, slide 5'});
  var bar=ch12_bar(f,'ch12-exp-sel','Change request',ch12_EXP.map(function(e){return e.k}));
  var log=ch12_logp(f);
  function draw(i){var e=ch12_EXP[i],s='',w=Math.floor(500/e.b.length)-6;
    e.c.forEach(function(c,r){e.b.forEach(function(b,j){var x=10+j*(w+6),y=6+r*58,hot=b===e.hotB||(b+c)===e.hotC;
      s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="50" rx="3" class="dev"'+(hot?' style="stroke-width:3.2;stroke:var(--fk-hit,#c0391f)"':'')+'/>'+
        ch12_t(x+w/2,y+21,b+'Border','s','middle')+ch12_t(x+w/2,y+41,c,'s','middle')})});
    f.svg.innerHTML='<title>One subclass per component and border</title>'+s;log.innerHTML=e.sum}
  draw(0);bar.querySelector('select').onchange=function(){draw(+this.value)};
}

/* ---------- UML class diagram: borders, GoF, weapons ---------- */
var ch12_UDEFS='<defs><marker id="ch12-u-open" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto"><path d="M1 1L9 5L1 9" class="mk-open"/></marker>'+
  '<marker id="ch12-u-tri" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="12" markerHeight="12" orient="auto"><path d="M1 1L11 6L1 11z" class="mk-hollow"/></marker>'+
  '<marker id="ch12-u-dia" viewBox="0 0 18 10" refX="1" refY="5" markerWidth="18" markerHeight="10" orient="auto"><path d="M1 5L9 1L17 5L9 9z" class="mk-hollow"/></marker></defs>';
function ch12_ucls(x,y,w,o){var lh=20,ah=Math.max(22,(o.attrs||[]).length*lh+10),oh=Math.max(22,(o.ops||[]).length*lh+10),hh=o.iface?46:30,h=hh+ah+oh,cx=x+w/2,s='';
  s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" class="cls"/><line x1="'+x+'" y1="'+(y+hh)+'" x2="'+(x+w)+'" y2="'+(y+hh)+'" class="cmp"/><line x1="'+x+'" y1="'+(y+hh+ah)+'" x2="'+(x+w)+'" y2="'+(y+hh+ah)+'" class="cmp"/>';
  if(o.iface)s+='<text x="'+cx+'" y="'+(y+16)+'" class="st">«interface»</text>';
  s+='<text x="'+cx+'" y="'+(y+(o.iface?36:21))+'" class="cn"'+(o.iface?' style="font-style:italic"':'')+'>'+o.name+'</text>';
  (o.attrs||[]).forEach(function(m,i){s+='<text x="'+(x+8)+'" y="'+(y+hh+20+i*lh)+'">'+m+'</text>'});
  (o.ops||[]).forEach(function(m,i){s+='<text x="'+(x+8)+'" y="'+(y+hh+ah+20+i*lh)+'"'+(o.iface?' style="font-style:italic"':'')+'>'+m+'</text>'});
  return s}
function ch12_utx(x,y,s,cls){return '<text x="'+x+'" y="'+y+'" class="'+(cls||'u-lbl')+'">'+s+'</text>'}
var ch12_NAMES=[
 {k:'Borders',ctx:'JComponent',cattrs:['- border : Border'],cops:['+ setBorder(b)','+ paintBorder(g)'],rel:'border',
  st:'Border',sops:['paintBorder(c, g, ...)','getBorderInsets(c)','isBorderOpaque()'],cs:['LineBorder','EtchedBorder','TitledBorder','MyNewBorder'],cop:'+ paintBorder(...)',
  note:'paintBorder(g) { border.paintBorder(this, g, ...); }'},
 {k:'GoF names',ctx:'Context',cattrs:['- strategy : Strategy'],cops:['+ contextInterface()'],rel:'strategy',
  st:'Strategy',sops:['+ algorithmInterface()'],cs:['ConcreteStrategyA','ConcreteStrategyB','ConcreteStrategyC'],cop:'+ algorithmInterface()',
  note:'contextInterface() { strategy.algorithmInterface(); }'},
 {k:'Weapons',ctx:'Character',cattrs:['- weapon : Weapon'],cops:['+ setWeapon(w)','+ attack(target)'],rel:'weapon',
  st:'Weapon',sops:['+ useOn(target)'],cs:['Knife','Pistol','MachineGun','NoWeapon'],cop:'+ useOn(target)',
  note:'attack(target) { weapon.useOn(target); }'}];
function ch12_umlSvg(n){
  var s=ch12_UDEFS,cw=235,X=[10,275],ix=280,iw=230,ic=ix+iw/2;
  var stH=46+Math.max(22,n.sops.length*20+10)+22,ctxH=30+Math.max(22,n.cattrs.length*20+10)+Math.max(22,n.cops.length*20+10);
  var top=Math.max(stH,ctxH)+10,bus=top+22,Y=[bus+30,bus+30+112];n.h=Y[1]+92;
  s+=ch12_ucls(10,10,220,{name:n.ctx,attrs:n.cattrs,ops:n.cops});
  s+=ch12_ucls(ix,10,iw,{name:n.st,iface:1,ops:n.sops});
  s+='<path d="M230 60 L '+(ix-2)+' 60" class="u-ln" marker-start="url(#ch12-u-dia)" marker-end="url(#ch12-u-open)"/>'+ch12_utx(236,52,n.rel);
  s+='<path d="M'+ic+' '+bus+' V '+(10+stH)+'" class="u-ln u-dash" marker-end="url(#ch12-u-tri)"/>';
  n.cs.forEach(function(c,i){var x=X[i%2],y=Y[Math.floor(i/2)];
    s+=ch12_ucls(x,y,cw,{name:c,ops:[n.cop]});
    if(i<2)s+='<path d="M'+(x+cw/2)+' '+y+' V '+bus+' H '+ic+'" class="u-ln u-dash"/>';
    else s+='<path d="M'+(i===2?x+cw:x)+' '+(y+20)+' H 260 V '+bus+'" class="u-ln u-dash"/>'});
  return s}
function ch12_umlFig(id,start,withSel){
  var host=document.getElementById(id);if(!host)return;
  var n0=ch12_NAMES[start];
  var f=FIGK.figure(host,{viewBox:'0 0 520 404',title:'Strategy class diagram',max:520,
    desc:withSel?'JComponent has a private field border of type Border (an interface with paintBorder, getBorderInsets, isBorderOpaque) and setBorder, paintBorder. LineBorder, EtchedBorder, TitledBorder and MyNewBorder implement Border. A select switches to the GoF names (Context, Strategy, ConcreteStrategyA to C) and to the Weapon activity (Character, Weapon, Knife, Pistol, MachineGun, NoWeapon).':
      'Character has a private field weapon of type Weapon (an interface with useOn(target)) and setWeapon(w), attack(target). Knife, Pistol, MachineGun and NoWeapon implement Weapon.',
    caption:'The context <b>has</b> one strategy (open arrow) and delegates to it: <code data-note>'+n0.note+'</code>. Each concrete strategy <b>implements</b> the interface (dashed line, hollow triangle) and holds <b>no</b> reference back to the context.',
    src:withSel?'Ch12 slides, slides 7, 14 and 20':'Ch12 slides, slide 20 (a possible solution)'});
  f.svg.classList.add('uml');
  function draw(i){f.svg.innerHTML='<title>Strategy class diagram</title>'+ch12_umlSvg(ch12_NAMES[i]);f.svg.setAttribute('viewBox','0 0 520 '+ch12_NAMES[i].h);var c=f.fig.querySelector('[data-note]');if(c)c.textContent=ch12_NAMES[i].note}
  if(withSel){var bar=ch12_bar(f,id+'-sel','Names from',ch12_NAMES.map(function(n){return n.k}));bar.querySelector('select').onchange=function(){draw(+this.value)}}
  draw(start);
}

/* ---------- GoF structure, static ---------- */
function ch12_gof(){
  var host=document.getElementById('ch12-gof');if(!host)return;
  var f=FIGK.figure(host,{viewBox:'0 0 600 280',max:540,title:'Strategy structure (GoF)',
    desc:'Context with contextInterface() has a strategy of type Strategy (interface with algorithmInterface()). ConcreteStrategyA, B and C implement algorithmInterface(). Note on Context: strategy.algorithmInterface().',
    caption:'<code>contextInterface()</code> runs <code>strategy.algorithmInterface()</code>. GoF draws Strategy as an abstract class; in Java it is usually an interface.',src:'Ch12 slides, slide 14'});
  f.svg.classList.add('uml');
  var s=ch12_UDEFS+ch12_ucls(10,10,220,{name:'Context',ops:['+contextInterface()']})+ch12_ucls(330,10,240,{name:'Strategy',iface:1,ops:['+algorithmInterface()']})+
    '<path d="M230 50 L 328 50" class="u-ln" marker-start="url(#ch12-u-dia)" marker-end="url(#ch12-u-open)"/>'+ch12_utx(258,42,'strategy')+
    '<path d="M60 90 V 120" class="u-ln u-dash"/><rect x="5" y="120" width="224" height="26" style="fill:#fffbe6;stroke:currentColor;stroke-width:1"/><text x="117" y="138" class="u-mono" text-anchor="middle" style="font-size:11px;fill:#1a1a1a">strategy.algorithmInterface()</text>'+
    '<path d="M450 170 V 110" class="u-ln u-dash" marker-end="url(#ch12-u-tri)"/><path d="M100 192 V 170 H 500 M300 192 V 170 M500 192 V 170" class="u-ln u-dash"/>';
  ['ConcreteStrategyA','ConcreteStrategyB','ConcreteStrategyC'].forEach(function(c,i){s+=ch12_ucls(5+i*200,192,190,{name:c,ops:['+algorithmInterface()']})});
  f.svg.innerHTML='<title>Strategy structure (GoF)</title>'+s;ch12_orig(f,'uml');
}

/* ---------- the client chooses the border: live model ---------- */
var ch12_BORD=[
 {k:'start: ok.setBorder(new LineBorder(Color.BLUE, 2))',cls:'LineBorder',kind:'line',col:'#2f5aa8',w:2},
 {k:'ok.setBorder(new LineBorder(Color.RED, 3))',cls:'LineBorder',kind:'line',col:'#c0391f',w:3},
 {k:'ok.setBorder(new EtchedBorder())',cls:'EtchedBorder',kind:'etched'},
 {k:'ok.setBorder(new TitledBorder("OK"))',cls:'TitledBorder',kind:'titled'},
 {k:'ok.setBorder(new DashedBorder())',cls:'DashedBorder',kind:'dashed'}];
function ch12_paint(b,x,y,w,h,title){
  if(b.kind==='line')return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="var(--fk-paper)" stroke="'+b.col+'" stroke-width="'+(b.w*1.5)+'"/>';
  if(b.kind==='etched')return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="var(--fk-paper)" stroke="var(--fk-muted,#888)" stroke-width="1.5"/><rect x="'+(x+3)+'" y="'+(y+3)+'" width="'+(w-6)+'" height="'+(h-6)+'" fill="none" stroke="var(--fk-muted,#888)" stroke-width="1.5"/>';
  if(b.kind==='titled')return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="var(--fk-paper)" stroke="var(--fk-muted,#888)" stroke-width="1.2"/><rect x="'+(x+12)+'" y="'+(y-10)+'" width="'+(title.length*9+12)+'" height="18" fill="var(--fk-paper)"/>'+ch12_t(x+18,y+5,title,'s');
  return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="var(--fk-paper)" stroke="var(--fk-ink)" stroke-width="1.5" stroke-dasharray="6 4"/>'}
function ch12_live(){
  var host=document.getElementById('ch12-live');if(!host)return;
  var f=FIGK.figure(host,{viewBox:'0 0 520 300',max:520,title:'Swap the border of ok at run-time',
    desc:'Three components: the OK button with a blue LineBorder, the Options panel with a TitledBorder, the Ready label with an EtchedBorder. Choose a setBorder call for ok and run it: the button is redrawn with the new border object and the log shows which class painted it.',
    caption:'Only <code>ok</code> changes. <code>options</code> and <code>status</code> keep the borders the client gave them.',src:'Ch12 slides, slide 10'});
  var bar=ch12_bar(f,'ch12-live-sel','Client calls',ch12_BORD.map(function(b){return b.k}),'Run it');
  var log=ch12_logp(f);
  function draw(b){f.svg.innerHTML='<title>Swap the border of ok at run-time</title>'+
    ch12_paint(b,150,22,220,56,'OK')+ch12_t(260,57,'OK','b','middle')+ch12_t(260,100,b.cls,'s','middle')+
    ch12_paint({kind:'titled'},60,132,400,80,'Options')+ch12_t(260,232,'TitledBorder','s','middle')+
    ch12_paint({kind:'etched'},150,246,220,36,'')+ch12_t(260,270,'Ready','b','middle')+ch12_t(400,270,'EtchedBorder','s')}
  function run(i){var b=ch12_BORD[i];draw(b);
    log.innerHTML='<code>ok.border</code> now refers to a <b>'+b.cls+'</b> object. On repaint, <code>ok.paintBorder(g)</code> calls <code>border.paintBorder(this, g, 0, 0, getWidth(), getHeight())</code>, which runs in <b>'+b.cls+'</b>. JComponent\'s code did not change.'}
  draw(ch12_BORD[0]);log.innerHTML='<code>ok</code> has a <b>LineBorder</b> (blue, 2). Pick a <code>setBorder</code> call and run it.';
  bar.querySelector('button').onclick=function(){run(+bar.querySelector('select').value)};
}

/* ---------- sequence: the client switches, the context delegates ---------- */
function ch12_seq(s){
  var X=[50,190,330,470],L=[['client'],['ok :','JButton'],['line :','LineBorder'],['dashed :','DashedBorder']];
  var g=ch12_ARROW;
  L.forEach(function(l,i){var x=X[i];g+='<rect x="'+(x-50)+'" y="4" width="100" height="44" rx="4" class="dev"/>'+ch12_t(x,l[1]?22:31,l[0],'s','middle')+(l[1]?ch12_t(x,40,l[1],'s','middle'):'')+
    '<line x1="'+x+'" y1="48" x2="'+x+'" y2="252" class="hair" stroke-dasharray="4 4"/>'});
  var M=[[0,1,'1: setBorder(line)',1,0],[0,1,'2: repaint()',0,1],[1,2,'3: paintBorder(this, g, 0, 0, w, h)',0,1],
         [0,1,'4: setBorder(dashed)',1,2],[0,1,'5: repaint()',0,2],[1,3,'6: paintBorder(this, g, 0, 0, w, h)',0,2]];
  M.forEach(function(m,j){var y=80+j*28+m[4]*8,a=X[m[0]],b=X[m[1]];
    g+='<g data-g="'+m[4]+'">'+ch12_line('M'+(a+4)+' '+y+' L '+(b-4)+' '+y,m[3])+ch12_t(a+8,y-7,m[2],'s')+'</g>'});
  var f=ch12_fig('ch12-seq',{vb:'0 0 530 258',max:540,title:'The client switches, the context delegates',
    desc:'Sequence diagram with client, ok : JButton, line : LineBorder and dashed : DashedBorder. 1 client calls setBorder(line) on ok. 2 client calls repaint(); 3 ok calls paintBorder(this, g, 0, 0, w, h) on line. 4 client calls setBorder(dashed). 5 repaint(); 6 ok calls paintBorder(this, g, 0, 0, w, h) on dashed.',
    caption:'Red arrows switch the strategy, and both come from the client. No arrow goes from a border back to <code>ok</code>.',src:'Ch12 slides, slides 9, 10 and 15',svg:g});
  var h=ch12_steps('ch12-trace',s);if(!f||!h)return;
  function hl(){var pips=h.querySelectorAll('.pips i'),k=-1;[].forEach.call(pips,function(p,j){if(p.className==='c')k=j});
    [].forEach.call(f.svg.querySelectorAll('[data-g]'),function(e){e.style.opacity=(k<0||+e.getAttribute('data-g')===k)?1:.25})}
  hl();h.addEventListener('click',function(){setTimeout(hl,0)});
}

/* ---------- who changes when DashedBorder is added: three designs ---------- */
var ch12_CHG=[
 {k:'Strategy: add DashedBorder',rows:[['JComponent','untouched',''],['Border','untouched',''],['LineBorder','untouched',''],['EtchedBorder','untouched',''],['TitledBorder','untouched',''],['DashedBorder','new','one new class, outside Swing']],
  sum:'<b>Easy.</b> One new class, written by the application developer. No existing class changes: open for extension, closed for modification.'},
 {k:'Switch: add DASHED_BORDER',rows:[['JComponent','edited','new constant DASHED_BORDER'],['paintBorder()','edited','new case in the switch'],['getInsets()','edited','new case in the switch'],['paintDashedBorder()','new','private method inside JComponent']],
  sum:'<b>Hard.</b> A new constant, a new case in every switch and a new method, all inside JComponent, which only the Swing team can edit.'},
 {k:'Subclasses: add DashedBorder',rows:[['DashedBorderButton','new','copy of the dashed drawing code'],['DashedBorderPanel','new','the same code again'],['DashedBorderLabel','new','the same code again'],['9 old subclasses','untouched','still fixed at compile time']],
  sum:'<b>Clumsy.</b> One new subclass per component, duplicated drawing code, and still no change at run-time.'}];
function ch12_change(){
  var host=document.getElementById('ch12-change');if(!host)return;
  var f=FIGK.figure(host,{viewBox:'0 0 520 258',max:520,title:'Which classes change?',
    desc:'Classes marked new, edited or untouched when DashedBorder is added. Strategy: only DashedBorder is new. Switch: JComponent gets a new constant, new cases in paintBorder() and getInsets(), and a new paintDashedBorder() method. Subclasses: DashedBorderButton, DashedBorderPanel, DashedBorderLabel are new.',
    caption:'Thick box = new or edited. Compare the three designs.',src:'Ch12 slides, slides 4, 5, 11 and 12'});
  var bar=ch12_bar(f,'ch12-chg-sel','Design',ch12_CHG.map(function(c){return c.k}));
  var sum=ch12_logp(f);
  function draw(i){var c=ch12_CHG[i],s='';
    c.rows.forEach(function(r,j){var y=8+j*41,hot=r[1]!=='untouched';
      s+='<rect x="8" y="'+y+'" width="190" height="34" rx="3" class="dev"'+(hot?' style="stroke-width:3"':' style="opacity:.55"')+'/>'+ch12_t(103,y+22,r[0],'b','middle')+
        ch12_t(212,y+16,r[1],hot?'b':'s')+(r[2]?ch12_t(212,y+32,r[2],'s'):'')});
    f.svg.innerHTML='<title>Which classes change?</title>'+s;sum.innerHTML=c.sum}
  draw(0);bar.querySelector('select').onchange=function(){draw(+this.value)};
}

/* ---------- State vs Strategy: who switches? ---------- */
var ch12_VS=[
 {k:'Strategy (borders)',ctx:'ok : JButton',a:'LineBorder',b:'DashedBorder',rel:'border',call:'setBorder(dashed)',
  foot:['No arrow from a border to JComponent,','and none between borders.'],sum:'The <b>client</b> switches the strategy. Strategies are independent and need no back reference.'},
 {k:'State (Gumball)',ctx:'GumballMachine',a:'NoQuarterState',b:'HasQuarterState',rel:'state',call:'insertQuarter()',
  foot:['Back reference: the state calls setState()','and names its successor.'],sum:'The <b>current state</b> switches the context (red arrow). Each state holds the machine and knows the next state.'}];
function ch12_vs(){
  var host=document.getElementById('ch12-vs');if(!host)return;
  var f=FIGK.figure(host,{viewBox:'0 0 520 272',max:520,title:'Who switches the object?',
    desc:'Strategy: the client calls setBorder(dashed) on ok; ok holds DashedBorder; the borders have no arrows back. State: the client calls insertQuarter() on GumballMachine; NoQuarterState calls setState back on the machine and names HasQuarterState as its successor.',
    caption:'Same class diagram; the red arrow shows who makes the switch.',src:'Ch12 slides, slide 21; Ch11 slides, slide 23'});
  var bar=ch12_bar(f,'ch12-vs-sel','Show',ch12_VS.map(function(v){return v.k}));
  var sum=ch12_logp(f);
  function draw(i){var v=ch12_VS[i],st=i===1,s=ch12_ARROW;
    s+=ch12_box(10,20,110,50,'Client')+ch12_box(320,20,190,50,v.ctx)+ch12_box(70,170,180,50,v.a)+ch12_box(300,170,180,50,v.b);
    s+=ch12_line('M120 45 L 318 45',!st)+ch12_t(219,37,v.call,'s','middle');
    s+=ch12_line('M415 70 L 395 168')+ch12_t(412,125,v.rel,'s');
    if(st)s+=ch12_line('M170 168 C 190 110, 260 70, 318 62',1)+ch12_t(120,118,'setState(hasQuarterState)','s')+ch12_line('M250 195 L 298 195',0,1);
    s+=ch12_t(260,246,v.foot[0],'s','middle')+ch12_t(260,264,v.foot[1],'s','middle');
    f.svg.innerHTML='<title>Who switches the object?</title>'+s;sum.innerHTML=v.sum}
  draw(0);bar.querySelector('select').onchange=function(){draw(+this.value)};
}

/* one select that shows one block at a time (copied from ch11_switch) */
function ch12_switch(id,items,label){var host=document.getElementById(id);if(!host||!items)return;
  host.innerHTML='<div class="ch12-choice"><div class="ch12-names"><label for="'+id+'-sel">'+label+'</label><select id="'+id+'-sel">'+
    items.map(function(c,i){return '<option value="'+i+'">'+c.k+'</option>'}).join('')+'</select></div><div data-code></div><p class="ch12-sum" aria-live="polite"></p></div>';
  var code=host.querySelector('[data-code]'),sum=host.querySelector('.ch12-sum');
  function draw(i){code.innerHTML=items[i].show;sum.innerHTML=items[i].why}
  draw(0);host.querySelector('select').onchange=function(){draw(+this.value)}}

Object.assign(AFTER,{
  ch12_journey:function(){ch12_journey()},
  ch12_explode:function(){ch12_explode()},
  ch12_uml:function(){ch12_umlFig('ch12-uml',0,true)},
  ch12_weapon:function(){ch12_umlFig('ch12-weapon',2,false)},
  ch12_gof:function(){ch12_gof()},
  ch12_live:function(){ch12_live()},
  ch12_seq:function(s){ch12_seq(s)},
  ch12_change:function(){ch12_change()},
  ch12_vs:function(){ch12_vs()},
  ch12_border:function(s){ch12_switch('ch12-border',s.classes,'Show')},
  ch12_code:function(s){ch12_switch('ch12-code',s.classes,'Show')},
  ch12_pay:function(s){ch12_switch('ch12-pay',s.classes,'Show')},
  ch12_mix:function(s){ch12_switch('ch12-mix',s.classes,'Pair')}
});
