/* SWE 316 Chapter 9: Composite Pattern. Slides and LESSON (docs/BRIEF-NEW-CHAPTER.md sections 5.2 and 5.3).
   Source: Lecture-09 - Composite Design Pattern.pptx (25 slides), class activity "Improper Use of the Composite
   Design Pattern" (FileSystemComponent, File, Folder, FSC_App). Slide ids are stable; never rename them. */
var LESSON={name:'Composite Pattern',
  sections:['Overview','The problem','Structure','Call path','Where add() lives','Right and wrong','Consequences','Review'],
  keyPoints:[
   'Intent: <mark>compose objects into tree structures to represent part-whole hierarchies. Composite lets clients treat individual objects and compositions of objects uniformly.</mark>',
   'Three roles: <b>Component</b> (the common interface), <b>Leaf</b> (no children), <b>Composite</b> (stores child Components and forwards requests to them).',
   'Composite <b>is a</b> Component and <b>has</b> many Components: the list must be of the Component type, never of Leaf or File.',
   'The key method loops over the children and calls the same operation on each: <code>for (c : children) c.operation();</code> No <code>instanceof</code>, no casts.',
   'Add and remove in Component = <b>transparent</b> but not safe (a leaf throws UnsupportedOperationException at run time). In Composite = <b>safe</b> (caught at compile time) but Component and Composite have different interfaces.',
   'Consequences: primitive and composite objects in one hierarchy, a simple client, and new kinds of components are easy to add (Open-Closed).'],
  reading:'Lecture 09 slides (Composite Design Pattern), File system class activity; Head First Design Patterns, Chapter 9'};

function ch9_code(lines,hl){return '<pre class="code">'+lines.map(function(l,i){return (hl&&hl.indexOf(i)>=0)?'<span class="hl">'+l+'</span>':l+'\n'}).join('')+'</pre>'}
function ch9_tr(a,b){return '<div class="ch9-trace"><span>'+a+'</span><span>'+b+'</span></div>'}
function ch9_here(t){return ''}
var ch9_SLIDES='Ch9 slides (Lecture-09 - Composite Design Pattern.pptx)';
/* code from past exam items, kept line-numbered as on the paper */
var ch9_P18=ch9_code(['/* 01 */ interface FileSystemComponent {','/* 02 */     void showDetails();','/* 03 */ }','/* 04 */ class Folder implements FileSystemComponent {','/* 05 */     private List&lt;FileSystemComponent&gt; children = new ArrayList&lt;&gt;();','/* 06 */     private String name;','/* 07 */     public Folder(String name) { this.name = name; }','/* 08 */     public void add(FileSystemComponent c) { children.add(c); }','/* 09 */     public void remove(FileSystemComponent c) { children.remove(c); }','/* 10 */     public void showDetails() {','/* 11 */         System.out.println("Folder: " + name);','/* 12 */         for (int i = 0; i &lt; children.size(); ++i) {','/* 13 */             FileSystemComponent obj = children.get(i);','/* 14 */             if (obj.getClass().getName().equals("Folder")) {','/* 15 */                 ((Folder) obj).showDetails();','/* 16 */             } else {','/* 17 */                 ((File) obj).showDetails();','/* 18 */             }','/* 19 */         }','/* 20 */     }','/* 21 */ }']);
var ch9_PQ6='<p>A company models its staff as a tree. Every employee has a name and a salary. A Manager also has a team, which can contain developers and other managers. The cost of a manager is his own salary plus the cost of everyone in his team. The company uses the composite design pattern, as shown in the class diagram.</p><p><svg class=\'uml\' viewBox=\'0 0 500 338\' role=\'img\' aria-label=\'Class diagram: interface Employee with getSalary and print; Developer and Manager implement it; Manager holds its team, a list of Employees (aggregation)\' style=\'display:block;width:100%;max-width:500px;height:auto;margin:8px 0\'><title>Class diagram: interface Employee with getSalary and print; Developer and Manager implement it; Manager holds its team, a list of Employees (aggregation)</title><rect class=\'cls\' x=\'194\' y=\'8\' width=\'113\' height=\'86\'/><text class=\'st\' x=\'250.5\' y=\'24\'>&lt;&lt;interface&gt;&gt;</text><text class=\'cn abs\' x=\'250.5\' y=\'41\'>Employee</text><line class=\'u-ln\' x1=\'194\' y1=\'50\' x2=\'307\' y2=\'50\'/><text class=\'u-mono\' x=\'202\' y=\'66\'>getSalary()</text><text class=\'u-mono\' x=\'202\' y=\'84\'>print()</text><rect class=\'cls\' x=\'38\' y=\'158\' width=\'103\' height=\'116\'/><text class=\'cn\' x=\'89.5\' y=\'177\'>Developer</text><line class=\'u-ln\' x1=\'38\' y1=\'186\' x2=\'141\' y2=\'186\'/><text class=\'u-mono\' x=\'46\' y=\'202\'>name</text><text class=\'u-mono\' x=\'46\' y=\'220\'>salary</text><line class=\'u-ln\' x1=\'38\' y1=\'230\' x2=\'141\' y2=\'230\'/><text class=\'u-mono\' x=\'46\' y=\'246\'>getSalary()</text><text class=\'u-mono\' x=\'46\' y=\'264\'>print()</text><rect class=\'cls\' x=\'259\' y=\'158\' width=\'182\' height=\'170\'/><text class=\'cn\' x=\'350\' y=\'177\'>Manager</text><line class=\'u-ln\' x1=\'259\' y1=\'186\' x2=\'441\' y2=\'186\'/><text class=\'u-mono\' x=\'267\' y=\'202\'>name</text><text class=\'u-mono\' x=\'267\' y=\'220\'>salary</text><text class=\'u-mono\' x=\'267\' y=\'238\'>team : List&lt;Employee&gt;</text><line class=\'u-ln\' x1=\'259\' y1=\'248\' x2=\'441\' y2=\'248\'/><text class=\'u-mono\' x=\'267\' y=\'264\'>add(Employee)</text><text class=\'u-mono\' x=\'267\' y=\'282\'>remove(Employee)</text><text class=\'u-mono\' x=\'267\' y=\'300\'>getSalary()</text><text class=\'u-mono\' x=\'267\' y=\'318\'>print()</text><path class=\'u-ln u-dash\' d=\'M89.5 158 V120 H250.5\'/><path class=\'u-ln u-dash\' d=\'M350 158 V120 H250.5\'/><path class=\'u-ln u-dash\' d=\'M250.5 120 V94\'/><path class=\'mk-hollow\' d=\'M256.0 105.0 L250.5 94.0 L245.0 105.0Z\'/><path class=\'u-ln\' d=\'M441 172 H451 V22 H307\'/><path class=\'mk-open\' d=\'M316.0 17.5 L307.0 22.0 L316.0 26.5\'/><path class=\'mk-hollow\' d=\'M441.0 172.0 L448.0 167.0 L455.0 172.0 L448.0 177.0Z\'/><text class=\'u-lbl\' x=\'313\' y=\'18\' text-anchor=\'start\'>*</text></svg></p>';
var ch9_ACT='Course example: improper use of the Composite pattern (file system)';

