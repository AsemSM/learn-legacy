/* SWE 316 Chapter 9: Composite. Models and hooks (docs/BRIEF-NEW-CHAPTER.md sections 5.4 and 5.5).
   Every figure opens complete on the professor's example; step players open on their first step with the whole figure
   above them. No calculator ops: this chapter has nothing to compute. */
var ch9_MOTION=!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);

if(!document.getElementById('ch9-css')){var ch9_st=document.createElement('style');ch9_st.id='ch9-css';ch9_st.textContent=[
'.ch9-trace{display:grid;grid-template-columns:11em 1fr;gap:0 12px;padding:3px 0;border-bottom:1px dashed var(--fk-hair,#ccc);font-size:15px}',
'.ch9-trace code{white-space:normal;word-break:break-word}',
'.ch9-out{font-family:var(--f-mono,monospace);font-weight:700}',
'.ch9-names{display:flex;align-items:center;gap:10px;justify-content:center;margin:4px 0 0;flex-wrap:wrap}',
'.ch9-names select{min-height:44px;font-size:15px}',
'.ch9-choice .ch9-sum{font-size:15px;margin:8px 0 0}',
'.ch9-choice pre.code{margin:10px 0 0}',
'.ch9-res{font-size:15px;margin:10px 0 0}',
'.ch9-res .ch9-bad{color:var(--fk-hit,#c0391f);font-weight:700}',
'.ch9-res .ch9-ok{color:var(--fk-ok,#2b7149);font-weight:700}',
'@media (max-width:520px){.ch9-trace{grid-template-columns:8em 1fr;font-size:14px}}'
].join('');document.head.appendChild(ch9_st)}

/* small SVG helpers (same kit classes as ch8) */
function ch9_fig(id,o){var host=document.getElementById(id);if(!host)return null;
  var f=FIGK.figure(host,{viewBox:o.vb,max:o.max||520,title:o.title,desc:o.desc,caption:o.caption,src:o.src});
  f.svg.innerHTML+=o.svg;if(o.orig)ch9_orig(f,o.orig);return f}
