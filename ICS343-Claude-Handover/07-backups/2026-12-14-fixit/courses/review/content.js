/* SWE 316 Chapter 17: Exam-eve review. One screen per topic, in course order, for the last hour before the final.
   Every intent is copied word for word from that chapter's intent slide; every diagram is redrawn from that chapter's
   structure figure (review/widgets.js). Slide ids are stable; never rename them. */
var LESSON={name:'Exam-eve review',
  sections:['Start','Principles','Singleton and Composite','State and Strategy','Observer and Facade','Command and Template Method','Look-alikes and traps','Mixed review'],
  keyPoints:[
   'Learn each intent word for word: true/false items swap one word (global/local, one-to-many/one-to-one, cohesion/coupling).',
   'State and Strategy share a diagram: a state switches itself and holds the context; a strategy is picked by the client and holds no back reference.',
   'Template Method uses inheritance and varies some steps; Strategy uses composition and swaps the whole algorithm at run time.',
   'Composite holds many children (a tree); Decorator wraps one object to add behaviour.',
   'Facade simplifies, Adapter converts, Command turns a request into an object.',
   'Read every "only", "never", "always" and "must" twice: most false statements are over-general.'],
  reading:'Chapters 4, 8, 9 and 11 to 16 of this deck'};

/* "Go back to" row: [[hash, text], ...]; the hashes are this deck's own slide addresses (chapter-slideid) */
function review_links(L){return '<p class="tk-links"><span class="tk-links-l">Go back to</span> '+L.map(function(x){return '<a class="tk-link" href="#'+x[0]+'">'+x[1]+'</a>'}).join('<span class="tk-sep">, </span>')+'</p>'}
function review_topic(def,vary,confuse,links){return '<div class="def">'+def+'</div><p class="review-pair"><b>Variants and trade-off.</b> '+vary+'</p><p class="review-pair"><b>Don\'t confuse with</b> '+confuse+'</p>'+review_links(links)}

