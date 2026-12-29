/* SWE 316 Chapter 16: Template Method Pattern. Source: Lecture-16 (course registration: Registration, UndergradRegistration,
   GradRegistration, SummerRegistration, VisitingRegistration; hooks; AbstractList). Story spine in STORY.md. Slide ids are stable. */
var LESSON={name:'Template Method',
  sections:['Start','The problem','One skeleton','The pattern','Hooks','Template vs Strategy','Mixed review'],
  keyPoints:[
   'Intent: <mark>define the skeleton of an algorithm in an operation, deferring some steps to subclasses. Template Method lets subclasses redefine certain steps of an algorithm without changing the algorithm\'s structure.</mark>',
   'Roles: <b>AbstractClass</b> (Registration) holds the <b>template method</b> (register()) and declares the <b>primitive operations</b> (prerequisitesMet(), maxCredits()); <b>ConcreteClass</b> (GradRegistration, ...) implements them. One relationship: inheritance.',
   'The template method is concrete and best <b>final</b>: no subclass can skip a step or change the order. Primitive operations are <b>abstract</b> and <b>protected</b>.',
   'A <b>hook</b> has an empty or default body; a subclass <b>may</b> override it (needsAdvisorApproval() returns false). A primitive operation has no body; a subclass <b>must</b> override it.',
   'Hollywood Principle: <mark>don\'t call us, we\'ll call you</mark>. The superclass calls the subclass, never the reverse.',
   'Template Method varies some steps through <b>inheritance</b> (fixed at compile time); Strategy varies a whole algorithm through <b>composition</b> (swappable at run time).'],
  reading:'Lecture 16 slides (Template Method); GoF Design Patterns p. 325; Head First Design Patterns, Chapter 8'};

function ch16_code(lines,hl){return '<pre class="code">'+lines.map(function(l,i){return (hl&&hl.indexOf(i)>=0)?'<span class="hl">'+l+'</span>':l+'\n'}).join('')+'</pre>'}
function ch16_here(t){return '<p class="muted"><b>You are here:</b> '+t+'</p>'}
function ch16_tag(k){return k?'<span class="ch16-tag ch16-con">GradRegistration</span>':'<span class="ch16-tag ch16-abs">Registration</span>'}

var ch16_UG1=['public class UndergradRegistration {','    public String register(Student s, Section sec) {','        if (s.hasHold())','            return "Rejected: hold on record";','        for (String c : sec.prereqs())','            if (!s.passed(c))','                return "Rejected: missing " + c;','        if (sec.size() > sec.capacity())','            return "Rejected: section full";','        if (s.credits() + sec.credits() > 19)','            return "Rejected: over 19 credits";','        sec.add(s);','        s.addCredits(sec.credits());','        System.out.println("Email to " + s.name()','                + ": enrolled in " + sec.code());','        return "Enrolled";','    }','}'];
var ch16_GR1=ch16_UG1.map(function(l){return l}).slice();
ch16_GR1[0]='public class GradRegistration {';
ch16_GR1[5]='            if (!s.passed(c) &amp;&amp; !s.waived(c))';
ch16_GR1[9]='        if (s.credits() + sec.credits() > 12)';
ch16_GR1[10]='            return "Rejected: over 12 credits";';

var ch16_REG=['public abstract class Registration {','    // the template method: fixed steps, fixed order','    public final String register(Student s, Section sec) {','        if (s.hasHold())','            return "Rejected: hold on record";','        if (!prerequisitesMet(s, sec))','            return "Rejected: prerequisites";','        if (sec.size() >= sec.capacity())','            return "Rejected: section full";','        if (s.credits() + sec.credits() > maxCredits())','            return "Rejected: over " + maxCredits() + " credits";','        enroll(s, sec);','        notify(s, sec);','        return "Enrolled";','    }','    // the steps that vary: each subclass fills them in','    protected abstract boolean prerequisitesMet(Student s,','                                                Section sec);','    protected abstract int maxCredits();','    // the steps that never vary','    private void enroll(Student s, Section sec) { ... }','    private void notify(Student s, Section sec) { ... }','}'];

var ch16_UG2=['public class UndergradRegistration extends Registration {','    @Override','    protected boolean prerequisitesMet(Student s,','                                       Section sec) {','        for (String c : sec.prereqs())','            if (!s.passed(c))','                return false;','        return true;','    }','    @Override','    protected int maxCredits() { return 19; }','}'];
var ch16_GR2=ch16_UG2.slice();ch16_GR2[0]='public class GradRegistration extends Registration {';ch16_GR2[5]='            if (!s.passed(c) &amp;&amp; !s.waived(c))';ch16_GR2[10]='    protected int maxCredits() { return 12; }';
var ch16_MAIN=['Registration r1 = new UndergradRegistration();','Registration r2 = new GradRegistration();','System.out.println(r1.register(ali, swe316));','System.out.println(r2.register(sara, swe316));'];

var ch16_SUMMER=['public class SummerRegistration','        extends UndergradRegistration {','    @Override','    protected int maxCredits() { return 9; }','}'];
var ch16_VISIT=['public class VisitingRegistration extends Registration {','    @Override','    protected boolean prerequisitesMet(Student s,','                                       Section sec) {','        return true;   // checked by the home university','    }','    @Override','    protected int maxCredits() { return 12; }','}'];

var ch16_HOOKREG=['public final String register(Student s, Section sec) {','    // ... holds, prerequisites, capacity, credits ...','    if (needsAdvisorApproval())','        return "Pending: advisor approval";','    enroll(s, sec);','    notify(s, sec);','    afterEnroll(s, sec);','    return "Enrolled";','}','// hooks: a default that a subclass MAY override','protected boolean needsAdvisorApproval() { return false; }','protected void afterEnroll(Student s, Section sec) { }'];

