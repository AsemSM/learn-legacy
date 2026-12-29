/* SWE 316 Chapter 4: Open-Closed Principle (Lecture 04) and coupling and cohesion (Lecture 06), the final-exam scope.
   Story spine: STORY.md. Slide ids are stable. */
var LESSON={name:'Open-Closed, Coupling and Cohesion',
  sections:['Start','Open-Closed','Coupling','Cohesion','Mixed review'],
  keyPoints:[
   'Open-Closed Principle: <mark>a module should be open for extension but closed for modification.</mark> Extend with subclasses and interfaces; never modify working code units.',
   'Bookstore fix: interface <code>BookDiscount</code> with <code>getBookDiscount()</code>; <code>DiscountManager<wbr>.processBookDiscount<wbr>(BookDiscount)</code>. A new discount is one new class, zero edits.',
   'Spot a violation: an if/else or switch on a type, or one method per type in a manager. Fix: interface + one class per type. Every pattern uses this move.',
   '<mark>Coupling occurs when there are interdependencies between one module and another.</mark> Reduce it. Ladder from tightest: content, common, control, stamp, data.',
   'Content: modifying another module\'s internal data (or calling its internal steps); always avoid; fix with encapsulation. Control: a flag decides what the callee does; fix with polymorphism. Stamp: an application class as a parameter type; pass simpler data or an interface.',
   '<mark>A module has high cohesion if it keeps together things that are related to each other, and keeps out other things.</mark> Increase it. Functional is the strongest; coincidental (no relation) the weakest.'],
  reading:'Lecture 04 slides 13 to 22 (Open-Closed Principle); Lecture 06 slides 6 to 15 (cohesion and coupling); Lethbridge and Laganière, Object-Oriented Software Engineering, Chapter 9'};

function ch4_c(lines,hl){return ch4_code(lines,hl)}
function ch4_here(t){return '<p class="muted"><b>You are here:</b> '+t+'</p>'}

