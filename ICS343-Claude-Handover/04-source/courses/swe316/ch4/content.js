/* SWE 316 Chapter 4: Open-Closed Principle (Lecture 04) and coupling and cohesion (Lecture 06), the final-exam scope.
   Story spine: STORY.md. Slide ids are stable. */
var LESSON={name:'Open-Closed, Coupling and Cohesion',
  sections:['Overview','Open-Closed','Coupling','Cohesion','Review'],
  keyPoints:[
   'Open-Closed Principle: <mark>a module should be open for extension but closed for modification.</mark> Extend with subclasses and interfaces; never modify working code units.',
   'Bookstore fix: interface <code>BookDiscount</code> with <code>getBookDiscount()</code>; <code>DiscountManager<wbr>.processBookDiscount<wbr>(BookDiscount)</code>. A new discount is one new class, zero edits.',
   'Spot a violation: an if/else or switch on a type, or one method per type in a manager. Fix: interface + one class per type. Every pattern uses this move.',
   '<mark>Coupling occurs when there are interdependencies between one module and another.</mark> Reduce it. Ladder from tightest: content, common, control, stamp, data.',
   'Content: modifying another module\'s internal data (or calling its internal steps); always avoid; fix with encapsulation. Control: a flag decides what the callee does; fix with polymorphism. Stamp: an application class as a parameter type; pass simpler data or an interface.',
   '<mark>A module has high cohesion if it keeps together things that are related to each other, and keeps out other things.</mark> Increase it. Functional is the strongest; coincidental (no relation) the weakest.'],
  reading:'Lecture 04 slides 13 to 22 (Open-Closed Principle); Lecture 06 slides 6 to 15 (cohesion and coupling); Lethbridge and Laganière, Object-Oriented Software Engineering, Chapter 9'};

function ch4_c(lines,hl){return ch4_code(lines,hl)}
function ch4_here(t){return ''}

