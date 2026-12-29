/* SWE 316 Chapter 4: Open-Closed, coupling and cohesion. Models and hooks.
   Every figure opens complete on the professor's example (bookstore discounts, routineX, Emailer, the module networks). */
var ch4_MOTION=!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);

if(!document.getElementById('ch4-css')){var ch4_st=document.createElement('style');ch4_st.id='ch4-css';ch4_st.textContent=[
'.ch4-bar{display:flex;align-items:center;gap:10px;justify-content:center;margin:4px 0 10px;flex-wrap:wrap}',
'.ch4-bar label{font-size:15px}',
'.ch4-bar select{min-height:44px;font-size:15px;max-width:100%}',
'.ch4-sw pre.code{margin:0}',
'.ch4-note{font-size:15px;margin:10px 0 0;line-height:1.5}',
'.ch4-log{font-size:15px;margin:8px 0 0;min-height:3em;line-height:1.5}',
'.ch4-ans{font-size:15px;line-height:1.5;margin:10px 0 0}',
'.ch4-ans p{margin:6px 0}'
].join('');document.head.appendChild(ch4_st)}

function ch4_t(x,y,s,cls,anchor,extra){return '<text x="'+x+'" y="'+y+'"'+(cls?' class="'+cls+'"':'')+(anchor?' text-anchor="'+anchor+'"':'')+(extra||'')+'>'+s+'</text>'}
var ch4_DEFS='<defs><marker id="ch4-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--fk-ink)"/></marker>'+
 '<marker id="ch4-aha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--fk-hit)"/></marker>'+
 '<marker id="ch4-tri" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="12" markerHeight="12" orient="auto"><path d="M1 1L11 6L1 11z" fill="var(--fk-paper)" stroke="var(--fk-ink)"/></marker></defs>';
var ch4_UDEFS='<defs><marker id="ch4-u-open" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto"><path d="M1 1L9 5L1 9" class="mk-open"/></marker>'+
 '<marker id="ch4-u-tri" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="13" markerHeight="13" orient="auto"><path d="M1 1L11 6L1 11z" class="mk-hollow"/></marker></defs>';
function ch4_fig(id,o){var host=document.getElementById(id);if(!host)return null;
  var f=FIGK.figure(host,{viewBox:o.vb,html:o.html,max:o.max||540,title:o.title,desc:o.desc,caption:o.caption,src:o.src});
  if(f.svg){f.head=f.svg.innerHTML;if(o.uml)f.svg.classList.add('uml');f.svg.innerHTML+=(o.uml?ch4_UDEFS:ch4_DEFS)+(o.svg||'')}return f}
function ch4_bar(f,id,items){var bar=document.createElement('div');bar.className='ch4-bar';
  bar.innerHTML=items.map(function(it,k){return '<label for="'+id+'-'+k+'">'+it.label+'</label><select id="'+id+'-'+k+'">'+it.opts.map(function(o,i){return '<option value="'+i+'"'+(i===(it.sel||0)?' selected':'')+'>'+o+'</option>'}).join('')+'</select>'}).join('');
  var first=f.svg||f.fig.firstChild;f.fig.insertBefore(bar,first);return [].slice.call(bar.querySelectorAll('select'))}
function ch4_log(f){var p=document.createElement('p');p.className='ch4-log';p.setAttribute('aria-live','polite');f.fig.insertBefore(p,f.cap);return p}
function ch4_esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function ch4_code(lines,hl){return '<pre class="code">'+lines.map(function(l,i){l=ch4_esc(l);return (hl&&hl.indexOf(i)>=0)?'<span class="hl">'+l+'</span>':l+'\n'}).join('')+'</pre>'}