function ch9_box(x,y,w,h,extra){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="4" class="dev"'+(extra||'')+'/>'}
function ch9_pill(x,y,w,h,extra){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(h/2)+'" class="dev"'+(extra||'')+'/>'}
function ch9_t(x,y,s,cls,anchor){return '<text x="'+x+'" y="'+y+'"'+(cls?' class="'+cls+'"':'')+(anchor?' text-anchor="'+anchor+'"':'')+'>'+s+'</text>'}
var ch9_ARROW='<defs><marker id="ch9-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--fk-ink)"/></marker>'+
  '<marker id="ch9-tri" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="13" markerHeight="13" orient="auto"><path d="M1 1L11 6L1 11z" fill="var(--fk-paper)" stroke="var(--fk-ink)" stroke-width="1.2"/></marker>'+
  '<marker id="ch9-dia" viewBox="0 0 16 10" refX="1" refY="5" markerWidth="14" markerHeight="9" orient="auto"><path d="M1 5L8 1L15 5L8 9z" fill="var(--fk-paper)" stroke="var(--fk-ink)" stroke-width="1.3"/></marker></defs>';
function ch9_line(d,dash){return '<path d="'+d+'" class="ink" marker-end="url(#ch9-ah)"'+(dash?' stroke-dasharray="5 4"':'')+'/>'}
function ch9_steps(id,s){var h=document.getElementById(id);if(h&&s&&s.steps)stepPlayer(h,s.steps);return h}

/* journey: one print() call on the SWE316 folder walks the whole tree (exam P10 values) */
function ch9_journey(){
  var thick=' style="stroke-width:2.2"';
  var s=ch9_ARROW+
   ch9_box(4,20,80,34)+ch9_t(44,42,'Client','b','middle')+
   ch9_line('M84 37 L 128 37')+ch9_t(88,30,'print()','s')+
   ch9_box(130,20,140,34,thick)+ch9_t(200,42,'SWE316','b','middle')+
   ch9_line('M200 54 L 200 98')+ch9_t(206,82,'print()','s')+
   ch9_box(130,100,140,34,thick)+ch9_t(200,122,'Homeworks','b','middle')+
   ch9_line('M170 134 C 150 160, 110 165, 100 188')+ch9_line('M230 134 C 250 160, 270 165, 280 188')+
   ch9_t(76,166,'print()','s')+ch9_t(262,166,'print()','s')+
   ch9_pill(40,190,120,34)+ch9_t(100,212,'HW1.doc','mono','middle')+
   ch9_pill(220,190,120,34)+ch9_t(280,212,'HW2.doc','mono','middle')+
   ch9_t(200,252,'square box = Folder (composite), round box = File (leaf)','s','middle')+
   '<line x1="352" y1="14" x2="352" y2="236" class="hair"/>'+
   ch9_t(366,34,'Output','b')+
   ch9_t(366,66,'[SWE316]','mono')+ch9_t(366,94,'[Homeworks]','mono')+ch9_t(366,122,'HW1.doc','mono')+ch9_t(366,150,'HW2.doc','mono');
  ch9_fig('ch9-journey',{vb:'0 0 480 262',title:'One print() call on the SWE316 folder prints the whole tree',
    desc:'The client calls print() once on the SWE316 folder. SWE316 prints its name in brackets and calls print() on Homeworks; Homeworks prints its name and calls print() on HW1.doc and HW2.doc, which print their names. Output: [SWE316], [Homeworks], HW1.doc, HW2.doc.',
    caption:'The client makes <b>one</b> call. Each folder prints itself, then passes the same call to its children. Each file just prints its name.',
    src:'Old exam question P10 (EDocument, File, Folder), in swe316-past-questions.md',svg:s})}

/* motivation: Window.update() under the three choices of slides 4 to 10 */
var ch9_CHOICES=[
 {k:'Choice 1',code:['public class Window {','    Button[] buttons;','    Menu[] menus;','    TextArea[] textAreas;','    WidgetContainer[] containers;','    public void update() {','        if (buttons != null)','            for (int k = 0; k &lt; buttons.length; k++)','                buttons[k].draw();','        if (menus != null)','            for (int k = 0; k &lt; menus.length; k++)','                menus[k].refresh();','        // Other widgets handled similarly.','        if (containers != null)','            for (int k = 0; k &lt; containers.length; k++ )','                containers[k].updateWidgets();','    }','}'],hl:[1,2,3,4],
  sum:'Window knows <b>every widget class</b> and each one has its own method name: <code>draw()</code>, <code>refresh()</code>, <code>updateWidgets()</code>. A new widget kind (say a Slider) means a new array and a new loop <b>inside Window</b>. That breaks the Open-Closed principle (think about it).'},
 {k:'Choice 2',code:['public class Window {','    Widget[] widgets;','    WidgetContainer[] containers;','    public void update() {','        if (widgets != null)','            for (int k = 0; k &lt; widgets.length; k++)','                widgets[k].update();','        if (containers != null)','            for (int k = 0; k &lt; containers.length; k++ )','                containers[k].updateWidgets();','    }','}'],hl:[1,2],
  sum:'A common superclass <code>Widget</code> merges all simple widgets into one array with one method, <code>update()</code>. Better, but Window is <b>still distinguishing between widgets and widget containers</b>: two arrays, two loops, two method names.'},
 {k:'Choice 3',code:['public class Window {','    Component[] components;','    public void update() {','        if (components != null)','            for (int k = 0; k &lt; components.length; k++)','                components[k].update();','    }','}'],hl:[1,5],
  sum:'Widgets <b>and</b> containers both extend <code>Component</code>, so Window holds one array and makes one call. A container passes <code>update()</code> on to its own children. A new widget kind is one new subclass; Window does not change.'}];
function ch9_choices(){
  var host=document.getElementById('ch9-choices');if(!host)return;
  host.innerHTML='<div class="ch9-choice"><div class="ch9-names"><label for="ch9-ch-sel">Show</label><select id="ch9-ch-sel">'+
    ch9_CHOICES.map(function(c,i){return '<option value="'+i+'">'+c.k+'</option>'}).join('')+'</select></div><div data-code></div><p class="ch9-sum" aria-live="polite"></p></div>';
  var code=host.querySelector('[data-code]'),sum=host.querySelector('.ch9-sum');
  function draw(i){var c=ch9_CHOICES[i];
    code.innerHTML='<pre class="code">'+c.code.map(function(l,j){return c.hl.indexOf(j)>=0?'<span class="hl">'+l+'</span>':l+'\n'}).join('')+'</pre>';
    sum.innerHTML=c.sum}
  draw(0);host.querySelector('select').onchange=function(){draw(+this.value)};
}

/* structure: the GoF class diagram; one select maps the names onto the slide code, the activity and the exam */
var ch9_NAMES=[
 {k:'GoF diagram',comp:'Component',leaf:'Leaf',cpt:'Composite',field:'children',cops:['Operation()','Add(Component)','Remove(Component)','GetChild(int)'],lops:['Operation()'],kops:['Operation()','Add(Component)','Remove(Component)','GetChild(int)']},
 {k:'Java code',comp:'Component',leaf:'Leaf',cpt:'Composite',field:'children : List',cops:['add(Component)','remove(Component)','display(int)'],lops:['add(Component)','remove(Component)','display(int)'],kops:['add(Component)','remove(Component)','display(int)']},
 {k:'File system code',comp:'FileSystemComponent',leaf:'File',cpt:'Folder',field:'children : List',cops:['getName()','add(child)','remove(child)','display()'],lops:['display()'],kops:['add(child)','remove(child)','display()']},
 {k:'EDocument example',comp:'EDocument',leaf:'File',cpt:'Folder',field:'docs : List',cops:['print()'],lops:['print()'],kops:['add(d)','remove(d)','print()']}];
function ch9_umlSvg(n){
  var s=ch9_ARROW;
  s+=ch9_box(4,20,76,34)+ch9_t(42,42,'Client','b','middle')+ch9_line('M80 37 L 118 37');
  var ch=34+n.cops.length*21+10;
  s+='<rect x="120" y="10" width="250" height="'+ch+'" class="dev"/><line x1="120" y1="40" x2="370" y2="40" class="ink"/>'+
     ch9_t(245,31,'<tspan font-style="italic">'+n.comp+'</tspan>','b','middle');
  n.cops.forEach(function(o,i){s+=ch9_t(130,60+i*21,o,'mono')});
  var by=10+ch;
  var ly=186,lh=36+n.lops.length*21+6,kh=36+26+n.kops.length*21+6;
  s+='<rect x="10" y="'+ly+'" width="170" height="'+lh+'" class="dev"/><line x1="10" y1="'+(ly+30)+'" x2="180" y2="'+(ly+30)+'" class="ink"/>'+ch9_t(95,ly+21,n.leaf,'b','middle');
  n.lops.forEach(function(o,i){s+=ch9_t(20,ly+50+i*21,o,'mono')});
  s+='<rect x="214" y="'+ly+'" width="226" height="'+kh+'" class="dev"/><line x1="214" y1="'+(ly+30)+'" x2="440" y2="'+(ly+30)+'" class="ink"/><line x1="214" y1="'+(ly+58)+'" x2="440" y2="'+(ly+58)+'" class="ink"/>'+
     ch9_t(327,ly+21,n.cpt,'b','middle')+ch9_t(224,ly+50,n.field,'mono');
  n.kops.forEach(function(o,i){s+=ch9_t(224,ly+78+i*21,o,'mono')});
  /* generalisation: both subclasses up to Component */
  s+='<path d="M95 '+ly+' V '+(by+22)+' H 327 V '+ly+'" class="ink" fill="none"/>'+
     '<path d="M245 '+(by+22)+' V '+by+'" class="ink" marker-end="url(#ch9-tri)"/>';
  /* aggregation: Composite holds many Components */
  s+='<path d="M440 '+(ly+20)+' H 468 V 26 H 372" class="ink" fill="none" marker-start="url(#ch9-dia)" marker-end="url(#ch9-ah)"/>'+
     ch9_t(452,ly+44,'*','b','middle')+ch9_t(462,(ly+26)/2+10,'children','s','end');
  /* slide 12 note on Composite's operation: forall g in children, g.Operation() */
  var ny=ly+kh+26,op=n.kops[0]||'Operation()';
  if(n.note!==false)s+='<path d="M327 '+(ly+kh)+' V '+ny+'" class="ink" stroke-dasharray="4 3" fill="none"/>'+
     '<path d="M232 '+ny+' H 444 L 456 '+(ny+12)+' V '+(ny+50)+' H 232 Z" class="dev"/><path d="M444 '+ny+' V '+(ny+12)+' H 456" class="ink" fill="none"/>'+
     ch9_t(244,ny+21,'forall g in children','mono')+ch9_t(244,ny+41,'g.'+op+';','mono');
  return s}
function ch9_uml(){
  var host=document.getElementById('ch9-uml');if(!host)return;
  var f=FIGK.figure(host,{viewBox:'0 0 480 440',title:'Composite class diagram',max:520,
    desc:'Client uses the abstract Component, which declares Operation, Add, Remove and GetChild. Leaf and Composite both inherit from Component. Composite holds many children of type Component (aggregation, many). A select renames the classes to the example, the file system activity, or the EDocument example.',
    caption:'Leaf and Composite <b>are</b> Components (the triangle). Composite also <b>has</b> many Components (the diamond, children). Its Operation() does: for all g in children, g.Operation().',
    src:'Ch9 slides, slide 12 (Structure); slides 21 to 24 code; file system example; past exam P10'});
  var sel=document.createElement('div');sel.className='ch9-names';
  sel.innerHTML='<label for="ch9-uml-sel">Names from</label><select id="ch9-uml-sel">'+ch9_NAMES.map(function(n,i){return '<option value="'+i+'">'+n.k+'</option>'}).join('')+'</select>';
  f.fig.insertBefore(sel,f.cap);ch9_orig(f,'uml');
  function draw(i){f.svg.innerHTML='<title>Composite class diagram</title>'+ch9_umlSvg(ch9_NAMES[i])}
  draw(0);sel.querySelector('select').onchange=function(){draw(+this.value)};
}

/* slide 13: objects at run time form a tree of non-leaf (NL) and leaf (L) nodes */
function ch9_objtree(){
  var P={r:[240,30],a:[130,105],c:[290,105],d:[400,105],a1:[80,180],a2:[180,180],a21:[180,250],c1:[290,180]};
  var E=[['r','a'],['r','c'],['r','d'],['a','a1'],['a','a2'],['a2','a21'],['c','c1']];
  var NL={r:1,a:1,a2:1,c:1},s='';
  E.forEach(function(e){s+='<line x1="'+P[e[0]][0]+'" y1="'+P[e[0]][1]+'" x2="'+P[e[1]][0]+'" y2="'+P[e[1]][1]+'" class="ink"/>'});
  Object.keys(P).forEach(function(k){var p=P[k],nl=NL[k];
    s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="17" class="dev"'+(nl?' style="stroke-width:2.2"':'')+'/>'+ch9_t(p[0],p[1]+6,nl?'NL':'L','b','middle')});
  s+=ch9_t(240,300,'NL = non-leaf (composite), L = leaf','s','middle');
  ch9_fig('ch9-objtree',{orig:'objtree',vb:'0 0 480 312',title:'The objects form a tree',
    desc:'The tree: the root NL has three children: an NL, an NL and an L. The first NL has an L and an NL child, and that NL has one L. The second NL has one L.',
    caption:'At run time the objects form a <b>tree</b>. Non-leaf nodes (composites) have children; leaf nodes have none. A non-leaf child can itself have children, to any depth.',
    src:'Ch9 slides, slide 13 (Structure, continued)',svg:s})}

/* slide 16: collaborations as a sequence diagram */
function ch9_seq(){
  var X=[50,180,320,450],L=[[':Client',''],['nonLeaf1',':NonLeafNode'],['nonLeaf1ChildX',':NonLeafNode'],[':LeafNode','']];
  var s=ch9_ARROW;
  L.forEach(function(l,i){var x=X[i];s+=ch9_box(x-62,6,124,l[1]?46:30)+ch9_t(x,25,l[0],'s','middle')+(l[1]?ch9_t(x,43,l[1],'s','middle'):'')+
    '<line x1="'+x+'" y1="'+(l[1]?52:36)+'" x2="'+x+'" y2="262" class="hair" stroke-dasharray="4 4"/>'});
  /* slide 16 stacks the childX and LeafNode boxes: several objects of that kind */
  s=[2,3].map(function(i){var x=X[i],h=L[i][1]?46:30;return ch9_box(x-54,14,124,h)+ch9_box(x-58,10,124,h)}).join('')+s;
  L.forEach(function(l,i){if(i<2)return;var x=X[i];s+=ch9_box(x-62,6,124,l[1]?46:30)+ch9_t(x,25,l[0],'s','middle')+(l[1]?ch9_t(x,43,l[1],'s','middle'):'')});
  s+='<rect x="45" y="70" width="10" height="180" class="dev"/><rect x="175" y="86" width="10" height="150" class="dev"/>'+
     '<rect x="315" y="110" width="10" height="100" class="dev"/><rect x="445" y="140" width="10" height="56" class="dev"/>';
  s+=ch9_line('M55 88 L 174 88')+ch9_t(115,82,'doIt()','mono','middle')+
     ch9_line('M185 112 L 314 112')+ch9_line('M185 122 L 314 122')+ch9_line('M185 132 L 314 132')+ch9_t(250,106,'doIt()','mono','middle')+
     ch9_line('M325 142 L 444 142')+ch9_t(385,136,'doIt()','mono','middle')+
     ch9_line('M325 152 L 444 152')+ch9_line('M325 162 L 444 162')+
     ch9_t(250,244,'composites forward; the leaf handles it','s','middle');
  ch9_fig('ch9-seq',{orig:'seq',vb:'-16 0 544 270',title:'A request travels down the tree',
    desc:'Sequence diagram: Client calls doIt() on nonLeaf1, a non-leaf node. nonLeaf1 calls doIt() on its child nonLeaf1ChildX, also non-leaf, which calls doIt() on each of its LeafNode children. The leaves handle the request directly.',
    caption:'The client calls <code>doIt()</code> once, on the top node. Each <b>composite</b> forwards the call to each of its children (one arrow per child); each <b>leaf</b> handles it directly. The stacked boxes mean several children of that kind.',
    src:'Ch9 slides, slide 16 (Collaborations)',svg:s})}

/* slides 21 to 24: the tree built by Main, then root.display(1) walked node by node */
var ch9_TN={root:[240,22,'root',1],a:[56,88,'Leaf A'],b:[160,88,'Leaf B'],x:[290,88,'Composite X',1],c:[424,88,'Leaf C'],xa:[236,154,'Leaf XA'],xb:[350,154,'Leaf XB']};
var ch9_TORDER=['root','a','b','x','xa','xb','c'];
function ch9_display(s){
  var E=[['root','a'],['root','b'],['root','x'],['root','c'],['x','xa'],['x','xb']],g='';
  E.forEach(function(e){var p=ch9_TN[e[0]],q=ch9_TN[e[1]];g+='<line x1="'+p[0]+'" y1="'+(p[1]+16)+'" x2="'+q[0]+'" y2="'+(q[1]-16)+'" class="ink"/>'});
  ch9_TORDER.forEach(function(k){var n=ch9_TN[k],w=n[2].length*9.5+22;
    g+=(n[3]?ch9_box(n[0]-w/2,n[1]-16,w,32,' data-n="'+k+'" style="stroke-width:2.2"'):ch9_pill(n[0]-w/2,n[1]-16,w,32,' data-n="'+k+'"'))+ch9_t(n[0],n[1]+6,n[2],'mono','middle')});
  var f=ch9_fig('ch9-tree',{vb:'0 0 480 176',max:400,title:'The tree that Main builds',
    desc:'root has four children: Leaf A, Leaf B, Composite X and Leaf C. Composite X has two children: Leaf XA and Leaf XB. Leaf D was added to root and then removed, so it is not in the tree.',
    caption:'Square = Composite, round = Leaf. Leaf D was added, then removed. The highlighted node is running <code>display</code> in the current step.',
    src:'Ch9 slides, slide 24 (sample code, Main)',svg:g});
  var h=ch9_steps('ch9-display',s);if(!f||!h)return;
  function hl(){var pips=h.querySelectorAll('.pips i'),k=0;[].forEach.call(pips,function(p,j){if(p.className==='c')k=j});
    [].forEach.call(f.svg.querySelectorAll('[data-n]'),function(r){var G=[['root'],['a','b'],['x'],['xa','xb'],['c']],n=r.getAttribute('data-n'),gi=-1;G.forEach(function(g,j){if(g.indexOf(n)>=0)gi=j});var on=gi===k,done=gi<k;
      r.style.fill=on?'rgba(240,184,60,.45)':(done?'rgba(45,101,147,.14)':'')})}
  hl();h.addEventListener('click',function(){setTimeout(hl,0)});
}

/* slides 17 to 20: where to declare add and remove; one select, the diagram and the client line react */
var ch9_WHERE=[
 {k:'In Component (Option 1: transparent)',comp:['Operation()','Add(Component)','Remove(Component)'],leaf:['Operation()','Add(Component)','Remove(Component)'],
  res:'<span class="ch9-ok">Compiles.</span> Every Component has <code>Add</code>, so the client treats all nodes the same way (<b>transparent</b>). But at run time a Leaf has no children, so its <code>Add</code> is meaningless: it <span class="ch9-bad">throws UnsupportedOperationException</span>, or prints "Cannot add to a leaf". Not <b>safe</b>.'},
 {k:'In Composite (Option 2: safe)',comp:['Operation()'],leaf:['Operation()'],
  res:'<span class="ch9-bad">Compile-time error:</span> Component has no <code>Add</code>. Adding to a leaf is caught at compile time, so this is <b>safe</b>. The cost: Component and Composite now have <b>different interfaces</b>, so a client that wants to add must know it holds a Composite (not <b>transparent</b>).'}];
function ch9_where(){
  var host=document.getElementById('ch9-where');if(!host)return;
  var f=FIGK.figure(host,{viewBox:'0 0 480 330',title:'Where add and remove are declared',max:520,
    desc:'Component, Leaf and Composite. In the transparent option Component and Leaf also declare Add and Remove; in the safe option only Composite declares them. Below, the client line c.add(x) on a Component that is really a Leaf either compiles and fails at run time, or fails to compile.',
    caption:'Client code under the figure: <code>Component c = new Leaf("Leaf A"); c.add(new Leaf("Z"));</code>',
    src:'Ch9 slides, slides 17 to 20 (Declaring child-management operations)'});
  var sel=document.createElement('div');sel.className='ch9-names';
  sel.innerHTML='<label for="ch9-where-sel">Declare Add and Remove</label><select id="ch9-where-sel">'+ch9_WHERE.map(function(w,i){return '<option value="'+i+'">'+w.k+'</option>'}).join('')+'</select>';
  f.fig.insertBefore(sel,f.cap);ch9_orig(f,'where');
  var res=document.createElement('p');res.className='ch9-res';res.setAttribute('aria-live','polite');f.fig.appendChild(res);
  function draw(i){var w=ch9_WHERE[i];
    f.svg.innerHTML='<title>Where add and remove are declared</title>'+ch9_umlSvg({note:false,comp:'Component',leaf:'Leaf',cpt:'Composite',field:'widgets : List',cops:w.comp,lops:w.leaf,kops:['Operation()','Add(Component)','Remove(Component)']});
    res.innerHTML=w.res}
  draw(0);sel.querySelector('select').onchange=function(){draw(+this.value)};
}

/* one select that shows one block at a time (class by class), so long code never stacks */
function ch9_switch(id,items,label){var host=document.getElementById(id);if(!host||!items)return;
  host.innerHTML='<div class="ch9-choice"><div class="ch9-names"><label for="'+id+'-sel">'+label+'</label><select id="'+id+'-sel">'+
    items.map(function(c,i){return '<option value="'+i+'">'+c.k+'</option>'}).join('')+'</select></div><div data-code></div><p class="ch9-sum" aria-live="polite"></p></div>';
  var code=host.querySelector('[data-code]'),sum=host.querySelector('.ch9-sum');
  function draw(i){code.innerHTML=items[i].show;sum.innerHTML=items[i].why}
  draw(0);host.querySelector('select').onchange=function(){draw(+this.value)}}

Object.assign(AFTER,{
  ch9_journey:function(){ch9_journey()},
  ch9_choices:function(){ch9_choices()},
  ch9_uml:function(){ch9_uml()},
  ch9_objtree:function(){ch9_objtree()},
  ch9_seq:function(){ch9_seq()},
  ch9_display:function(s){ch9_display(s)},
  ch9_where:function(){ch9_where()},
  ch9_code:function(s){ch9_switch('ch9-code',s.classes,'Show class')},
  ch9_activity:function(s){ch9_steps('ch9-activity',s)}
});
