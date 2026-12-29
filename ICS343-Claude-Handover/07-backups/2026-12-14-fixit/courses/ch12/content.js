/* SWE 316 Chapter 12: Strategy Pattern. Slides and LESSON (docs/BRIEF-NEW-CHAPTER.md sections 5.2 and 5.3).
   Source: Lecture-12 - Strategy Design Pattern (23 slides + C# appendix, Swing borders, Weapon activity). Slide ids are stable. */
var LESSON={name:'Strategy Pattern',
  sections:['Start','The problem','A border is an object','Adding a border','The pattern','Using Strategy','State or Strategy','Mixed review'],
  keyPoints:[
   'Intent: <mark>define a family of algorithms, encapsulate each one, and make them interchangeable. Strategy lets the algorithm vary independently from clients that use it.</mark> Also known as Policy.',
   'Roles: <b>Context</b> (JComponent), <b>Strategy</b> (Border interface), <b>ConcreteStrategy</b> (LineBorder, EtchedBorder, TitledBorder, DashedBorder).',
   'The context HAS-A strategy and delegates: <code>paintBorder(g) { border.paintBorder(this, g, ...); }</code>. No switch.',
   'The <b>client</b> chooses the strategy, <code>ok.setBorder(new LineBorder(Color.BLUE, 2))</code>, and can swap it at run-time.',
   'A new algorithm = one new class (DashedBorder); no existing class changes (Open-Closed). Strategies do not know each other and need no back reference to the context.',
   'Price: clients must know the strategies, communication overhead, more objects, more classes.',
   'State vs Strategy: same diagram, different intent. The client picks a strategy; states switch themselves and know their successors.'],
  reading:'Lecture 12 slides (Strategy Design Pattern); GoF Design Patterns p. 315; Head First Design Patterns, Chapter 1'};

function ch12_code(lines,hl){return '<pre class="code">'+lines.map(function(l,i){return (hl&&hl.indexOf(i)>=0)?'<span class="hl">'+l+'</span>':l+'\n'}).join('')+'</pre>'}
function ch12_here(t){return '<p class="muted"><b>You are here:</b> '+t+'</p>'}
var ch12_SLIDES='Ch12 slides (Lecture-12 - Strategy Design Pattern.pptx)';
var ch12_SWITCH=['public class JComponent {','    static final int LINE_BORDER = 0, ETCHED_BORDER = 1,','                     TITLED_BORDER = 2, DASHED_BORDER = 3;','    private int borderType;','','    protected void paintBorder(Graphics g) {','        switch (borderType) {','            case LINE_BORDER:   paintLineBorder(g);   break;','            case ETCHED_BORDER: paintEtchedBorder(g); break;','            case TITLED_BORDER: paintTitledBorder(g); break;','            case DASHED_BORDER: paintDashedBorder(g); break;','        }','    }','    public Insets getInsets() {','        switch (borderType) { /* ...one case per border... */ }','    }','    private void paintDashedBorder(Graphics g) { /* ... */ }','    // ... paintLineBorder(), paintEtchedBorder(), ...','}'];
var ch12_CTX=['public abstract class JComponent extends Container {','    private Border border;          // the current strategy','','    public void setBorder(Border border) {','        this.border = border;','        revalidate();','        repaint();','    }','    public Border getBorder() { return border; }','','    protected void paintBorder(Graphics g) {','        if (border != null) {','            border.paintBorder(this, g, 0, 0, getWidth(), getHeight());','        }','    }','    public Insets getInsets() {','        return (border != null) ? border.getBorderInsets(this)','                                : new Insets(0, 0, 0, 0);','    }','    // ... no switch, no border constants, no paintLineBorder()','}'];