/* ---------- one-select code switcher (toggle a variant of the same code) ---------- */
function ch4_switch(id,o){var host=document.getElementById(id);if(!host)return;
  var f=FIGK.figure(host,{html:'<div class="ch4-sw"></div><p class="ch4-note" aria-live="polite"></p>',max:o.max||560,caption:o.caption,src:o.src,title:o.title});
  var box=f.fig.querySelector('.ch4-sw'),note=f.fig.querySelector('.ch4-note');
  var sel=ch4_bar(f,id+'-sel',[{label:o.label||'Version',opts:o.vars.map(function(v){return v.k})}])[0];
  f.fig.insertBefore(sel.parentNode,box);
  function draw(i){var v=o.vars[i];box.innerHTML=ch4_code(v.code,v.hl);note.innerHTML=v.note||''}
  sel.onchange=function(){draw(+this.value)};draw(0);
  if(o.orig)ch4_orig(f,o.orig);return f}

/* ---------- journey: the chapter as one flow ---------- */
function ch4_journeySvg(){var rows=[
  ['1. Cookbooks 30% off','CookbookDiscount + DiscountManager: it works',''],
  ['2. Biographies 50% off','DiscountManager must be edited: breaks Open-Closed','hit'],
  ['3. Add the BookDiscount interface','a new discount is one new class, no edits','ok'],
  ['4. Why step 2 hurt: coupling','the manager depended on each discount class',''],
  ['5. Inside each class: cohesion','keep related things together, others out','']],s='';
  rows.forEach(function(r,i){var y=6+i*68,st=r[2]==='hit'?' style="stroke:var(--fk-hit);stroke-width:2.5"':r[2]==='ok'?' style="stroke:var(--fk-ok);stroke-width:2.5"':'';
    s+='<rect x="10" y="'+y+'" width="500" height="52" rx="6" class="dev"'+st+'/>'+ch4_t(24,y+22,r[0],'b')+ch4_t(24,y+43,r[1],'s');
    if(i<rows.length-1)s+='<path d="M260 '+(y+52)+'L260 '+(y+66)+'" class="ink" marker-end="url(#ch4-ah)"/>'});
  return s}

/* ---------- OCP model: before/after design x change request ---------- */
var ch4_DISC=[['Cookbook','Discount','Cookbook'],['Biography','Discount','Biography'],['xDiscount','','X'],['yDiscount','','Y']];
function ch4_ocpSvg(after,k){var n=k+2,news=k===0?[1]:k===1?[2]:[2,3],s='',W=125,G=16,tot=n*W+(n-1)*G,x0=(560-tot)/2,ry=246;
  var mh=after?58:30+n*20+8,mx=110,mw=340,edited=!after;
  s+='<rect x="'+mx+'" y="8" width="'+mw+'" height="'+mh+'" rx="3" class="dev"'+(edited?' style="stroke:var(--fk-hit);stroke-width:2.5"':'')+'/>'+ch4_t(280,30,'DiscountManager','b','middle')+'<path d="M'+mx+' 38H'+(mx+mw)+'" class="hair"/>';
  if(after)s+=ch4_t(122,57,'processBookDiscount(BookDiscount)','s mono');
  else for(var i=0;i<n;i++)s+=ch4_t(122,57+i*20,'process'+ch4_DISC[i][2]+'Discount()','s mono',null,news.indexOf(i)>=0?' style="fill:var(--fk-hit);font-weight:700"':'');
  s+=ch4_t(mx+mw+8,30,edited?'edited':'untouched','s',null,edited?' style="fill:var(--fk-hit);font-weight:700"':'');
  var cx=function(i){return x0+i*(W+G)+W/2};
  if(after){s+='<rect x="190" y="132" width="180" height="50" rx="3" class="dev"/>'+ch4_t(280,151,'&#171;interface&#187;','s','middle')+ch4_t(280,172,'BookDiscount','b','middle');
    s+='<path d="M280 '+(8+mh)+'L280 130" class="ink" marker-end="url(#ch4-ah)"/>';
    s+='<path d="M'+cx(0)+' 216H'+cx(n-1)+'" class="ink" stroke-dasharray="5 4"/><path d="M280 216L280 184" class="ink" stroke-dasharray="5 4" marker-end="url(#ch4-tri)"/>';
    for(i=0;i<n;i++)s+='<path d="M'+cx(i)+' '+ry+'L'+cx(i)+' 216" class="ink" stroke-dasharray="5 4"/>'}
  else for(i=0;i<n;i++)s+='<path d="M'+(200+i*(160/Math.max(1,n-1)))+' '+(8+mh)+'L'+cx(i)+' '+(ry-2)+'" class="ink" marker-end="url(#ch4-ah)"/>';
  for(i=0;i<n;i++){var nw=news.indexOf(i)>=0,x=x0+i*(W+G),d=ch4_DISC[i];
    s+='<rect x="'+x+'" y="'+ry+'" width="'+W+'" height="54" rx="3" class="dev"'+(nw?' style="stroke:var(--fk-ok);stroke-width:2.5;stroke-dasharray:6 3"':'')+'/>';
    s+=d[1]?ch4_t(x+W/2,ry+22,d[0],'s','middle')+ch4_t(x+W/2,ry+42,d[1],'s','middle'):ch4_t(x+W/2,ry+32,d[0],'s','middle');
    if(nw)s+=ch4_t(x+W/2,ry+72,'new','s','middle',' style="fill:var(--fk-ok);font-weight:700"')}
  return s}