S.push(
/* ===================== 0 Start ===================== */
{id:'start',s:0,t:'SWE 316 · Chapter 4',h:'Design so the next change touches as little old code as possible',hero:true,
 idea:'<p><b>The problem.</b> A bookstore\'s <code>DiscountManager</code> has one method per discount, such as <code>processCookbookDiscount(...)</code>. When management adds a biography discount, this working class must be edited, retested and redeployed. Every new discount repeats it. How can a new case be added without touching the code that already works?</p>'+
  '<p><b>The finished design.</b> One interface, <code>BookDiscount</code>, with <code>getBookDiscount()</code>. Each discount is a class that implements it, and the manager knows only the interface: <code>processBookDiscount(BookDiscount discount)</code>. A new discount is one new class.</p>'+
  '<p><b>Three ideas behind it, in one story.</b> A bookstore gives cookbooks a discount and the code works. A change request (a biography discount) arrives, and the first design forces an edit to a class that already works. The <b>Open-Closed Principle</b> (extend, do not modify), <b>coupling</b> (how much one module depends on another; reduce it) and <b>cohesion</b> (how well the parts of one module belong together; increase it).</p>'+
  '<p><b>After this chapter you can</b> say why a design breaks Open-Closed and redesign it, name the coupling in a piece of code (content, control, stamp...) and how to reduce it, name the cohesion of a class, and answer questions on all three.</p>'},

{id:'biography',s:1,t:'Open-Closed',h:'A second discount forces an edit to DiscountManager',
 idea:'<p>The store first gave cookbooks 30% off: <code>CookbookDiscount</code> with one method, and <code>DiscountManager.processCookbookDiscount(CookbookDiscount)</code>, whose parameter names one <b>concrete</b> class. It works.</p><p>The cookbook sale was such a success that management wants more: every biography gets <b>50% off on the subject\'s birthday</b>.</p>'+
  '<p>A new <code>BiographyDiscount</code> class is fine: it is new code. But the manager cannot process it, so we open <code>DiscountManager</code> and add <code>processBiographyDiscount</code> (highlighted).</p>',
 b:ch4_c(['class CookbookDiscount { ... }','','class BiographyDiscount {','    String getBiographyDiscount() {','        String discount = "50% on the subject\'s birthday.";','        return discount;','    }','}','','class DiscountManager {','    void processCookbookDiscount(CookbookDiscount discount) {','    }','','    void processBiographyDiscount(BiographyDiscount discount) {','    }','}'],[13,14]),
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
  '<p>Polymorphism runs the right <code>getBookDiscount()</code> for whichever object is passed. A new discount (xDiscount) is one new class and zero edits to existing ones.</p>',
 b:'<div id="ch4-ocp"></div>',after:'ch4_ocp',
 ex:'<p>Spot a violation anywhere: an <code>if</code> or <code>switch</code> on a type, or one method per type. Fix: an interface and one class per type. Design patterns (Strategy, Observer, Command and others) make the same move, so a new variant is one new class. In the model, pick a design and a change and count the edits.</p>',
 key:'DiscountManager depends only on the BookDiscount interface; each discount is a class implementing getBookDiscount().'},

{id:'check-payment',s:1,t:'Check · Which pattern',h:'The payment processor',
 q:'You are required to implement a payment processor. The current design: <code>OrderProcessor</code> with <code>processOrder(paymentType : String)</code> uses a <code>PaymentProcessor</code> that has <code>processMadaPayment(amount, paymentInfo)</code> and <code>processVisaPayment(amount, paymentInfo)</code>. More payment types are coming. Which design pattern can you use to make your implementation more maintainable?',
 o:['Decorator','Strategy','Singleton','Factory method','None of the above'],a:1,
 why:'Each payment type becomes its own class behind one interface (for example <code>pay(amount, info)</code>). A new type is a new class, not a new method plus another branch on the <code>paymentType</code> string, which today breaks Open-Closed and is control coupling.',
 whyNot:{0:'Decorator adds responsibilities around an object; here we choose one of several algorithms.',2:'Singleton limits a class to one instance; it does not help add payment types.',3:'A factory could create the payment object, but the pattern that removes the per-type methods is Strategy.',4:'Strategy fits.'},
 hint:'One class per way of paying, all interchangeable.',src:'Past exam: S2 (a); P05 asks about the same design'},

/* ===================== 2 Coupling ===================== */

{id:'coupling-def',s:2,t:'Coupling',h:'Coupling: a change here forces a change there',
 idea:ch4_here('Coupling 1 of 5: the idea and the ladder.')+
  '<p>Why did the first DiscountManager need editing? It depended on each concrete discount class. That dependency has a name. (A <b>module</b> here is any part of the design: a class, a package or a subsystem. In exam code it is usually a class.)</p>'+
  '<p><mark>Coupling occurs when there are interdependencies between one module and another.</mark> When they exist, changes in one place require changes somewhere else, and a network of them makes it hard to see at a glance how a component works.</p>'+
  '<p>Design principle: <b>reduce coupling where possible</b>. The five kinds you must know run from the <b>tightest</b> (worst) to the <b>loosest</b>; each has one fix.</p>',
 b:'<div id="ch4-ladder"></div>',after:'ch4_ladder',
 ex:'<p>Exam trap: "content coupling is the loosest type" is false. Content is the tightest; data is the loosest of the five.</p>',
 key:'Coupling is interdependence between modules. Ladder: content, common, control, stamp, data (tightest to loosest).'},

{id:'content-database',s:2,t:'Coupling',h:'Content coupling: reaching into another module\'s insides',
 idea:'<p><mark>Content coupling: a module modifies data that is internal to another component.</mark> It should <b>always be avoided</b>. Declaring a field public only <b>allows</b> it; it happens when another module actually changes that data.</p><p>An exam stretched the idea from internal <b>data</b> to internal <b>workings</b>. <code>Database</code> offers one service, <code>executeQuery</code>, which runs three helper steps. The helpers are public, so <code>DataConsumer</code> calls them itself.</p>'+
  '<p>Now DataConsumer depends on how Database works inside: the steps and their order. Change the internals (say, connection pooling) and DataConsumer breaks. It may also forget <code>closeConnection()</code>.</p>'+
  '<p>The fix is <b>encapsulation</b> (and interfaces): helpers <b>private</b>, and callers use only <code>executeQuery(query)</code>.</p>',
 b:'<div id="ch4-db"></div>',after:'ch4_db',
 key:'Calling another class\'s internal helper steps is content coupling; hide them and expose one service method.'},

{id:'check-database',s:2,t:'Check · Name the coupling',h:'The Database helper methods',
 q:'Instead of calling <code>executeQuery</code>, the developer of <code>DataConsumer</code> called the helper methods <code>connect()</code>, <code>runQuery(query)</code> and <code>closeConnection()</code> of <code>Database</code> directly. Select the type of coupling present here.',
 o:['Stamp coupling','Control coupling','Content coupling'],a:2,
 why:'DataConsumer reaches into the internal workings of Database, which should be hidden. On the exam, add why it is a problem and the fix (make the helpers private), since a choice with no explanation gets zero.',
 whyNot:{0:'Stamp coupling needs an application class as a parameter type; none is passed.',1:'Control coupling needs a flag that decides what the callee does; there is none.'},
 hint:'Whose internal steps does DataConsumer use?',src:'Past exam: P04 (a)'},

{id:'control',s:2,t:'Coupling',h:'Control coupling: a flag tells the callee what to do',
 idea:ch4_here('3 of 5: control.')+
  '<p><mark>Control coupling occurs when one procedure calls another using a "flag" or "command" that explicitly controls what the second procedure does.</mark></p>'+
  '<p>The caller of <code>routineX</code> must know its secret commands, so it depends on the callee\'s insides. A new shape means another branch: the Open-Closed problem again.</p>'+
  '<p>Reduce it with <b>polymorphism</b>: each shape has its own <code>draw()</code>. With just two fixed cases, separate methods also work.</p>',
 b:'<div id="ch4-control"></div>',after:'ch4_control',
 key:'Control coupling: a flag or command parameter selects the callee\'s behaviour. Fix with polymorphism (or separate methods).'},

{id:'stamp',s:2,t:'Coupling',h:'Stamp coupling: a whole application class as a parameter',
 idea:ch4_here('4 of 5: stamp.')+
  '<p><mark>Stamp coupling occurs whenever a class is declared as the type of a method argument.</mark> Some stamp coupling is necessary.</p>'+
  '<p>So what is wrong in <code>Emailer</code>? To send an e-mail it needs only a name and an address, yet it takes a whole <code>Employee</code>. It depends on Employee and cannot e-mail anyone else.</p>'+
  '<p>If it simplifies the system, replace the argument with a simpler one: an interface, a superclass, or a few simple data items.</p>',
 b:'<div id="ch4-stamp"></div>',after:'ch4_stamp',
 key:'Stamp coupling: an application class as a parameter type. If the method needs only part of it, pass simple data or a small interface.'},

{id:'check-stamp',s:2,t:'Check · Name the coupling',h:'The Emailer',
 q:'<pre class="code">public class Emailer {\n    public void sendEmail(Employee e, String text) { ... }\n}</pre>The method uses only the employee\'s name and e-mail address. Which coupling is this, and how can it be reduced? Choose the correct answer.',
 why:'An application class (Employee) is the type of a method argument: stamp coupling. It is not control coupling (no flag decides what sendEmail does) and not content coupling (Emailer does not change Employee\'s data). Passing simple data or an interface removes the dependency on Employee.',
 o:["Control coupling: reduce it by removing the flag.", "Content coupling: reduce it by making fields private.", "Common coupling: reduce it by removing global data.", "Stamp coupling: Employee is a parameter type; reduce it by passing only name and address, or a small interface."],a:3,whyNot:{"0": "No flag decides behaviour.", "1": "Emailer does not change Employee.", "2": "No global data used."},
 hint:'Look at the parameter types.',src:'Generated: in the style of P04 and P07'},

{id:'data-and-others',s:2,t:'Coupling',h:'Data coupling and common coupling',
 idea:ch4_here('5 of 5: data and common.')+
  '<p><mark>Data coupling: the use of method arguments that are simple data.</mark> It is the loosest rung but still coupling: if possible, reduce the number of arguments.</p>'+
  '<p><b>Common coupling</b> is the use of <b>global variables</b>: every module that reads or writes one depends on all the others that do. Severely restrict it.</p>'+
  '<p>The other four kinds (routine call, type use, inclusion/import, external) are everyday dependencies and are not tested in detail.</p>',
 key:'Data: simple-data arguments, the loosest. Common: global variables, severely restrict.'},

{id:'cohesion-def',s:3,t:'Cohesion',h:'Cohesion: what lives inside one module',
 idea:ch4_here('Cohesion 1 of 2: the idea.')+
  '<p>Coupling looks <b>between</b> modules. Cohesion looks <b>inside</b> one.</p>'+
  '<p><mark>A subsystem or module has high cohesion if it keeps together things that are related to each other, and keeps out other things.</mark> This makes the system as a whole easier to understand and change. Design principle: <b>increase cohesion where possible</b>.</p>'+
  '<p>Exam trap: "cohesion measures the link between different components" is <b>false</b>; that is coupling.</p><p><code>ReportService</code> holds four unrelated jobs. Switch the model to split it.</p>',
 b:'<div id="ch4-coh"></div>',after:'ch4_coh',
 key:'Coupling is between modules (reduce it); cohesion is inside one module (increase it).'},

{id:'check-cohesion-def',s:3,t:'Check · Cohesion or coupling',h:'True or false',
 q:'Cohesion measures the link between different components.',
 o:['True','False'],a:1,why:'That describes <b>coupling</b>. Cohesion measures how well the things <b>inside one module</b> belong together.',
 whyNot:{0:'Links between components are coupling; cohesion looks inside one module.'},
 hint:'Between modules, or inside one?',src:'Past exam: P01 (g), P06 (b)'},

{id:'cohesion-types',s:3,t:'Cohesion',h:'Types of cohesion: functional is the strongest',
 idea:ch4_here('2 of 2: the types.')+
  '<p>Cohesion has several types; the exam needs the two ends. <b>Functional</b> is the strongest: every element contributes to one well-defined task. <b>Coincidental</b> (elements grouped for no meaningful reason) is the weakest. Communicational (operations on the same data) is what good classes usually show.</p>',
 b:'<table class="plain"><tr><th>Type</th><th>Kept together, and an example</th></tr>'+
  '<tr><td><b>Functional</b></td><td>one computation, no side effects. <i>Example: TaxCalculator<wbr>.calculateTax(amount)</i></td></tr>'+
  '<tr><td>Communicational</td><td>facilities that operate on the same data. <i>Example: BankAccount: deposit, withdraw, getBalance</i></td></tr>'+
  '<tr><td>Coincidental</td><td>nothing in common. <i>Example: ReportService before the split</i></td></tr></table>',
 key:'Functional is the strongest cohesion; coincidental (no relation at all) is the weakest.'},

{id:'check-cohesion-types',s:3,t:'Check · Name the cohesion',h:'Grouped for no reason',
 q:'A module whose elements are grouped together for no meaningful reason has:',
 o:['Functional cohesion','Sequential cohesion','Coincidental cohesion','Communicational cohesion'],a:2,
 why:'No meaningful relation is coincidental cohesion, the weakest kind.',
 whyNot:{0:'Functional means one well-defined task, the strongest.',1:'Sequential means the output of one part is the input of the next.',3:'Communicational means the parts work on the same data.'},
 hint:'By coincidence.',src:'Practice exam: practice final, question 2 (e)'},

{id:'story-recap',s:4,t:'Recap',h:'Explain the three ideas in your own words',
 idea:'<p>First, say it in your own words (the tutor can check): why did the biography discount hurt, what fixed it, and what do coupling and cohesion measure?</p>'+
  '<p><b>The chain of problems and fixes:</b></p><ol>'+
  '<li>A new discount edited the working DiscountManager. The fix: the <b>Open-Closed Principle</b>, with a <b>BookDiscount</b> interface so a new discount is one new class.</li>'+
  '<li>The edit spread because the manager depended on concrete classes. That is <b>coupling</b>, tightest to loosest: content (encapsulate), common (restrict globals), control (polymorphism), stamp (simpler arguments), data.</li>'+
  '<li>A class holding unrelated jobs is hard to change. That is low <b>cohesion</b>: split it until each class has one job.</li></ol>'+
  '<p><b>Next:</b> every pattern chapter applies these three ideas.</p>',
 key:'Extend instead of modifying; reduce what modules know about each other; keep each module about one thing.'},

{id:'summary',s:4,t:'Summary',h:'Chapter 4 on one page',
 b:'<table class="plain"><tr><th>Topic</th><th>Remember</th></tr>'+
  '<tr><td>Open-Closed</td><td>Open for extension, closed for modification</td></tr>'+
  '<tr><td>Bookstore fix</td><td>BookDiscount interface; processBookDiscount(BookDiscount); new discount = new class; spot a violation by an if/switch on a type</td></tr>'+
  '<tr><td>Coupling</td><td>Interdependence between modules; reduce it</td></tr>'+
  '<tr><td>Ladder</td><td>Content, common, control, stamp, data (tightest to loosest)</td></tr>'+
  '<tr><td>Fixes</td><td>Content: encapsulation. Control: polymorphism. Stamp: simpler argument or interface</td></tr>'+
  '<tr><td>Cohesion</td><td>Related things together, others out; increase it</td></tr>'+
  '<tr><td>Strongest, weakest</td><td>Functional; coincidental</td></tr></table>'},

{id:'concept-index',s:4,t:'Concept index',h:'Jump to the slide that explains each idea',
 b:'<table class="plain"><tr><th>Idea</th><th>Home slide</th></tr>'+
  '<tr><td>Why editing working code hurts</td><td>A second discount forces an edit to DiscountManager</td></tr>'+
  '<tr><td>Open-Closed definition</td><td>The Open-Closed Principle, word for word</td></tr>'+
  '<tr><td>Interface fix, spotting violations, patterns</td><td>The fix: DiscountManager talks to an interface</td></tr>'+
  '<tr><td>Coupling and its ladder</td><td>Coupling: a change here forces a change there</td></tr>'+
  '<tr><td>Content coupling</td><td>Content coupling: reaching into another module\'s insides</td></tr>'+
  '<tr><td>Control, stamp</td><td>One slide each, named after the kind</td></tr>'+
  '<tr><td>Data and common</td><td>Data coupling and common coupling</td></tr>'+
  '<tr><td>Cohesion and its types</td><td>Cohesion: what lives inside one module; Types of cohesion</td></tr></table>'},

{id:'finish',s:4,t:'Finish',finish:true}
);
