/* SWE 316 Chapter 12: practice questions (docs/BRIEF-NEW-CHAPTER.md section 5.6).
   Past items keep their original wording from the past exam bank. New items are marked "Written for this deck". */
var QB_INFO={title:'Practice questions',chapter:'Chapter 12',skipped:'',acts:[{id:'CA12-WPN1'}]};
var ch12_PQ='the past exam bank';
var ch12_QS='Ch12 slides (Lecture-12 - Strategy Design Pattern.pptx)';
var ch12_PAYFIG='<pre class="code" data-lang="plain">OrderProcessor                      PaymentProcessor\n  orderAmount                         processMadaPayment(amount, paymentInfo)\n  paymentInfo           &lt;&gt;-------&gt;    processVisaPayment(amount, paymentInfo)\n  paymentProcessor\n  processOrder(paymentType : String) : boolean</pre>';

QB.push(
/* ---------- past exam and quiz items ---------- */
{id:'SW12-S1a',imp:1,keyWhy:'Asked on 3 papers: Quiz S1, Quiz 2 T251, Final 232 (strategy has no back reference)',from:'past',sec:6,kind:'tf',form:'Original: true or false',src:'Old quiz (Quizzes, Terms 231 to 251, in '+ch12_PQ+'), question S1 (a)',ansFrom:'ours',
 prompt:'<p>Mark the statement as true or false.</p>',
 st:[{t:'[Strategy Pattern] The Concrete Strategy class should have a back reference to the context class.',a:false,why:'A strategy is just an interchangeable algorithm; the context holds it and calls it, passing whatever data it needs. It doesn\'t need to know the context. That is the key contrast with State, where each state does hold the context so it can call setState(). (My reading: the photographed copy left this one unmarked.)'}],
 why:'Same class diagram, different intent: only State needs the back reference.'},

{id:'SW12-S1b',imp:1,keyWhy:'Core point: Strategy intent, one interface many ways',from:'past',sec:4,kind:'mcq',form:'Original: multiple choice',src:'Old quiz (Quizzes, Terms 231 to 251, in '+ch12_PQ+'), question S1 (b)',ansFrom:'ours',
 prompt:'<p>When a class has a method that can be invoked in several ways, we can use the following pattern:</p>',
 o:['Decorator','Strategy','Law of Demeter','None of the above'],a:1,
 whyNot:{0:'Decorator adds behaviour on top of an object; it doesn\'t choose between algorithms.',2:'A design principle, not a pattern for choosing algorithms.',3:'Strategy fits.'},
 why:'Strategy: each way of doing the job becomes its own class behind one interface, and the context picks one.'},

{id:'SW12-S1c',from:'past',sec:5,kind:'mcq',form:'Original: multiple choice',src:'Old quiz (Quizzes, Terms 231 to 251, in '+ch12_PQ+'), question S1 (c)',ansFrom:'ours',
 prompt:'<p>How do the Strategy and Factory patterns work together?</p>',
 o:['Strategy creates factory objects for object creation','Factory ensures a single instance of strategy objects','Factory creates strategy objects for dynamic algorithm selection','Strategy provides a way to access elements of a collection'],a:2,
 whyNot:{0:'Backwards: the factory creates the strategies.',1:'B describes Singleton.',3:'D describes Iterator.'},
 why:'The factory decides which concrete strategy object to create (for example from a setting or user choice), and the context uses it.'},

{id:'SW12-S2a',from:'past',sec:5,kind:'mcq',form:'Original: multiple choice on a diagram',src:'Old final (Final, Term 241, in '+ch12_PQ+'), question S2 (a)',ansFrom:'ours',
 prompt:'<p>You are required to implement a payment processor. A possible implementation would be as shown in the diagram below. Which design pattern can you use to make your implementation more maintainable?</p>'+ch12_PAYFIG,
 o:['Decorator','Strategy','Singleton','Factory method','None of the above'],a:1,
 whyNot:{0:'Nothing is wrapped to add responsibilities.',2:'The number of instances is not the problem.',3:'Creating objects is not the problem; choosing the payment algorithm is.',4:'Strategy fits.'},
 why:'Strategy. Each payment type (Mada, Visa, and any new one) becomes its own class implementing a PaymentStrategy interface with pay(amount, info). OrderProcessor holds one and calls it, so a new payment type is a new class, not a new method plus another branch on the paymentType string (that\'s the OCP and control-coupling problem in this design).'},

{id:'SW12-S2b',from:'past',sec:5,kind:'mcq',form:'Original: multiple choice',src:'Old final (Final, Term 241, in '+ch12_PQ+'), question S2 (b)',ansFrom:'ours',
 prompt:'<p>You are developing an application that lets the user choose from different ways to encrypt data. Because encryption involves interfacing with several classes, you want to simplify access to the encryption process. Which would be the best way to proceed?</p>',
 o:['Use strategy with singleton','Use strategy with observer','Use façade with strategy','Use façade with observer','Use façade with singleton'],a:2,
 whyNot:{0:'Nothing needs a single instance.',1:'Nothing needs to be notified of changes.',3:'Façade is right, but the choice of encryption algorithm is Strategy, not Observer.',4:'Singleton does not give a choice of algorithms.'},
 why:'Two needs, two patterns: "choose from different ways to encrypt" is Strategy (one class per algorithm), and "simplify access to several classes" is Façade (one simple entry point in front of them).'},

/* ---------- class activity ---------- */
{id:'CA12-WPN1',from:'new',sec:5,kind:'written',act:'Choosing a Weapon',label:'Weapon',slideId:'weapon-activity',hint:'What is the Context? the Strategy? When does the strategy change?',form:'Class activity: design',src:ch12_QS+', slides 19 and 20',ansFrom:'ours',
 prompt:'<p>You are building a game where the main character (you) can attack other characters (computer). Various weapons can be used: knife, pistol, machine gun, or none. How can you apply the strategy pattern in this game? Name the roles and write the context\'s attack method.</p>',
 model:'<p>Context = <code>Character</code> with <code>private Weapon weapon;</code>, <code>setWeapon(Weapon w)</code> and <code>attack(target) { weapon.useOn(target); }</code>. Strategy = interface <code>Weapon</code> with <code>useOn(target)</code>. ConcreteStrategies = <code>Knife</code>, <code>Pistol</code>, <code>MachineGun</code>, <code>NoWeapon</code>. The strategy changes at run-time when the player picks up a weapon (<code>setWeapon(...)</code>).</p>',
 points:['Character is the Context, holding a Weapon','Weapon interface with useOn(target)','Knife, Pistol, MachineGun, NoWeapon implement it','attack(target) delegates: weapon.useOn(target)','NoWeapon avoids if (weapon == null)'],
 why:'Slide 20: "none" is just another strategy.'},

/* ---------- new items ---------- */
{"id": "SW12-N1", "from": "new", "sec": 4, "kind": "fill", "form": "Match the roles", "src": "Written for this deck from Ch12 slides (Lecture-12 - Strategy Design Pattern.pptx), slide 14", "ansFrom": "ours", "prompt": "<p>In Swing, a JComponent draws its border through a Border interface, and LineBorder and TitledBorder are classes that implement it.</p><p>Map the Swing border classes onto the Strategy roles.</p>", "parts": [{"label": "JComponent", "sel": ["Context", "Strategy", "ConcreteStrategy", "Client"], "a": 0}, {"label": "Border", "sel": ["Context", "Strategy", "ConcreteStrategy", "Client"], "a": 1}, {"label": "TitledBorder", "sel": ["Context", "Strategy", "ConcreteStrategy", "Client"], "a": 2}, {"label": "The code that calls ok.setBorder(new LineBorder(Color.BLUE, 2))", "sel": ["Context", "Strategy", "ConcreteStrategy", "Client"], "a": 3}], "why": "Slide 14 role table; slide 10: the client creates a concrete strategy and hands it to the context."},

{id:'SW12-N2',from:'new',sec:4,kind:'tf',form:'True or false: one swapped word',src:'Written for this deck from '+ch12_QS+', slides 13, 17 and 21',ansFrom:'ours',
 prompt:'<p>Mark each statement as true or false.</p>',
 st:[{t:'Strategy lets the algorithm vary independently from clients that use it.',a:true,why:'Slide 13, the intent.'},
     {t:'Strategy is an alternative to composition: it uses inheritance (IS-A) instead.',a:false,why:'Swapped: Strategy is an alternative to subclassing, composition (HAS-A) instead of inheritance (IS-A).'},
     {t:'In Strategy, the client never needs to know the concrete strategies.',a:false,why:'Liability on slide 17: clients must know the strategies to pick one. The context is the one that knows only the interface.'},
     {t:'Strategy is also known as Policy.',a:true,why:'Slide 13.'},
     {t:'A strategy usually changes all the time, as the object moves through its life cycle.',a:false,why:'That describes State. A strategy changes rarely, usually set once at configuration (slide 21).'}],
 why:'Watch the over-general words and the State/Strategy swaps.'},

{id:'SW12-N3',from:'new',sec:2,kind:'written',form:'Code completion: the context',src:'Written for this deck from '+ch12_QS+', slide 9',ansFrom:'ours',
 prompt:'<pre class="code">public abstract class JComponent extends Container {\n    ____                                   // (a) the current strategy\n\n    public void setBorder(Border border) {\n        ____                                   // (b)\n        revalidate();\n        repaint();\n    }\n    protected void paintBorder(Graphics g) {\n        if (border != null) {\n            ____                               // (c)\n        }\n    }\n}</pre><p>Fill in (a), (b) and (c).</p>',
 model:'<p>(a) <code>private Border border;</code></p><p>(b) <code>this.border = border;</code></p><p>(c) <code>border.paintBorder(this, g, 0, 0, getWidth(), getHeight());</code></p>',
 points:['Field typed by the interface Border, not LineBorder','setBorder stores the new strategy (swap at run-time)','paintBorder delegates and passes this plus the area'],
 why:'Slide 9, lines 2, 5 and 13.'},

{id:'SW12-N4',from:'new',sec:2,kind:'written',form:'Code writing: a concrete strategy',src:'Written for this deck from '+ch12_QS+', slides 8 and 12',ansFrom:'ours',
 prompt:'<p>Given the <code>Border</code> interface (<code>paintBorder(Component c, Graphics g, int x, int y, int width, int height)</code>, <code>getBorderInsets(Component c)</code>, <code>isBorderOpaque()</code>), write the skeleton of a new class <code>EmptyBorder</code> that draws nothing and takes no space. Which existing classes must change to use it?</p>',
 model:'<pre class="code">public class EmptyBorder implements Border {\n    public void paintBorder(Component c, Graphics g,\n            int x, int y, int width, int height) { }   // draws nothing\n    public Insets getBorderInsets(Component c) { return new Insets(0, 0, 0, 0); }\n    public boolean isBorderOpaque() { return false; }\n}</pre><p>No existing class changes; the client just calls <code>ok.setBorder(new EmptyBorder());</code></p>',
 points:['implements Border','implements all three methods','paintBorder body empty','No change to JComponent or other borders'],
 why:'Slide 12 (one new class) and slide 17 (communication overhead: EmptyBorder ignores the data it is passed).'},

{id:'SW12-N5',from:'new',sec:2,kind:'written',form:'Code repair: find two mistakes',src:'Written for this deck from '+ch12_QS+', slides 8 and 9',ansFrom:'ours',
 prompt:'<pre class="code">public abstract class JComponent extends Container {\n    private LineBorder border;\n    public void setBorder(LineBorder border) { this.border = border; }\n    protected void paintBorder(Graphics g) {\n        if (border instanceof LineBorder)\n            paintLineBorder(g);\n    }\n}</pre><p>This "Strategy" design has two mistakes. Find and fix them.</p>',
 model:'<p>1. The field and parameter are typed by a concrete strategy: use the interface, <code>private Border border;</code> and <code>setBorder(Border border)</code> (program to an interface), or no other border can be passed.</p><p>2. The context draws the border itself after a type check: delegate instead, <code>border.paintBorder(this, g, 0, 0, getWidth(), getHeight());</code></p>',
 points:['Type the field and setter by Border, not LineBorder','Replace the type check and drawing with delegation to border.paintBorder(this, g, ...)'],
 why:'Slide 6: program to an interface; slide 9: paintBorder() just delegates.'},

{"id": "SW12-N6", "imp": 1, "keyWhy": "Core point: why Strategy, cost of a switch on type (OCP)", "from": "new", "sec": 3, "kind": "mcq", "form": "Multiple choice: change impact", "src": "Written for this deck from Ch12 slides (Lecture-12 - Strategy Design Pattern.pptx), slides 4 and 12", "ansFrom": "ours", "prompt": "<p>Suppose a JComponent draws its border with a <code>switch (borderType)</code> inside itself, instead of using a Border interface. What does adding a DashedBorder require?</p>", "o": ["A new constant, a new case in every switch on the border type, and a new drawing method inside JComponent", "Only one new class DashedBorder", "One new subclass per component", "None of the above"], "a": 0, "whyNot": {"1": "That is the Strategy version.", "2": "That is the subclassing attempt.", "3": "A is right."}, "why": "Slide 4: lines 3, 11, 15 and 17; slide 12 compares the two."},

{"id": "SW12-N7", "from": "new", "sec": 1, "kind": "mcq", "form": "Multiple choice: principles", "src": "Written for this deck from Ch12 slides (Lecture-12 - Strategy Design Pattern.pptx), slide 6", "ansFrom": "ours", "prompt": "<p>Swing replaces a <code>switch (borderType)</code> inside JComponent with a Border interface and one class per border. Which design principles does this redesign apply?</p>", "o": ["Encapsulate what varies", "Favor composition over inheritance", "Program to an interface", "All of the above"], "a": 3, "whyNot": {"0": "True, but not the only one.", "1": "True, but not the only one.", "2": "True, but not the only one."}, "why": "Slide 6: all three. What varies is how a border is drawn; a component HAS-A border; it knows only Border."},

{id:'SW12-N8',from:'new',sec:4,kind:'fill',form:'Match: benefit or liability',src:'Written for this deck from '+ch12_QS+', slide 17',ansFrom:'ours',
 prompt:'<p>Mark each consequence of Strategy as a benefit or a liability.</p>',
 parts:[{label:'Eliminates conditional statements',sel:['Benefit','Liability'],a:0},
        {label:'Clients must know the strategies',sel:['Benefit','Liability'],a:1},
        {label:'Behaviour can change at run-time',sel:['Benefit','Liability'],a:0},
        {label:'Communication overhead',sel:['Benefit','Liability'],a:1},
        {label:'An alternative to subclassing',sel:['Benefit','Liability'],a:0},
        {label:'More objects',sel:['Benefit','Liability'],a:1}],
 why:'Slide 17.'},

{id:'SW12-N9',imp:1,keyWhy:'Asked on 3 papers: Quiz S1, Quiz 2 T251, Final 232 (State vs Strategy, back reference)',from:'new',sec:6,kind:'written',form:'Short answer: State vs Strategy',src:'Written for this deck from '+ch12_QS+', slide 21',ansFrom:'ours',
 prompt:'<p>State and Strategy have the same class diagram. Give two differences.</p>',
 model:'<p>(1) Who picks the concrete object: in Strategy the <b>client</b> chooses (e.g. <code>setBorder(...)</code>); in State the states or context switch automatically as actions happen. (2) Do concrete classes know each other: strategies are independent and need no back reference; a state names its successor and holds the context to call <code>setState()</code>. Also: a strategy changes rarely (set at configuration), a state changes all the time; the client knows the concrete strategies but not the concrete states.</p>',
 points:['Client picks the strategy; states switch themselves','Strategies independent; states know successors','No back reference in Strategy; State holds the context','Strategy set rarely; state changes all the time'],
 why:'Slide 21 table.'},

{id:'SW12-N10',from:'new',sec:4,kind:'written',form:'Short answer: data to the strategy',src:'Written for this deck from '+ch12_QS+', slides 15 and 22',ansFrom:'ours',
 prompt:'<p>Name two ways a Context can give its Strategy the data it needs.</p>',
 model:'<p>Pass the data as parameters of the strategy\'s method (<code>x, y, width, height</code>), or pass the context itself (<code>this</code>) so the strategy can call back for what it needs. Swing does both: <code>border.paintBorder(this, g, 0, 0, getWidth(), getHeight())</code>.</p>',
 points:['As parameters','Pass the context itself (this) so the strategy can call back'],
 why:'Slide 22 self-check 4.'},

{"id": "SW12-N11", "from": "new", "sec": 4, "kind": "mcq", "form": "Multiple choice: JDK examples", "src": "Written for this deck from Ch12 slides (Lecture-12 - Strategy Design Pattern.pptx), slide 18", "ansFrom": "ours", "prompt": "<p>Which of these is <b>not</b> an example of Strategy?</p>", "o": ["A Container delegating layout to its LayoutManager", "names.sort(...) with a Comparator", "A JComponent delegating painting to its Border", "A gumball machine moving from NoQuarterState to HasQuarterState"], "a": 3, "whyNot": {"0": "Slide 18: layout managers are strategies.", "1": "Slide 18: the comparator is the interchangeable comparison algorithm.", "2": "The main example of the lecture."}, "why": "The gumball machine is the State example (Lecture 11)."},

{id:'SW12-N12',from:'new',sec:4,kind:'mcq',form:'Multiple choice: applicability',src:'Written for this deck from '+ch12_QS+', slide 16',ansFrom:'ours',
 prompt:'<p>Use the Strategy pattern when:</p>',
 o:['Many related classes differ only in their behaviour','You need different variants of an algorithm','A class picks its behaviour with many conditionals','All of the above'],a:3,
 whyNot:{0:'Listed, but so are the others.',1:'Listed, but so are the others.',2:'Listed, but so are the others.'},
 why:'Slide 16 lists all three, plus: an algorithm uses data that clients shouldn\'t know about.'},

);