function ch4_ocpLog(after,k){var n=k===2?2:1;
  return after?'<b>'+n+' new class'+(n>1?'es':'')+', 0 edited.</b> DiscountManager only knows BookDiscount, so it is never opened again: closed for modification, open for extension.':
   '<b>'+n+' new class'+(n>1?'es':'')+', 1 edited (DiscountManager, '+n+' new method'+(n>1?'s':'')+').</b> A tested class changes, so the whole app is retested and redeployed.'}

/* ---------- coupling network: change one module, see the ripple ---------- */
var ch4_NODES={A:[70,40],B:[260,112],C:[450,40],D:[70,206],E:[260,214],F:[450,206]};
var ch4_NETS=[
 {k:'Tangled network',e:['A>B','B>C','C>A','A>E','E>B','D>A','D>B','F>B','F>C','E>F','C>E','B>D']},
 {k:'Loose network',e:['B>A','B>C','E>B','E>F','D>E']}];
function ch4_netSvg(ni,ch){var net=ch4_NETS[ni],dep=[],s='',L='ABCDEF';
  net.e.forEach(function(e){if(e[2]===ch&&dep.indexOf(e[0])<0)dep.push(e[0])});
  net.e.forEach(function(e){var a=ch4_NODES[e[0]],b=ch4_NODES[e[2]],hot=e[2]===ch,dx=b[0]-a[0],dy=b[1]-a[1],len=Math.sqrt(dx*dx+dy*dy),ux=dx/len,uy=dy/len;
    var tx=Math.abs(ux)*34>Math.abs(uy)*20?34/Math.abs(ux||1e-9):20/Math.abs(uy||1e-9);tx=Math.min(tx,len/2-4);
    var ox=-uy*5,oy=ux*5;
    s+='<path d="M'+(a[0]+ux*tx+ox).toFixed(1)+' '+(a[1]+uy*tx+oy).toFixed(1)+'L'+(b[0]-ux*(tx+2)+ox).toFixed(1)+' '+(b[1]-uy*(tx+2)+oy).toFixed(1)+'" class="ink"'+(hot?' style="stroke:var(--fk-hit);stroke-width:2.2"':'')+' marker-end="url(#ch4-'+(hot?'aha':'ah')+')"/>'});
  L.split('').forEach(function(n){var p=ch4_NODES[n],isC=n===ch,isD=dep.indexOf(n)>=0;
    s+='<rect x="'+(p[0]-34)+'" y="'+(p[1]-20)+'" width="68" height="40" rx="4" class="dev"'+(isC?' style="stroke:var(--fk-hit);stroke-width:3;fill:var(--fk-hit-fill)"':isD?' style="stroke:var(--fk-b);stroke-width:2.5;fill:var(--fk-b-fill)"':'')+'/>'+ch4_t(p[0],p[1]+6,n,'b','middle')});
  return {svg:s,dep:dep}}