S.push(
/* ===================== 0 Start ===================== */
{id:'start',s:0,t:'SWE 316 · Chapter 9',h:'Composite: treat one object and a group the same way',hero:true,
 idea:'<p><b>How can a client treat one object and a whole tree of them the same way?</b></p><p><b>The problem.</b> A Window must <code>update()</code> every widget it holds. Written naively, update() is full of type checks: <code>if (it is a Button) ... else if (it is a Panel) loop over its children</code>. Every new kind of widget means editing it.</p><p><b>The finished design.</b> One <b>Component</b> interface (here EDocument). A <b>Leaf</b> (File) does the work itself. A <b>Composite</b> (Folder) holds Components and forwards the call to each. The next slide shows it working.</p><p><b>How it is used.</b> The client calls <code>print()</code> once on the top folder and never asks what kind of item it is.</p><p><b>After this chapter you can</b> state the Composite intent, draw Component, Leaf and Composite, write and trace the recursive display, say where add and remove should live (transparent or safe).</p>'},

{id:'journey',s:0,t:'The whole pattern as one story',h:'The SWE316 folder prints itself',
 idea:'<p>Your course folder <b>SWE316</b> holds a folder <b>Homeworks</b>, which holds two files, <b>HW1.doc</b> and <b>HW2.doc</b>. The client wants everything printed. It does not loop, and it does not ask "is this a file or a folder?". It just calls <code>print()</code> on SWE316.</p>'+
  '<p>That works because File and Folder share one parent type, the <b>Component</b> (the common interface every item has, here <code>EDocument</code>). A File is a <b>Leaf</b> (an item with no children): it prints its name. A Folder is a <b>Composite</b> (an item that holds children): it prints its own name, then calls <code>print()</code> on each child, without caring what kind each child is.</p>',
 b:'<div id="ch9-journey"></div>',after:'ch9_journey',
 key:'The client calls print() once on the top folder. Each folder prints itself and passes the call to its children; each file prints its name.'},

/* ===================== 1 The problem ===================== */
{id:'widgets-problem',s:1,t:'The problem',h:'A window full of widgets must update()',
 idea:'<p>Window.update() has to ask every child what kind of thing it is before it can draw it, and each new kind of child means more asking. The way out is to let the Window treat all children through one interface.</p>'+ch9_here('the problem, before the pattern.')+
  '<p>Think about the relation between pairs: <b>shapes and pictures, widgets and windows, files and directories, language grammar rules</b>. In each pair, the second is made of the first, and can also contain more of itself.</p>'+
  '<p>Take widgets and windows. A GUI system has <b>window</b> objects which can contain various GUI components (<b>widgets</b>), e.g. buttons, menus, text areas. A window can also contain <b>widget container</b> objects which can hold other widgets. We have to implement a method <code>update</code> that refreshes the window and its contents.</p>',
 key:'Windows contain widgets and widget containers, and containers contain more widgets; update() must refresh all of them.'},

{id:'three-choices',s:1,t:'The problem',h:'Three ways to write Window.update()',
 idea:'<p>Three designs are tried. Switch between them and watch how much the Window has to know.</p>',
 b:'<div id="ch9-choices"></div>',after:'ch9_choices',
 ex:'<p>Choice 1: Window knows four classes and three method names. Choice 2: two kinds (Widget, WidgetContainer). Choice 3: one kind, <code>Component</code>. The answer to "What do you suggest?" is the Composite pattern.</p>',
 key:'Choice 1 hard-codes each widget class (breaks Open-Closed); Choice 2 still separates widgets from containers; Choice 3 (Composite) gives one Component array and one update() call.'},

{id:'check-choice1',s:1,t:'Check · The problem',h:'Which principle does Choice 1 break?',
 q:'In Choice 1, <code>Window.update()</code> has one array and one loop for each widget class (buttons, menus, text areas, containers). A new widget, Slider, is added to the GUI library. Which principle does this design violate? Choose the correct answer.',
 why:'Every new widget class means a new array and a new loop inside <code>Window.update()</code>, so tested code must be modified: Window is not closed for modification.',
 o:["Single Responsibility Principle", "Liskov Substitution Principle", "Dependency Inversion Principle", "Open-Closed Principle"],a:3,whyNot:{"0": "The problem is modifying existing code for a new class, not several jobs.", "1": "Subtyping is not the problem.", "2": "The issue is modification, not high-level dependence."},
 hint:'What has to change when a new class appears?',src:'Generated: principle behind Choice 1, '+ch9_SLIDES+', slides 4 and 5'},

/* ===================== 2 Intent and structure ===================== */
{id:'intent',s:2,t:'Structure',h:'The intent, word for word',
 idea:'<p>Choice 3 worked, and it deserves a name. It is Composite: a part-whole tree handled uniformly.</p>'+ch9_here('Choice 3 has a name; now its definition.')+
  '<div class="def"><b>Composite intent.</b> <mark>Compose objects into tree structures to represent part-whole hierarchies. Composite lets clients treat individual objects and compositions of objects uniformly.</mark></div>'+
  '<p><b>Applicability.</b> Use the Composite pattern when</p><ul><li>you want to represent <b>part-whole hierarchies</b> of objects;</li><li>you want clients to be able to <b>ignore the difference</b> between compositions of objects and individual objects. Clients will treat all objects in the composite structure <b>uniformly</b>.</li></ul>',
 ex:'<p>A family tree (a person has children, who have children) and a folder of folders are part-whole hierarchies. That is why an old exam answers "Family Tree application" with Composite.</p>',
 key:'Composite: compose objects into tree structures to represent part-whole hierarchies, and let clients treat individual objects and compositions uniformly.'},

{id:'check-intent',s:2,t:'Check · Intent',h:'True or false',
 q:'[Composite] Compose objects into tree structures to represent part-whole hierarchies. Composite lets clients treat individual objects and compositions of objects differently.',
 o:['True','False'],
 a:1,why:'One word is swapped. The intent ends with <b>uniformly</b>: clients ignore the difference between a single object and a composition.',
 whyNot:{0:'The first sentence is exact, which is what makes the trap work. Read the last word: "differently" has replaced "uniformly".'},
 hint:'Read the last word of the intent.',src:'Generated: one-word swap in the intent, '+ch9_SLIDES+', slide 11'},

{id:'structure',s:2,t:'Structure',h:'Is a Component, has Components',
 idea:'<p>The structure has three classes. <b>Component</b> (abstract, italic name) declares the operations. <b>Leaf</b> and <b>Composite</b> both inherit from it. Composite also holds a list of <b>children</b> of type Component. That second link, from Composite back up to Component, is what lets a folder hold folders.</p>',
 b:'<div id="ch9-uml"></div>',after:'ch9_uml',
 ex:'<p>Change the names: in the file system code later in this chapter, Component is <code>FileSystemComponent</code>, Leaf is <code>File</code>, Composite is <code>Folder</code>. In the electronic-documents example, Component is <code>EDocument</code> and the list is <code>docs</code>. The roles never change.</p>',
 key:'Leaf and Composite inherit from Component; Composite also aggregates many Components (children), so its list is of the Component type.'},

{id:'object-tree',s:2,t:'Structure',h:'At run time: a tree of objects',
 idea:'<p>The class diagram has three boxes, but the objects it allows form a tree of any depth. They are labelled <b>NL</b> (non-leaf, a composite) and <b>L</b> (leaf).</p>',
 b:'<div id="ch9-objtree"></div>',after:'ch9_objtree',
 key:'Objects form a tree: non-leaf nodes are composites with children, leaf nodes have none, and a non-leaf child can have children of its own.'},

{id:'participants',s:2,t:'Structure',h:'What each participant does',
 idea:'<table class="plain"><tr><th>Participant</th><th>Duties</th></tr>'+
  '<tr><td><b>Component</b></td><td>declares the interface for objects in the composition; implements default behavior for the interface common to all classes, as appropriate; declares an interface for accessing and managing its child components; (optional) defines an interface for accessing a component\'s parent in the recursive structure, and implements it if that\'s appropriate.</td></tr>'+
  '<tr><td><b>Leaf</b></td><td>represents leaf objects in the composition. <b>A leaf has no children.</b> Defines behavior for primitive objects in the composition.</td></tr>'+
  '<tr><td><b>Composite</b></td><td>defines behavior for components having children; <b>stores child components</b>; implements child-related operations in the Component interface.</td></tr></table>',
 key:'Component declares the shared interface (and child management); Leaf has no children and does the real work; Composite stores children and implements the child operations.'},

{id:'check-past-p02d',s:2,t:'Check · Structure',h:"The Folder diagram",
 q:"Consider the diagram below. Which statement is true?<svg class='uml' viewBox='0 0 470 212' role='img' aria-label='Class diagram: abstract EDocument with name and print(); File and Folder inherit from EDocument; Folder holds docs, a list of EDocument (aggregation, many)' style='display:block;width:100%;max-width:470px;height:auto;margin:8px 0'><title>Class diagram: abstract EDocument with name and print(); File and Folder inherit from EDocument; Folder holds docs, a list of EDocument (aggregation, many)</title><rect class='cls' x='150' y='8' width='99' height='80'/><text class='cn abs' x='199.5' y='27'>EDocument</text><line class='u-ln' x1='150' y1='36' x2='249' y2='36'/><text class='u-mono' x='158' y='52'>name</text><line class='u-ln' x1='150' y1='62' x2='249' y2='62'/><text class='u-mono' x='158' y='78'>print()</text><rect class='cls' x='52' y='148' width='56' height='28'/><text class='cn' x='80' y='167'>File</text><rect class='cls' x='205' y='148' width='190' height='54'/><text class='cn' x='300' y='167'>Folder</text><line class='u-ln' x1='205' y1='176' x2='395' y2='176'/><text class='u-mono' x='213' y='192'>docs : List&lt;EDocument&gt;</text><path class='u-ln' d='M80 148 V110 H199.5'/><path class='u-ln' d='M300 148 V110 H199.5'/><path class='u-ln' d='M199.5 110 V88'/><path class='mk-hollow' d='M205.0 99.0 L199.5 88.0 L194.0 99.0Z'/><path class='u-ln' d='M395 162 H409 V22 H249'/><path class='mk-open' d='M258.0 17.5 L249.0 22.0 L258.0 26.5'/><path class='mk-hollow' d='M395.0 162.0 L402.0 157.0 L409.0 162.0 L402.0 167.0Z'/><text class='u-lbl' x='255' y='18' text-anchor='start'>*</text></svg>",
 o:["File can be considered a subclass of Folder", "Folder can contain only a list of Files", "Folder can contain a list of Files or other Folders", "None of the above"],
 a:2,why:"Its children are EDocuments, and both File and Folder are EDocuments. That is the Composite structure.",
 whyNot:{"0": "Both are subclasses of EDocument; neither is a subclass of the other.", "1": "The list is of EDocument, so it can hold Folders too.", "3": "The third choice is true."},
 hint:"What type is the list?",src:"Past exam: P02 (d), Midterm Term 241"},
{id:'check-practice-6a',s:2,t:'Check · Roles',h:'Developer and Manager',
 q:ch9_PQ6+'a. In this design, Developer plays the role of ______________ and Manager plays the role of ______________. Choose the correct answer.',
 why:'Developer has no team, so it is the Leaf. Manager stores a list of Employees, so it is the Composite. Employee is the Component.',
 o:["Developer is the Composite and Manager is the Leaf.", "Developer is the Component and Manager is the Leaf.", "Developer is the Leaf and Manager is the Composite.", "Both are Leaves."],a:2,whyNot:{"0": "Developer has no team.", "1": "Employee is the Component.", "3": "Manager has a team."},
 hint:'Who stores the list?',src:'Practice exam: Q6 (a), practice final'},

/* ===================== 3 How a call travels ===================== */
{id:'collaborations',s:3,t:'Call path',h:'Leaves handle, composites forward',
 idea:'<p>What happens when a client calls a group? The group cannot do the work alone, so Composite loops over its children and calls the same operation() on each.</p>'+ch9_here('you know the three roles; now watch one call move through them.')+
  '<p><b>Collaborations</b>. Clients use the Component class interface to interact with objects in the composite structure. If the recipient is a <b>Leaf</b>, then the request is handled directly. If the recipient is a <b>Composite</b>, then it usually forwards requests to its child components, possibly performing additional operations before and/or after forwarding.</p>',
 b:'<div id="ch9-seq"></div>',after:'ch9_seq',
 key:'A leaf handles a request directly; a composite forwards it to its children, possibly doing extra work before and/or after.'},


{id:'display-trace',s:3,t:'Call path',h:'Trace root.display(1)',
 idea:'<p>Main calls <code>root.display(1)</code>: print <code>depth</code> dashes and the name, then (composites only) <code>display(depth + 2)</code> on each child.</p>',
 b:'<div id="ch9-tree"></div><div id="ch9-display"></div>',after:'ch9_display',
 steps:[
  {show:ch9_tr('<code>root.display(1)</code>','<span class="ch9-out">-root</span>'),why:'root is a Composite: it prints itself first (1 dash), then calls display(3) on its 4 children, in the order they were added.'},
  {show:ch9_tr('<code>Leaf A</code>, <code>Leaf B</code> (3)','<span class="ch9-out">---Leaf A</span><br><span class="ch9-out">---Leaf B</span>'),why:'Leaves handle the request directly: 3 dashes, the name, done.'},
  {show:ch9_tr('<code>Composite X.display(3)</code>','<span class="ch9-out">---Composite X</span>'),why:'A Composite again: it prints itself, then calls display(5) on its 2 children. root never asked what kind it was.'},
  {show:ch9_tr('<code>Leaf XA</code>, <code>Leaf XB</code> (5)','<span class="ch9-out">-----Leaf XA</span><br><span class="ch9-out">-----Leaf XB</span>'),why:'One level deeper, so 5 dashes. Then Composite X is finished and control returns to root.'},
  {show:ch9_tr('<code>Leaf C.display(3)</code>','<span class="ch9-out">---Leaf C</span>'),why:'root\'s last child. Leaf D was removed, so it never prints. Same output as the Main run.'}],
 key:'root.display(1) prints -root, ---Leaf A, ---Leaf B, ---Composite X, -----Leaf XA, -----Leaf XB, ---Leaf C; Leaf D was removed so it never prints.'},

{id:'check-trace',s:3,t:'Check · Trace',h:'Which line is in the output?',
 q:'In the sample <code>Main</code>, root holds Leaf A, Leaf B, Composite X (with Leaf XA and Leaf XB) and Leaf C. <code>Leaf D</code> is added to root and then removed, and <code>root.display(1)</code> is called. Each level adds two dashes. Which line appears in the output?',
 o:['<code>---Leaf D</code>','<code>-Composite X</code>','<code>-----Leaf XB</code>','None of the above'],
 a:2,why:'Composite X is a child of root, so it prints at depth 3; its children print at depth 5: five dashes.',
 whyNot:{0:'Leaf D was removed before display ran, so it never prints.',1:'Only root prints with one dash; Composite X is one level down, at depth 3.',3:'The third choice is in the output.'},
 hint:'Count the levels: root 1, its children 3, their children 5.',src:'Generated: trace on the sample code, '+ch9_SLIDES+', slide 24'},

/* ===================== 4 Where add and remove live ===================== */
{id:'issue-where',s:4,t:'Where add() lives',h:'The question: where do add and remove go?',
 idea:'<p>One design decision is still open: where do add and remove live? Put them in Component and every class looks the same (transparent). Keep them only in Composite and mistakes are caught earlier (safe).</p>'+ch9_here('the structure works; now the one design decision it leaves open.')+
  '<p><b>Declaring child-management operations.</b> Where should we define the composite-specific operations (i.e., <code>add</code>, <code>remove</code>, etc.)? Two answers: in <b>Component</b>, or only in <b>Composite</b>.</p>'+
  '<p>Either way the Composite needs them, because it is the one that stores the children. The question is whether the <b>Component</b> (and so the Leaf) also has them.</p>',
 key:'Child-management operations (add, remove, getChild) can be declared in Component or only in Composite; that choice is transparent versus safe.'},

{id:'transparent-vs-safe',s:4,t:'Where add() lives',h:'Transparent or safe: pick one',
 idea:'<p>Switch the option and watch the diagram and the client line.</p>',
 b:'<div id="ch9-where"></div>',after:'ch9_where',
 ex:'<table class="plain"><tr><th></th><th>Option 1: in Component</th><th>Option 2: in Composite</th></tr>'+
  '<tr><td>Name</td><td><b>Transparent</b></td><td><b>Safe</b></td></tr>'+
  '<tr><td>Gain</td><td>Client can treat all components in the same way</td><td>Attempts to add or remove objects from leaves will be caught at compile-time</td></tr>'+
  '<tr><td>Cost</td><td>Meaningless operations: adding or removing objects from leaves</td><td>Component and composite have different interfaces</td></tr></table>',
 key:'In Component = transparent (uniform client, but adding to a leaf is meaningless); in Composite = safe (caught at compile time, but Component and Composite have different interfaces).'},

{id:'leaf-add',s:4,t:'Where add() lives',h:'What a leaf does with add()',
 idea:'<p>In the transparent option a Leaf inherits <code>add</code>. So, what should a Leaf do with it? Throw <code>UnsupportedOperationException</code>.</p>'+
  ch9_code(['public void add(Component c) {','    throw new UnsupportedOperationException(','        "add() is not supported on Leaf components");','}'],[1]),
  b:'<div class="bw"><p>A file system version puts this default in the Component itself, so File inherits it and only Folder overrides it:</p>'+
  ch9_code(['abstract class FileSystemComponent {','    public void add(FileSystemComponent child) {','        throw new UnsupportedOperationException(','            "This component cannot contain children");','    }','    ...','}'],[2])+'</div>',
 ex:'<p>The cost shows in its client program, <code>FSC_App</code>: before calling <code>item.add(new File("readme.txt"))</code> it still checks <code>if (item instanceof Folder)</code>, because on a File the call compiles but throws at run time. The example leaf prints "Cannot add to a leaf" instead of throwing.</p>',
 key:'Transparent leaves answer add/remove by throwing UnsupportedOperationException (or, in the example, printing "Cannot add to a leaf"); the error shows up at run time, not compile time.'},

{id:'check-safe',s:4,t:'Check · Transparent or safe',h:'True or false',
 q:'[Composite] If add() and remove() are declared in the Component class, attempts to add or remove objects from leaves will be caught at compile-time.',
 o:['True','False'],
 a:1,why:'That gain belongs to the other option. Declaring them only in Composite (safe) catches the mistake at compile time. Declaring them in Component (transparent) lets <code>leaf.add(x)</code> compile, and the leaf fails at run time.',
 whyNot:{0:'The option is swapped: add and remove in Component is the transparent option, not the safe one.'},
 hint:'In which option does a Leaf still have an add method?',src:'Generated: swapped option name, '+ch9_SLIDES+', slides 18 to 20'},

/* ===================== 5 The code, right and wrong ===================== */
{id:'sample-code',s:5,t:'Right and wrong',h:'The three classes in code',
 idea:'<p>Time to turn the design into code. Component declares the operations, Leaf implements them, and Composite holds a List of Component and forwards calls to it.</p>'+ch9_here('the design is decided; now the code the exam asks you to write.')+
  '<p>The sample is the transparent option: add and remove are declared in Component. Pick a class.</p>',
 b:'<div id="ch9-code"></div>',after:'ch9_code',
 classes:[
  {k:'Component',show:ch9_code(['abstract class Component {','    protected String name;','    public Component(String name) { this.name = name; }','    public abstract void add(Component c);','    public abstract void remove(Component c);','    public abstract void display(int depth);','}'],[3,4,5]),why:'<b>Component</b>: abstract, holds the name, declares every operation, including the child-management ones.'},
  {k:'Composite',show:ch9_code(['class Composite extends Component {','    private List&lt;Component&gt; children = new ArrayList&lt;&gt;();','    public Composite(String name) { super(name); }','    @Override public void add(Component component) { children.add(component); }','    @Override public void remove(Component component) { children.remove(component); }','    @Override public void display(int depth) {','        System.out.println("-".repeat(depth) + name);','        for (Component component : children) {','            component.display(depth + 2);','        }','    }','}'],[1,7,8]),why:'<b>Composite</b>: a list of <b>Component</b> (not Leaf), real add and remove, and display that prints itself, then calls display on every child. No type checks.'},
  {k:'Leaf',show:ch9_code(['class Leaf extends Component {','    public Leaf(String name) { super(name); }','    @Override public void add(Component c) { System.out.println("Cannot add to a leaf"); }','    @Override public void remove(Component c) { System.out.println("Cannot remove from a leaf"); }','    @Override public void display(int depth) {','        System.out.println("-".repeat(depth) + name);','    }','}'],[2,3,5]),why:'<b>Leaf</b>: no list. add and remove only complain; display prints its own line and stops.'},
  {k:'An operation that returns a value',show:ch9_code(['class Manager extends Employee {','    private List&lt;Employee&gt; subordinates = new ArrayList&lt;&gt;();','    double getSalary() {','        double t = salary;','        for (Employee e : subordinates) t += e.getSalary();','        return t;','    }','}'],[3,4,5]),why:'Not every operation prints. Here the composite starts with its <b>own</b> value, adds what <b>each child returns</b>, and returns the total. The call works the same for a plain Employee (leaf) and for a sub-Manager, which sums its own subordinates in turn.'}],
 key:'Component declares the operations; Composite keeps List<Component> and loops over it calling the same method; Leaf does its own work and refuses child operations.'},

{id:'check-past-p10',s:5,t:'Check · The code',h:'The Folder print()',
 q:'Files and folders are different types of electronic documents. A file has a name, size and extension. A folder has similar attributes plus a list of files or other folders. Clients must treat files and folders uniformly, so the Composite pattern is the best pattern here.<p><svg class=\'uml\' viewBox=\'0 0 470 238\' role=\'img\' aria-label=\'Class diagram: abstract EDocument with name and print(); File and Folder inherit from EDocument; Folder holds docs, a list of EDocument (aggregation, many)\' style=\'display:block;width:100%;max-width:470px;height:auto;margin:8px 0\'><title>Class diagram: abstract EDocument with name and print(); File and Folder inherit from EDocument; Folder holds docs, a list of EDocument (aggregation, many)</title><rect class=\'cls\' x=\'150\' y=\'8\' width=\'99\' height=\'80\'/><text class=\'cn abs\' x=\'199.5\' y=\'27\'>EDocument</text><line class=\'u-ln\' x1=\'150\' y1=\'36\' x2=\'249\' y2=\'36\'/><text class=\'u-mono\' x=\'158\' y=\'52\'>name</text><line class=\'u-ln\' x1=\'150\' y1=\'62\' x2=\'249\' y2=\'62\'/><text class=\'u-mono\' x=\'158\' y=\'78\'>print()</text><rect class=\'cls\' x=\'44\' y=\'148\' width=\'71\' height=\'54\'/><text class=\'cn\' x=\'79.5\' y=\'167\'>File</text><line class=\'u-ln\' x1=\'44\' y1=\'176\' x2=\'115\' y2=\'176\'/><text class=\'u-mono\' x=\'52\' y=\'192\'>print()</text><rect class=\'cls\' x=\'205\' y=\'148\' width=\'190\' height=\'80\'/><text class=\'cn\' x=\'300\' y=\'167\'>Folder</text><line class=\'u-ln\' x1=\'205\' y1=\'176\' x2=\'395\' y2=\'176\'/><text class=\'u-mono\' x=\'213\' y=\'192\'>docs : List&lt;EDocument&gt;</text><line class=\'u-ln\' x1=\'205\' y1=\'202\' x2=\'395\' y2=\'202\'/><text class=\'u-mono\' x=\'213\' y=\'218\'>print()</text><path class=\'u-ln\' d=\'M79.5 148 V110 H199.5\'/><path class=\'u-ln\' d=\'M300 148 V110 H199.5\'/><path class=\'u-ln\' d=\'M199.5 110 V88\'/><path class=\'mk-hollow\' d=\'M205.0 99.0 L199.5 88.0 L194.0 99.0Z\'/><path class=\'u-ln\' d=\'M395 162 H409 V22 H249\'/><path class=\'mk-open\' d=\'M258.0 17.5 L249.0 22.0 L258.0 26.5\'/><path class=\'mk-hollow\' d=\'M395.0 162.0 L402.0 157.0 L409.0 162.0 L402.0 167.0Z\'/><text class=\'u-lbl\' x=\'255\' y=\'18\' text-anchor=\'start\'>*</text></svg></p>For a folder, <code>print</code> should print the folder name between square brackets, then everything inside it. Indentation is not required:<pre class="code">[SWE316]\n[Homeworks]\nHW1.doc\nHW2.doc</pre>(a) Implement the Folder class completely. Here, write its <code>print()</code> method. Choose the correct answer.',
 why:'Print the own name in brackets first, then call <code>print()</code> on each child through EDocument with no type checks. A child Folder prints its own subtree the same way.',
 o:["print(): print \"[\" + name + \"]\", then loop over docs and call d.print() on each child through EDocument.", "print(): loop over docs, and cast each to File to call print().", "print(): print the name without brackets and do not visit the children.", "print(): if d is a Folder cast it, else cast it to File."],a:0,whyNot:{"1": "Casting to File breaks Composite.", "2": "A Folder must print its children.", "3": "Casts and checks are not needed."},
 hint:'Own line first, then the same call on every child.',src:'Past exam: P10 (a), Final Term 232 (code writing)'},

{id:'activity-improper',s:5,t:'Right and wrong',h:'A display() that asks every child its type',
 idea:'<p>A developer building a file browser has <code>FileSystemComponent</code>, <code>File</code> and <code>Folder</code>, and wrote this <code>display()</code> for <code>Folder</code>. It should print the folder and everything inside it.</p><p>It does not compile, and even once it does, the design works against Composite. Spot both kinds of problems before stepping through:</p>'+
  ch9_code(['01 public void display() {','02     System.out.println("Folder: " + getName());','03     for (FileSystemComponent child : children) {','04         if (item instanceof Folder) {','05             ((Folder) child).display()','06         } elseif (item instanceof File) {','07             ((File) child).display()','08         }','09     }','10 }'],[3,4,5,6]),
 b:'<div id="ch9-activity"></div>',after:'ch9_activity',
 steps:[
  {show:ch9_tr('Compile errors','Lines 4 and 6 use <code>item</code>, which is not declared (the loop variable is <code>child</code>). Lines 5 and 7 miss the semicolon. Line 6: <code>elseif</code> is not Java; it is <code>else if</code>.'),why:'Fix these and it compiles, but it is still poor design.'},
  {show:ch9_tr('Polymorphism','It checks the concrete class and casts, although <code>display()</code> is already declared in <code>FileSystemComponent</code>. It works <b>against</b> the Composite intent of treating all components uniformly.'),why:'The call <code>child.display()</code> already runs the right version.'},
  {show:ch9_tr('Extensibility','A new type, <code>Shortcut</code> or <code>SymbolicLink</code>, matches neither branch, so it is silently skipped until someone adds another <code>else if</code> here.'),why:'So yes, this method would need to change for every new type.'},
  {show:ch9_tr('Open-Closed','Folder is not closed for modification: every new component type forces an edit of existing code. It does not satisfy the principle.'),why:'A design that needs editing for each new type is open, not closed.'},
  {show:ch9_code(['public void display() {','    System.out.println("Folder: " + getName());','    for (FileSystemComponent child : children) {','        child.display();','    }','}'],[3]),why:'Rely on the abstraction: this is the Folder that Composite intends.'}],
 key:'The type-checking display() has compile errors (item, missing semicolons, elseif) and a design error: instanceof plus casts instead of child.display(), which breaks Open-Closed.'},

{id:'check-past-p18b',s:5,t:'Check · Flawed code',h:'Find the mistake in Folder',
 q:'The developer is trying to follow the Composite pattern:'+ch9_P18+'(b) Identify the mistake: give the line number and the issue. Choose the correct answer.',
 why:'The type check is pointless because every child already has <code>showDetails()</code>, and a new component type would need a new branch, which breaks Open-Closed.',
 o:["Line 5: the list must hold Folder; fix by List&lt;Folder&gt;.", "Line 8: add() must be removed; fix by deleting it.", "Lines 14 to 18: it checks the concrete class and casts instead of polymorphism; fix with for (FileSystemComponent obj : children) { obj.showDetails(); }", "Lines 14 to 18 are fine; the print on line 11 must be removed."],a:2,whyNot:{"0": "The list must hold the component type.", "1": "add() is needed in a composite.", "3": "The type check is the mistake."},
 hint:'Which lines ask what kind of child it is?',src:'Past exam: P18 (b), Quizzes Terms 232 and 251 (written answer)'},

/* ===================== 6 Consequences and look-alikes ===================== */
{id:'consequences',s:6,t:'Consequences',h:'What Composite gives you',
 idea:'<p>What do we get for all this? One hierarchy, a client that stays simple, and new kinds of components that fit in without changes.</p>'+ch9_here('the last two questions: what you gain, and how not to confuse it.')+
  '<p>The Composite pattern</p><ol><li>defines class hierarchies consisting of <b>primitive objects and composite objects</b>;</li><li>makes the <b>client simple</b>. Clients can treat composite structures and individual objects uniformly;</li><li>makes it <b>easier to add new kinds of components</b>.</li></ol>',
 ex:'<p>Point 3 is the Open-Closed principle at work: a new <code>Shortcut extends FileSystemComponent</code> is one new class. Folder, File and the client do not change, as long as nobody wrote <code>instanceof</code> checks.</p>',
 key:'Consequences: one hierarchy of primitive and composite objects, a simple client that treats them uniformly, and easy addition of new kinds of components.'},

{id:'check-lookalike',s:6,t:'Check · Look-alikes',h:'Which pattern fits?',
 q:'To create a "Family Tree" application (father-son relationship), the most appropriate design pattern is:',
 o:['Composite design pattern','Decorator design pattern','State design pattern','None of the above'],
 a:0,why:'A family tree is a part-whole tree: a person has children who have children.',
 whyNot:{1:'Decorator adds responsibilities by wrapping one object; it does not build a tree of many children.',2:'State changes behavior when internal state changes; there is no tree.',3:'Composite fits.'},
 hint:'Tree of people.',src:'Past exam: P07 (a), Final Term 232'},

{id:'story-recap',s:6,t:'Consequences',h:'Explain it, then check the chain',
 idea:'<p><b>Before reading on, explain Composite in your own words:</b> what problem, what fix, how a client uses it.</p>',
 b:'<div class="recap-b"><ol><li><code>Window.update()</code> type-checks every kind of child -&gt; one Component interface.</li><li>A group must hold leaves and groups -&gt; Composite holds <code>List&lt;Component&gt;</code> children.</li><li>Client must not care -&gt; same <code>operation()</code> on both; Composite loops children recursively.</li><li>Where add/remove live -&gt; transparent (in Component) vs safe (only in Composite).</li></ol><p>Next is a different problem: State is not about trees, but about an object whose behaviour changes with its state.</p></div>',
 key:'Say the problem, the fix and the client use in your own words first; then check each problem leads to its fix.'},

{id:'summary',s:6,t:'Consequences',h:'Summary on one screen',
 idea:'<table class="plain"><tr><td>Intent</td><td>Compose objects into tree structures to represent part-whole hierarchies. Composite lets clients treat individual objects and compositions of objects uniformly.</td></tr>'+
  '<tr><td>Roles</td><td>Component (interface), Leaf (no children), Composite (stores children)</td></tr>'+
  '<tr><td>Diagram</td><td>Leaf and Composite extend Component; Composite has <code>List&lt;Component&gt;</code> (diamond, many)</td></tr>'+
  '<tr><td>Key method</td><td>print self, then <code>for (Component c : children) c.operation();</code>. If it returns a value: <code>t = own; for each child t += c.operation(); return t;</code></td></tr>'+
  '<tr><td>Never</td><td><code>instanceof</code> and casts on the children; a list of Leaf/File</td></tr>'+
  '<tr><td>Transparent</td><td>add/remove in Component; uniform; leaf throws UnsupportedOperationException</td></tr>'+
  '<tr><td>Safe</td><td>add/remove in Composite; compile-time check; different interfaces</td></tr>'+
  '<tr><td>Consequences</td><td>primitive + composite in one hierarchy; simple client; easy to add new kinds</td></tr></table>',
 key:'Component, Leaf, Composite; the composite loops over List<Component> and calls the same method; transparent versus safe decides where add and remove live.'},

/* ===================== 7 Mixed review ===================== */

{id:'check-mixed-b',s:7,t:'Check · Mixed review',h:'add() on a File',
 q:'<pre class="code">abstract class FileSystemComponent {\n    public void add(FileSystemComponent child) {\n        throw new UnsupportedOperationException(\n            "This component cannot contain children");\n    }\n    public abstract void display();\n}\nclass File extends FileSystemComponent { ... }  // does not override add\n\nFileSystemComponent item = new File("a.txt");\nitem.add(new File("readme.txt"));</pre>What happens?',
 o:['A compile-time error: File has no add method.','It compiles, and the call throws UnsupportedOperationException at run time.','It compiles and adds readme.txt to a.txt.','None of the above'],
 a:1,why:'This is the transparent option: add is declared in the Component, so the call compiles, and File inherits the default that throws. The mistake shows up only at run time.',
 whyNot:{0:'File inherits add from FileSystemComponent, so the compiler accepts it. Only the safe option turns this into a compile-time error.',2:'A leaf has no children; the inherited add throws.',3:'The second choice is what happens.'},
 hint:'Where is add declared, and what does that body do?',src:'Generated: transparent leaf at run time, '+ch9_ACT},

{id:'concept-index',s:7,t:'Concept index',h:'Jump to the slide that explains each idea',
 idea:'<p>Each idea has one home slide. Use this list to jump back when you revise.</p>',
 b:'<table class="plain"><tr><th>Idea</th><th>Home slide</th></tr>'+
  '<tr><td>Why a common interface helps (widgets and windows)</td><td>Three ways to write Window.update()</td></tr>'+
  '<tr><td>Intent and applicability (exact words)</td><td>The intent, word for word</td></tr>'+
  '<tr><td>Class diagram (Component, Leaf, Composite)</td><td>Is a Component, has Components</td></tr>'+
  '<tr><td>Objects form a tree</td><td>At run time: a tree of objects</td></tr>'+
  '<tr><td>Participants (exact duties)</td><td>What each participant does</td></tr>'+
  '<tr><td>Collaborations</td><td>Leaves handle, composites forward</td></tr>'+
  '<tr><td>Recursive display and its output</td><td>Trace root.display(1)</td></tr>'+
  '<tr><td>Transparent versus safe</td><td>Transparent or safe: pick one</td></tr>'+
  '<tr><td>UnsupportedOperationException</td><td>What a leaf does with add()</td></tr>'+
  '<tr><td>Sample code</td><td>The three classes in code</td></tr>'+
  '<tr><td>Improper use (type checks)</td><td>A display() that asks every child its type</td></tr>'+
  '<tr><td>Consequences</td><td>What Composite gives you</td></tr>'+
  '<tr><td>Quick revision</td><td>Summary on one screen</td></tr></table>'},

{id:'finish',s:7,t:'Finish',finish:true}
);