var ch16_SORT=['class SortTemplate {','    public final void sort(int[] array) {','        if (array == null || array.length == 0) {','            return;','        }','        prepare(array);','        doSort(array);','        complete(array);','    }','    protected void prepare(int[] array) {','        // Default implementation','    }','    protected final void doSort(int[] array) {','        // Sorting logic e.g. Selection Sort','    }','    protected void complete(int[] array) {','        // Default implementation','    }','}'];

var ch16_DATA=['abstract class DataExporter {','    public final void export(String file) {','        openFile(file);','        if (includeHeader()) {','            writeHeader();','        }','        writeData();','        closeFile();','    }','    private void openFile(String f) { System.out.println("Opening " + f); }','    private void closeFile()        { System.out.println("Closing file"); }','    protected abstract void writeHeader();','    protected abstract void writeData();','    protected boolean includeHeader() { return true; }','}','class CsvExporter extends DataExporter {','    protected void writeHeader() { System.out.println("id,name,price"); }','    protected void writeData()   { System.out.println("1,Pen,2.5"); }','}'];

var ch16_GAME=['abstract class Game {','    public final void play() {','        initialize();','        startPlay();','        if (showScore()) {','            printScore();','        }','        endPlay();','    }','    abstract void initialize();','    abstract void startPlay();','    abstract void endPlay();','    void printScore()   { System.out.println("Score: 0"); }','    boolean showScore() { return false; }','}','class Chess extends Game {','    void initialize() { System.out.println("Setting up board"); }','    void startPlay()  { System.out.println("Playing chess"); }','    void endPlay()    { System.out.println("Checkmate!"); }','}'];

var ch16_SLIDES='Lecture 16 slides (Template Method)';