/* ---------- cohesion: one ReportService vs focused classes ---------- */
function ch4_cls(x,y,w,name,ops,st){var h=34+ops.length*22+6,s='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3" class="dev"'+(st||'')+'/>'+ch4_t(x+w/2,y+23,name,'b','middle')+'<path d="M'+x+' '+(y+32)+'H'+(x+w)+'" class="hair"/>';
  ops.forEach(function(o,i){s+=ch4_t(x+10,y+52+i*22,o[0],'s mono')+(o[1]?ch4_t(x+w-10,y+52+i*22,o[1],'s','end',' style="fill:var(--fk-'+o[2]+');font-weight:700"'):'')});return s}
function ch4_cohSvg(split){
  if(!split)return ch4_cls(40,20,460,'ReportService',[['process(Report, boolean)','report','a'],['calculateTax(double)','tax','b'],['sendEmail(String, String)','e-mail','ok'],['resizeImage(Image, int, int)','image','hit']],' style="stroke:var(--fk-hit);stroke-width:2.5"')+
    ch4_t(270,180,'four jobs that share nothing: coincidental cohesion','s','middle');
  return ch4_cls(10,10,255,'ReportService',[['print(Report)'],['save(Report)']])+ch4_cls(275,10,255,'TaxCalculator',[['calculateTax(double)']])+
    ch4_cls(10,130,255,'EmailService',[['sendEmail(String, String)']])+ch4_cls(275,130,255,'ImageService',[['resizeImage(Image, int, int)']])+
    ch4_t(270,232,'one job per class: functional cohesion','s','middle')}

/* ---------- coupling ladder ---------- */
function ch4_ladderSvg(){var r=[['Content','changes another module\'s internal data','always avoid'],['Common','shares global variables','severely restrict'],['Control','a flag decides what the callee does','use polymorphism'],['Stamp','an application class as a parameter type','pass simpler data or an interface'],['Data','only simple data as arguments','keep the argument list short']],s='';
  s+='<path d="M22 282L22 14" class="ink" marker-end="url(#ch4-ah)"/>'+ch4_t(16,150,'tighter, worse','s','middle',' transform="rotate(-90 16 150)"');
  r.forEach(function(x,i){var y=6+i*58,c=i===0?' style="stroke:var(--fk-hit);stroke-width:2.5"':i===4?' style="stroke:var(--fk-ok);stroke-width:2.5"':'';
    s+='<rect x="44" y="'+y+'" width="490" height="50" rx="5" class="dev"'+c+'/>'+ch4_t(56,y+21,x[0],'b')+ch4_t(150,y+21,x[1],'s')+ch4_t(150,y+42,'Fix: '+x[2],'s',null,' style="font-style:italic"')});
  return s}

/* ---------- UML of the fix (lecture slides 20 and 21) ---------- */
function ch4_umlSvg(){var s='';
  s+='<rect x="10" y="8" width="330" height="58" class="cls"/><text x="175" y="29" class="cn">DiscountManager</text><line x1="10" y1="38" x2="340" y2="38" class="cmp"/><text x="20" y="57">processBookDiscount(BookDiscount)</text>';
  s+='<rect x="140" y="110" width="260" height="72" class="cls"/><text x="270" y="127" class="st">&#171;interface&#187;</text><text x="270" y="146" class="cn abs">BookDiscount</text><line x1="140" y1="154" x2="400" y2="154" class="cmp"/><text x="150" y="173">getBookDiscount(): String</text>';
  s+='<path d="M175 66L230 108" class="u-ln u-dash" marker-end="url(#ch4-u-open)"/><text x="214" y="86" class="u-lbl">uses</text>';
  [[6,'CookbookDiscount'],[274,'BiographyDiscount']].forEach(function(c){var x=c[0];s+='<rect x="'+x+'" y="232" width="260" height="58" class="cls"/><text x="'+(x+130)+'" y="253" class="cn">'+c[1]+'</text><line x1="'+x+'" y1="262" x2="'+(x+260)+'" y2="262" class="cmp"/><text x="'+(x+10)+'" y="281">getBookDiscount(): String</text>';
    s+='<path d="M'+(x+130)+' 232L'+(x+130)+' 208" class="u-ln u-dash"/>'});
  s+='<path d="M136 208H404" class="u-ln u-dash"/><path d="M270 208L270 184" class="u-ln u-dash" marker-end="url(#ch4-u-tri)"/>';
  return s}