S.push(
/* ===================== 0 Start ===================== */
{id:'start',s:0,t:'SWE 316 · Chapter 12',h:'Strategy: make the algorithm a plug-in object',hero:true,
 idea:'<p>Swing lets any component wear a border: a plain line, an etched groove, a title. How should the component draw them? Put a switch in <code>paintBorder()</code> and every new border means editing the component itself. Write a subclass for each combination (LineBorderButton, EtchedBorderPanel, ...) and the number of classes explodes.</p><p>Strategy\'s answer is to make the border an object. The component HAS-A <code>Border</code> (the <b>Strategy</b>); LineBorder, EtchedBorder and TitledBorder each implement it, and the component only delegates the painting. The client just calls <code>ok.setBorder(new LineBorder(Color.BLUE, 2))</code> and can swap the border later.</p><p><b>After this chapter you can</b> state the intent, write the Context that delegates, add a DashedBorder without touching existing code, answer the weapon and payment exam questions, and tell Strategy from State.</p>'},

{id:'journey',s:0,t:'The whole pattern as one story',h:'A button that can wear any border',
 idea:'<p>You write a program and create a button <code>ok</code>, then give it a border: <code>ok.setBorder(new LineBorder(Color.BLUE, 2))</code>. You, the program, are the <b>client</b>.</p><p>The button is the <b>Context</b>, the object that uses an algorithm. It stores one field, <code>border</code>. When it needs painting it does not know how to draw a border; it just says "border, draw yourself on me". <code>Border</code> is the <b>Strategy</b>, one interface for the whole family, and LineBorder, EtchedBorder and TitledBorder are <b>ConcreteStrategies</b>, one class per way of drawing.</p><p>Change your mind later? Call <code>setBorder(...)</code> again. Same button, new behaviour.</p>',
 b:'<div id="ch12-journey"></div>',after:'ch12_journey',
 key:'The client picks a border object, the button holds it and delegates painting to it, and the client may swap it at any time.'},

/* ===================== 1 The problem ===================== */
{id:'switch-first',s:1,t:'The problem',h:'First attempt: a switch in paintBorder()',
 idea:ch12_here('before the pattern: the design most of us try first.')+'<p>Start with the design most of us try first. JComponent stores an <code>int borderType</code> and checks it in a <code>switch</code> every time it paints, so it holds the drawing code for every border there is.</p><p>Now ask for a <code>DashedBorder</code>, and for borders that can change while the program runs. The highlighted lines show what that costs.</p>',
 b:ch12_code(ch12_SWITCH,[2,10,14,16]),
 ex:'<p>Line 3: a new constant, which is not too bad. Lines 11 and 15: a new case in <b>every</b> switch (painting, insets, opacity). Line 17: the drawing code goes inside JComponent, a Swing library class that application developers cannot edit. So only the Swing team could ever add a border.</p>',
 key:'With a switch on a type code, every new border edits JComponent in many places, and only the Swing team could ever add one.'},

{id:'subclass-second',s:1,t:'The problem',h:'Second attempt: a subclass per border',
 idea:'<p>Fine, skip the switch: put each border in a subclass of each component, LineBorderButton, EtchedBorderPanel, and so on. The switch is gone, but three new troubles arrive:</p><ul><li><b>Class explosion</b>: 3 components × 3 borders = 9 subclasses.</li><li><b>Fixed at compile time</b>: a LineBorderButton can never become etched while the program runs.</li><li><b>Duplicated code</b>: the same line-drawing code in LineBorderButton, LineBorderPanel, ...</li></ul><p>Pick a change request and count the new classes.</p>',
 b:'<div id="ch12-explode"></div>',after:'ch12_explode',
 key:'A subclass per component and border gives M × N classes, fixes the border at compile time and duplicates drawing code.'},

{id:'what-went-wrong',s:1,t:'The problem',h:'What went wrong, and three principles',
 idea:'<p>Both attempts hurt in the same ways:</p><ol><li><b>Not closed for modification</b>: every new border edits JComponent. That breaks the Open-Closed Principle (open for extension, closed for modification).</li><li><b>Low cohesion</b>: JComponent mixes layout, events and painting with every border\'s drawing code.</li><li><b>Behaviour tied to the class</b>: with subclassing, the border is chosen at compile time.</li><li><b>Duplicated code</b>: the same switch or drawing code, repeated.</li></ol><p>Three design principles point the way out. The table applies each one to borders.</p>',
 b:'<table class="plain"><tr><th>Design principle</th><th>Applied to borders</th></tr>'+
  '<tr><td><b>Encapsulate what varies</b></td><td>What varies? How a border is drawn.</td></tr>'+
  '<tr><td><b>Favor composition over inheritance</b></td><td>A component HAS-A border, instead of IS-A bordered component.</td></tr>'+
  '<tr><td><b>Program to an interface</b></td><td>The component knows only Border, never LineBorder.</td></tr></table>'+
  '<p>Pull the part that varies (drawing a border) out of JComponent and give it its own family of classes.</p>',
 key:'Encapsulate what varies, favor composition over inheritance, program to an interface: pull border drawing out into its own family of classes.'},

{id:'check-problem',s:1,t:'Check · The problem',h:'Why is LineBorderButton poor design?',
 q:'Why is a subclass per component and border (LineBorderButton, EtchedBorderPanel, ...) a poor design?',
 o:['Class explosion, the border is fixed at compile time, and drawing code is duplicated','It violates the Singleton rule of one border per program','Subclasses cannot override paintBorder()','It is fine; it is the Strategy pattern'],
 a:0,why:'M components × N borders, no change at run-time, the same drawing code copied.',
 whyNot:{1:'Singleton is unrelated; there are many border objects.',2:'They can override it; the problem is how many classes you need.',3:'Strategy uses composition (HAS-A a Border), not a subclass per border.'},
 hint:'Count the classes and ask: can it change while running?',src:'Generated: '+ch12_SLIDES+', slides 5 and 22'},

/* ===================== 2 A border is an object ===================== */
{id:'class-diagram',s:2,t:'A border is an object',h:'The new design: a border is an object',
 idea:ch12_here('the redesign: JComponent HAS-A Border.')+'<p>The redesign starts with a <code>Border</code> interface that declares what every border can do. Each border becomes one class that implements it. JComponent keeps a single field <code>border</code> and forwards painting to it: <code>paintBorder(g) { border.paintBorder(this, g, ...); }</code></p><p>Switch the names in the diagram to see the same shape in the textbook structure and in the Weapon activity later.</p>',
 b:'<div id="ch12-uml"></div>',after:'ch12_uml',
 ex:'<p>Swing also offers <code>AbstractBorder</code>, a base class with default implementations; the concrete borders extend it. A new border (MyNewBorder) is just another class.</p>',
 key:'JComponent has a Border (association "border"); LineBorder, EtchedBorder, TitledBorder and MyNewBorder implement Border.'},

{id:'border-code',s:2,t:'A border is an object',h:'The strategy: Border and LineBorder',
 idea:'<p><b>Border</b> is the strategy interface (the real <code>javax.swing.border.Border</code>). In its lines 2 and 3 the component passes <b>itself</b> (<code>c</code>) and the area to paint, which is everything the algorithm needs.</p><p><b>LineBorder</b> is a concrete strategy. In its lines 2 and 3 it keeps its own data (colour, thickness); the component never sees it. Lines 11 to 13 are the algorithm: only LineBorder knows how to draw a line border.</p>',
 b:'<div id="ch12-border"></div>',after:'ch12_border',
 classes:[
  {k:'Border (strategy interface)',show:ch12_code(['public interface Border {','    void paintBorder(Component c, Graphics g,','            int x, int y, int width, int height);','    Insets getBorderInsets(Component c);','    boolean isBorderOpaque();','}'],[1,2]),why:'Three methods every border must provide.'},
  {k:'LineBorder (concrete strategy)',show:ch12_code(['public class LineBorder implements Border {','    private Color color;','    private int thickness;','','    public LineBorder(Color color, int thickness) {','        this.color = color;','        this.thickness = thickness;','    }','    public void paintBorder(Component c, Graphics g,','            int x, int y, int width, int height) {','        g.setColor(color);','        for (int i = 0; i < thickness; i++)','            g.drawRect(x+i, y+i, width-2*i-1, height-2*i-1);','    }','    public Insets getBorderInsets(Component c) {','        int t = thickness;','        return new Insets(t, t, t, t);','    }','    public boolean isBorderOpaque() { return true; }','}'],[1,2,10,11,12]),why:'No reference to JComponent is stored: the component arrives as the parameter c.'}],
 key:'Border declares paintBorder(c, g, x, y, width, height); LineBorder keeps its own color and thickness and holds the drawing algorithm.'},

{id:'context-code',s:2,t:'A border is an object',h:'The context only delegates',
 idea:'<p>Now the context. Line 2 holds one reference to the current Border: HAS-A instead of IS-A. Line 5, <code>setBorder()</code>, swaps the strategy, even while the program runs. Line 13, <code>paintBorder()</code>, only delegates, passing <code>this</code> so the border can read what it needs from the component. And line 20 is the point: JComponent has no border code left.</p>',
 b:ch12_code(ch12_CTX,[1,4,12,19]),
 ex:'<p>Simplified from <code>javax.swing.JComponent</code>: essentially what the real class does. The switch from the first attempt is gone.</p>',
 key:'JComponent stores private Border border, swaps it in setBorder(), and paintBorder() calls border.paintBorder(this, g, 0, 0, getWidth(), getHeight()).'},

{id:'client-chooses',s:2,t:'A border is an object',h:'The client chooses the border',
 idea:'<p>Who decides which border a component wears? Not the component. The client creates a concrete strategy and hands it over:</p>'+
  ch12_code(['JButton ok = new JButton("OK");','ok.setBorder(new LineBorder(Color.BLUE, 2));','JPanel options = new JPanel();','options.setBorder(new TitledBorder("Options"));','JLabel status = new JLabel("Ready");','status.setBorder(new EtchedBorder());'],[1,3,5])+
  '<p>Now be the client: call <code>setBorder</code> on <code>ok</code> while it runs.</p>',
 b:'<div id="ch12-live"></div>',after:'ch12_live',
 ex:'<p>A mouse listener does <code>ok.setBorder(new LineBorder(Color.RED, 3))</code> on hover: the same button switches algorithm at run-time.</p>',
 key:'The client creates the concrete border and passes it to setBorder(); JComponent never needs to know which concrete class it got.'},

{id:'calls-flow',s:2,t:'A border is an object',h:'Watch the calls flow',
 idea:'<p>Follow one border through the system. The context forwards client requests to its strategy, and the strategy needs data to work with. There are two ways to supply it: pass <b>parameters</b> (<code>x, y, width, height</code>), or pass the <b>context itself</b> (<code>this</code>) so the strategy can call back. Swing does both. Step through.</p>',
 b:'<div id="ch12-seq"></div><div id="ch12-trace"></div>',after:'ch12_seq',
 steps:[
  {show:'<p><b>1</b> client to ok: <code>setBorder(line)</code>. The client chooses; ok stores the object.</p>',why:'After this the client talks to the context only.'},
  {show:'<p><b>2-3</b> <code>repaint()</code> makes ok paint; ok calls <code>line.paintBorder(this, g, 0, 0, w, h)</code>.</p>',why:'Data goes in as parameters plus this; LineBorder stores no reference to ok.'},
  {show:'<p><b>4-6</b> client calls <code>setBorder(dashed)</code>; the next paint goes to DashedBorder.</p>',why:'Only the client switched. No border ever called setBorder().'}],
 key:'Context forwards paintBorder to the strategy, passing data as parameters and this; only the client calls setBorder().'},

{id:'check-delegate',s:2,t:'Check · The context',h:'Complete paintBorder()',
 q:'<pre class="code">protected void paintBorder(Graphics g) {\n    if (border != null) {\n        ____\n    }\n}</pre>Which line fills the blank in JComponent?',
 o:['<code>border.paintBorder(this, g, 0, 0,<br>getWidth(), getHeight());</code>','<code>switch (borderType) { ... }</code>','<code>paintLineBorder(g);</code>','<code>border = new LineBorder(<br>Color.BLUE, 2);</code>'],
 a:0,why:'delegate to the current strategy and pass this plus the area.',
 whyNot:{1:'That is the first attempt the pattern removes.',2:'JComponent has no drawing code left.',3:'The client picks the border through setBorder(); the context does not create it.'},
 hint:'The context delegates.',src:'Generated: '+ch12_SLIDES+', slide 9'},

/* ===================== 3 Adding a border ===================== */
{id:'payoff',s:3,t:'Adding a border',h:'Payoff: one new class',
 idea:ch12_here('the earlier change request, done the Strategy way.')+'<p>Remember the DashedBorder request that cost so much? Now it is one new class, used with <code>ok.setBorder(new DashedBorder());</code>. JComponent and every existing border: <b>unchanged</b>.</p><p>An application developer can write it outside Swing. Compare adding WinnerState in the State chapter, where one existing state had to change. Strategies do not know about each other, so none changes here.</p>',
 b:ch12_code(['public class DashedBorder implements Border {','    private final Stroke dashes = new BasicStroke(1f, BasicStroke.CAP_BUTT,','            BasicStroke.JOIN_MITER, 10f, new float[] {6f, 4f}, 0f);','','    public void paintBorder(Component c, Graphics g,','            int x, int y, int width, int height) {','        Graphics2D g2 = (Graphics2D) g;','        g2.setStroke(dashes);','        g2.drawRect(x, y, width - 1, height - 1);','    }','    public Insets getBorderInsets(Component c) { return new Insets(1, 1, 1, 1); }','    public boolean isBorderOpaque() { return false; }','}'],[0]),
 key:'Adding DashedBorder = one new class plus the client line that uses it; no existing class changes: open for extension, closed for modification.'},

{id:'before-after',s:3,t:'Adding a border',h:'Before vs after: who changes?',
 idea:'<p>Put the designs side by side and ask one question: what must change when a new border type arrives?</p><table class="plain"><tr><th></th><th>Before (switch)</th><th>After (Strategy)</th></tr>'+
  '<tr><td>Where is the border chosen?</td><td>A type code checked in a switch</td><td>The Border object the client passed in</td></tr>'+
  '<tr><td>Where is the drawing code?</td><td>Inside JComponent</td><td>One class per border</td></tr>'+
  '<tr><td>Change at run-time</td><td>Possible, but JComponent must know every type</td><td><code>setBorder(new ...)</code></td></tr>'+
  '<tr><td>Adding a border type</td><td>Edit JComponent</td><td>Add one class; JComponent untouched</td></tr></table>',
 b:'<div id="ch12-change"></div>',after:'ch12_change',
 key:'Switch: edit JComponent in many places. Subclasses: one new class per component. Strategy: one new class, nothing else changes.'},

{id:'check-change',s:3,t:'Check · Adding a border',h:'Which classes changed?',
 q:'Adding DashedBorder in the Strategy design required changing which existing classes?',
 o:['None; one new class plus the client code that uses it','JComponent and the Border interface','Every concrete border','JComponent only'],
 a:0,why:'changes to JComponent or any existing border: none.',
 whyNot:{1:'DashedBorder implements the same interface; nothing in it changes.',2:'Strategies don\'t know about each other.',3:'JComponent only knows Border, never a concrete class.'},
 hint:'Do strategies know each other?',src:'Generated: '+ch12_SLIDES+', slides 12 and 22'},

/* ===================== 4 The pattern ===================== */
{id:'intent',s:4,t:'The pattern',h:'The intent, word for word',
 idea:ch12_here('the formal definition of what you just built.')+'<div class="def"><b>Strategy intent.</b> <mark>Define a family of algorithms, encapsulate each one, and make them interchangeable. Strategy lets the algorithm vary independently from clients that use it.</mark> Also known as: <b>Policy</b>.</div><p>Strategy is the alternative to subclassing: composition (HAS-A) instead of inheritance (IS-A). The table ties each phrase of the definition to the border example.</p>',
 b:'<table class="plain"><tr><th>Phrase</th><th>In the border example</th></tr>'+
  '<tr><td>a family of algorithms</td><td>LineBorder, EtchedBorder, TitledBorder, DashedBorder ...</td></tr>'+
  '<tr><td>encapsulate each one</td><td>one class per border, all behind the Border interface</td></tr>'+
  '<tr><td>make them interchangeable</td><td><code>setBorder(...)</code> accepts any of them, even at run-time</td></tr>'+
  '<tr><td>vary independently from clients</td><td>JComponent does not change when a border is added</td></tr></table>',
 key:'Intent: define a family of algorithms, encapsulate each one, and make them interchangeable; the algorithm varies independently from clients that use it.'},

{id:'check-intent',s:4,t:'Check · Intent',h:'Which pattern?',
 q:'When a class has a method that can be invoked in several ways, we can use the following pattern:',
 o:['Decorator','Strategy','Law of Demeter','None of the above'],
 a:1,why:'Each way of doing the job becomes its own class behind one interface, and the context uses one.',
 whyNot:{0:'Decorator adds behaviour on top of an object; it doesn\'t choose between algorithms.',2:'Law of Demeter is a principle about whom to talk to, not a pattern.',3:'Strategy fits.'},
 hint:'Several interchangeable ways to do one job.',src:'Past exam: S1 (b)'},

{id:'structure',s:4,t:'The pattern',h:'Structure and roles',
 idea:'<p>Every Strategy design has the same three roles. The borders fill them like this.</p><table class="plain"><tr><th>Role</th><th>Border example</th><th>Duty</th></tr>'+
  '<tr><td><b>Context</b></td><td>JComponent (JButton, JPanel, JLabel)</td><td>Is configured with a ConcreteStrategy and keeps a reference to it. May let the strategy access its data.</td></tr>'+
  '<tr><td><b>Strategy</b></td><td>Border (interface)</td><td>Declares the interface common to all supported algorithms.</td></tr>'+
  '<tr><td><b>ConcreteStrategy</b></td><td>LineBorder, EtchedBorder, TitledBorder, DashedBorder</td><td>Implements the algorithm using the Strategy interface.</td></tr>'+
  '<tr><td>contextInterface()</td><td>paintBorder(g)</td><td rowspan="2">The context forwards client requests to its strategy.</td></tr>'+
  '<tr><td>algorithmInterface()</td><td>border.paintBorder(this, g, ...)</td></tr></table>',
 b:'<div id="ch12-gof"></div>',after:'ch12_gof',
 ex:'<p>Clients usually create a ConcreteStrategy and pass it to the context; after that they interact with the context only. GoF draws Strategy as an abstract class; in Java it is usually an interface.</p>',
 key:'Context (JComponent) holds a Strategy (Border); ConcreteStrategies (LineBorder, ...) implement algorithmInterface(); contextInterface() delegates.'},

{id:'applicability',s:4,t:'The pattern',h:'When to use it',
 idea:'<p>How do you recognise a job for Strategy? Look for these signs.</p>',
 b:'<table class="plain"><tr><th>Use Strategy when</th><th>Borders</th></tr>'+
  '<tr><td>Many related classes differ only in their behaviour</td><td>LineBorderButton and EtchedBorderButton differ only in how the border is drawn.</td></tr>'+
  '<tr><td>You need different variants of an algorithm</td><td>Line, etched, titled, dashed: many ways to draw a border.</td></tr>'+
  '<tr><td>An algorithm uses data that clients shouldn\'t know about</td><td>TitledBorder\'s font and title position stay inside the strategy.</td></tr>'+
  '<tr><td>A class picks its behaviour with many conditionals</td><td>The switch (borderType) of the first attempt: move each branch into its own class.</td></tr></table>',
 ex:'<p>The exam smell: a method with a type parameter and a branch per type, such as <code>processOrder(String paymentType)</code>.</p>',
 key:'Use Strategy for classes that differ only in behaviour, variants of an algorithm, data clients should not see, or many conditionals that pick behaviour.'},

{id:'consequences',s:4,t:'The pattern',h:'Benefits and liabilities',
 idea:'<p>No pattern is free. The left column is what you gain, the right column is what you pay.</p>',
 b:'<table class="plain"><tr><th>Benefits</th><th>Liabilities</th></tr>'+
  '<tr><td><b>Families of related algorithms</b>: common code can go in a base class, e.g. AbstractBorder</td><td><b>Clients must know the strategies</b>: to pick LineBorder or EtchedBorder, the client must know how they differ</td></tr>'+
  '<tr><td><b>An alternative to subclassing</b>: no LineBorderButton / EtchedBorderPanel explosion</td><td><b>Communication overhead</b>: the interface passes data some strategies ignore, e.g. EmptyBorder draws nothing</td></tr>'+
  '<tr><td><b>Eliminates conditional statements</b>: no switch on a border type</td><td><b>More objects</b>: one per use; stateless strategies can be shared (BorderFactory)</td></tr>'+
  '<tr><td><b>A choice of implementations</b>: same behaviour, different trade-offs (speed vs. memory)</td><td><b>More classes</b>: one per algorithm, plus the interface</td></tr>'+
  '<tr><td><b>Behaviour can change at run-time</b>: setBorder(...) at any time</td><td></td></tr></table>',
 key:'Benefits: algorithm families, alternative to subclassing, no conditionals, choice of implementations, run-time change. Liabilities: clients must know strategies, communication overhead, more objects, more classes.'},

{id:'check-liability',s:4,t:'Check · Consequences',h:'Which one is a liability?',
 q:'Which of these is a <b>liability</b> of the Strategy pattern?',
 o:['Clients must know how the strategies differ to pick one','It eliminates conditional statements','Behaviour can change at run-time','It is an alternative to subclassing'],
 a:0,why:'to pick LineBorder or EtchedBorder, the client must know how they differ.',
 whyNot:{1:'A benefit: no switch on a border type.',2:'A benefit: setBorder(...) at any time.',3:'A benefit: no class explosion.'},
 hint:'Who has to choose?',src:'Generated: '+ch12_SLIDES+', slide 17'},

{id:'jdk',s:4,t:'The pattern',h:'Strategy in the JDK',
 idea:'<p>You have probably used Strategy already. <b>Layout managers.</b> A <code>Container</code> HAS-A <code>LayoutManager</code> and delegates positioning its children to it. Predefined strategies: FlowLayout, BorderLayout, GridLayout, CardLayout, GridBagLayout; you can also write your own. Defaults: a JPanel uses FlowLayout; a JFrame\'s content pane uses BorderLayout.</p>'+
  '<p><b>Sorting with a Comparator.</b> The list is the context; the comparator is the interchangeable comparison algorithm.</p>',
 b:ch12_code(['// layout: Container = context, LayoutManager = strategy','JPanel panel = new JPanel();          // FlowLayout by default','panel.setLayout(new GridLayout(2, 3)); // swap the strategy','','// sorting: list = context, Comparator = strategy','names.sort(Comparator.comparing(String::length));'],[2,5]),
 key:'Layout managers (Container HAS-A LayoutManager) and Comparator in sort() are Strategy in the JDK; JPanel defaults to FlowLayout, a JFrame content pane to BorderLayout.'},

{id:'csharp',s:4,t:'The pattern',h:'The GoF sample code (C#)',
 idea:'<p>The classic textbook sample uses the standard names. <code>Strategy</code> is an abstract class with <code>AlgorithmInterface()</code>; the Context receives its strategy in the <b>constructor</b>, and <code>ContextInterface()</code> delegates. Main makes three contexts, one per strategy.</p>',
 b:'<div id="ch12-csharp"></div>',after:'ch12_csharp',
 classes:[
  {k:'Strategy and ConcreteStrategyA, B, C',show:ch12_code(['abstract class Strategy {','    public abstract void AlgorithmInterface();','}','class ConcreteStrategyA : Strategy {','    public override void AlgorithmInterface() {','        Console.WriteLine("Called ConcreteStrategyA.AlgorithmInterface()");','    }','}','// ConcreteStrategyB and ConcreteStrategyC: the same, with B and C'],[1]),why:'Each concrete strategy knows nothing about the Context.'},
  {k:'Context',show:ch12_code(['class Context {','    private Strategy _strategy;','    // Constructor','    public Context(Strategy strategy) {','        this._strategy = strategy;','    }','    public void ContextInterface() {','        _strategy.AlgorithmInterface();','    }','}'],[4,7]),why:'ContextInterface() just delegates; it does not pass this here.'},
  {k:'Main and output',show:ch12_code(['Context context;','context = new Context(new ConcreteStrategyA());','context.ContextInterface();','context = new Context(new ConcreteStrategyB());','context.ContextInterface();','context = new Context(new ConcreteStrategyC());','context.ContextInterface();'])+'<pre class="code" data-lang="plain">Called ConcreteStrategyA.AlgorithmInterface()\nCalled ConcreteStrategyB.AlgorithmInterface()\nCalled ConcreteStrategyC.AlgorithmInterface()</pre>',why:'Three lines: the client chose each strategy.'}],
 key:'GoF C#: abstract Strategy.AlgorithmInterface(); Context takes the strategy in its constructor and ContextInterface() calls _strategy.AlgorithmInterface().'},

/* ===================== 5 Using Strategy ===================== */
{id:'weapon-activity',s:5,t:'Using Strategy',h:'A game character chooses a weapon',
 idea:ch12_here('applying the pattern to new problems, the way exams do.')+
  '<p>Try the pattern on a fresh problem, the way an exam would. In a game, the main character can attack with a knife, a pistol, a machine gun, or nothing at all. How do you apply Strategy?</p>'+
  '<p><b>Solution.</b> Context = <code>Character</code>, Strategy = <code>Weapon</code>, ConcreteStrategies = Knife, Pistol, MachineGun, NoWeapon. <code>attack(target) { weapon.useOn(target); }</code> The strategy changes at run-time when the player picks up a weapon: <code>setWeapon(...)</code>.</p>',
 b:'<div id="ch12-weapon"></div>',after:'ch12_weapon',
 ex:'<p><b>NoWeapon</b> avoids <code>if (weapon == null)</code>: "none" is just another strategy.</p>',
 key:'Character HAS-A Weapon and delegates attack(target) to weapon.useOn(target); NoWeapon makes "none" one more strategy.'},

{id:'payment-exam',s:5,t:'Using Strategy',h:'Exam: the payment processor',
 idea:'<p>A classic exam question shows this design and asks which pattern makes it more maintainable. <code>OrderProcessor</code> (orderAmount, paymentInfo, paymentProcessor; <code>processOrder(paymentType : String) : boolean</code>) aggregates <code>PaymentProcessor</code> (<code>processMadaPayment(amount, paymentInfo)</code>, <code>processVisaPayment(amount, paymentInfo)</code>).</p><p>Spot the smell: a type string and one method per type. A new payment type means a new method plus another branch, which breaks Open-Closed, just like the border switch. The answer is <b>Strategy</b>. Switch to the redesign.</p>',
 b:'<div id="ch12-pay"></div>',after:'ch12_pay',
 classes:[
  {k:'Before: one method per type',show:ch12_code(['public boolean processOrder(String paymentType) {','    if (paymentType.equals("MADA"))','        return paymentProcessor.processMadaPayment(orderAmount, paymentInfo);','    else if (paymentType.equals("VISA"))','        return paymentProcessor.processVisaPayment(orderAmount, paymentInfo);','    return false;   // + a branch for every new type','}'],[1,3]),why:'Same smell as the border switch: a type code and a branch per type.'},
  {k:'After: Strategy',show:ch12_code(['public interface PaymentStrategy {','    boolean pay(double amount, PaymentInfo info);','}','public class MadaPayment implements PaymentStrategy { ... }','public class VisaPayment implements PaymentStrategy { ... }','','public class OrderProcessor {          // context','    private PaymentStrategy payment;','    public void setPayment(PaymentStrategy p) { payment = p; }','    public boolean processOrder() {','        return payment.pay(orderAmount, paymentInfo);','    }','}'],[7,10]),why:'A new payment type (say ApplePay) is one new class; OrderProcessor is untouched.'}],
 key:'A type string plus one method per payment type is the Strategy smell: PaymentStrategy with pay(amount, info), one class per type, OrderProcessor holds one.'},

{id:'with-others',s:5,t:'Using Strategy',h:'Strategy with other patterns',
 idea:'<p>Exams like to pair Strategy with a second pattern, and each part answers a different need.</p>'+
  '<ul><li><b>Strategy + Factory</b>: the factory creates strategy objects for dynamic algorithm selection (for example from a setting or the user\'s choice); the context uses whatever it gets. Swing\'s <code>BorderFactory</code> also shares stateless borders.</li>'+
  '<li><b>Facade + Strategy</b>: "let the user choose from different ways to encrypt" is Strategy; "encryption involves several classes, simplify access" is Facade, one simple entry point in front of them.</li></ul>',
 b:'<div id="ch12-mix"></div>',after:'ch12_mix',
 classes:[
  {k:'Strategy + Factory',show:ch12_code(['class PaymentFactory {','    static PaymentStrategy create(String type) {','        switch (type) {','            case "MADA": return new MadaPayment();','            case "VISA": return new VisaPayment();','            default: throw new IllegalArgumentException(type);','        }','    }','}','order.setPayment(PaymentFactory.create(userChoice));'],[1,9]),why:'The choice is made in one place at creation; the context still never branches.'},
  {k:'Facade + Strategy',show:ch12_code(['class EncryptionFacade {                 // facade: one simple entry point','    private KeyStore keys = new KeyStore();','    private Encoder encoder = new Encoder();','    private EncryptionStrategy algorithm;   // strategy: AES, RSA, ...','    public void setAlgorithm(EncryptionStrategy a) { algorithm = a; }','    public byte[] encrypt(byte[] data) {','        Key k = keys.load();','        return encoder.encode(algorithm.encrypt(data, k));','    }','}'],[3,7]),why:'The client calls one encrypt(); the facade hides the helper classes and delegates the algorithm.'}],
 key:'Factory creates the strategy objects (dynamic algorithm selection); Facade simplifies access to several classes while a Strategy picks the algorithm.'},

{id:'check-factory',s:5,t:'Check · Strategy with Factory',h:'How do they work together?',
 q:'How do the Strategy and Factory patterns work together?',
 o:['Strategy creates factory objects for object creation','Factory ensures a single instance of strategy objects','Factory creates strategy objects for dynamic algorithm selection','Strategy provides a way to access elements of a collection'],
 a:2,why:'The factory decides which concrete strategy object to create; the context uses it.',
 whyNot:{0:'Backwards: the factory creates the strategies.',1:'That describes Singleton.',3:'That describes Iterator.'},
 hint:'Who creates whom?',src:'Past exam: S1 (c)'},

/* ===================== 6 State or Strategy ===================== */
{id:'vs-state',s:6,t:'State or Strategy',h:'Same diagram, different intent',
 idea:'<p>Last time we saw the gumball machine; now compare it with the border. The class diagrams match, so the difference is intent.</p><table class="plain"><tr><th></th><th>State</th><th>Strategy</th></tr>'+
  '<tr><td>Intent</td><td>Change behaviour when the internal state changes</td><td>Choose one of several interchangeable algorithms</td></tr>'+
  '<tr><td>Who picks?</td><td>The states / context, as actions happen</td><td><b>The client</b>, e.g. setBorder(...)</td></tr>'+
  '<tr><td>How often?</td><td>All the time: the object\'s life cycle</td><td>Rarely: usually set once, at configuration</td></tr>'+
  '<tr><td>Know each other?</td><td>Yes, a state names its successor</td><td><b>No</b>, strategies are independent</td></tr>'+
  '<tr><td>Client knows concretes?</td><td>No</td><td><b>Yes</b>, it must choose one</td></tr>'+
  '<tr><td>Example</td><td>Gumball machine states</td><td>Borders, layout managers, comparators</td></tr></table>',
 b:'<div id="ch12-vs"></div>',after:'ch12_vs',
 key:'Same class diagram. State: the states switch the context and hold a back reference. Strategy: the client picks, strategies are independent and need no back reference.'},

{id:'check-backref',s:6,t:'Check · State or Strategy',h:'A back reference?',
 q:'True or false: [Strategy Pattern] The Concrete Strategy class should have a back reference to the context class.',
 o:['False','True'],
 a:0,why:'A strategy is just an interchangeable algorithm; the context holds it and passes whatever data it needs (as parameters, or this for one call). The back reference that lets a class call setState() belongs to State.',
 whyNot:{1:'That describes State, where each state holds the machine so it can call setState().'},
 hint:'Who calls setBorder()?',src:'Past exam: S1 (a) (marked by our reading)'},

{id:'check-vs',s:6,t:'Check · State or Strategy',h:'Who picks the next one?',
 q:'True or False: in the Strategy pattern, a ConcreteStrategy usually decides which strategy the context uses next.',
 o:['True','False'],
 a:1,why:'False, that describes State. In Strategy the client chooses, and strategies don\'t know each other.',
 whyNot:{0:'A border never calls setBorder(); only the client does.'},
 hint:'Strategies are independent.',src:'Generated: '+ch12_SLIDES+', slide 22'},

/* ===================== 7 Mixed review ===================== */
{id:'summary',s:7,t:'Mixed review',h:'Summary on one screen',
 idea:'<table class="plain"><tr><td>Intent</td><td>Define a family of algorithms, encapsulate each one, and make them interchangeable. Strategy lets the algorithm vary independently from clients that use it.</td></tr>'+
  '<tr><td>Roles</td><td>Context (JComponent), Strategy (Border), ConcreteStrategy (LineBorder, EtchedBorder, TitledBorder, DashedBorder)</td></tr>'+
  '<tr><td>Context</td><td><code>private Border border;</code> + <code>setBorder(b)</code>; <code>paintBorder(g) { border.paintBorder(this, g, ...); }</code></td></tr>'+
  '<tr><td>Client</td><td><code>ok.setBorder(new LineBorder(Color.BLUE, 2));</code> swap any time</td></tr>'+
  '<tr><td>Smell</td><td>switch on a type code, or a subclass per behaviour</td></tr>'+
  '<tr><td>New algorithm</td><td>one new class, no existing class changes (OCP)</td></tr>'+
  '<tr><td>Principles</td><td>encapsulate what varies; composition over inheritance; program to an interface</td></tr>'+
  '<tr><td>Price</td><td>clients must know strategies, communication overhead, more objects, more classes</td></tr>'+
  '<tr><td>vs State</td><td>client picks, strategies independent, no back reference</td></tr></table>',
 key:'Context HAS-A Strategy and delegates; the client picks and can swap; a new algorithm is one new class.'},

{id:'check-mixed-a',s:7,t:'Check · Mixed review',h:'Which pattern fits the payment processor?',
 q:'You are required to implement a payment processor: <code>OrderProcessor</code> with <code>processOrder(paymentType : String)</code> uses a <code>PaymentProcessor</code> with <code>processMadaPayment(...)</code> and <code>processVisaPayment(...)</code>. Which design pattern can you use to make your implementation more maintainable?',
 o:['Decorator','Strategy','Singleton','Factory method'],
 a:1,why:'Each payment type becomes its own class implementing PaymentStrategy; OrderProcessor holds one and calls it.',
 whyNot:{0:'Decorator adds responsibilities on top; nothing here is wrapped.',2:'One instance is not the problem.',3:'Creating objects is not the problem; choosing the algorithm is.'},
 hint:'One method per type is the smell.',src:'Past exam: S2 (a) (Final, Term 241)'},

{id:'check-mixed-b',s:7,t:'Check · Mixed review',h:'One swapped word',
 q:'Which statement about the border design is true?',
 o:['The client creates the concrete border and passes it to setBorder().','JComponent must know every concrete border class.','A border can only be chosen at compile time.','Each concrete border keeps a reference to JComponent so it can call setBorder().'],
 a:0,why:'the client creates a concrete strategy and hands it to the context.',
 whyNot:{1:'JComponent knows only the Border interface.',2:'setBorder() swaps it at run-time.',3:'Strategies need no back reference; the component arrives as the parameter c.'},
 hint:'Watch for "must", "only" and "every".',src:'Generated: written for this deck from '+ch12_SLIDES+', slides 9 and 10'},

{id:'concept-index',s:7,t:'Concept index',h:'Jump to the slide that explains each idea',
 idea:'<p>Each idea has one home slide. Use this list to jump back when you revise.</p>',
 b:'<table class="plain"><tr><th>Idea</th><th>Home slide</th></tr>'+
  '<tr><td>The switch version and the change request</td><td>First attempt: a switch in paintBorder()</td></tr>'+
  '<tr><td>Subclassing and class explosion</td><td>Second attempt: a subclass per border</td></tr>'+
  '<tr><td>Principles behind the fix</td><td>What went wrong, and three principles</td></tr>'+
  '<tr><td>Class diagram (JComponent HAS-A Border)</td><td>The new design: a border is an object</td></tr>'+
  '<tr><td>Border and LineBorder code</td><td>The strategy: Border and LineBorder</td></tr>'+
  '<tr><td>JComponent (Context) code</td><td>The context only delegates</td></tr>'+
  '<tr><td>Client code, run-time swap</td><td>The client chooses the border</td></tr>'+
  '<tr><td>Passing data to the strategy</td><td>Watch the calls flow</td></tr>'+
  '<tr><td>Adding DashedBorder (OCP)</td><td>Payoff: one new class</td></tr>'+
  '<tr><td>Intent (exact words)</td><td>The intent, word for word</td></tr>'+
  '<tr><td>Roles, structure</td><td>Structure and roles</td></tr>'+
  '<tr><td>Applicability, consequences</td><td>When to use it / Benefits and liabilities</td></tr>'+
  '<tr><td>Weapon example, payment exam question</td><td>A game character chooses a weapon / Exam: the payment processor</td></tr>'+
  '<tr><td>Strategy with Factory and Facade</td><td>Strategy with other patterns</td></tr>'+
  '<tr><td>State vs Strategy</td><td>Same diagram, different intent</td></tr></table>'},


/* ---- exam questions as checks ---- */
{id:'check-practice-1f',s:7,t:'Check · Mixed review',h:'True or false',
 q:"[Strategy Pattern] The Strategy pattern replaces conditional statements that select an algorithm with composition.",
 o:['True','False'],
 a:0,why:"Each algorithm becomes its own class; the context holds one and delegates to it.",
 whyNot:{1:"The if/else chain is replaced by an object the context holds."},
 hint:"What replaces the if/else?",src:"Practice exam: Q1 (f), practice final"},

{id:'finish',s:7,t:'Finish',finish:true}
);