S.push(
/* ===================== 0 Start ===================== */
{id:'start',s:0,t:'SWE 316 · Chapter 16',h:'Template Method: write the steps once, let subclasses fill in the gaps',hero:true,
 idea:'<p><b>The problem.</b> Registering a student in a section always runs the same six steps in the same order: check holds, prerequisites, a free seat, the credit limit, then enroll and send an email. Only two steps depend on the student. Write one class per student type and the six steps are copied four times; a bug fixed in one copy stays in the others, and the order quietly drifts.</p>'+
  '<p><b>The finished design.</b> An abstract class <code>Registration</code> writes the six steps once, in a <code>final</code> method <code>register()</code>. The two steps that vary are abstract methods, and each subclass (<code>UndergradRegistration</code>, <code>GradRegistration</code>, ...) fills in only those two.</p>'+
  '<p><b>How it is used.</b> <code>Registration r = new GradRegistration();</code> then <code>r.register(sara, swe316)</code>. The client never calls the steps.</p>'+
  '<p><b>After this chapter you can</b> point at the template method, the primitive operations and the hooks in any code (SortTemplate, DataExporter, Game), say why the template method is final, write a subclass that overrides a hook, explain the Hollywood Principle, and tell Template Method from Strategy.</p>'},

{id:'journey',s:0,t:'The whole pattern as one story',h:'Sara registers for SWE 316',
 idea:'<p>Sara is a graduate student. The program calls <code>r.register(sara, swe316)</code> on a <code>GradRegistration</code> object.</p>'+
  '<p><code>register()</code> lives in the superclass <code>Registration</code>. It is the <b>template method</b>: the one method that runs all the steps in a fixed order. It checks holds itself, then reaches step 2 and <b>calls down</b> into the subclass: "graduate rules, are her prerequisites met?" Those two calls are <b>primitive operations</b>: steps the superclass declares but each subclass must write.</p>'+
  '<p>Later we add <b>hooks</b> (optional steps with a default) and meet the <b>Hollywood Principle</b> (the superclass calls you, not the reverse). Just the names for now. Let\'s dive in.</p>',
 b:'<div id="ch16-journey"></div>',after:'ch16_journey',
 key:'One method in the superclass runs every step in order and calls down into the subclass only for the steps that vary.'},

/* ===================== 1 The problem ===================== */
{id:'first-attempt',s:1,t:'The problem',h:'First attempt: one class per student type',
 idea:ch16_here('before the pattern, with the design most people write first.')+
  '<p>Two student types, one process. The natural first move is one class each, every class with its own <code>register()</code>. Both compile, both work: Ali and Sara are enrolled.</p>'+
  '<p>Switch between the two files. The highlighted lines are the <b>only</b> differences: the prerequisite rule (a graduate may have one waived) and the credit limit (19 against 12). Every other line is copied word for word.</p>',
 b:'<div id="ch16-first"></div>',after:'ch16_first',
 ex:'<p>Ask yourself: a rule changes for every student. How many places do you edit? Two now, and more with every new student type.</p>',
 key:'Two classes differ in three lines; the other fifteen are copies.'},

{id:'change-request',s:1,t:'The problem',h:'A change request breaks the copies',
 idea:'<p>Two new types arrive: <b>summer</b> students (at most 9 credits) and <b>visiting</b> students (at most 12; their home university checks prerequisites). At the same time, a bug report: 31 students got into a 30-seat section.</p>'+
  '<p>The developer fixes <code>&gt;</code> to <code>&gt;=</code> in UndergradRegistration, copies that class to make Summer, and copies Grad to make Visiting. While copying, someone moves the email above the credit check.</p>'+
  '<p>Then Omar (visiting, already at 12 credits) registers. The output:</p>'+
  '<pre class="code" data-lang="plain">Email to Omar: enrolled in SWE 316\nRejected: over 12 credits</pre>',
 b:'<div id="ch16-copies"></div>',after:'ch16_copies',
 key:'Half the copies got the fix, the order drifted in one copy, and every new type was a full copy.'},

{id:'what-went-wrong',s:1,t:'The problem',h:'One cause: the steps are copied into every class',
 idea:'<p>Four symptoms, one cause:</p><ol><li><b>Duplicated code</b>: the same six steps live in four classes.</li><li><b>A fix lands in one copy</b>: the other two still let a 31st student in.</li><li><b>The order can drift</b>: nothing stops a copy from emailing before the credit check.</li><li><b>Every new type is a full copy</b>: Summer and Visiting added 34 lines, almost all the same.</li></ol>',
 b:'<table class="plain"><tr><th>Design principle</th><th>What it says here</th></tr>'+
  '<tr><td><b>Don\'t repeat yourself</b></td><td>One process, written in one place.</td></tr>'+
  '<tr><td><b>Encapsulate what varies</b></td><td>Only two steps vary: prerequisites and the credit limit.</td></tr>'+
  '<tr><td><b>Open-Closed</b></td><td>Add a student type without touching the steps.</td></tr></table>'+
  '<p>The way out follows directly: write the steps <b>once</b>, in a superclass, and let each subclass fill in only the steps that vary.</p>',
 key:'Write the steps once in a superclass; subclasses fill in only what varies.'},

{id:'check-copies',s:1,t:'Check · The problem',h:'Where did the fix go?',
 q:'The capacity fix (<code>&gt;</code> to <code>&gt;=</code>) was made in UndergradRegistration. Then SummerRegistration was copied from Undergrad and VisitingRegistration from Grad. Which classes still let a 31st student into a 30-seat section?',
 o:['Grad and Visiting','Summer only','None: the fix was made','All four'],a:0,
 why:'Grad never got the fix, and Visiting was copied from Grad, so it copied the bug.',
 whyNot:{1:'Summer was copied from the fixed Undergrad class.',2:'The fix reached only one copy and whatever was copied from it.',3:'Undergrad and Summer have the fix.'},
 hint:'Follow which class each copy came from.',src:'Generated: '+ch16_SLIDES+', the change request'},

/* ===================== 2 One skeleton ===================== */
{id:'new-design',s:2,t:'One skeleton',h:'The new design: the steps live in one class',
 idea:ch16_here('the redesign. Four copies become one skeleton.')+
  '<p>Compare the two diagrams. Before: four classes, each with the whole <code>register()</code>. After: <code>register()</code> is written once, in the abstract class <code>Registration</code>, and marked <code>{final}</code>. Its two varying steps are abstract (italic); each subclass fills them in.</p>'+
  '<p>SummerRegistration only changes the credit limit, so it extends UndergradRegistration and overrides <code>maxCredits()</code> alone.</p>',
 b:'<div id="ch16-redesign"></div>',after:'ch16_redesign',
 ex:'<p>Reading the UML: <i>italic</i> names are abstract, <code>#</code> means protected, <code>+</code> public.</p>',
 key:'register() is written once and is final; each subclass fills in only the steps that vary.'},

{id:'abstract-class',s:2,t:'One skeleton',h:'Inside Registration: four kinds of method',
 idea:'<p>Here is the whole abstract class. Use the menu to light up each kind of method:</p><ul><li>the <b>template method</b> <code>register()</code>, <code>final</code> so no subclass can change the steps or their order;</li><li>the two <b>calls down</b>: <code>register()</code> calls methods it does not implement;</li><li>the <b>abstract, protected</b> steps every subclass must fill in (clients cannot call them);</li><li>the <b>private</b> steps that never vary.</li></ul>',
 b:'<div id="ch16-reg"></div>',after:'ch16_reg',
 ex:'<p>The capacity check (<code>&gt;=</code>) now exists in one place, so the fix reaches every student type.</p>',
 key:'Template method: public final. Varying steps: protected abstract. Fixed steps: private.'},

{id:'check-final',s:2,t:'Check · final',h:'True or false',
 q:'[Template Method] The template method is usually declared final so that subclasses cannot change the steps of the algorithm.',
 o:['True','False'],a:0,why:'final stops a subclass from overriding register() and skipping or reordering a step.',
 whyNot:{1:'That is exactly what final is for.'},
 hint:'What could a subclass do to register() without final?',src:'Practice exam: Practice Final, Question 1 (j)'},

{id:'sara-call',s:2,t:'One skeleton',h:'Follow one call: Sara registers',
 idea:'<p>Sara is a graduate student with 6 credits and SWE 206 waived. Step through her call. Watch the tag on each row: which class\'s code is running?</p>'+
  '<p>There is only <b>one object</b>, a GradRegistration. Its <code>register()</code> is inherited from Registration; Java\'s dynamic binding picks the Grad version of the two steps.</p>',
 b:'<div id="ch16-sara"></div>',after:'ch16_sara',
 steps:[
  {show:'<p>'+ch16_tag(0)+' <b>1</b> Hold on record? No.</p>',why:'A fixed step: written once, in Registration.'},
  {show:'<p>'+ch16_tag(0)+' <b>2</b> calls <code>prerequisitesMet(sara, swe316)</code>'+' &#8594; '+ch16_tag(1)+' SWE 206 waived: <b>true</b>.</p>',why:'Calls down: Registration declares the step, GradRegistration answers it.'},
  {show:'<p>'+ch16_tag(0)+' <b>3</b> Seat free? 0 of 30 taken: yes.</p>',why:'Fixed step, with the >= fix that now covers everyone.'},
  {show:'<p>'+ch16_tag(0)+' <b>4</b> 6 + 3 &gt; <code>maxCredits()</code>? &#8594; '+ch16_tag(1)+' returns <b>12</b>; 9 is not over 12.</p>',why:'The second call down. The superclass decides when; the subclass supplies the value.'},
  {show:'<p>'+ch16_tag(0)+' <b>5-6</b> <code>enroll()</code>, <code>notify()</code>. Output: <code>Email to Sara: enrolled in SWE 316</code>, then <code>Enrolled</code>.</p>',why:'register() called the subclass twice. The subclass never called a step of register().'}],
 key:'register() runs in Registration and calls down into GradRegistration twice; the reverse never happens.'},

{id:'subclasses',s:2,t:'One skeleton',h:'The subclasses: only the two steps that vary',
 idea:'<p>Each subclass is now just its two steps: the prerequisite rule and the credit limit. Nothing else is copied.</p>'+
  '<p>The client, <code>Main</code>, creates a registration object and calls <code>register()</code>; it never calls the steps. Its variables are typed <code>Registration</code>: program to the abstract class.</p>',
 b:'<div id="ch16-subs"></div>',after:'ch16_subs',
 key:'A subclass overrides prerequisitesMet() and maxCredits() and nothing else; the client calls only register().'},

{id:'payoff',s:2,t:'One skeleton',h:'Payoff: the same change request, now easy',
 idea:'<p>Replay the change request with the new design. Summer extends UndergradRegistration and changes only the credit limit (5 lines). Visiting fills in its two steps (9 lines). The capacity fix was made once, in Registration.</p>'+
  '<table class="plain"><tr><th>Class</th><th>Change needed</th></tr><tr><td>Registration</td><td>None</td></tr><tr><td>Undergrad, Grad</td><td>None</td></tr><tr><td>SummerRegistration</td><td>New class, 5 lines</td></tr><tr><td>VisitingRegistration</td><td>New class, 9 lines</td></tr></table>',
 b:ch16_code(ch16_SUMMER)+ch16_code(ch16_VISIT)+'<pre class="code" data-lang="plain">Rejected: over 12 credits\nEmail to Huda: enrolled in SWE 316\nEnrolled</pre>',
 ex:'<p>The output is Omar, then Huda (summer, 3 credits). Omar is now rejected <b>before</b> any email: the order of the steps lives in one place.</p>',
 key:'A new student type is one small new class; no existing class changes.'},

{id:'check-exchange',s:2,t:'Check · Extending',h:'A new student type',
 q:'Exchange students arrive with a 15-credit limit and the undergraduate prerequisite rule. Which classes change?',
 o:['Only a new class, ExchangeRegistration','Registration and a new class','Every existing subclass','Registration only'],a:0,
 why:'A new subclass (for example extending UndergradRegistration) overrides maxCredits() to return 15; nothing else changes.',
 whyNot:{1:'The skeleton does not change for a new type.',2:'Existing subclasses are untouched.',3:'Registration has no student-specific limits.'},
 hint:'Where do credit limits live?',src:'Generated: '+ch16_SLIDES+', self-check question 3'},

/* ===================== 3 The pattern ===================== */
{id:'intent',s:3,t:'The pattern',h:'The intent, word for word',
 idea:ch16_here('naming what we built. The registration design is the Template Method pattern.')+
  '<p><mark>Define the skeleton of an algorithm in an operation, deferring some steps to subclasses. Template Method lets subclasses redefine certain steps of an algorithm without changing the algorithm\'s structure.</mark></p>'+
  '<p>In one line: write the algorithm once; let subclasses vary only some of its steps.</p>',
 b:'<table class="plain"><tr><th>Intent phrase</th><th>In registration</th></tr>'+
  '<tr><td>the skeleton of an algorithm in an operation</td><td>register(): six steps, in one method</td></tr>'+
  '<tr><td>deferring some steps to subclasses</td><td>prerequisitesMet() and maxCredits() are abstract</td></tr>'+
  '<tr><td>subclasses redefine certain steps</td><td>GradRegistration: passed or waived; 12 credits</td></tr>'+
  '<tr><td>without changing the algorithm\'s structure</td><td>register() is final: same steps, same order</td></tr></table>'+
  '<p><b>Use it</b> (GoF applicability) to implement the invariant parts of an algorithm once; to factor out common behaviour and avoid duplication (what we just did); and to control subclass extensions, so subclasses may extend only at certain points.</p>',
 key:'Skeleton once, in a final operation; subclasses redefine some steps, never the structure.'},

{id:'structure',s:3,t:'The pattern',h:'Structure: two classes, one inheritance arrow',
 idea:'<p>The general shape has only two participants. <b>AbstractClass</b> implements the template method, the skeleton, and declares the abstract <b>primitive operations</b> it calls. <b>ConcreteClass</b> implements the primitive operations to carry out its own version of those steps.</p>'+
  '<p>The note shows the body of <code>templateMethod()</code>: fixed code (<code>...</code>) with calls to the primitives in between. Switch the names to see registration, or the DataExporter exam question, in the same shape.</p>',
 b:'<div id="ch16-uml"></div>',after:'ch16_uml',
 ex:'<p>The template method is <b>concrete</b> (and best <b>final</b>). Primitive operations are <b>abstract</b> and <b>protected</b>. Compare with Observer or Command, which had four participants: here the only relationship is inheritance.</p>',
 key:'AbstractClass: templateMethod() plus abstract primitives. ConcreteClass: implements the primitives.'},

{id:'check-export',s:3,t:'Check · Roles',h:'Find the template method',
 q:'<pre class="code">'+ch16_DATA.slice(0,15).join('\n')+'</pre>The template method is:',
 o:['writeData','export','includeHeader','openFile'],a:1,
 why:'export() is final and runs the steps in a fixed order: open, maybe header, data, close.',
 whyNot:{0:'writeData() is an abstract step the template calls.',2:'includeHeader() is a step with a default body (a hook, coming soon).',3:'openFile() is a private fixed step.'},
 hint:'Which method is final and calls the others?',src:'Practice exam: Practice Final, Question 12 (a)'},

{id:'collaborations',s:3,t:'The pattern',h:'Collaborations: one object, code from two classes',
 idea:'<p>Here is Sara\'s call again as a sequence diagram. There is only one object, <code>reg</code>, yet its code comes from two classes. <b>Green</b> self-calls run code written in GradRegistration (ConcreteClass). <b>Blue</b> ones run code inherited from Registration (AbstractClass), never copied.</p>'+
  '<p>GoF state the collaboration as: <mark>ConcreteClass relies on AbstractClass to implement the invariant steps of the algorithm.</mark></p>',
 b:'<div id="ch16-seq"></div><div id="ch16-seqsteps"></div>',after:'ch16_seq',
 steps:[
  {show:'<p><b>1</b> Main calls <code>register(sara, swe316)</code>; reg checks the section with <code>size()</code> and <code>capacity()</code>.</p>',why:'The client makes one call. Everything after it is decided inside reg.'},
  {show:'<p><b>2</b> Green: <code>prerequisitesMet()</code> and <code>maxCredits()</code> run the GradRegistration versions.</p>',why:'ConcreteClass code: the steps that vary.'},
  {show:'<p><b>3</b> Blue: <code>enroll()</code> (which calls <code>add(sara)</code>) and <code>notify()</code>, then "Enrolled" goes back.</p>',why:'AbstractClass code: the invariant steps, written once.'}],
 key:'One object; the varying steps run subclass code, the invariant steps run inherited code.'},

{id:'hollywood',s:3,t:'The pattern',h:'The Hollywood Principle: don\'t call us, we\'ll call you',
 idea:'<p>Look at the direction of every call so far. Registration decides <b>when</b> each step runs; the subclasses only plug in their steps and wait to be called. They never call the steps of <code>register()</code> themselves.</p>'+
  '<p>That is the <b>Hollywood Principle</b>, what a studio tells actors after an audition: <mark>don\'t call us, we\'ll call you</mark>. Low-level components plug in; high-level components decide when to call them. It prevents "dependency rot", where classes call each other in every direction.</p>',
 b:'<div id="ch16-holly"></div>',
 after:'ch16_holly',
 ex:'<p>You have met it before: a subject calls <code>update()</code> on its observers (Observer), a button calls <code>actionPerformed()</code>, and <code>Arrays.sort()</code> calls your <code>compareTo()</code>.</p>',
 key:'The superclass calls the subclass, not the other way round.'},

{id:'check-hollywood',s:3,t:'Check · Hollywood',h:'True or false',
 q:'[Template Method] Subclasses call the template method of the parent class in order to control the order of the algorithm\'s steps.',
 o:['True','False'],a:1,
 why:'The parent\'s template method controls the order and calls the subclasses\' steps (Hollywood Principle: "don\'t call us, we\'ll call you").',
 whyNot:{0:'Backwards on both counts: the order is fixed in the parent, and the parent calls the subclass.'},
 hint:'Who decides the order, and who calls whom?',src:'Practice exam: Practice Quiz, Question 1 (h)'},

{id:'consequences',s:3,t:'The pattern',h:'Benefits and liabilities',
 idea:'<p>Template Method is a fundamental technique for <b>code reuse</b>, especially in class libraries. What it buys, and what it costs:</p>',
 b:'<table class="plain"><tr><th>Benefits</th><th>Liabilities</th></tr>'+
  '<tr><td><b>Code reuse</b>: the steps are written once</td><td><b>Hard to follow</b>: read the abstract class and the subclass together</td></tr>'+
  '<tr><td><b>One place to fix</b>: the capacity fix reached every type</td><td><b>Inheritance binds tightly</b>: one superclass, chosen at compile time</td></tr>'+
  '<tr><td><b>The order is guaranteed</b>: final keeps the steps and their order</td><td><b>Many abstract steps hurt</b>: every new subclass must implement them all</td></tr>'+
  '<tr><td><b>Controlled extension</b>: subclasses change only the steps we allow</td><td><b>Subclasses can still misbehave</b>: e.g. maxCredits() returning 0</td></tr></table>',
 key:'Reuse, one fix point, guaranteed order; paid for with inheritance and a flow split across classes.'},

{id:'design-decisions',s:3,t:'The pattern',h:'Four design decisions',
 idea:'<p>Each liability has a matching habit when you write the abstract class:</p>',
 b:'<table class="plain"><tr><th>Decision</th><th>Why</th></tr>'+
  '<tr><td><b>Make the template method final</b></td><td>Otherwise a subclass can override register() and skip a step.</td></tr>'+
  '<tr><td><b>Make primitive operations protected</b></td><td>Only the template method calls them. Clients call register().</td></tr>'+
  '<tr><td><b>Keep the abstract steps few</b></td><td>Each one is work for every new subclass. Prefer a hook with a default.</td></tr>'+
  '<tr><td><b>Name the steps clearly</b></td><td>GoF suggest a prefix such as do, as in doGet() and doPost() in servlets.</td></tr></table>',
 ex:'<p>The third decision raises a question: what is "a hook with a default"? That is the next section.</p>',
 key:'final template method, protected primitives, few abstract steps, clear names.'},

/* ===================== 4 Hooks ===================== */
{id:'hooks',s:4,t:'Hooks',h:'Hooks: steps a subclass may override',
 idea:ch16_here('optional steps. Not every varying step should be abstract.')+
  '<p>Every abstract step is a must for every subclass. When most subclasses agree on a step, give it a default instead.</p>'+
  '<p><mark>A hook is a method in the abstract class with an empty or default body. A subclass may override it to hook into the algorithm at that point, or ignore it.</mark></p>'+
  '<p>Two kinds: a <b>boolean hook</b> decides whether a step runs; an <b>empty hook</b> adds an optional step.</p>',
 b:'<table class="plain"><tr><th></th><th>Abstract (primitive) operation</th><th>Hook</th></tr>'+
  '<tr><td>Body in the abstract class</td><td>none</td><td>empty, or a default</td></tr>'+
  '<tr><td>Must a subclass override it?</td><td>yes: the compiler insists</td><td>no: only if it needs to</td></tr>'+
  '<tr><td>Use it for</td><td>a step every subclass does differently</td><td>an optional step, or a yes/no decision</td></tr>'+
  '<tr><td>In registration</td><td>prerequisitesMet(), maxCredits()</td><td>needsAdvisorApproval(), afterEnroll()</td></tr></table>'+
  '<p>And the template method itself? It has a body and is final: a subclass <b>cannot</b> override it.</p>',
 key:'Primitive: no body, must override. Hook: default body, may override. Template method: final, cannot override.'},

{id:'hook-registration',s:4,t:'Hooks',h:'A hook in registration: advisor approval',
 idea:'<p>A new rule: graduate registrations need advisor approval, and summer students get a fee invoice after enrolling.</p>'+
  '<p>Registration gains two steps in <code>register()</code> and two hooks with defaults: <code>needsAdvisorApproval()</code> returns false, <code>afterEnroll()</code> does nothing. Only the classes that care override them. Pick a student and run the call.</p>',
 b:ch16_code(ch16_HOOKREG,[2,3,6])+'<div id="ch16-hookrun"></div>',after:'ch16_hookrun',
 ex:'<p>UndergradRegistration and VisitingRegistration were not edited at all: they keep the defaults.</p>',
 key:'Only subclasses that need the optional step override the hook; the rest inherit the default.'},

{id:'check-header',s:4,t:'Check · Hooks',h:'No header, please',
 q:'In DataExporter, <code>includeHeader()</code> returns true and <code>export()</code> calls <code>writeHeader()</code> only if it is true. A subclass that does NOT want a header should:',
 o:['override export','override includeHeader to return false','leave writeHeader unimplemented','override openFile'],a:1,
 why:'includeHeader() is a boolean hook: override it and the template method skips the step.',
 whyNot:{0:'export() is final; it cannot be overridden.',2:'writeHeader() is abstract: a concrete subclass must implement it, or it will not compile.',3:'openFile() is private: not visible to subclasses.'},
 hint:'Which method has a default you can change?',src:'Practice exam: Practice Final, Question 12 (c)'},

{id:'sort-template',s:4,t:'Hooks',h:'Classify every method: the SortTemplate exam question',
 idea:'<p>Here is a class called SortTemplate, a favourite exam question: which method is the template method, which is the primitive method, and what can a user override? Apply the three rules: <b>final with a body</b> that runs the steps is the template method; <b>abstract</b> means primitive; <b>a default body, not final</b> means hook.</p>'+
  '<p>Pick each method. The surprise: nothing is abstract, so there is <b>no primitive operation</b> at all. <code>doSort()</code> is a fixed step nobody can change. The class is not even abstract, which is why <code>new SortTemplate()</code> compiles.</p>',
 b:'<div id="ch16-sort"></div>',after:'ch16_sort',
 key:'sort = template method; prepare and complete = hooks; doSort = final fixed step; no primitive.'},

{id:'check-primitive',s:4,t:'Check · SortTemplate',h:'The primitive method',
 q:'In SortTemplate (<code>sort</code> final; <code>prepare</code> and <code>complete</code> with empty default bodies; <code>doSort</code> protected final), the primitive method is:',
 o:['sort','prepare','doSort','none of the above'],a:3,
 why:'A primitive is a step subclasses must implement, normally abstract. Nothing here is abstract: prepare and complete are hooks, doSort is final.',
 whyNot:{0:'sort is the template method.',1:'prepare has a default body: a hook.',2:'doSort is final: a fixed step no subclass can change.'},
 hint:'Is any method abstract?',src:'Past exam: TM1 (b)'},

{id:'jdk',s:4,t:'Hooks',h:'Template Method in the JDK: AbstractList',
 idea:'<p>You use this pattern every day. <code>Grades</code> extends <code>java.util.AbstractList</code> and writes just two primitive operations, <code>get(int i)</code> and <code>size()</code>. In return, <code>contains()</code>, <code>indexOf()</code>, <code>toString()</code> and iteration already work: they are template methods that call <code>get()</code> and <code>size()</code>.</p>'+
  '<p><code>add()</code> is a hook with a default: it throws <code>UnsupportedOperationException</code> unless you override it (a read-only list).</p>',
 b:ch16_code(['public class Grades extends AbstractList&lt;Integer&gt; {','    private final int[] marks = {85, 92, 78};','    @Override','    public Integer get(int i) { return marks[i]; }','    @Override','    public int size() { return marks.length; }','}','','List&lt;Integer&gt; g = new Grades();','System.out.println(g.contains(92));   // true','System.out.println(g.indexOf(78));    // 2','System.out.println(g);               // [85, 92, 78]','g.add(70);  // UnsupportedOperationException'],[3,5]),
 ex:'<p>Also in the JDK: <code>InputStream.read(byte[])</code> calls your <code>read()</code>; <code>HttpServlet.service()</code> calls your <code>doGet()</code> and <code>doPost()</code>.</p>',
 key:'AbstractList: you write get() and size(); its template methods give you the rest; add() is a hook that throws.'},

/* ===================== 5 Template vs Strategy ===================== */
{id:'weakness',s:5,t:'Template vs Strategy',h:'Where the pattern runs out',
 idea:ch16_here('the limits of inheritance, and the look-alike pattern.')+
  '<p>An exchange student arrives whose credit limit must be checked <b>before</b> the prerequisites. Can a subclass do that? No: the order lives in the final <code>register()</code>, the same for everyone.</p>'+
  '<p>And a GradRegistration object is graduate forever: its steps come from its class, chosen at compile time. This is the inheritance cost behind "favour composition over inheritance".</p>',
 b:'<table class="plain"><tr><th>Ask yourself</th><th>Answer</th></tr>'+
  '<tr><td>What makes the pattern work?</td><td>A final template method fixes the steps and their order; the varying steps are abstract protected methods that subclasses fill in; hooks give optional extension points.</td></tr>'+
  '<tr><td>A problem or disadvantage?</td><td>A rule that needs a different order cannot be expressed. Every subclass is bound to Registration at compile time (composition over inheritance).</td></tr>'+
  '<tr><td>Related patterns?</td><td>Strategy: pass a CreditRule object instead of overriding maxCredits(), changeable at run time. The Hollywood Principle links it to Observer.</td></tr></table>',
 key:'The order is the same for everyone, and the varying steps are fixed at compile time.'},

{id:'vs-strategy',s:5,t:'Template vs Strategy',h:'Template Method vs Strategy: inheritance vs composition',
 idea:'<p>Both patterns let part of the behaviour vary. They differ in <b>how</b>. Switch the diagram.</p>'+
  '<p><b>Template Method</b>: the superclass owns the algorithm; a <b>subclass</b> overrides some steps. Inheritance, fixed at compile time.</p>'+
  '<p><b>Strategy</b>: the context HAS-A strategy object and delegates the <b>whole</b> algorithm to it. Composition, swappable at run time with a setter.</p>',
 b:'<div id="ch16-vs"></div>',after:'ch16_vs',
 ex:'<p>In <code>Arrays.sort(staff, comparator)</code> the <b>comparator is a Strategy</b> object; the template method is <code>sort()</code>.</p>',
 key:'Template Method: subclasses vary steps (inheritance). Strategy: objects vary the whole algorithm (composition).'},

{id:'check-comparator',s:5,t:'Check · Look-alikes',h:'True or false',
 q:'True or False: in <code>Arrays.sort(staff, comparator)</code>, the comparator is a template method.',
 o:['True','False'],a:1,
 why:'The comparator is a Strategy object passed in; the template method is sort().',
 whyNot:{0:'A template method is a method in a superclass that runs fixed steps. A comparator is an object plugged in: composition.'},
 hint:'Is it a method of a superclass, or an object you pass?',src:'Generated: '+ch16_SLIDES+', self-check question 4'},

{id:'check-vs',s:5,t:'Check · Look-alikes',h:'Which pattern fits?',
 q:'The registrar wants to change a student\'s credit-limit rule while the program runs, without creating a new registration object. Which design fits?',
 o:['Strategy: Registration holds a CreditRule object','Template Method: a new subclass','Make register() non-final','Add a hook'],a:0,
 why:'Swapping behaviour at run time needs composition: a CreditRule object with a setter.',
 whyNot:{1:'A subclass is chosen at compile time; the object cannot change class.',2:'That only lets subclasses break the order; it still binds at compile time.',3:'A hook is still overridden in a subclass, fixed at compile time.'},
 hint:'Run time means composition.',src:'Generated: '+ch16_SLIDES+', activity question 3'},

/* ===================== 6 Mixed review ===================== */
{id:'check-hook-def',s:6,t:'Check · Hooks',h:'Find the hook',
 q:'<pre class="code">'+ch16_GAME.slice(0,15).join('\n')+'</pre>The hook method is:',
 o:['play','initialize','showScore','endPlay'],a:2,
 why:'showScore() has a default implementation (return false) that a subclass may override.',
 whyNot:{0:'play() is the final template method.',1:'initialize() is abstract: a primitive operation.',3:'endPlay() is abstract: a primitive operation.'},
 hint:'Which step has a default body?',src:'Practice exam: Practice Quiz, Question 6 (a)'},

{id:'check-chess',s:6,t:'Check · Tracing',h:'What does Chess print?',
 q:'<pre class="code">'+ch16_GAME.slice(15).join('\n')+'</pre>Using the Game class above, what is printed by <code>new Chess().play();</code>?',
 o:['Setting up board, Playing chess, Checkmate!','Setting up board, Playing chess, Score: 0, Checkmate!','Checkmate! only','Nothing: Game is abstract'],a:0,
 why:'Chess does not override showScore(), so it stays false and printScore() is skipped.',
 whyNot:{1:'That would need showScore() to return true.',2:'play() runs initialize() and startPlay() first.',3:'Chess is concrete; play() is inherited from Game.'},
 hint:'What does the hook return in Chess?',src:'Practice exam: Practice Quiz, Question 6 (b)'},

{id:'check-hollywood-mcq',s:6,t:'Check · Principles',h:'Which pattern applies Hollywood?',
 q:'The Hollywood Principle ("Don\'t call us, we\'ll call you") is most directly applied in:',
 o:['Singleton','Composite','Template Method','Facade'],a:2,
 why:'The template method in the superclass calls the subclasses\' steps; they never call it to drive the algorithm.',
 whyNot:{0:'Singleton controls the number of instances.',1:'Composite treats parts and wholes alike.',3:'Facade simplifies a subsystem; the client still calls it.'},
 hint:'Superclass calls subclass.',src:'Practice exam: Practice Final, Question 2 (b)'},

{id:'check-uses',s:6,t:'Check · SortTemplate',h:'Abstract methods or hooks?',
 q:'SortTemplate has a final <code>sort()</code>, empty-bodied <code>prepare()</code> and <code>complete()</code>, and a final <code>doSort()</code>. The implementation uses:',
 o:['Abstract methods','Hooks','Both'],a:1,
 why:'prepare and complete are optional steps with a default; nothing is abstract (the class itself is not abstract).',
 whyNot:{0:'No method is abstract; new SortTemplate() even compiles.',2:'There are no abstract methods, so not both.'},
 hint:'Does any method lack a body?',src:'Past exam: TM1 (d)'},

{id:'story-recap',s:6,t:'Recap',h:'Explain Template Method in your own words',
 idea:'<p>First, say it in your own words (the tutor can check): what problem does the pattern solve, who calls whom, and which methods may a subclass override?</p>'+
  '<p>Then compare with the chain:</p><ol><li>One process was copied into a class per student type, so fixes landed in one copy and the order drifted. The steps moved into one <b>final template method</b> in an abstract class.</li><li>Only some steps vary. They became <b>abstract protected primitive operations</b> that each subclass fills in.</li><li>Too many abstract steps burden every subclass. Optional steps became <b>hooks</b> with a default.</li><li>The superclass calls the subclass: the <b>Hollywood Principle</b>.</li><li>Inheritance fixes the steps at compile time. To swap a whole algorithm at run time, use <b>Strategy</b> (composition).</li></ol>'+
  '<p><b>Next:</b> the Open-Closed Principle, coupling and cohesion: the yardsticks behind every design choice in these patterns.</p>',
 key:'Skeleton once and final; primitives must be filled in; hooks may be; the superclass calls you.'},

{id:'summary',s:6,t:'Summary',h:'Chapter 16 on one page',
 b:'<table class="plain"><tr><th>Topic</th><th>Remember</th></tr>'+
  '<tr><td>Intent</td><td>Skeleton of an algorithm in an operation; some steps deferred to subclasses; structure unchanged</td></tr>'+
  '<tr><td>Roles</td><td>AbstractClass (template method + primitives), ConcreteClass (implements primitives); inheritance only</td></tr>'+
  '<tr><td>Template method</td><td>Concrete, final: subclasses cannot skip or reorder steps</td></tr>'+
  '<tr><td>Primitive operation</td><td>Abstract, protected: subclasses must override</td></tr>'+
  '<tr><td>Hook</td><td>Empty or default body: subclasses may override</td></tr>'+
  '<tr><td>Hollywood</td><td>Don\'t call us, we\'ll call you: superclass calls subclass</td></tr>'+
  '<tr><td>JDK</td><td>AbstractList (get, size; add throws), InputStream, HttpServlet</td></tr>'+
  '<tr><td>Liabilities</td><td>Bound by inheritance at compile time; flow split across classes; fixed order for all</td></tr>'+
  '<tr><td>vs Strategy</td><td>Template: inheritance, some steps. Strategy: composition, whole algorithm, run time</td></tr></table>'},

{id:'concept-index',s:6,t:'Concept index',h:'Jump to the slide that explains each idea',
 idea:'<p>Each idea has one home slide.</p>',
 b:'<table class="plain"><tr><th>Idea</th><th>Home slide</th></tr>'+
  '<tr><td>The copied-classes problem</td><td>First attempt / A change request breaks the copies</td></tr>'+
  '<tr><td>Principles behind the fix</td><td>One cause: the steps are copied into every class</td></tr>'+
  '<tr><td>final, protected abstract, private</td><td>Inside Registration: four kinds of method</td></tr>'+
  '<tr><td>Calls down at run time</td><td>Follow one call: Sara registers</td></tr>'+
  '<tr><td>Intent and applicability</td><td>The intent, word for word</td></tr>'+
  '<tr><td>Roles and class diagram</td><td>Structure: two classes, one inheritance arrow</td></tr>'+
  '<tr><td>Sequence diagram</td><td>Collaborations: one object, code from two classes</td></tr>'+
  '<tr><td>Hollywood Principle</td><td>The Hollywood Principle</td></tr>'+
  '<tr><td>Benefits, liabilities, decisions</td><td>Benefits and liabilities / Four design decisions</td></tr>'+
  '<tr><td>Hook vs primitive</td><td>Hooks: steps a subclass may override</td></tr>'+
  '<tr><td>Exam classification</td><td>Classify every method: the SortTemplate exam question</td></tr>'+
  '<tr><td>JDK examples</td><td>Template Method in the JDK: AbstractList</td></tr>'+
  '<tr><td>Template vs Strategy</td><td>Template Method vs Strategy: inheritance vs composition</td></tr></table>'},

{id:'finish',s:6,t:'Finish',finish:true}
);