Object.assign(AFTER,{
 ch4_journey:function(){ch4_fig('ch4-journey',{vb:'0 0 520 334',max:520,title:'The chapter as one flow',desc:'Five steps: cookbook discount works; biography discount forces an edit to DiscountManager (breaks Open-Closed); the BookDiscount interface makes a new discount one new class; coupling explains why the edit was needed; cohesion looks inside each class.',caption:'Red: the step that breaks Open-Closed. Green: the fix.',svg:ch4_journeySvg()})},
 ch4_uml:function(){var f=ch4_fig('ch4-uml',{uml:1,vb:'0 0 540 296',max:540,title:'BookDiscount class diagram',desc:'DiscountManager with processBookDiscount(BookDiscount) uses the interface BookDiscount with getBookDiscount(): String. CookbookDiscount and BiographyDiscount implement BookDiscount (dashed lines with hollow triangle).',caption:'DiscountManager knows only the interface. Each discount implements getBookDiscount().',src:'Lecture 4, slides 20 and 21',svg:ch4_umlSvg()});ch4_orig(f,'uml')},
 ch4_ocp:function(){var f=ch4_fig('ch4-ocp',{vb:'0 0 560 322',max:560,title:'Count the edits',desc:'Before the interface, DiscountManager has one method per discount and is edited for each new discount. After, DiscountManager uses BookDiscount and each discount implements it; new discounts are new classes only.',caption:'Green dashed: a new class. Red: an existing class that had to be edited.',src:'Lecture 4, slides 17 and 22'});
  var sels=ch4_bar(f,'ch4-ocp-sel',[{label:'Design',opts:['After: BookDiscount interface','Before: one method per discount']},{label:'Change request',opts:['Add BiographyDiscount','Add xDiscount','Add xDiscount and yDiscount'],sel:2}]),log=ch4_log(f);
  function draw(){var a=+sels[0].value===0,k=+sels[1].value;f.svg.innerHTML=f.head+ch4_DEFS+ch4_ocpSvg(a,k);log.innerHTML=ch4_ocpLog(a,k)}
  sels[0].onchange=draw;sels[1].onchange=draw;draw();ch4_orig(f,'tree')},
 ch4_area:function(){ch4_switch('ch4-area',{label:'Design',caption:'Before: a branch per shape type. After: an interface, one class per shape.',src:'Practice final, question 3',vars:[
  {k:'Before: if/else on s.type',code:['class Shape {','    String type;','    double radius, width, height;','}','class AreaCalculator {','    public double area(Shape s) {','        if (s.type.equals("circle"))','            return Math.PI * s.radius * s.radius;','        else if (s.type.equals("rectangle"))','            return s.width * s.height;','        return 0;','    }','}'],hl:[6,8],
   note:'To support a Triangle we must <b>modify</b> AreaCalculator (another else-if) and Shape (base and height fields). Tested code changes for every new shape.'},
  {k:'After: interface Shape',code:['interface Shape {','    double area();','}','class Circle implements Shape {','    private double radius;','    public Circle(double radius) { this.radius = radius; }','    public double area() { return Math.PI * radius * radius; }','}','class Rectangle implements Shape {','    private double width, height;','    public double area() { return width * height; }','}','class Triangle implements Shape {   // the extension: new class only','    private double base, height;','    public double area() { return 0.5 * base * height; }','}','class AreaCalculator {','    public double area(Shape s) { return s.area(); }','}'],hl:[12],
   note:'Triangle is one <b>new</b> class. AreaCalculator, Circle and Rectangle are not touched. (Constructors of Rectangle and Triangle are left out to keep it short.)'}]})},
 ch4_net:function(){var f=ch4_fig('ch4-net',{vb:'0 0 520 240',max:520,title:'Module network',desc:'Six modules A to F. In the tangled network many arrows connect them; in the loose network only five. The changed module is red; modules that depend on it are highlighted.',caption:'An arrow points from a module to the module it depends on. Red: the module you change. Amber: modules that depend on it and must be checked or changed.',src:'Lecture 6, slide 10'});
  var sels=ch4_bar(f,'ch4-net-sel',[{label:'Network',opts:ch4_NETS.map(function(n){return n.k})},{label:'Change module',opts:['A','B','C','D','E','F'],sel:1}]),log=ch4_log(f);
  function draw(){var ni=+sels[0].value,ch='ABCDEF'[+sels[1].value],r=ch4_netSvg(ni,ch);f.svg.innerHTML=f.head+ch4_DEFS+r.svg;
    log.innerHTML='<b>Change '+ch+':</b> '+(r.dep.length?r.dep.length+' other module'+(r.dep.length>1?'s depend':' depends')+' on it ('+r.dep.sort().join(', ')+') and may have to change too.':'no other module depends on it, so the change stays inside '+ch+'.')}
  sels[0].onchange=draw;sels[1].onchange=draw;draw();ch4_orig(f,'net')},
 ch4_ladder:function(){ch4_fig('ch4-ladder',{vb:'0 0 540 296',max:540,title:'Coupling ladder',desc:'From tightest to loosest: content (always avoid), common (severely restrict), control (use polymorphism), stamp (pass simpler data or an interface), data (keep the argument list short).',caption:'Top: tightest and worst. Bottom: loosest. Each rung with the fix the lecture gives.',src:'Lecture 6, slides 10 and 11',svg:ch4_ladderSvg()})},
 ch4_bank:function(){ch4_switch('ch4-bank',{label:'Version',caption:'Content coupling through a public field, and the encapsulated fix.',src:'Lecture 6, slide 13 (public instance variable); the BankAccount class from the course\'s past exams',vars:[
  {k:'Content coupling: public balance',code:['public class BankAccount {','    public double balance;','    public void deposit(double amount) { balance += amount; }','    public void withdraw(double amount) { balance -= amount; }','}','public class Teller {','    void chargeFee(BankAccount account) {','        account.balance = account.balance - 5;  // reaches inside','    }','}'],hl:[1,7],
   note:'Teller modifies data that is internal to BankAccount. Any check that withdraw() might add is bypassed, and renaming or recomputing balance breaks Teller.'},
  {k:'Fix: encapsulation',code:['public class BankAccount {','    private double balance;','    public void deposit(double amount) { balance += amount; }','    public void withdraw(double amount) { balance -= amount; }','    public double getBalance() { return balance; }','}','public class Teller {','    void chargeFee(BankAccount account) {','        account.withdraw(5);   // asks; does not touch the data','    }','}'],hl:[1,8],
   note:'balance is private, so only BankAccount changes it. Teller uses the public method. BankAccount can now change how it stores the balance without breaking Teller.'}]})},
 ch4_db:function(){ch4_switch('ch4-db',{label:'Version',caption:'The Database example: calling internal steps is content coupling.',src:'Past exam P04',vars:[
  {k:'Content coupling: helpers called directly',code:['public class Database {','    public String executeQuery(String query) {','        connect();','        String result = runQuery(query);','        closeConnection();','        return result;','    }','    public void connect() { /* ... */ }','    public String runQuery(String query) { /* ... */ }','    public void closeConnection() { /* ... */ }','}','public class DataConsumer {','    public void getData(String query) {','        Database db = new Database();','        db.connect();','        String result = db.runQuery(query);','        db.closeConnection();','        System.out.println("Data is ready");','    }','}'],hl:[14,15,16],
   note:'DataConsumer repeats Database\'s internal steps in its own code. It now depends on how Database works inside.'},
  {k:'Fix: helpers private, one service',code:['public class Database {','    public String executeQuery(String query) {','        connect();','        String result = runQuery(query);','        closeConnection();','        return result;','    }','    private void connect() { /* ... */ }','    private String runQuery(String query) { /* ... */ }','    private void closeConnection() { /* ... */ }','}','public class DataConsumer {','    public void getData(String query) {','        Database db = new Database();','        String result = db.executeQuery(query);','        System.out.println("Data is ready");','    }','}'],hl:[7,8,9,14],
   note:'The steps are hidden (encapsulation). DataConsumer uses only the public service, so Database may pool connections or merge steps without breaking it.'}]})},
 ch4_control:function(){ch4_switch('ch4-control',{label:'Version',caption:'routineX and two ways to remove the flag.',src:'Lecture 6, slide 14',orig:'control',vars:[
  {k:'Control coupling: a command string',code:['public void routineX(String command) {','    if (command.equals("drawCircle")) {','        drawCircle();','    } else {','        drawRectangle();','    }','}','// a caller','routineX("drawCircle");'],hl:[1,8],
   note:'The caller passes a command that decides what routineX does, so it must know routineX\'s inside. A triangle means editing routineX and its callers.'},
  {k:'Fix 1: polymorphism',code:['interface Shape { void draw(); }','class Circle implements Shape {','    public void draw() { /* draw a circle */ }','}','class Rectangle implements Shape {','    public void draw() { /* draw a rectangle */ }','}','// a caller','Shape shape = new Circle();','shape.draw();          // no flag travels'],hl:[0,9],
   note:'Each shape knows how to draw itself. A Triangle is one new class (Open-Closed), and no command string is passed.'},
  {k:'Fix 2: separate methods',code:['// the caller calls the method it needs','drawCircle();','drawRectangle();'],hl:[1,2],
   note:'With only two fixed cases, splitting is enough: the caller calls drawCircle() or drawRectangle() directly, and no flag controls the callee.'}]})},
 ch4_stamp:function(){ch4_switch('ch4-stamp',{label:'Version',caption:'Emailer and two simpler arguments.',src:'Lecture 6, slides 11 and 15',orig:'stamp',vars:[
  {k:'Stamp coupling: Employee parameter',code:['public class Emailer {','    public void sendEmail(Employee e, String text) {','        ...','    }','}'],hl:[1],
   note:'Emailer only needs a name and an e-mail address, yet depends on the whole Employee class. It cannot e-mail a customer, and changes to Employee can ripple into it.'},
  {k:'Fix 1: simple data items',code:['public class Emailer {','    public void sendEmail(String name, String email,','                          String text) {','        ...','    }','}'],hl:[1,2],
   note:'Only simple data passes: data coupling, the loosest kind. Anyone with a name and an address can be e-mailed.'},
  {k:'Fix 2: a small interface',code:['public interface Addressee {','    String getName();','    String getEmail();','}','public class Employee implements Addressee { ... }','public class Emailer {','    public void sendEmail(Addressee to, String text) {','        ...','    }','}'],hl:[0,6],
   note:'Emailer depends on a tiny interface, not on Employee. Customer can implement Addressee too. (Addressee is our name for it.)'}]})},
 ch4_coh:function(){var f=ch4_fig('ch4-coh',{vb:'0 0 540 244',max:540,title:'ReportService cohesion',desc:'Before: one ReportService class with process, calculateTax, sendEmail and resizeImage, four unrelated jobs. After: ReportService (print, save), TaxCalculator, EmailService and ImageService, one job each.',caption:'Coincidental cohesion before; functional cohesion after the split.',src:'Practice final, question 4'});
  var sel=ch4_bar(f,'ch4-coh-sel',[{label:'Design',opts:['Before: one ReportService','After: split by job']}])[0];
  function draw(){f.svg.innerHTML=f.head+ch4_DEFS+ch4_cohSvg(+sel.value===1)}sel.onchange=draw;draw()}
});