S.push(
/* ===================== 0 Start ===================== */
{id:'start',s:0,t:'SWE 316 · Chapter 4',h:'Design so the next change touches as little old code as possible',hero:true,
 idea:'<p><b>The problem.</b> A bookstore\'s <code>DiscountManager</code> has one method per discount, such as <code>processCookbookDiscount(...)</code>. When management adds a biography discount, this working class must be edited, retested and redeployed. Every new discount repeats it.</p>'+
  '<p><b>The finished design.</b> One interface, <code>BookDiscount</code>, with <code>getBookDiscount()</code>. Each discount is a class that implements it, and the manager knows only the interface: <code>processBookDiscount(BookDiscount discount)</code>. A new discount is one new class.</p>'+
  '<p><b>Three ideas behind it.</b> The <b>Open-Closed Principle</b> (extend, do not modify), <b>coupling</b> (how much one module depends on another; reduce it) and <b>cohesion</b> (how well the parts of one module belong together; increase it).</p>'+
  '<p><b>After this chapter you can</b> say why a design breaks Open-Closed and redesign it, name the coupling in a piece of code (content, control, stamp...) and how to reduce it, name the cohesion of a class, and answer the past exam questions on all three.</p>'},

{id:'journey',s:0,t:'The whole chapter as one story',h:'One bookstore, one change request, three ideas',
 idea:'<p>A bookstore gives cookbooks 30% off. The code works. Then a <b>change request</b> arrives: biographies 50% off on the subject\'s birthday.</p>'+
  '<p>The first design forces an edit to a class that already works. The <b>Open-Closed Principle</b> says such a class should be closed to edits and open to extension. An interface fixes it.</p>'+
  '<p>Why did the change spread? <b>Coupling</b>: the manager depended on every discount class. And inside each class, <b>cohesion</b> asks whether its parts belong together.</p><p>Now let\'s go step by step.</p>',
 b:'<div id="ch4-journey"></div>',after:'ch4_journey',
 key:'Open-Closed: add new classes, do not edit working ones. Coupling: dependence between modules, reduce it. Cohesion: belonging together inside a module, increase it.'},

/* ===================== 1 Open-Closed ===================== */
{id:'cookbook',s:1,t:'Open-Closed',h:'It starts with one discount that works',
 idea:ch4_here('Open-Closed, step 1 of 4: the first design.')+
  '<p>For the holiday season, the store hands out cookbooks at a discount. <code>CookbookDiscount</code> returns the offer as text, and <code>DiscountManager</code> has a method that processes it.</p>'+
  '<p>Nothing is wrong yet: the code is small, tested and running. Keep an eye on one detail. The parameter of <code>processCookbookDiscount</code> names one <b>concrete</b> class.</p>',
 b:ch4_c(['class CookbookDiscount {','    String getCookbookDiscount() {','        String discount = "30% between Dec 1 and 24.";','        return discount;','    }','}','','class DiscountManager {','    void processCookbookDiscount(CookbookDiscount discount) {','        // ...','    }','}'],[8]),
 key:'DiscountManager has a method for one discount class, and its parameter type is that concrete class.'},

{id:'biography',s:1,t:'Open-Closed',h:'A second discount forces an edit to DiscountManager',
 idea:'<p>The cookbook sale was such a success that management wants more: every biography gets <b>50% off on the subject\'s birthday</b>.</p>'+
  '<p>A new <code>BiographyDiscount</code> class is fine: it is new code. But the manager cannot process it, so we open <code>DiscountManager</code> and add <code>processBiographyDiscount</code> (highlighted).</p>',
 b:ch4_c(['class BiographyDiscount {','    String getBiographyDiscount() {','        String discount = "50% on the subject\'s birthday.";','        return discount;','    }','}','','class DiscountManager {','    void processCookbookDiscount(CookbookDiscount discount) {','    }','','    void processBiographyDiscount(BiographyDiscount discount) {','    }','}'],[11,12]),
 ex:'<p>The code works. But DiscountManager was already tested and other code depends on it, and we do not know how the change interacts with those parts. In a real application the <b>whole app</b> is tested and deployed again. The next discount repeats the edit.</p>',
 key:'Adding a discount meant modifying a working class, so the whole application has to be retested and redeployed.'},

{id:'ocp-definition',s:1,t:'Open-Closed',h:'The Open-Closed Principle, word for word',
 idea:ch4_here('step 2 of 4: naming what went wrong.')+
  '<p>The last edit broke a principle with a name:</p><p><mark>A module should be open for extension but closed for modification.</mark></p>'+
  '<p><b>Open for extension</b>: add behaviour with OOP features like inheritance via subclasses and interfaces. <b>Closed for modification</b>: never modify classes, interfaces and other code units that already exist, especially in production, because it can lead to unexpected behaviour.</p>'+
  '<p>Adding a feature by extending rather than modifying minimizes the risk of failure.</p>',
 b:'<table class="plain"><tr><th>The biography change</th><th>Verdict</th></tr>'+
  '<tr><td>Write the new class BiographyDiscount</td><td><b>Extension</b>: allowed</td></tr>'+
  '<tr><td>Add processBiographyDiscount to DiscountManager</td><td><b>Modification</b> of working code: violates Open-Closed</td></tr>'+
  '<tr><td>The goal</td><td>A design where the new class is the <b>only</b> change</td></tr></table>',
 ex:'<p>Exams also write it as "software entities should be open for extension but closed for modification": the same principle. "Never modify existing code units" is the <b>closed</b> half of Open-Closed, not Single Responsibility.</p>',
 key:'Open for extension (new subclasses, new implementations), closed for modification (no edits to working code).'},

{id:'check-ocp-def',s:1,t:'Check · The definition',h:'True or false',
 q:'Single Responsibility means that you should never modify classes, interfaces, and other code units that already exist.',
 o:['True','False'],a:1,why:'That sentence is the <b>closed</b> part of the Open-Closed Principle. Single Responsibility means a class has one responsibility, one reason to change.',
 whyNot:{0:'The wording matches Open-Closed ("closed for modification"), not Single Responsibility.'},
 hint:'Which principle has "closed for modification" in its name?',src:'Past exam: P01 (b)'},

{id:'ocp-fix',s:1,t:'Open-Closed',h:'The fix: DiscountManager talks to an interface',
 idea:ch4_here('step 3 of 4: the fix.')+
  '<p>Add one layer of abstraction that represents <b>all</b> types of discount: the interface <code>BookDiscount</code> with one method, <code>getBookDiscount()</code>. CookbookDiscount and BiographyDiscount implement it.</p>'+
  '<p>DiscountManager now refers to the interface instead of the concrete classes:</p>'+
  ch4_c(['class DiscountManager {','    void processBookDiscount(BookDiscount discount) {','        ...  // discount.getBookDiscount()','    }','}'])+
  '<p>Polymorphism runs the right <code>getBookDiscount()</code> for whichever object is passed.</p>',
 b:'<div id="ch4-uml"></div>',after:'ch4_uml',
 key:'DiscountManager depends only on the BookDiscount interface; each discount is a class implementing getBookDiscount().'},

{id:'ocp-extend',s:1,t:'Open-Closed',h:'Count the edits, before and after the interface',
 idea:'<p>Now test the new design with more change requests. In the model, pick a design and a change, and count two things: <b>new classes</b> (green) and <b>edited existing classes</b> (red).</p>'+
  '<p>Before the interface, every new discount adds a method to DiscountManager. After it, xDiscount and yDiscount are just new classes, and DiscountManager is never opened again. That is the payoff: more types of discount without affecting DiscountManager.</p>',
 b:'<div id="ch4-ocp"></div>',after:'ch4_ocp',
 key:'With the interface, a new discount is one new class and zero edits to existing classes.'},

{id:'check-shelf',s:1,t:'Check · Recognise it',h:'Which principle does the revision follow?',
 q:'A team is building bookstore software. In the first design, <code>Shelf</code> points to <code>Book</code> and to <code>DVD</code>. In the team leader\'s revised design, <code>Shelf</code> points to the interface <code>Item</code>, which Book and DVD implement. Which principle does the revised design follow?',
 o:['Single Responsibility Principle','Open-Closed Principle','Coupling','Encapsulation'],a:1,
 why:'A new product, say Magazine, implements Item and Shelf is not modified. It is the same move as BookDiscount.',
 whyNot:{0:'Single Responsibility is about one reason to change per class; no responsibility was split here.',2:'Coupling is a measure, not a design principle. The revision does lower it, but the principle it follows is Open-Closed.',3:'Encapsulation hides data behind methods; nothing here hides data.'},
 hint:'What happens to Shelf when a new product type arrives?',src:'Past exam: P02 (e)'},

{id:'ocp-smell',s:1,t:'Open-Closed',h:'Spot the violation anywhere: one branch per type',
 idea:ch4_here('step 4 of 4: using it on new code.')+
  '<p>Exams hide the same problem in other code. The warning signs: an <code>if</code> or <code>switch</code> on a type string, or one method per type in a manager class. Adding a type then means editing that class.</p>'+
  '<p>The recipe is the one you just saw: an interface with the method that varies, one class per type, and the old class calls the interface. Switch the model to the redesign: Triangle becomes one new class.</p>',
 b:'<div id="ch4-area"></div>',after:'ch4_area',
 ex:'<p>For "explain why it violates Open-Closed", name the <b>existing class</b> that must be edited to add the new type, and say why that is risky: tested code changes.</p>',
 key:'A branch on a type string means every new type edits that class; replace it with an interface and one class per type.'},

{id:'check-area',s:1,t:'Check · Extending',h:'What changes for a Triangle now?',
 q:'In the redesigned code (interface <code>Shape</code> with <code>area()</code>, classes Circle and Rectangle, and <code>AreaCalculator.area(Shape s)</code> returning <code>s.area()</code>), what must change to support a Triangle?',
 o:['Add a Triangle class that implements Shape; nothing else changes','Add an else-if for "triangle" in AreaCalculator','Add base and height fields to Shape','Add Triangle and also edit AreaCalculator.area()'],a:0,
 why:'AreaCalculator only calls <code>s.area()</code>, so it works for any Shape. The new type is one new class.',
 whyNot:{1:'That was the old design; after the redesign there is no branch on the type.',2:'Shape is an interface with only area(); each class keeps its own fields.',3:'AreaCalculator does not need to change: polymorphism calls Triangle\'s area().'},
 hint:'Who decides how a triangle\'s area is computed?',src:'Generated: in the style of the practice final, question 3'},

{id:'ocp-patterns',s:1,t:'Open-Closed',h:'Every pattern makes the same move: a new type is one new class',
 idea:'<p>The design patterns in this course are mostly ways to follow Open-Closed. Each one puts an interface where things vary, so a new variant arrives as a new class.</p>'+
  '<p>Exams ask this as "to add X, what do you add and what do you modify?" The usual answer: add one class; existing classes are not edited, at most the code that creates the objects.</p>',
 b:'<table class="plain"><tr><th>Pattern</th><th>What varies</th><th>A new variant is</th></tr>'+
  '<tr><td>Strategy</td><td>an algorithm (a border, a payment type)</td><td>a new strategy class</td></tr>'+
  '<tr><td>Decorator</td><td>extra responsibilities</td><td>a new decorator; Beverage untouched</td></tr>'+
  '<tr><td>Observer</td><td>who listens to changes</td><td>a new observer; the subject untouched</td></tr>'+
  '<tr><td>Composite</td><td>kinds of node in a tree</td><td>a new component class</td></tr>'+
  '<tr><td>Command</td><td>requests</td><td>a new command class</td></tr>'+
  '<tr><td>Template Method</td><td>steps of an algorithm</td><td>a new subclass</td></tr></table>',
 key:'A pattern puts an interface where things vary, so the next variant is a new class and old classes stay closed.'},

{id:'check-payment',s:1,t:'Check · Which pattern',h:'The payment processor',
 q:'You are required to implement a payment processor. The current design: <code>OrderProcessor</code> with <code>processOrder(paymentType : String)</code> uses a <code>PaymentProcessor</code> that has <code>processMadaPayment(amount, paymentInfo)</code> and <code>processVisaPayment(amount, paymentInfo)</code>. More payment types are coming. Which design pattern can you use to make your implementation more maintainable?',
 o:['Decorator','Strategy','Singleton','Factory method','None of the above'],a:1,
 why:'Each payment type becomes its own class behind one interface (for example <code>pay(amount, info)</code>). A new type is a new class, not a new method plus another branch on the <code>paymentType</code> string, which today breaks Open-Closed and is control coupling.',
 whyNot:{0:'Decorator adds responsibilities around an object; here we choose one of several algorithms.',2:'Singleton limits a class to one instance; it does not help add payment types.',3:'A factory could create the payment object, but the pattern that removes the per-type methods is Strategy.',4:'Strategy fits.'},
 hint:'One class per way of paying, all interchangeable.',src:'Past exam: S2 (a); P05 asks about the same design'},

/* ===================== 2 Coupling ===================== */
{id:'coupling-def',s:2,t:'Coupling',h:'Coupling: a change here forces a change there',
 idea:ch4_here('Coupling 1 of 6: the idea.')+
  '<p>Why did the first DiscountManager need editing? It depended on each concrete discount class. That dependency has a name. (A <b>module</b> here is any part of the design: a class, a package or a subsystem. In exam code it is usually a class.)</p>'+
  '<p><mark>Coupling occurs when there are interdependencies between one module and another.</mark> When they exist, changes in one place require changes somewhere else, and a network of them makes it hard to see at a glance how a component works.</p>'+
  '<p>Design principle: <b>reduce coupling where possible</b>. Pick a module to change in the model and see how far it ripples.</p>',
 b:'<div id="ch4-net"></div>',after:'ch4_net',
 key:'Coupling is interdependence between modules; the more of it, the further a change ripples.'},

{id:'coupling-types',s:2,t:'Coupling',h:'Kinds of coupling, from tightest to loosest',
 idea:ch4_here('2 of 6: the map of kinds.')+
  '<p>Coupling comes in kinds, nine in all: content, common, control, stamp, data, routine call, type use, inclusion/import and external.</p>'+
  '<p>The first five form a ladder from the <b>tightest</b> (worst) to the <b>loosest</b>. Learn their order and one fix for each; the next slides give each one its own example.</p>',
 b:'<div id="ch4-ladder"></div>',after:'ch4_ladder',
 ex:'<p>Exam trap: "content coupling is the loosest type" is false. Content is the tightest; data is the loosest of the five.</p>',
 key:'Content, common, control, stamp, data: tightest to loosest. Content is always avoided.'},

{id:'content',s:2,t:'Coupling',h:'Content coupling: changing another module\'s internal data',
 idea:ch4_here('3 of 6: content, the tightest.')+
  '<p><mark>Content coupling: a module modifies data that is internal to another component.</mark> It should <b>always be avoided</b>. The usual case is a public instance variable changed from outside.</p>'+
  '<p>In the model, <code>Teller</code> changes <code>account.balance</code> directly. The fix is <b>encapsulation</b>: make the data private and offer methods.</p>',
 b:'<div id="ch4-bank"></div>',after:'ch4_bank',
 ex:'<p>Careful with wording: declaring a field public only <b>allows</b> content coupling. It happens when another module actually modifies that data.</p>',
 key:'Content coupling: one module changes another\'s internal data. Always avoid; fix with encapsulation (private data, public methods).'},

{id:'content-database',s:2,t:'Coupling',h:'Content coupling through internal steps',
 idea:'<p>One exam stretched the idea from internal <b>data</b> to internal <b>workings</b>. <code>Database</code> offers one service, <code>executeQuery</code>, which runs three helper steps. The helpers are public, so <code>DataConsumer</code> calls them itself.</p>'+
  '<p>Now DataConsumer depends on how Database works inside: the steps and their order. Change the internals (say, connection pooling) and DataConsumer breaks. It may also forget <code>closeConnection()</code>.</p>'+
  '<p>The fix is encapsulation again: helpers <b>private</b>, and callers use only <code>executeQuery(query)</code>.</p>',
 b:'<div id="ch4-db"></div>',after:'ch4_db',
 key:'Calling another class\'s internal helper steps is content coupling; hide them and expose one service method.'},

{id:'check-database',s:2,t:'Check · Name the coupling',h:'The Database helper methods',
 q:'Instead of calling <code>executeQuery</code>, the developer of <code>DataConsumer</code> called the helper methods <code>connect()</code>, <code>runQuery(query)</code> and <code>closeConnection()</code> of <code>Database</code> directly. Select the type of coupling present here.',
 o:['Stamp coupling','Control coupling','Content coupling'],a:2,
 why:'DataConsumer reaches into the internal workings of Database, which should be hidden. On the exam, add why it is a problem and the fix (make the helpers private), since a choice with no explanation gets zero.',
 whyNot:{0:'Stamp coupling needs an application class as a parameter type; none is passed.',1:'Control coupling needs a flag that decides what the callee does; there is none.'},
 hint:'Whose internal steps does DataConsumer use?',src:'Past exam: P04 (a)'},

{id:'check-content-fix',s:2,t:'Check · The fix',h:'Which principle helps avoid content coupling?',
 q:'Which design principle helps avoid content coupling?',
 o:['Encapsulation','Aggregation','Polymorphism','Global variables'],a:0,
 why:'Encapsulation hides the data and the internal steps behind methods, so no other module can modify them.',
 whyNot:{1:'Aggregation is a whole-part relationship; it hides nothing.',2:'Polymorphism is the fix for control coupling, not content coupling.',3:'Global variables cause common coupling.'},
 hint:'Private data, public methods.',src:'Past exam: P02 (h)'},

{id:'control',s:2,t:'Coupling',h:'Control coupling: a flag tells the callee what to do',
 idea:ch4_here('4 of 6: control.')+
  '<p><mark>Control coupling occurs when one procedure calls another using a "flag" or "command" that explicitly controls what the second procedure does.</mark></p>'+
  '<p>The caller of <code>routineX</code> must know its secret commands, so it depends on the callee\'s insides. A new shape means another branch: the Open-Closed problem again.</p>'+
  '<p>Reduce it with <b>polymorphism</b>: each shape has its own <code>draw()</code>. With just two fixed cases, separate methods also work.</p>',
 b:'<div id="ch4-control"></div>',after:'ch4_control',
 key:'Control coupling: a flag or command parameter selects the callee\'s behaviour. Fix with polymorphism (or separate methods).'},

{id:'check-control',s:2,t:'Check · Name the coupling',h:'routineX',
 q:'This code suffers from:<pre class="code">public void routineX(String command) {\n    if (command.equals("drawCircle")) {\n        drawCircle();\n    } else {\n        drawRectangle();\n    }\n}</pre>',
 o:['Stamp coupling','Control coupling','Content coupling','None of the above'],a:1,
 why:'The command string controls what the method does. Fix with polymorphism.',
 whyNot:{0:'No application class is a parameter type; the parameter is a String.',2:'No internal data of another module is modified.',3:'It is the textbook case of control coupling.'},
 hint:'What does the String parameter do?',src:'Past exam: P07 (c)'},

{id:'stamp',s:2,t:'Coupling',h:'Stamp coupling: a whole application class as a parameter',
 idea:ch4_here('5 of 6: stamp.')+
  '<p><mark>Stamp coupling occurs whenever a class is declared as the type of a method argument.</mark> Some stamp coupling is necessary.</p>'+
  '<p>So what is wrong in <code>Emailer</code>? To send an e-mail it needs only a name and an address, yet it takes a whole <code>Employee</code>. It depends on Employee and cannot e-mail anyone else.</p>'+
  '<p>If it simplifies the system, replace the argument with a simpler one: an interface, a superclass, or a few simple data items.</p>',
 b:'<div id="ch4-stamp"></div>',after:'ch4_stamp',
 key:'Stamp coupling: an application class as a parameter type. If the method needs only part of it, pass simple data or a small interface.'},

{id:'check-stamp',s:2,t:'Check · Name the coupling',h:'The Emailer',
 q:'<pre class="code">public class Emailer {\n    public void sendEmail(Employee e, String text) { ... }\n}</pre>The method uses only the employee\'s name and e-mail address. Which coupling is this, and how can it be reduced?',
 o:['Stamp; pass only the name and address, or a small interface','Control; use polymorphism','Content; make Employee\'s fields private','Data; it is already the loosest'],a:0,
 why:'An application class (Employee) is the type of a method argument: stamp coupling. Passing simple data or an interface removes the dependency on Employee.',
 whyNot:{1:'No flag decides what sendEmail does.',2:'Emailer does not modify Employee\'s internal data.',3:'Data coupling would mean only simple data is passed; Employee is a whole class.'},
 hint:'Look at the parameter types.',src:'Generated: in the style of P04 and P07'},

{id:'data-and-others',s:2,t:'Coupling',h:'Data coupling, common coupling and the other four',
 idea:ch4_here('6 of 6: the rest of the list.')+
  '<p><mark>Data coupling: the use of method arguments that are simple data.</mark> It is the loosest rung but still coupling: if possible, reduce the number of arguments.</p>'+
  '<p><b>Common coupling</b> is the use of <b>global variables</b>: every module that reads or writes one depends on all the others that do. Severely restrict it.</p>'+
  '<p>The last four are everyday dependencies. Know each name and its fix.</p>',
 b:'<table class="plain"><tr><th>Kind</th><th>What it is</th><th>How to reduce it</th></tr>'+
  '<tr><td>Routine call</td><td>a routine calling another</td><td>fewer separate calls: encapsulate repeated sequences</td></tr>'+
  '<tr><td>Type use</td><td>using a globally defined data type</td><td>use simpler types where possible (superclasses or interfaces)</td></tr>'+
  '<tr><td>Inclusion / import</td><td>including a file or importing a package</td><td>eliminate when not necessary</td></tr>'+
  '<tr><td>External</td><td>a dependency on things outside the system: the operating system, shared libraries, hardware</td><td>reduce the number of places that depend on them</td></tr></table>',
 key:'Data: simple-data arguments, the loosest. Common: global variables, severely restrict. Routine call, type use, import, external: milder, each with its own fix.'},

{id:'check-ladder',s:2,t:'Check · The ladder',h:'True or false',
 q:'[Coupling] Content coupling, where one module directly changes the internal data of another module, is the loosest type of coupling.',
 o:['True','False'],a:1,why:'The definition part is right, but content coupling is the <b>tightest</b> (worst) type. Data coupling is the loosest.',
 whyNot:{0:'Read to the end: "loosest" is the swapped word.'},
 hint:'Where is content on the ladder?',src:'Practice exam: practice final, question 1 (b)'},

{id:'check-data',s:2,t:'Check · The ladder',h:'Only simple parameters',
 q:'Two modules communicate only by passing simple parameters (e.g., int, String). This is:',
 o:['Content coupling','Common coupling','Control coupling','Data coupling'],a:3,
 why:'Method arguments that are simple data: data coupling, the loosest kind.',
 whyNot:{0:'Nothing internal is modified.',1:'No global variables are shared.',2:'No flag controls the callee.'},
 hint:'Simple data.',src:'Practice exam: practice final, question 2 (d)'},

{id:'coupling-patterns',s:2,t:'Coupling',h:'Patterns that cut coupling: Facade and the Law of Demeter',
 idea:'<p>Several patterns exist mainly to reduce coupling. A <b>Facade</b> puts one simple class in front of a subsystem, so a client depends on one class instead of five.</p>'+
  '<p>The <b>Principle of Least Knowledge</b> (Law of Demeter) says talk only to your immediate friends: <code>car.getEngine()<wbr>.getFuelInjector()<wbr>.readFuelLevel()</code> becomes <code>car.readFuelLevel()</code>.</p>'+
  '<p>Interfaces do the same work inside Observer and Strategy. Each pattern\'s own chapter explains it in full.</p>',
 b:'<table class="plain"><tr><th>Pattern or principle</th><th>The coupling it removes</th></tr>'+
  '<tr><td>Facade</td><td>clients on every subsystem class</td></tr>'+
  '<tr><td>Least Knowledge</td><td>a class on the friends of its friends</td></tr>'+
  '<tr><td>Observer</td><td>the subject on concrete observers (it knows only the Observer interface)</td></tr>'+
  '<tr><td>Strategy, BookDiscount</td><td>the user on concrete algorithm classes</td></tr></table>',
 key:'Facade and Least Knowledge reduce coupling at the scale of a subsystem; interfaces reduce it between classes.'},

{id:'check-demeter',s:2,t:'Check · Least Knowledge',h:'Its key benefit',
 q:'What is a key benefit of adhering to the Principle of Least Knowledge in software design?',
 o:['Improves runtime performance by minimizing method calls','Reduces coupling between classes','Promotes the Single Responsibility Principle','Reduces the lines of code in a class, making it more cohesive'],a:1,
 why:'A class talks only to its immediate friends, so a change deep inside another class\'s structure does not ripple to it.',
 whyNot:{0:'It usually adds small wrapper methods, so it can mean more calls, not fewer.',2:'Its aim is fewer dependencies, not one responsibility per class.',3:'Wrapper methods add lines; the benefit is about coupling.'},
 hint:'Fewer classes known means...',src:'Past exam: FC5 (b)'},

/* ===================== 3 Cohesion ===================== */
{id:'cohesion-def',s:3,t:'Cohesion',h:'Cohesion: what lives inside one module',
 idea:ch4_here('Cohesion 1 of 3: the idea.')+
  '<p>Coupling looks <b>between</b> modules. Cohesion looks <b>inside</b> one.</p>'+
  '<p><mark>A subsystem or module has high cohesion if it keeps together things that are related to each other, and keeps out other things.</mark> This makes the system as a whole easier to understand and change. Design principle: <b>increase cohesion where possible</b>.</p>'+
  '<p><code>ReportService</code> holds four unrelated jobs. Switch the model to split it.</p>',
 b:'<div id="ch4-coh"></div>',after:'ch4_coh',
 key:'Coupling is between modules (reduce it); cohesion is inside one module (increase it).'},

{id:'check-cohesion-def',s:3,t:'Check · Cohesion or coupling',h:'True or false',
 q:'Cohesion measures the link between different components.',
 o:['True','False'],a:1,why:'The link <b>between</b> components is coupling. Cohesion measures how well the things <b>inside</b> one module belong together.',
 whyNot:{0:'One swapped word: "between different components" describes coupling.'},
 hint:'Between or inside?',src:'Past exam: P01 (g) and P06 (b), asked twice'},

{id:'cohesion-types',s:3,t:'Cohesion',h:'Types of cohesion: functional is the strongest',
 idea:ch4_here('2 of 3: the types.')+
  '<p>The standard list has seven types, starting with <b>functional</b>, the strongest: facilities that perform only one computation with no side effects. It ends with <b>utility</b>, the fallback for related utilities that cannot be grouped in a stronger way.</p>'+
  '<p>Exams also use <b>coincidental</b> cohesion (not one of the seven): elements grouped for no meaningful reason, the weakest of all.</p>'+
  '<p>Communicational is what good classes usually show: operations on the same data.</p>',
 b:'<table class="plain"><tr><th>Type</th><th>Kept together, and an example</th></tr>'+
  '<tr><td><b>Functional</b></td><td>one computation, no side effects. <i>Example: TaxCalculator<wbr>.calculateTax(amount)</i></td></tr>'+
  '<tr><td>Layer</td><td>related services in a strict hierarchy: higher levels use only lower ones. <i>Example: a user interface layer over a database layer</i></td></tr>'+
  '<tr><td>Communicational</td><td>facilities that operate on the same data. <i>Example: BankAccount: deposit, withdraw, getBalance</i></td></tr>'+
  '<tr><td>Sequential</td><td>procedures where output of one is input to the next. <i>Example: read, then parse, then compile</i></td></tr>'+
  '<tr><td>Procedural</td><td>procedures called one after another. <i>Example: the steps of a checkout</i></td></tr>'+
  '<tr><td>Temporal</td><td>procedures used in the same phase of execution. <i>Example: everything done at start-up</i></td></tr>'+
  '<tr><td>Utility</td><td>related utilities with no stronger grouping. <i>Example: java.lang.Math</i></td></tr>'+
  '<tr><td>Coincidental</td><td>nothing in common. <i>Example: ReportService before the split</i></td></tr>',
 key:'Functional is the strongest cohesion; coincidental (no relation at all) is the weakest.'},

{id:'check-cohesion-types',s:3,t:'Check · Name the cohesion',h:'Grouped for no reason',
 q:'A module whose elements are grouped together for no meaningful reason has:',
 o:['Functional cohesion','Sequential cohesion','Coincidental cohesion','Communicational cohesion'],a:2,
 why:'No meaningful relation is coincidental cohesion, the weakest kind.',
 whyNot:{0:'Functional means one well-defined task, the strongest.',1:'Sequential means the output of one part is the input of the next.',3:'Communicational means the parts work on the same data.'},
 hint:'By coincidence.',src:'Practice exam: practice final, question 2 (e)'},

{id:'worked-report',s:3,t:'Cohesion',h:'Putting it together: coupling and cohesion in one class',
 idea:ch4_here('3 of 3: answering the written question.')+
  '<p>A practice final gave this class and asked for its coupling and its cohesion. A choice without a reason gets zero, so answer in three parts: <b>name</b> it, point at the <b>line</b> that proves it, give the <b>fix</b>.</p>'+
  '<p>Read the model answers on the right after you try your own.</p>',
 b:ch4_c(['class ReportService {','    public void process(Report r, boolean printMode) {','        if (printMode) {','            print(r);','        } else {','            saveToDisk(r);','        }','    }','    public double calculateTax(double amount) { ... }','    public void sendEmail(String to, String message) { ... }','    public void resizeImage(Image img, int w, int h) { ... }','}'],[1,8,9,10])+
  '<div class="ch4-ans"><p><b>(a) Control coupling.</b> Line 2: the boolean <code>printMode</code> decides which logic runs inside <code>process()</code>, so the caller must know its internal behaviour. Fix: split it into <code>print(Report)</code> and <code>save(Report)</code> (or use polymorphism).</p>'+
  '<p><b>(b) Coincidental cohesion.</b> Lines 9 to 11: tax, e-mail and image resizing have nothing to do with reports. Fix: split into ReportService, TaxCalculator, EmailService and ImageService, each with functional cohesion.</p></div>',
 key:'Name the type, point at the line, give the fix: control coupling (flag) and coincidental cohesion (unrelated jobs).'},

/* ===================== 4 Mixed review ===================== */
{id:'check-content-reduce',s:4,t:'Check · Mixed',h:'Reducing content coupling',
 q:'How can content coupling be reduced in a software system to get a better design?',
 o:['By using direct data access','By using interfaces and encapsulation','By sharing global variables','By increasing module interdependence'],a:1,
 why:'Hide the data and the internal steps; expose methods (and interfaces) instead.',
 whyNot:{0:'Direct data access is content coupling itself.',2:'Global variables are common coupling.',3:'More interdependence is more coupling.'},
 hint:'Hide, then expose methods.',src:'Past exam: P02 (g)'},

{id:'check-functional',s:4,t:'Check · Mixed',h:'True or false',
 q:'[Cohesion] Functional cohesion, where every element of a module contributes to a single well-defined task, is the strongest type of cohesion.',
 o:['True','False'],a:0,why:'Functional cohesion is the strongest type.',
 whyNot:{1:'Nothing is swapped here: functional is the top of the list.'},
 hint:'Top of the table.',src:'Practice exam: practice final, question 1 (c)'},

{id:'check-decorator-ocp',s:4,t:'Check · Mixed',h:'Open-Closed inside a pattern',
 q:'[Decorator Pattern, coffee example] To add a new flavor, you have to add a single class and modify the base object (Beverage).',
 o:['True','False'],a:1,why:'You add one decorator class; <code>Beverage</code> is not touched. That is Open-Closed at work.',
 whyNot:{0:'The second half is wrong: Beverage stays closed for modification.'},
 hint:'Add, or add and modify?',src:'Past exam: P06 (a)'},

{id:'story-recap',s:4,t:'Recap',h:'Explain the three ideas in your own words',
 idea:'<p>First, say it in your own words (the tutor can check): why did the biography discount hurt, what fixed it, and what do coupling and cohesion measure?</p>'+
  '<p><b>The chain of problems and fixes:</b></p><ol>'+
  '<li>A new discount edited the working DiscountManager. The fix: the <b>Open-Closed Principle</b>, with a <b>BookDiscount</b> interface so a new discount is one new class.</li>'+
  '<li>The edit spread because the manager depended on concrete classes. That is <b>coupling</b>: content (encapsulate), common (restrict globals), control (polymorphism), stamp (simpler arguments), data (fewer arguments).</li>'+
  '<li>A class holding unrelated jobs is hard to change. That is low <b>cohesion</b>: split it until each class has one job.</li></ol>'+
  '<p><b>Next:</b> every pattern chapter applies these three ideas, starting with Singleton.</p>',
 key:'Extend instead of modifying; reduce what modules know about each other; keep each module about one thing.'},

{id:'summary',s:4,t:'Summary',h:'Chapter 4 on one page',
 b:'<table class="plain"><tr><th>Topic</th><th>Remember</th></tr>'+
  '<tr><td>Open-Closed</td><td>Open for extension, closed for modification</td></tr>'+
  '<tr><td>Bookstore fix</td><td>BookDiscount interface; processBookDiscount(BookDiscount); new discount = new class</td></tr>'+
  '<tr><td>Spot a violation</td><td>if/switch on a type, one method per type; fix with an interface</td></tr>'+
  '<tr><td>Coupling</td><td>Interdependence between modules; reduce it</td></tr>'+
  '<tr><td>Ladder</td><td>Content, common, control, stamp, data (tightest to loosest)</td></tr>'+
  '<tr><td>Fixes</td><td>Content: encapsulation. Control: polymorphism. Stamp: simpler argument or interface</td></tr>'+
  '<tr><td>Cohesion</td><td>Related things together, others out; increase it</td></tr>'+
  '<tr><td>Strongest, weakest</td><td>Functional; coincidental</td></tr></table>'},

{id:'concept-index',s:4,t:'Concept index',h:'Jump to the slide that explains each idea',
 b:'<table class="plain"><tr><th>Idea</th><th>Home slide</th></tr>'+
  '<tr><td>Why editing working code hurts</td><td>A second discount forces an edit</td></tr>'+
  '<tr><td>Open-Closed definition</td><td>The Open-Closed Principle, word for word</td></tr>'+
  '<tr><td>The interface fix</td><td>The fix: DiscountManager talks to an interface</td></tr>'+
  '<tr><td>Spotting violations</td><td>Spot the violation anywhere</td></tr>'+
  '<tr><td>Open-Closed in patterns</td><td>Every pattern makes the same move</td></tr>'+
  '<tr><td>Coupling and its ladder</td><td>Coupling: a change here forces a change there; Kinds of coupling</td></tr>'+
  '<tr><td>Content, control, stamp</td><td>One slide each, named after the kind</td></tr>'+
  '<tr><td>Data, common and the rest</td><td>Data coupling, common coupling and the other four</td></tr>'+
  '<tr><td>Facade, Least Knowledge</td><td>Patterns that cut coupling</td></tr>'+
  '<tr><td>Cohesion and its types</td><td>Cohesion: what lives inside one module; Types of cohesion</td></tr>'+
  '<tr><td>Written answers</td><td>Putting it together: coupling and cohesion in one class</td></tr></table>'},

{id:'finish',s:4,t:'Finish',finish:true}
);