/* practice questions added: practice final and practice quiz (Term 251), and Decorator items */
QB.push(
{"id": "SW12-PF1f", "from": "practice", "sec": 2, "kind": "tf", "form": "Practice exam: true or false", "src": "Practice final exam (Term 251), question 1 (f)", "ansFrom": "sol", "prompt": "<p>Classify the following statement as True or False.</p>", "st": [{"t": "[Strategy Pattern] The Strategy pattern replaces conditional statements that select an algorithm with composition.", "a": true, "why": "Each algorithm becomes its own class, and the context holds one and delegates to it."}], "why": "Practice final, Q1 (f)."},

{"id": "SW12-PF8a", "imp": 1, "keyWhy": "Asked on 3 papers: Final 241, Midterm 241, Practice final (replace conditional/type string with Strategy)", "from": "practice", "sec": 3, "kind": "written", "form": "Practice exam: diagram", "src": "Practice final exam (Term 251), question 8 (a)", "ansFrom": "sol", "prompt": "<p>A navigation app builds routes as follows:</p><pre class=\"code\">1 class Navigator {\n2     public void buildRoute(String from, String to, String mode) {\n3         if (mode.equals(\"car\")) {\n4             // find the fastest roads\n5         } else if (mode.equals(\"walk\")) {\n6             // find walking paths\n7         } else if (mode.equals(\"bus\")) {\n8             // find bus lines\n9         }\n10     }\n11 }</pre><p>(a) Draw the class diagram after applying the Strategy pattern. Label the Context, Strategy, and Concrete Strategy classes. [3 marks]</p>", "model": "<p>Context: <b>Navigator</b>, holds a RouteStrategy and has setStrategy() and buildRoute(). Strategy: interface <b>RouteStrategy</b> with buildRoute(from, to). Concrete strategies: <b>CarStrategy, WalkStrategy, BusStrategy</b>, each implementing RouteStrategy. Navigator has a composition/association arrow to RouteStrategy; the three concrete classes have realization arrows (dashed, hollow triangle) to it.</p>", "points": ["Context = Navigator", "Strategy = RouteStrategy interface", "Concrete strategies = CarStrategy, WalkStrategy, BusStrategy", "Association from Navigator, realization arrows from the three classes"], "why": "Practice final, Q8 (a)."},

{"id": "SW12-PF8b", "imp": 1, "keyWhy": "Core point: write the context and swap strategy at runtime (Practice final)", "from": "practice", "sec": 3, "kind": "written", "form": "Practice exam: written answer", "src": "Practice final exam (Term 251), question 8 (b)", "ansFrom": "sol", "prompt": "<p>Consider this code:</p><pre class=\"code\">1 class Navigator {\n2     public void buildRoute(String from, String to, String mode) {\n3         if (mode.equals(\"car\")) {\n4             // find the fastest roads\n5         } else if (mode.equals(\"walk\")) {\n6             // find walking paths\n7         } else if (mode.equals(\"bus\")) {\n8             // find bus lines\n9         }\n10     }\n11 }</pre><p>(b) Write the Navigator (context) class of your design, and a few lines of client code that plan a car route and then switch to walking at runtime. [3 marks]</p>", "model": "<pre class=\"code\">class Navigator {\n    private RouteStrategy strategy;\n    public Navigator(RouteStrategy strategy) { this.strategy = strategy; }\n    public void setStrategy(RouteStrategy strategy) { this.strategy = strategy; }\n    public void buildRoute(String from, String to) {\n        strategy.buildRoute(from, to);      // delegation, no if-else\n    }\n}\n// client\nNavigator nav = new Navigator(new CarStrategy());\nnav.buildRoute(\"Home\", \"KFUPM\");\nnav.setStrategy(new WalkStrategy());        // switch at runtime\nnav.buildRoute(\"Home\", \"KFUPM\");</pre>", "points": ["Context holds a RouteStrategy field", "setStrategy switches at runtime", "buildRoute delegates with no if-else", "Client: car route, setStrategy(walk), route again"], "why": "Practice final, Q8 (b)."}
);