S.push(
{id:'start',s:0,t:'SWE 316 · Exam-eve review',h:'The whole course on ten screens',hero:true,
 idea:'<p>This is the page for the last hour. Nothing here is new: every screen is one topic from the course, squeezed down to what the final actually asks.</p>'+
  '<p>Each topic screen gives you five things, always in the same order: the <b>intent</b> word for word (true/false questions swap a single word in it), the <b>class diagram</b> with the names you will see on the paper, the <b>key method</b> in a few lines of Java, the <b>variants and trade-off</b> in one line, and the <b>look-alike</b> it is most often confused with.</p>'+
  '<p>Read each screen once, then cover it and say the intent and draw the diagram from memory. If one will not come back, follow its "Go back to" link to the chapter that explains it in full. The last screens put the look-alikes side by side and list the trap words examiners use. Good luck tomorrow.</p>'},

/* ===================== 1 Principles ===================== */
{id:'ocp-coupling-cohesion',s:1,t:'Principles',h:'Open-Closed, coupling and cohesion',
 idea:review_topic('<b>Open-Closed.</b> <mark>A module should be open for extension but closed for modification.</mark><br><b>Coupling.</b> <mark>Coupling occurs when there are interdependencies between one module and another.</mark> Reduce it.<br><b>Cohesion.</b> <mark>A subsystem or module has high cohesion if it keeps together things that are related to each other, and keeps out other things.</mark> Increase it.',
  'Coupling, tightest to loosest: content, common, control, stamp, data. Cohesion: functional strongest, coincidental weakest.',
  'each other: coupling is <i>between</i> modules, cohesion <i>inside</i> one. Nor OCP with SRP (one reason to change).',
  [['ch4-ocp-definition','Open-Closed'],['ch4-coupling-types','the coupling ladder'],['ch4-concept-index','Chapter 4 index']]),
 b:'<div id="review-ocp"></div>'+review_code(['class DiscountManager {','    void processBookDiscount(BookDiscount discount) {','        discount.getBookDiscount();','    }','}','// new discount = one new class']),
 after:'review_uml',fig:'ocp'},

/* ===================== 2 Singleton and Composite ===================== */
{id:'singleton',s:2,t:'Singleton',h:'Singleton: one object, one global way in',
 idea:review_topic('<b>Singleton intent.</b> <mark>Ensure a class only has one instance, and provide a global point of access to it.</mark>',
  'Lazy (create on the first call) breaks with two threads; fix it with a <code>synchronized</code> getInstance (safe, every call pays the lock), early instantiation (made at class load, even if unused) or double locking (check, lock, check again).',
  '<b>a static utility class</b>: a Singleton is a real object reached through <code>getInstance()</code>; the constructor is <b>private</b>, the field and the method are <b>static</b>.',
  [['ch8-intent','the intent'],['ch8-concept-index','Chapter 8 index']]),
 b:'<div id="review-singleton"></div>'+review_code(['private static Singleton instance;','private Singleton() { }','public static Singleton getInstance() {','    if (instance == null)','        instance = new Singleton();','    return instance;','}']),
 after:'review_uml',fig:'singleton'},

{id:'composite',s:2,t:'Composite',h:'Composite: a group answers like one item',
 idea:review_topic('<b>Composite intent.</b> <mark>Compose objects into tree structures to represent part-whole hierarchies. Composite lets clients treat individual objects and compositions of objects uniformly.</mark>',
  '<b>Transparent</b>: add and remove in Component, uniform, but a leaf throws at run time. <b>Safe</b>: add and remove only in Composite, checked at compile time, but the interfaces differ.',
  '<b>Decorator</b>: both are a Component that holds a Component, but Composite holds <b>many</b> children (a tree), Decorator wraps <b>one</b> to add behaviour.',
  [['ch9-intent','the intent'],['ch9-concept-index','Chapter 9 index']]),
 b:'<div id="review-composite"></div>'+review_code(['public void operation() {          // in Composite','    for (Component c : children)','        c.operation();              // no instanceof, no casts','}']),
 after:'review_uml',fig:'composite'},

/* ===================== 3 State and Strategy ===================== */
{id:'state',s:3,t:'State',h:'State: the object behaves by its current state',
 idea:review_topic('<b>State intent.</b> <mark>Allow an object to alter its behavior when its internal state changes. The object will appear to change its class.</mark> Also known as Objects for States.',
  'A new state is easy (one new class, a getter, one changed transition); a new action is hard, because every state class changes.',
  '<b>Strategy</b>: same diagram, but each state holds the machine and switches it with <code>setState()</code>; a strategy is chosen by the client and never switches itself.',
  [['ch11-intent','the intent'],['ch11-concept-index','Chapter 11 index']]),
 b:'<div id="review-state"></div>'+review_code(['public void turnCrank() {           // GumballMachine','    state.turnCrank();              // delegate, no if/else','}','// inside HasQuarterState.turnCrank():','gumballMachine.setState(gumballMachine.getSoldState());']),
 after:'review_uml',fig:'state'},

{id:'strategy',s:3,t:'Strategy',h:'Strategy: the algorithm is a plug-in object',
 idea:review_topic('<b>Strategy intent.</b> <mark>Define a family of algorithms, encapsulate each one, and make them interchangeable. Strategy lets the algorithm vary independently from clients that use it.</mark> Also known as Policy.',
  'A new algorithm is one new class (Open-Closed), swappable at run time. The price: clients must know the strategies, more objects and classes, and communication overhead.',
  '<b>State</b>: the client picks the strategy, and a concrete strategy has <b>no</b> back reference to the context.',
  [['ch12-intent','the intent'],['ch12-concept-index','Chapter 12 index']]),
 b:'<div id="review-strategy"></div>'+review_code(['private Border border;                    // JComponent','public void setBorder(Border b) { border = b; }','public void paintBorder(Graphics g) {','    border.paintBorder(this, g, ...);','}']),
 after:'review_uml',fig:'strategy'},

/* ===================== 4 Observer and Facade ===================== */
{id:'observer',s:4,t:'Observer',h:'Observer: one change, every dependent told',
 idea:review_topic('<b>Observer intent.</b> <mark>Define a one-to-many dependency between objects so that when one object changes state, all its dependents are notified and updated automatically.</mark> Also known as Dependents, Publish-Subscribe.',
  '<b>Pull</b>: <code>update()</code>, then the observer calls getters. <b>Push</b>: <code>update(data)</code>, costly with large data. The client attaches; a new observer is one class plus one attach line.',
  '<b>polling</b>: observers never ask on a timer; the subject calls them when its state changes.',
  [['ch13-intent','the intent'],['ch13-concept-index','Chapter 13 index']]),
 b:'<div id="review-observer"></div>'+review_code(['protected void notifyObservers() {','    for (Observer o : observers) o.update();','}','public void setVotes(int a, int b, int c) {','    this.a = a; this.b = b; this.c = c;','    notifyObservers();','}']),
 after:'review_uml',fig:'observer'},

{id:'facade',s:4,t:'Facade and Least Knowledge',h:'Facade: one simple door into a subsystem',
 idea:review_topic('<b>Facade intent.</b> <mark>Provide a unified interface to a set of interfaces in a subsystem. Facade defines a higher-level interface that makes the subsystem easier to use.</mark><br><b>Least Knowledge.</b> Talk only to your immediate friends: the object itself, its parameters, objects it creates, its components.',
  'The client depends on fewer classes, but the facade can grow into a god class. Fixing a Demeter chain costs more wrapper methods.',
  '<b>Adapter</b>: an adapter <b>converts</b> one interface into the one a client expects; a facade <b>simplifies</b> many.',
  [['ch14-intent-roles','the intent'],['ch14-least-knowledge','Least Knowledge'],['ch14-concept-index','Chapter 14 index']]),
 b:'<div id="review-facade"></div>'+review_code(['public void watchMovie(String movie) {','    lights.dim(10); screen.down(); projector.on();','    amp.on(); amp.setVolume(5); player.play(movie);','}','// Demeter: car.readFuelLevel(), not','// car.getEngine().getFuelInjector().readFuelLevel()']),
 after:'review_uml',fig:'facade'},

/* ===================== 5 Command and Template Method ===================== */
{id:'command',s:5,t:'Command',h:'Command: a request you can keep, queue and undo',
 idea:review_topic('<b>Command intent.</b> <mark>Encapsulate a request as an object, thereby letting you parameterize clients with different requests, queue or log requests, and support undoable operations.</mark> Also known as Action, Transaction.',
  'Undo is the opposite action, with a <code>lastCommand</code> or a history stack; a macro command undoes in reverse order. The price is many small classes.',
  '<b>Facade</b>: a facade fixes its steps in code; a command is one request as an object. And the <b>client</b>, not the invoker, creates the concrete command.',
  [['ch15-intent','the intent'],['ch15-concept-index','Chapter 15 index']]),
 b:'<div id="review-command"></div>'+review_code(['public void flipUp() { up.execute(); }     // Switch: the invoker','public class LightOnCommand implements Command {','    private final Light light;            // the receiver','    public void execute() { light.turnOn(); }','}']),
 after:'review_uml',fig:'command'},

{id:'template-method',s:5,t:'Template Method',h:'Template Method: fixed steps, some filled in later',
 idea:review_topic('<b>Template Method intent.</b> <mark>Define the skeleton of an algorithm in an operation, deferring some steps to subclasses. Template Method lets subclasses redefine certain steps of an algorithm without changing the algorithm\'s structure.</mark>',
  'The template method is <b>final</b>; primitive operations are <b>abstract</b> (must override); hooks have a default body (may override). Hollywood: the superclass calls the subclass.',
  '<b>Strategy</b>: Template Method uses inheritance and varies some steps; Strategy uses composition and swaps the whole algorithm at run time.',
  [['ch16-intent','the intent'],['ch16-concept-index','Chapter 16 index']]),
 b:'<div id="review-template"></div>'+review_code(['public final String register(Student s, Section sec) {','    if (!prerequisitesMet(s, sec)) return "Rejected: prerequisites";','    ...  // capacity, then credits against maxCredits()','    enroll(s, sec); notify(s, sec); return "Enrolled";','}','protected abstract boolean prerequisitesMet(Student s, Section sec);','protected abstract int maxCredits();']),
 after:'review_uml',fig:'template'},

/* ===================== 6 Look-alikes and traps ===================== */
{id:'look-alikes',s:6,t:'Look-alikes and traps',h:'The look-alikes side by side',
 idea:'<p>Four pairs draw almost the same picture, and exams love them. For each pair, remember the one question that tells them apart.</p><p>When two diagrams look the same, stop reading the boxes and ask what the pattern is <b>for</b>: the intent decides, never the code shape.</p>',
 b:'<table class="plain"><tr><th>Pair</th><th>The one difference</th></tr>'+
  '<tr><td><b>Strategy vs State</b></td><td>Who switches? The client picks a strategy, and it has no back reference. A state holds the context and switches it itself with <code>setState()</code>.</td></tr>'+
  '<tr><td><b>Template Method vs Strategy</b></td><td>Inheritance or composition? Template Method fixes the order in a final method and lets subclasses fill in <i>some</i> steps at compile time. Strategy swaps the <i>whole</i> algorithm object at run time.</td></tr>'+
  '<tr><td><b>Decorator vs Composite</b></td><td>One or many? A decorator wraps <b>one</b> component to add a responsibility (a chain). A composite holds <b>many</b> children to form a part-whole tree.</td></tr>'+
  '<tr><td><b>Facade vs Adapter vs Command</b></td><td>What does the wrapper do? Facade <b>simplifies</b> a subsystem behind one interface. Adapter <b>converts</b> one interface into another. Command turns <b>one request</b> into an object you can queue, log or undo.</td></tr></table>',
 key:'Read the intent, not the code shape: who switches, inheritance or composition, one or many, simplify or convert or objectify.'},

{id:'trap-words',s:6,t:'Look-alikes and traps',h:'Trap words in true/false',
 idea:'<p>Most false statements on past exams are either <b>too strong</b> or have <b>one term swapped</b>. Before you mark True, circle every absolute word and every technical term, and test each one.</p><p>An absolute word is true only if no exception exists anywhere in the course. A swapped term usually keeps the sentence fluent, which is why it fools a quick read.</p>',
 b:'<table class="plain review-trap"><tr><th>Trap</th><th>How it shows up</th></tr>'+
  '<tr><td><b>only</b></td><td>"Polymorphism can be applied only with inheritance." False: interfaces work too.</td></tr>'+
  '<tr><td><b>never</b></td><td>"SRP means you should never modify existing classes." False: that is Open-Closed.</td></tr>'+
  '<tr><td><b>always</b></td><td>Content coupling should always be avoided: true. Check that the word belongs to the right idea.</td></tr>'+
  '<tr><td><b>must</b></td><td>"The concrete strategy must keep a back reference to the context." False: that is State.</td></tr>'+
  '<tr><td><b>cohesion / coupling</b></td><td>"Cohesion measures the link between different components." False: that is coupling.</td></tr>'+
  '<tr><td><b>SRP / OCP</b></td><td>One reason to change is SRP; open for extension, closed for modification is OCP.</td></tr>'+
  '<tr><td><b>global / local</b></td><td>Singleton gives a <b>global</b> point of access, never a local one.</td></tr>'+
  '<tr><td><b>client / invoker</b></td><td>"The invoker creates the concrete commands." False: the client does.</td></tr></table>',
 key:'Circle "only", "never", "always", "must" and every term; one wrong word makes the whole statement false.'},

/* ===================== 7 Mixed review ===================== */
{id:'check-cohesion',s:7,t:'Check · Mixed review',h:'True or false',
 q:'Cohesion measures the link between different components.',
 o:['True','False'],a:1,
 why:'One term is swapped. The link <b>between</b> components is coupling; cohesion is how well the things <b>inside</b> one module belong together.',
 whyNot:{0:'The sentence reads well, which is the trap. "Between different components" is the definition of coupling.'},
 hint:'Between modules, or inside one?',src:'Past exam: Midterm Term 241, P01 (g), and Final Term 232, P06 (b)'},

{id:'check-invoker',s:7,t:'Check · Mixed review',h:'True or false',
 q:'[Command] The Invoker is responsible for creating Concrete Commands.',
 o:['True','False'],a:1,
 why:'The client creates the concrete command, gives it its receiver, and hands it to the invoker. The invoker only stores the command and calls <code>execute()</code>.',
 whyNot:{0:'If the invoker created the commands, it would have to know every receiver, which is exactly the coupling Command removes.'},
 hint:'Which role in the diagram has the arrow labelled "creates"?',src:'Past quiz: Facade and Command, FC1 (b)'},

{id:'check-srp',s:7,t:'Check · Mixed review',h:'True or false',
 q:'Single Responsibility means that you should never modify classes, interfaces, and other code units that already exist.',
 o:['True','False'],a:1,
 why:'Two traps at once: the absolute word "never", and a swapped principle. Not modifying working code is the closed half of Open-Closed; SRP means a class has one responsibility, one reason to change.',
 whyNot:{0:'The description belongs to Open-Closed, not to Single Responsibility.'},
 hint:'Which principle talks about extension and modification?',src:'Past exam: Midterm Term 241, P01 (b)'},

{id:'finish',s:7,t:'Finish',finish:true}
);
