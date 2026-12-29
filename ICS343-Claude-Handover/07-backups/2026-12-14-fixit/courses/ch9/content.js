/* SWE 316 Chapter 9: Composite Pattern. Slides and LESSON (docs/BRIEF-NEW-CHAPTER.md sections 5.2 and 5.3).
   Source: Lecture-09 - Composite Design Pattern.pptx (25 slides), class activity "Improper Use of the Composite
   Design Pattern" (FileSystemComponent, File, Folder, FSC_App). Slide ids are stable; never rename them. */
var LESSON={name:'Composite Pattern',
  sections:['Start','The problem','Intent and structure','How a call travels','Where add and remove live','The code, right and wrong','Consequences and look-alikes','Mixed review'],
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
function ch9_here(t){return '<p class="muted"><b>You are here:</b> '+t+'</p>'}
var ch9_SLIDES='Ch9 slides (Lecture-09 - Composite Design Pattern.pptx)';
/* code from past exam items, kept line-numbered as on the paper */
var ch9_P18=ch9_code(['/* 01 */ interface FileSystemComponent {','/* 02 */     void showDetails();','/* 03 */ }','/* 04 */ class Folder implements FileSystemComponent {','/* 05 */     private List&lt;FileSystemComponent&gt; children = new ArrayList&lt;&gt;();','/* 06 */     private String name;','/* 07 */     public Folder(String name) { this.name = name; }','/* 08 */     public void add(FileSystemComponent c) { children.add(c); }','/* 09 */     public void remove(FileSystemComponent c) { children.remove(c); }','/* 10 */     public void showDetails() {','/* 11 */         System.out.println("Folder: " + name);','/* 12 */         for (int i = 0; i &lt; children.size(); ++i) {','/* 13 */             FileSystemComponent obj = children.get(i);','/* 14 */             if (obj.getClass().getName().equals("Folder")) {','/* 15 */                 ((Folder) obj).showDetails();','/* 16 */             } else {','/* 17 */                 ((File) obj).showDetails();','/* 18 */             }','/* 19 */         }','/* 20 */     }','/* 21 */ }']);
var ch9_PQ6='<p>A company models its staff as a tree. Every employee has a name and a salary. A Manager also has a team, which can contain developers and other managers. The cost of a manager is his own salary plus the cost of everyone in his team. The company uses the composite design pattern, as shown in the class diagram.</p><p>[Class diagram: <code>&lt;&lt;interface&gt;&gt; Employee</code> with <code>getSalary()</code> and <code>print()</code>; <code>Developer</code> (name, salary, getSalary(), print()) and <code>Manager</code> (name, salary, <code>team: List&lt;Employee&gt;</code>, add(Employee), remove(Employee), getSalary(), print()) implement it; Manager holds its team of Employees.]</p>';
var ch9_ACT='Course example: improper use of the Composite pattern (file system)';

S.push(
/* ===================== 0 Start ===================== */
{id:'start',s:0,t:'SWE 316 · Chapter 9',h:'Composite: treat one object and a group the same way',hero:true,
 idea:'<p><b>How can a client treat one object and a whole tree of them the same way?</b></p><p><b>The problem.</b> A Window must <code>update()</code> every widget it holds. Written naively, update() is full of type checks: <code>if (it is a Button) ... else if (it is a Panel) loop over its children</code>. Every new kind of widget means editing it.</p><p><b>The finished design.</b> One <b>Component</b> interface (here EDocument). A <b>Leaf</b> (File) does the work itself. A <b>Composite</b> (Folder) holds Components and forwards the call to each. The next slide shows it working.</p><p><b>How it is used.</b> The client calls <code>print()</code> once on the top folder and never asks what kind of item it is.</p><p><b>After this chapter you can</b> state the Composite intent, draw Component, Leaf and Composite, write and trace the recursive Display, say where add and remove should live (transparent or safe), and tell Composite from Decorator.</p>'},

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
 q:'In Choice 1, <code>Window.update()</code> has one array and one loop for each widget class (buttons, menus, text areas, containers). A new widget, Slider, is added to the GUI library. This design violates:',
 o:['Single Responsibility Principle','Open-Closed Principle','Encapsulation','None of the above'],
 a:1,why:'Every new widget class means a new array and a new loop inside <code>Window.update()</code>, so tested code must be modified: Window is not closed for modification.',
 whyNot:{0:'Window has one job, refreshing its contents; the trouble is that this job must be edited for each new class.',2:'No field of another class is exposed or changed.',3:'The Open-Closed Principle is broken.'},
 hint:'What has to change when a new class appears?',src:'Generated: principle behind Choice 1, '+ch9_SLIDES+', slides 4 and 5'},

/* ===================== 2 Intent and structure ===================== */
{id:'intent',s:2,t:'Intent and structure',h:'The intent, word for word',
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

{id:'structure',s:2,t:'Intent and structure',h:'Is a Component, has Components',
 idea:'<p>The structure has three classes. <b>Component</b> (abstract, italic name) declares the operations. <b>Leaf</b> and <b>Composite</b> both inherit from it. Composite also holds a list of <b>children</b> of type Component. That second link, from Composite back up to Component, is what lets a folder hold folders.</p>',
 b:'<div id="ch9-uml"></div>',after:'ch9_uml',
 ex:'<p>Change the names: in the file system code later in this chapter, Component is <code>FileSystemComponent</code>, Leaf is <code>File</code>, Composite is <code>Folder</code>. In the electronic-documents exam question, Component is <code>EDocument</code> and the list is <code>docs</code>. The roles never change.</p>',
 key:'Leaf and Composite inherit from Component; Composite also aggregates many Components (children), so its list is of the Component type.'},

{id:'object-tree',s:2,t:'Intent and structure',h:'At run time: a tree of objects',
 idea:'<p>The class diagram has three boxes, but the objects it allows form a tree of any depth. They are labelled <b>NL</b> (non-leaf, a composite) and <b>L</b> (leaf).</p>',
 b:'<div id="ch9-objtree"></div>',after:'ch9_objtree',
 key:'Objects form a tree: non-leaf nodes are composites with children, leaf nodes have none, and a non-leaf child can have children of its own.'},

{id:'participants',s:2,t:'Intent and structure',h:'What each participant does',
 idea:'<table class="plain"><tr><th>Participant</th><th>Duties</th></tr>'+
  '<tr><td><b>Component</b></td><td>declares the interface for objects in the composition; implements default behavior for the interface common to all classes, as appropriate; declares an interface for accessing and managing its child components; (optional) defines an interface for accessing a component\'s parent in the recursive structure, and implements it if that\'s appropriate.</td></tr>'+
  '<tr><td><b>Leaf</b></td><td>represents leaf objects in the composition. <b>A leaf has no children.</b> Defines behavior for primitive objects in the composition.</td></tr>'+
  '<tr><td><b>Composite</b></td><td>defines behavior for components having children; <b>stores child components</b>; implements child-related operations in the Component interface.</td></tr></table>',
 key:'Component declares the shared interface (and child management); Leaf has no children and does the real work; Composite stores children and implements the child operations.'},

{id:'check-past-p02d',s:2,t:'Check · Structure',h:"The Folder diagram",
 q:"Consider the diagram below (Figure 1). Which statement is true?<p>[Figure 1: abstract <code>EDocument</code> with name and print(); <code>File</code> and <code>Folder</code> inherit from EDocument; <code>Folder</code> holds docs, a list of EDocument.]</p>",
 o:["File can be considered a subclass of Folder", "Folder can contain only a list of Files", "Folder can contain a list of Files or other Folders", "None of the above"],
 a:2,why:"Its children are EDocuments, and both File and Folder are EDocuments. That is the Composite structure.",
 whyNot:{"0": "Both are subclasses of EDocument; neither is a subclass of the other.", "1": "The list is of EDocument, so it can hold Folders too.", "3": "The third choice is true."},
 hint:"What type is the list?",src:"Past exam: P02 (d), Midterm Term 241"},
{id:'check-past-p16c',s:2,t:'Check · Roles',h:'True or false',
 q:'In the composite design pattern, a leaf is a subclass of the component and it can have its own children.',
 o:['True','False'],
 a:1,why:'A leaf is a subclass of the component, but a leaf has no children; only the composite stores children.',
 whyNot:{0:'The first half is right; "it can have its own children" describes the composite, not the leaf.'},
 hint:'Which role stores children?',src:'Past exam: P16 (c), Quiz 3 Term 232'},
{id:'check-past-p18a',s:2,t:'Check · Roles',h:'True or false',
 q:"In the composite design pattern, a composite is a subclass of the component and it can contain several components.",
 o:['True','False'],
 a:0,why:"That is exactly the composite's role: it is a Component and it stores child Components.",
 whyNot:{1:"A composite is a component and holds components."},
 hint:"Composite is a component that holds components.",src:"Past exam: P18 (a), Quizzes Terms 232 and 251"},
{id:'check-practice-6a',s:2,t:'Check · Roles',h:'Developer and Manager',
 q:ch9_PQ6+'a. In this design, Developer plays the role of ______________ and Manager plays the role of ______________.',
 o:['Leaf, Composite','Composite, Leaf','Component, Composite','None of the above'],
 a:0,why:'Developer has no team, so it is the Leaf. Manager stores a list of Employees, so it is the Composite. Employee is the Component.',
 whyNot:{1:'The roles are reversed: the class that holds the team is the Composite.',2:'Employee, the interface both implement, is the Component; Developer is not.',3:'The first choice is right.'},
 hint:'Who stores the list?',src:'Practice exam: Q6 (a), practice final'},

/* ===================== 3 How a call travels ===================== */
{id:'collaborations',s:3,t:'How a call travels',h:'Leaves handle, composites forward',
 idea:'<p>What happens when a client calls a group? The group cannot do the work alone, so Composite loops over its children and calls the same operation() on each.</p>'+ch9_here('you know the three roles; now watch one call move through them.')+
  '<p><b>Collaborations</b>. Clients use the Component class interface to interact with objects in the composite structure. If the recipient is a <b>Leaf</b>, then the request is handled directly. If the recipient is a <b>Composite</b>, then it usually forwards requests to its child components, possibly performing additional operations before and/or after forwarding.</p>',
 b:'<div id="ch9-seq"></div>',after:'ch9_seq',
 key:'A leaf handles a request directly; a composite forwards it to its children, possibly doing extra work before and/or after.'},

{id:'check-practice-1e',s:3,t:'Check · How a call travels',h:'True or false',
 q:"[Composite Pattern] The client must check whether an object is a leaf or a composite before calling its operation.",
 o:['True','False'],
 a:1,why:"The client treats leaves and composites uniformly through the component interface. A leaf handles the call; a composite forwards it to its children.",
 whyNot:{0:"No type check is needed: that is the point of the pattern."},
 hint:"Uniform treatment.",src:"Practice exam: Q1 (e), practice final"},

{id:'display-trace',s:3,t:'How a call travels',h:'Trace root.Display(1)',
 idea:'<p>Main calls <code>root.Display(1)</code>: print <code>depth</code> dashes and the name, then (composites only) <code>Display(depth + 2)</code> on each child.</p>',
 b:'<div id="ch9-tree"></div><div id="ch9-display"></div>',after:'ch9_display',
 steps:[
  {show:ch9_tr('<code>root.Display(1)</code>','<span class="ch9-out">-root</span>'),why:'root is a Composite: it prints itself first (1 dash), then calls Display(3) on its 4 children, in the order they were added.'},
  {show:ch9_tr('<code>Leaf A</code>, <code>Leaf B</code> (3)','<span class="ch9-out">---Leaf A</span><br><span class="ch9-out">---Leaf B</span>'),why:'Leaves handle the request directly: 3 dashes, the name, done.'},
  {show:ch9_tr('<code>Composite X.Display(3)</code>','<span class="ch9-out">---Composite X</span>'),why:'A Composite again: it prints itself, then calls Display(5) on its 2 children. root never asked what kind it was.'},
  {show:ch9_tr('<code>Leaf XA</code>, <code>Leaf XB</code> (5)','<span class="ch9-out">-----Leaf XA</span><br><span class="ch9-out">-----Leaf XB</span>'),why:'One level deeper, so 5 dashes. Then Composite X is finished and control returns to root.'},
  {show:ch9_tr('<code>Leaf C.Display(3)</code>','<span class="ch9-out">---Leaf C</span>'),why:'root\'s last child. Leaf D was removed, so it never prints. Same output as the Main run.'}],
 key:'root.Display(1) prints -root, ---Leaf A, ---Leaf B, ---Composite X, -----Leaf XA, -----Leaf XB, ---Leaf C; Leaf D was removed so it never prints.'},

{id:'check-trace',s:3,t:'Check · Trace',h:'Which line is in the output?',
 q:'In the sample <code>Main</code>, root holds Leaf A, Leaf B, Composite X (with Leaf XA and Leaf XB) and Leaf C. <code>Leaf D</code> is added to root and then removed, and <code>root.Display(1)</code> is called. Each level adds two dashes. Which line appears in the output?',
 o:['<code>---Leaf D</code>','<code>-Composite X</code>','<code>-----Leaf XB</code>','None of the above'],
 a:2,why:'Composite X is a child of root, so it prints at depth 3; its children print at depth 5: five dashes.',
 whyNot:{0:'Leaf D was removed before Display ran, so it never prints.',1:'Only root prints with one dash; Composite X is one level down, at depth 3.',3:'The third choice is in the output.'},
 hint:'Count the levels: root 1, its children 3, their children 5.',src:'Generated: trace on the sample code, '+ch9_SLIDES+', slide 24'},

/* ===================== 4 Where add and remove live ===================== */
{id:'issue-where',s:4,t:'Where add and remove live',h:'The question: where do add and remove go?',
 idea:'<p>One design decision is still open: where do add and remove live? Put them in Component and every class looks the same (transparent). Keep them only in Composite and mistakes are caught earlier (safe).</p>'+ch9_here('the structure works; now the one design decision it leaves open.')+
  '<p><b>Declaring child-management operations.</b> Where should we define the composite-specific operations (i.e., <code>add</code>, <code>remove</code>, etc.)? Two answers: in <b>Component</b>, or only in <b>Composite</b>.</p>'+
  '<p>Either way the Composite needs them, because it is the one that stores the children. The question is whether the <b>Component</b> (and so the Leaf) also has them.</p>',
 key:'Child-management operations (add, remove, getChild) can be declared in Component or only in Composite; that choice is transparent versus safe.'},

{id:'transparent-vs-safe',s:4,t:'Where add and remove live',h:'Transparent or safe: pick one',
 idea:'<p>Switch the option and watch the diagram and the client line.</p>',
 b:'<div id="ch9-where"></div>',after:'ch9_where',
 ex:'<table class="plain"><tr><th></th><th>Option 1: in Component</th><th>Option 2: in Composite</th></tr>'+
  '<tr><td>Name</td><td><b>Transparent</b></td><td><b>Safe</b></td></tr>'+
  '<tr><td>Gain</td><td>Client can treat all components in the same way</td><td>Attempts to add or remove objects from leaves will be caught at compile-time</td></tr>'+
  '<tr><td>Cost</td><td>Meaningless operations: adding or removing objects from leaves</td><td>Component and composite have different interfaces</td></tr></table>',
 key:'In Component = transparent (uniform client, but adding to a leaf is meaningless); in Composite = safe (caught at compile time, but Component and Composite have different interfaces).'},

{id:'leaf-add',s:4,t:'Where add and remove live',h:'What a leaf does with add()',
 idea:'<p>In the transparent option a Leaf inherits <code>add</code>. So, what should a Leaf do with it? Throw <code>UnsupportedOperationException</code>.</p>'+
  ch9_code(['public void add(Component c) {','    throw new UnsupportedOperationException(','        "add() is not supported on Leaf components");','}'],[1]),
  b:'<p>A file system version puts this default in the Component itself, so File inherits it and only Folder overrides it:</p>'+
  ch9_code(['abstract class FileSystemComponent {','    public void add(FileSystemComponent child) {','        throw new UnsupportedOperationException(','            "This component cannot contain children");','    }','    ...','}'],[2]),
 ex:'<p>The cost shows in its client program, <code>FSC_App</code>: before calling <code>item.add(new File("readme.txt"))</code> it still checks <code>if (item instanceof Folder)</code>, because on a File the call compiles but throws at run time. The C# sample prints "Cannot add to a leaf" instead of throwing.</p>',
 key:'Transparent leaves answer add/remove by throwing UnsupportedOperationException (or, in the C# sample, printing "Cannot add to a leaf"); the error shows up at run time, not compile time.'},

{id:'check-safe',s:4,t:'Check · Transparent or safe',h:'True or false',
 q:'[Composite] If add() and remove() are declared in the Component class, attempts to add or remove objects from leaves will be caught at compile-time.',
 o:['True','False'],
 a:1,why:'That gain belongs to the other option. Declaring them only in Composite (safe) catches the mistake at compile time. Declaring them in Component (transparent) lets <code>leaf.add(x)</code> compile, and the leaf fails at run time.',
 whyNot:{0:'The option is swapped: add and remove in Component is the transparent option, not the safe one.'},
 hint:'In which option does a Leaf still have an add method?',src:'Generated: swapped option name, '+ch9_SLIDES+', slides 18 to 20'},

/* ===================== 5 The code, right and wrong ===================== */
{id:'sample-code',s:5,t:'The code, right and wrong',h:'The three classes in code',
 idea:'<p>Time to turn the design into code. Component declares the operations, Leaf implements them, and Composite holds a List of Component and forwards calls to it.</p>'+ch9_here('the design is decided; now the code the exam asks you to write.')+
  '<p>The sample is in C# (transparent: Add and Remove are in Component). The Java version is the same with <code>extends</code>, <code>@Override</code> and <code>for (Component c : children)</code>. Pick a class.</p>',
 b:'<div id="ch9-csharp"></div>',after:'ch9_csharp',
 classes:[
  {k:'Component',show:ch9_code(['abstract class Component {','    protected string name;','    public Component(string name) { this.name = name; }','    public abstract void Add(Component c);','    public abstract void Remove(Component c);','    public abstract void Display(int depth);','}'],[3,4,5]),why:'<b>Component</b>: abstract, holds the name, declares every operation, including the child-management ones.'},
  {k:'Composite',show:ch9_code(['class Composite : Component {','    private List&lt;Component&gt; _children = new List&lt;Component&gt;();','    public Composite(string name) : base(name) { }','    public override void Add(Component component) { _children.Add(component); }','    public override void Remove(Component component) { _children.Remove(component); }','    public override void Display(int depth) {','        Console.WriteLine(new String(\'-\', depth) + name);','        foreach (Component component in _children) {','            component.Display(depth + 2);','        }','    }','}'],[1,7,8]),why:'<b>Composite</b>: a list of <b>Component</b> (not Leaf), real Add and Remove, and Display that prints itself, then calls Display on every child. No type checks.'},
  {k:'Leaf',show:ch9_code(['class Leaf : Component {','    public Leaf(string name) : base(name) { }','    public override void Add(Component c) { Console.WriteLine("Cannot add to a leaf"); }','    public override void Remove(Component c) { Console.WriteLine("Cannot remove from a leaf"); }','    public override void Display(int depth) {','        Console.WriteLine(new String(\'-\', depth) + name);','    }','}'],[2,3,5]),why:'<b>Leaf</b>: no list. Add and Remove only complain; Display prints its own line and stops.'},
  {k:'An operation that returns a value',show:ch9_code(['class Manager extends Employee {','    private List&lt;Employee&gt; subordinates = new ArrayList&lt;&gt;();','    double getSalary() {','        double t = salary;','        for (Employee e : subordinates) t += e.getSalary();','        return t;','    }','}'],[3,4,5]),why:'Not every operation prints. Here the composite starts with its <b>own</b> value, adds what <b>each child returns</b>, and returns the total. The call works the same for a plain Employee (leaf) and for a sub-Manager, which sums its own subordinates in turn.'}],
 key:'Component declares the operations; Composite keeps List<Component> and loops over it calling the same method; Leaf does its own work and refuses child operations.'},

{id:'check-past-p10',s:5,t:'Check · The code',h:'The Folder print()',
 q:'Files and folders are different types of electronic documents. A file has a name, size and extension. A folder has similar attributes plus a list of files or other folders. Clients must treat files and folders uniformly, so the Composite pattern is the best pattern here.<p>[Class diagram: abstract <code>EDocument</code> (name, print()); <code>File</code> and <code>Folder</code> inherit; Folder holds docs, a list of EDocument; File.print() prints the name.]</p>For a folder, <code>print</code> should print the folder name between square brackets, then everything inside it. Indentation is not required:<pre class="code">[SWE316]\n[Homeworks]\nHW1.doc\nHW2.doc</pre>(a) Implement the Folder class completely. Which body of <code>print()</code> is correct?',
 o:['<code>System.out.println("[" + name + "]"); for (EDocument d : docs) d.print();</code>','<code>System.out.println("[" + name + "]"); for (EDocument d : docs) if (d instanceof File) ((File) d).print();</code>','<code>for (EDocument d : docs) d.print(); System.out.println("[" + name + "]");</code>','None of the above'],
 a:0,why:'Print the own name in brackets first, then call <code>print()</code> on each child through EDocument with no type checks. A child Folder prints its own subtree the same way.',
 whyNot:{1:'The type check skips every child Folder, so [Homeworks] and its files never print, and a new document type needs a new branch.',2:'The folder name comes out after its contents, not before.',3:'The first choice is right.'},
 hint:'Own line first, then the same call on every child.',src:'Past exam: P10 (a), Final Term 232 (code there; the choices are ours)'},
{id:'check-practice-6b',s:5,t:'Check · The code',h:'The Manager getSalary()',
 q:ch9_PQ6+'b. Implement the Manager class completely (constructor, add, remove, getSalary, print). Which body of <code>getSalary()</code> is correct?',
 o:['<code>double total = salary; for (Employee e : team) total += e.getSalary(); return total;</code>','<code>double total = 0; for (Employee e : team) total += e.getSalary(); return total;</code>','<code>double total = salary; for (Employee e : team) if (e instanceof Developer) total += e.getSalary(); return total;</code>','None of the above'],
 a:0,why:'Start with the manager\'s own salary, add what each team member returns, and return the total. A sub-Manager sums its own team in turn, so the call works for developers and managers alike.',
 whyNot:{1:'The manager\'s own salary is missing: the cost is his salary plus the team.',2:'The type check skips sub-Managers and their whole teams.',3:'The first choice is right.'},
 hint:'Own value first, then add each child\'s result.',src:'Practice exam: Q6 (b), practice final (code there; the choices are ours)'},

{id:'activity-improper',s:5,t:'The code, right and wrong',h:'A display() that asks every child its type',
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
 q:'The developer is trying to follow the Composite pattern:'+ch9_P18+'(b) Identify the mistake: give the line number and the issue.',
 o:['Line 5: the list must be <code>List&lt;Folder&gt;</code>, not of the component type.','Line 14 (to 18): it checks the concrete class and casts instead of using polymorphism, although <code>showDetails()</code> is declared in <code>FileSystemComponent</code>.','Line 8: a folder must not have an <code>add</code> method.','None of the above'],
 a:1,why:'The type check is pointless because every child already has <code>showDetails()</code>, and a new component type would need a new branch, which breaks Open-Closed.',
 whyNot:{0:'Line 5 is correct: the list must hold the component type so a folder can hold files and folders. This is a common wrong answer.',2:'The Composite is the class that adds and removes children.',3:'The second choice names the mistake.'},
 hint:'Which lines ask what kind of child it is?',src:'Past exam: P18 (b), Quizzes Terms 232 and 251 (written answer there; the choices are ours)'},
{id:'check-past-p18c',s:5,t:'Check · Flawed code',h:'Fix the Folder code',
 q:'The developer is trying to follow the Composite pattern:'+ch9_P18+'(c) Fix the code. What should replace lines 12 to 19?',
 o:['<code>for (FileSystemComponent obj : children) { obj.showDetails(); }</code>','<code>for (FileSystemComponent obj : children) { ((Folder) obj).showDetails(); }</code>','<code>for (FileSystemComponent obj : children) { if (obj instanceof File) ((File) obj).showDetails(); }</code>','<code>super.showDetails();</code>'],
 a:0,why:'<code>showDetails()</code> is declared in FileSystemComponent, so polymorphism runs the File or Folder version at run time.',
 whyNot:{1:'A File child would throw ClassCastException.',2:'Child Folders are skipped, and it is still a type check.',3:'FileSystemComponent is an interface with no body to call, and the children would not be shown.'},
 hint:'What type does the loop variable already have?',src:'Past exam: P18 (c), Quizzes Terms 232 and 251 (code there; the choices are ours)'},

/* ===================== 6 Consequences and look-alikes ===================== */
{id:'consequences',s:6,t:'Consequences and look-alikes',h:'What Composite gives you',
 idea:'<p>What do we get for all this? One hierarchy, a client that stays simple, and new kinds of components that fit in without changes.</p>'+ch9_here('the last two questions: what you gain, and how not to confuse it.')+
  '<p>The Composite pattern</p><ol><li>defines class hierarchies consisting of <b>primitive objects and composite objects</b>;</li><li>makes the <b>client simple</b>. Clients can treat composite structures and individual objects uniformly;</li><li>makes it <b>easier to add new kinds of components</b>.</li></ol>',
 ex:'<p>Point 3 is the Open-Closed principle at work: a new <code>Shortcut extends FileSystemComponent</code> is one new class. Folder, File and the client do not change, as long as nobody wrote <code>instanceof</code> checks.</p>',
 key:'Consequences: one hierarchy of primitive and composite objects, a simple client that treats them uniformly, and easy addition of new kinds of components.'},

{id:'vs-decorator',s:6,t:'Consequences and look-alikes',h:'Composite or Decorator?',
 idea:'<p>Both patterns have a class that is a Component and also holds a Component, so their diagrams look alike. Ask what the holder is for.</p>',
 b:'<table class="plain"><tr><th></th><th>Composite</th><th>Decorator</th></tr>'+
  '<tr><td>Holds</td><td><b>many</b> children (a list)</td><td><b>one</b> wrapped component</td></tr>'+
  '<tr><td>Shape</td><td>a tree</td><td>a chain of wrappers</td></tr>'+
  '<tr><td>Purpose</td><td>part-whole: treat a group like one item</td><td>add responsibilities to one object</td></tr>'+
  '<tr><td>Example</td><td>Folder of files and folders</td><td><code>new Mocha(new DarkRoast())</code></td></tr></table>',
 key:'Composite holds many Components to build a part-whole tree; Decorator wraps one Component to add behavior.'},

{id:'check-lookalike',s:6,t:'Check · Look-alikes',h:'Which pattern fits?',
 q:'To create a "Family Tree" application (father-son relationship), the most appropriate design pattern is:',
 o:['Composite design pattern','Decorator design pattern','State design pattern','None of the above'],
 a:0,why:'A family tree is a part-whole tree: a person has children who have children.',
 whyNot:{1:'Decorator adds responsibilities by wrapping one object; it does not build a tree of many children.',2:'State changes behavior when internal state changes; there is no tree.',3:'Composite fits.'},
 hint:'Tree of people.',src:'Past exam: P07 (a), Final Term 232'},

{id:'story-recap',s:6,t:'Consequences and look-alikes',h:'Explain it, then check the chain',
 idea:'<p><b>Before reading on, explain Composite in your own words:</b> what problem, what fix, how a client uses it.</p>',
 b:'<ol><li><code>Window.update()</code> type-checks every kind of child -&gt; one Component interface.</li><li>A group must hold leaves and groups -&gt; Composite holds <code>List&lt;Component&gt;</code> children.</li><li>Client must not care -&gt; same <code>operation()</code> on both; Composite loops children recursively.</li><li>Where add/remove live -&gt; transparent (in Component) vs safe (only in Composite).</li></ol><p>Next, State: an object whose behaviour changes with its state, without if/else chains.</p>',
 key:'Say the problem, the fix and the client use in your own words first; then check each problem leads to its fix.'},

{id:'summary',s:6,t:'Consequences and look-alikes',h:'Summary on one screen',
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
  '<tr><td>Recursive Display and its output</td><td>Trace root.Display(1)</td></tr>'+
  '<tr><td>Transparent versus safe</td><td>Transparent or safe: pick one</td></tr>'+
  '<tr><td>UnsupportedOperationException</td><td>What a leaf does with add()</td></tr>'+
  '<tr><td>Sample code</td><td>The three classes in code</td></tr>'+
  '<tr><td>Improper use (type checks)</td><td>A display() that asks every child its type</td></tr>'+
  '<tr><td>Consequences</td><td>What Composite gives you</td></tr>'+
  '<tr><td>Composite versus Decorator</td><td>Composite or Decorator?</td></tr>'+
  '<tr><td>Quick revision</td><td>Summary on one screen</td></tr></table>'},

{id:'finish',s:7,t:'Finish',finish:true}
);
