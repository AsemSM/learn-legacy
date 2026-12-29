/* SWE 316 Chapter 8: Singleton Pattern. Slides and LESSON (docs/BRIEF-NEW-CHAPTER.md sections 5.2 and 5.3).
   Source: Lecture-08 - Singleton Design Pattern.pptx (22 slides), Lecture-08 Threads Handout, class activity
   Unique ID Generator (2026-02-05). Slide ids are stable; never rename them. */
var LESSON={name:'Singleton Pattern',
  sections:['Start','Why only one object','Structure','The code','Threads break it','Instantiation forms','Where it is used','Mixed review'],
  keyPoints:[
   'Intent: <mark>ensure a class only has one instance, and provide a global point of access to it</mark>.',
   'Three ingredients: a <b>private static</b> field of the class\'s own type, a <b>private</b> constructor, and a <b>public static</b> access method (<code>getInstance()</code>).',
   'The access method is static because no object exists yet when the client first asks; clients call it on the class: <code>Singleton.getInstance()</code>.',
   'Lazy instantiation (<code>if (m_instance == null)</code>) breaks with two threads: both can see null and create two objects.',
   'Fixes: a <b>synchronized</b> getInstance (safe, but every call pays for the lock), <b>early</b> instantiation (the JVM creates it when the class loads, no if), or <b>double locking</b> (check, lock, check again).',
   'Use it for loggers, configuration classes, a shared serial port and factories that hand out ids.'],
  reading:'Lecture 08 slides (Singleton Design Pattern), Threads handout; Head First Design Patterns, Chapter 5'};

function ch8_code(lines,hl){return '<pre class="code">'+lines.map(function(l,i){return (hl&&hl.indexOf(i)>=0)?'<span class="hl">'+l+'</span>':l+'\n'}).join('')+'</pre>'}
function ch8_jrow(a,b,v,cls){return '<div class="ch8-row"><span>'+(a?'<code class="ch8-t1">'+a+'</code>':'')+'</span><span>'+(b?'<code class="ch8-t2">'+b+'</code>':'')+'</span><span class="ch8-v'+(cls?' '+cls:'')+'">'+v+'</span></div>'}
var ch8_JHEAD='<div class="ch8-row ch8-head"><span>Thread 1</span><span>Thread 2</span><span class="ch8-v">m_instance</span></div>';
function ch8_tr(a,b){return '<div class="ch8-trace"><span>'+a+'</span><span>'+b+'</span></div>'}

var ch8_SLIDES='Ch8 slides (Lecture-08 - Singleton Design Pattern.pptx)';
/* code from past exam items, kept line-numbered as on the paper */
var ch8_P17=ch8_code(['/* 01 */ public class SingletonLogger {','/* 02 */     private static SingletonLogger instance;','/* 03 */     private static SingletonLogger() {','/* 04 */         //','/* 05 */     }','/* 06 */     public static SingletonLogger getInstance() {','/* 07 */         if (instance == null) {','/* 08 */             System.out.println("New logger object created!");','/* 09 */             instance = new SingletonLogger();','/* 10 */         }','/* 11 */         return instance;','/* 12 */     }','/* 13 */ }','/* 14 */ // =====================','/* 15 */ class App {','/* 16 */     public static void main(String[] args) {','/* 17 */         SingletonLogger sing = new SingletonLogger().getInstance();','/* 18 */     }','/* 19 */ }']);
var ch8_PQ5=ch8_code(['1  public class DatabaseConnection {','2      public static DatabaseConnection connection;','3','4      public DatabaseConnection() {','5          System.out.println("Connecting to DB...");','6      }','7','8      public DatabaseConnection getConnection() {','9          if (connection == null) {','10             connection = new DatabaseConnection();','11         }','12         return connection;','13     }','14 }']);
var ch8_P08=ch8_code(['/* 01 */ class Singleton {','/* 02 */     private static Singleton instance = new Singleton();','/* 03 */     private Singleton() { ... }','/* 04 */     public static Singleton getInstance() {','/* 05 */         return instance;','/* 06 */     }','/* 07 */ }']);
var ch8_P09=ch8_code(['public class SingletonLogger {','    private static SingletonLogger instance = null;','    private SingletonLogger() { ... }','    public static SingletonLogger getInstance() {','        // your code here','        return instance;','    }','}']);
var ch8_P12=ch8_code(['/* 01 */ public class Logger {','/* 02 */     private static final String LOG_FILE = "log.txt";','/* 03 */','/* 04 */     public void log(String message) {','/* 05 */         try (BufferedWriter writer = new BufferedWriter(new FileWriter(LOG_FILE, true))) {','/* 06 */             writer.write(message);','/* 07 */             writer.newLine();','/* 08 */         } catch (IOException e) {','/* 09 */             System.err.println("Failed to log message: " + e.getMessage());','/* 10 */         }','/* 11 */     }','/* 12 */ }']);

S.push(
/* ===================== 0 Start ===================== */
{id:'start',s:0,t:'SWE 316 · Chapter 8',h:'Singleton: one object for the whole program',hero:true,
 idea:'<p><b>The question this chapter answers: How do we guarantee exactly one shared object?</b></p><p><b>The problem.</b> Your program gives every new Employee and Task an ID. If two IDGenerator objects exist, each counts on its own and both hand out 1001: two different employees share one ID.</p><p><b>The finished design.</b> IDGenerator has a private constructor, keeps its one object in a private static field, and offers one public static method, <code>getInstance()</code>. The next slide shows it working.</p><p><b>How it is used.</b> Every client writes <code>IDGenerator.getInstance().getNextID()</code> and always reaches the same object.</p><p><b>After this chapter you can</b> state the Singleton intent word for word, write the three ingredients and complete a lazy <code>getInstance</code>, explain how two threads break it, and fix it with synchronized, early instantiation or double-checked locking.</p>'},

{id:'journey',s:0,t:'The whole pattern as one story',h:'The ID generator story',
 idea:'<p>Your program gives every new <code>Employee</code> and every new <code>Task</code> an ID: 1001, 1002, 1003, and so on. One class, <b>IDGenerator</b>, remembers the next free number. If two IDGenerator objects existed, each would count on its own and hand out 1001 twice.</p>'+
  '<p>So IDGenerator is a <b>Singleton</b> (a class that allows only one object of itself). Its constructor is <b>private</b> (no other class can write <code>new IDGenerator()</code>). Instead, everyone calls <b>getInstance()</b> (the one public way in). The first call creates the object and stores it in a <b>static field</b> (a variable that belongs to the class, not to an object). Every later call returns that same stored object.</p>',
 b:'<div id="ch8-journey"></div>',after:'ch8_journey',
 key:'Employee and Task never create the generator. They both call IDGenerator.getInstance() and so share one object and one sequence of IDs.'},

/* ===================== 1 Why only one object ===================== */
{id:'many-objects-problem',s:1,t:'Why only one object',h:'Two generators hand out the same ID',
 idea:'<p>Picture two IDGenerators, each counting on its own. Both hand out 1001, and two customers now share an id. Some classes simply must have exactly one object.</p><p>In OOP you normally create a class and then many objects from it. For some classes that is exactly wrong. Typical examples are <b>caches, dialog boxes, objects that handle preferences and registry settings, logging objects, and device drivers</b> for printers and graphics cards.</p><p>Instantiating more than one object of such a class causes <b>incorrect program behavior, overuse of resources, or inconsistent results</b>.</p>',
 b:'<div id="ch8-twogen"></div>',after:'ch8_twogen',
 ex:'<p>Think of a company program that gives every employee and every task a unique ID. If Class A and Class B each make their own IDGenerator, both start at 1000, so both give out 1001, 1002, 1003. Two employees end up with the same ID. That is the "inconsistent results" problem.</p>',
 key:'Some classes (caches, dialog boxes, preference and registry objects, loggers, device drivers) must have one object; a second one gives wrong behavior, wasted resources or inconsistent results.'},

{id:'intent',s:1,t:'Why only one object',h:'The intent, word for word',
 idea:'<div class="def"><b>Singleton intent.</b> <mark>Ensure a class only has one instance, and provide a global point of access to it.</mark></div>'+
  '<p>The intent has two halves, and both matter on a true/false question:</p><ul><li><b>only one instance</b>: the class itself blocks a second object;</li><li><b>a global point of access</b>: any class anywhere can reach that one object through the same method.</li></ul>'+
  '<p><b>Applicability.</b> Use the Singleton pattern when</p><ul><li>there must be exactly one instance of a class, and it must be accessible to clients from a well-known access point;</li><li>when the sole instance should be extensible by subclassing, and clients should be able to use an extended instance without modifying their code.</li></ul>',
 key:'Singleton: ensure a class only has one instance, and provide a global point of access to it.'},

{id:'check-intent',s:1,t:'Check · Intent',h:'True or false',
 q:'[Singleton] The intent of the Singleton pattern is to ensure a class only has one instance, and provide a local point of access to it.',
 o:['True','False'],
 a:1,why:'One word is swapped. The intent says a <b>global</b> point of access: any class anywhere reaches the one object through the same static method.',
 whyNot:{0:'The first half is exact, which is what makes the trap work. Read the second half: "local" has replaced "global".'},
 hint:'Check both halves: how many objects, and what kind of access point.',src:'Generated: one-word swap in the intent, '+ch8_SLIDES+', slide 4'},

/* ===================== 2 Structure ===================== */
{id:'structure',s:2,t:'Structure',h:'One class that holds itself',
 idea:'<p>Nothing yet stops a careless class from calling new and creating a second generator. The class has to take that power away: a private constructor locks the door, and a static getInstance() becomes the only way in.</p><p><b>Participant: Singleton</b> (the only class in the pattern). It defines an <b>Instance</b> operation that lets clients access its unique instance; Instance is a <b>class operation</b> (a static method). It is also responsible for creating and maintaining its own unique instance.</p>'+
  '<p><b>Collaborations.</b> Clients access a Singleton instance solely through Singleton\'s Instance operation.</p>',
 b:'<div id="ch8-uml"></div>',after:'ch8_uml',
 ex:'<p>Change the names to map the same three members onto the MyClass code, the lazy Singleton code or the IDGenerator. The roles never change: one static field, one private constructor, one public static access method.</p>',
 key:'The diagram has one class: a private static field of its own type, a private constructor, and a public static Instance() (getInstance) that clients must use.'},

{id:'consequences',s:2,t:'Structure',h:'What you gain: control, correctness, and a variable number',
 idea:'<p>Singleton has three consequences.</p><ol><li><b>Controlled access to sole instance.</b> Because the constructor is private, every client must go through getInstance, so the class decides who gets what.</li><li><b>Correctness.</b> Singleton enforces the intention that only one object exists, safeguarding the application from unanticipated instance creation.</li><li><b>Permits a variable number of instances.</b> Why and how? All creation happens inside one method, so you can change that one method later to allow, say, a pool of three objects, and no client code changes.</li></ol>',
 ex:'<p>A printer spooler starts as a Singleton. Later the office buys a second printer. Only <code>getInstance()</code> changes (it now picks one of two objects); every class that calls <code>Spooler.getInstance()</code> stays the same. This printer example is ours.</p>',
 key:'Consequences: controlled access to the sole instance, correctness (no unexpected extra objects), and the freedom to allow a variable number of instances by changing only getInstance.'},

{id:'check-structure',s:2,t:'Check · Structure',h:'How clients reach the instance',
 q:'In the Singleton pattern, clients access the Singleton instance:',
 o:['solely through the Singleton\'s Instance operation (getInstance)','by calling the constructor the first time, then through getInstance','through a subclass of the Singleton','All of the above'],
 a:0,why:'The constructor is private (the minus sign in the class diagram), so the only way in is the class operation Instance, written <code>getInstance()</code> in Java.',
 whyNot:{1:'A private constructor cannot be called from outside the class, not even once.',2:'The applicability allows subclassing, but clients still reach the instance through Instance; a private constructor also blocks ordinary subclassing.',3:'Only the first choice is true, and its word "solely" rules the other two out.'},
 hint:'What does the minus sign on the constructor mean?',src:'Generated: collaborations wording, '+ch8_SLIDES+', slide 6'},

/* ===================== 3 The code ===================== */
{id:'three-lines',s:3,t:'The code',h:'Three lines make a Singleton',
 idea:'<p>An idea is not enough to run, so here it is as code: a private static field, a private constructor and a public static getInstance().</p><p>Class <code>MyClass</code> holds all three ingredients. Step through them, or read the whole class.</p>',
 b:'<div id="ch8-code3"></div>',after:'ch8_code3',
 steps:[
  {show:ch8_code(['private static MyClass singletonOfMyClass = new MyClass();'],[0]),why:'<b>1. A private static field</b> of the class\'s own type holds the one object. Static means one copy for the whole class.'},
  {show:ch8_code(['private MyClass() {','    /* .... constructor code .... */','}'],[0]),why:'<b>2. A private constructor.</b> No other class can write <code>new MyClass()</code>.'},
  {show:ch8_code(['public static MyClass getSingletonOfMyClass() {','    return singletonOfMyClass;','}'],[0]),why:'<b>3. A public static method</b> to access the member. Clients write <code>MyClass.getSingletonOfMyClass()</code>.'}],
 key:'A Singleton needs a private static field of its own type, a private constructor and a public static access method. Forget any one and the guarantee is gone.'},

{id:'why-static',s:3,t:'The code',h:'Why getInstance must be static',
 idea:'<p>Every Singleton marks both the access method and the field <code>static</code>. Why does it have to be static?</p>'+
  '<div class="box"><p><b>The answer.</b></p><ul><li><b>The method:</b> a non-static method needs an object to be called on, but the client has no object yet; the only way to get one is this method. A static method belongs to the class, so the client calls <code>MyClass.getSingletonOfMyClass()</code> with no object.</li><li><b>The field:</b> a static method can only use static fields, and a static field exists once per class. So there is exactly one place to keep the one object.</li></ul></div>'+
  '<p>Also ask whether the pattern uses another pattern. Look at the class diagram: the class has a link back to its own type. That is the self-reference you saw on the structure slide.</p>',
 ex:ch8_code(['SingletonLogger s = SingletonLogger.getInstance();      // right: called on the class','SingletonLogger s = new SingletonLogger().getInstance(); // wrong: constructor is private'],[0]),
 key:'getInstance is static because the client has no object to call it on; the field is static because a static method can only use static fields and there must be one copy for the class.'},

{id:'lazy-trace',s:3,t:'The code',h:'Lazy: create on the first call',
 idea:'<p>The lazy version waits until someone asks. This is <b>lazy instantiation</b> (the object is created on the first call to getInstance, not before). The field starts as <code>null</code>; the <code>if</code> creates the object only when the field is still null.</p>'+
  ch8_code(['class Singleton {','    private static Singleton m_instance = null;','    private Singleton() {','        System.out.println("Singleton(): Initializing Instance");','    }','    public static Singleton getInstance() {','        if (m_instance == null) {','            m_instance = new Singleton();','        }','        return m_instance;','    }','}'],[6,7]),
 b:'<div id="ch8-lazy"></div>',after:'ch8_lazy',
 steps:[
  {show:ch8_tr('Start','<code>m_instance</code> is <b>null</b>. No object exists.'),why:'Before anyone asks, nothing is created.'},
  {show:ch8_tr('1st call','<code>m_instance == null</code> is true, so <code>new Singleton()</code> runs and prints "Singleton(): Initializing Instance". The field now holds object 1.'),why:'The first call creates the object.'},
  {show:ch8_tr('2nd call','<code>m_instance == null</code> is false, so the if is skipped. It returns <b>object 1</b> again.'),why:'Every later call returns the same object; the constructor never runs again.'}],
 key:'Lazy instantiation: the field starts null and getInstance creates the object only on the first call; every later call returns the stored object.'},

{id:'activity-id-generator',s:3,t:'The code',h:'Building it: a unique ID generator',
 idea:'<p>A company program gives every new employee and every new task an ID, and no two may ever share one. Both the Employee class and the Task class need IDs, so both must draw from one shared counter.</p>'+
  '<p>That asks a lot of the IDGenerator class: there must be only one instance, different classes must be able to reach it, it keeps one shared sequence, nobody outside can instantiate it, and every attempt to obtain it returns the same object. Those are exactly the three Singleton ingredients. Here is one way to build it:</p>'+
  ch8_code(['public class IDGenerator {','    private int nextID = 1000;','    private static IDGenerator instance;','    private IDGenerator() { }','    public static IDGenerator getInstance() {','        if (instance == null) {','            instance = new IDGenerator();','        }','        return instance;','    }','    public int getNextID() {','        return ++nextID;','    }','}'],[2,3,4]),
 b:'<p>Employee and Task each do <code>IDGenerator generator = IDGenerator.getInstance(); id = generator.getNextID();</code> in their constructors.</p><div id="ch8-idgen"></div>',after:'ch8_idgen',
 steps:[
  {show:ch8_tr('new Employee()','first getInstance creates the object; <code>++nextID</code> gives <b>1001</b>'),why:'nextID starts at 1000; ++nextID adds 1 first, then returns, so the first ID is 1001.'},
  {show:ch8_tr('new Task()','same object; gives <b>1002</b>'),why:'Task gets the same IDGenerator, so it continues the same sequence.'},
  {show:ch8_tr('new Employee()','same object; gives <b>1003</b>'),why:'No duplicates, whichever class asks.'},
  {show:ch8_tr('new Task()','same object; gives <b>1004</b>'),why:'Employee 1001, Task 1002, Employee 1003, Task 1004: one sequence, no repeats.'}],
 key:'IDGenerator is a lazy Singleton: private static instance, private constructor, public static getInstance; because Employee and Task share it, IDs run 1001, 1002, 1003, 1004 with no repeats.'},

{id:'gui-example',s:3,t:'The code',h:'Singleton in GUI components: one frame',
 idea:'<p>The lazy example is a window class, <code>SingletonFrame extends JFrame</code>, a lazy Singleton. The constructor sets the size (400, 100) and puts the creation time in the title: <code>"Singleton Frame. Timestamp:" + System.currentTimeMillis()</code>.</p>'+
  ch8_code(['private static SingletonFrame myInstance;','public static SingletonFrame getInstance() {','    if (myInstance == null)','        myInstance = new SingletonFrame();','    return myInstance;','}'],[2,3]),
 b:'<div id="ch8-gui"></div>',after:'ch8_gui',
 key:'Both buttons call SingletonFrame.getInstance(), so they show the same window with the same timestamp; the frame is built once.'},

{id:'check-past-p17a',s:3,t:'Check · The code',h:'Two mistakes in SingletonLogger: the first',
 q:'Identify two mistakes in this code. Give the line number, the issue, and the code fix.'+ch8_P17+'(a) First mistake.',
 o:['Line 3: a constructor cannot be <code>static</code>. Fix: <code>private SingletonLogger() { }</code>','Line 2: the field must be <code>public</code>. Fix: <code>public static SingletonLogger instance;</code>','Line 6: getInstance must not be <code>static</code>. Fix: <code>public SingletonLogger getInstance()</code>','None of the above'],
 a:0,why:'Constructors belong to objects being built, so Java does not allow <code>static</code> on them. The Singleton constructor is simply <code>private</code>.',
 whyNot:{1:'The field stays private; clients must go through getInstance.',2:'getInstance must be static: the client has no object to call it on.',3:'Line 3 is a real mistake.'},
 hint:'Look at the keywords on the constructor line.',src:'Past exam: P17 (a), Quiz 3 Term 232 (code repair there; the choices are ours)'},
{id:'check-past-p17b',s:3,t:'Check · The code',h:'Two mistakes in SingletonLogger: the second',
 q:'Identify two mistakes in this code. Give the line number, the issue, and the code fix.'+ch8_P17+'(b) Second mistake.',
 o:['Line 17: App calls the private constructor with <code>new</code>, and getInstance() is static. Fix: <code>SingletonLogger sing = SingletonLogger.getInstance();</code>','Line 7: the null check is not needed. Fix: create a new object on every call.','Line 9: <code>new</code> cannot be used inside the class. Fix: <code>instance = getInstance();</code>','None of the above'],
 a:0,why:'Outside the class the private constructor cannot be called, and a static method is called on the class, not on an object.',
 whyNot:{1:'Without the check every call makes a new object, which is exactly what a Singleton must prevent.',2:'Inside the class the private constructor is allowed; that is the only place it may run.',3:'Line 17 is a real mistake.'},
 hint:'Which line is outside the SingletonLogger class?',src:'Past exam: P17 (b), Quiz 3 Term 232 (code repair there; the choices are ours)'},
{id:'check-practice-5a',s:3,t:'Check · The code',h:'Three mistakes in DatabaseConnection',
 q:'The developer wants only one database connection in the whole application:'+ch8_PQ5+'a. Identify three mistakes in the above code. Specify the line number, issue, and fix the code.',
 o:['Line 2: the field is public, fix <code>private static</code>. Line 4: the constructor is public, fix <code>private DatabaseConnection()</code>. Line 8: the access method is not static, fix <code>public static DatabaseConnection getConnection()</code>.','Line 2: the field must not be static. Line 4: the constructor is public. Line 9: the null check must be removed.','Line 4: the constructor is public. Line 8: the method is not static. Line 10: <code>new</code> cannot be called inside the class.','None of the above'],
 a:0,why:'These are the three ingredients, each broken once: the field must be private static, the constructor private, and the access method public static.',
 whyNot:{1:'The field must be static (one copy for the class), and the null check is what makes it lazy.',2:'Line 10 is fine: the class may call its own private constructor. The public field on line 2 is the missing third mistake.',3:'The first choice lists all three.'},
 hint:'Check the three ingredients one at a time: field, constructor, access method.',src:'Practice exam: Q5 (a), practice final (code repair there; the choices are ours)'},

/* ===================== 4 Threads break it ===================== */
{id:'what-is-a-thread',s:4,t:'Threads break it',h:'A thread is a worker that runs your code',
 idea:'<p>The lazy version hides a catch: two threads can both pass the null check and each build an object. To see how, we first need to know what a thread is.</p><p>A <b>thread</b> is a worker that runs your code. Every Java program starts with exactly one, called <code>main</code>. A <b>Runnable</b> is the job and a <b>Thread</b> is the worker; <code>start()</code> makes the worker begin. More threads run at the same time.</p>'+
  '<p>The JVM switches between threads, and it can switch <b>between any two statements</b>. The order changes from run to run. Each thread has its own local variables (like the loop counter <code>i</code>); variables that threads share, like <code>m_instance</code>, are where the trouble starts.</p>',
 b:'<div class="grid2"><div class="box"><p><b>MultiThread, run 1</b></p><pre class="code">Thread-3 - Counter: 1\nThread-2 - Counter: 1\nThread-5 - Counter: 1\nThread-1 - Counter: 1\nThread-4 - Counter: 1</pre></div><div class="box"><p><b>MultiThread, run 2</b></p><pre class="code">Thread-1 - Counter: 1\nThread-4 - Counter: 1\nThread-5 - Counter: 1\nThread-2 - Counter: 1\nThread-3 - Counter: 1</pre></div></div>',
 ex:'<p>SingleThread counts to 10 in about 5 seconds. MultiThread runs five counters at once: 50 lines in about 5 seconds, not 25, and a different order every run.</p>',
 key:'A thread is a worker; the JVM can switch threads between any two statements, and the order changes every run, so shared variables like m_instance are risky.'},

{id:'cracked',s:4,t:'Threads break it',h:'"Somebody was able to crack your program!!"',
 idea:'<p>In a multi-threaded application the lazy <code>SingletonFrame</code> can produce <b>two frames</b> with two different timestamps. Two objects of a Singleton: the guarantee is broken.</p>',
 b:'<div class="ch8-gui"><div class="ch8-win"><div class="ch8-bar">Singleton Frame. Timestamp:1328854858876</div><div class="ch8-body"></div></div><div class="ch8-win"><div class="ch8-bar">Singleton Frame. Timestamp:1328854856476</div><div class="ch8-body"></div></div></div>',
 ex:'<p>The two timestamps differ (1328854856476 and 1328854858876), so the constructor ran twice. The cause is the <code>if (myInstance == null)</code> test when two threads run it at nearly the same time. The next slide shows exactly how.</p>',
 key:'In a multi-threaded application, the lazy getInstance can create two objects; the two different timestamps prove the constructor ran twice.'},

{id:'be-the-jvm',s:4,t:'Threads break it',h:'Be the JVM: two threads, two objects',
 idea:'<p>Play the JVM. Thread 1 and Thread 2 both call the lazy <code>getInstance()</code>. Step through one order that ends with two different objects, and watch the <code>m_instance</code> column.</p>',
 b:'<div id="ch8-jvm"></div>',after:'ch8_jvm',
 steps:[
  {show:ch8_JHEAD+ch8_jrow('public static Singleton getInstance() {','','null'),why:'Thread 1 enters getInstance.'},
  {show:ch8_jrow('','public static Singleton getInstance() {','null'),why:'The JVM switches: Thread 2 enters too.'},
  {show:ch8_jrow('if (m_instance == null) {','','null'),why:'Thread 1 checks: null, so it goes inside the if.'},
  {show:ch8_jrow('','if (m_instance == null) {','null','ch8-bad'),why:'<b>The trouble:</b> the JVM switches right after Thread 1\'s check. Thread 2 checks too and also sees null. Both saw null.'},
  {show:ch8_jrow('m_instance = new Singleton();','','object 1'),why:'Thread 1 creates object 1.'},
  {show:ch8_jrow('return m_instance;','','object 1'),why:'Thread 1 gets object 1.'},
  {show:ch8_jrow('','m_instance = new Singleton();','object 2','ch8-bad'),why:'Thread 2 already passed its check, so it creates a second object.'},
  {show:ch8_jrow('','return m_instance;','object 2','ch8-bad'),why:'Thread 2 gets object 2. Two Singletons exist. Thread 2 checked m_instance before Thread 1 had stored its object.'}],
 key:'If the JVM switches threads right after the if check, both threads see null and both create an object: two Singletons.'},

{id:'fix-synchronized',s:4,t:'Threads break it',h:'Fix 1: synchronize the method',
 idea:'<p>A quick solution: add the keyword <b>synchronized</b> to getInstance. Only one thread at a time may be inside a synchronized method; the other waits at the door.</p>'+
  ch8_code(['public static synchronized SingletonFrame getInstance() {','    if (myInstance == null)','        myInstance = new SingletonFrame();','    return myInstance;','}'],[0]),
 b:'<div id="ch8-sync"></div>',after:'ch8_sync',
 steps:[
  {show:ch8_JHEAD+ch8_jrow('enters getInstance (holds the lock)','','null'),why:'Thread 1 gets in first.'},
  {show:ch8_jrow('','<span class="ch8-wait">waits at the door</span>','null'),why:'Thread 2 calls getInstance but must wait: Thread 1 is inside.'},
  {show:ch8_jrow('if null: creates the object','','object 1'),why:'Thread 1 checks and creates object 1.'},
  {show:ch8_jrow('returns, leaves (lock free)','','object 1'),why:'Thread 1 leaves; now Thread 2 may enter.'},
  {show:ch8_jrow('','if: not null, returns it','object 1','ch8-ok'),why:'Thread 2 finds m_instance already set and returns object 1. One object.'}],
 ex:'<p><b>Is there any problem with this approach?</b> Yes, performance. The lock is only needed for the first call, but every call, forever, must take it and wait its turn. In a program that calls getInstance often, that slows everything down.</p>',
 key:'synchronized getInstance is correct (one thread inside at a time), but every call pays for the lock even after the object exists, which costs performance.'},

{id:'check-threads',s:4,t:'Check · Threads',h:'True or false',
 q:'[Singleton] Making getInstance <code>synchronized</code> fixes the two-thread problem, and it has no performance cost because only the first call ever waits for the lock.',
 o:['True','False'],
 a:1,why:'The fix is correct, but every call, forever, must take the lock, even after the object exists. That is the performance cost that early instantiation and double locking avoid.',
 whyNot:{0:'The first half is right; "only the first call" is the trap. A synchronized method locks on every call.'},
 hint:'Does the lock go away once the object exists?',src:'Generated: "only" trap on the synchronized fix, '+ch8_SLIDES+' and Lecture-08 Threads Handout'},
{id:'check-practice-5b',s:4,t:'Check · Threads',h:'Two threads, one connection',
 q:'The DatabaseConnection access method is now <code>public static</code> and still uses the lazy check <code>if (connection == null)</code>. b. Two threads call the access method at the same moment, before any instance exists. What can go wrong? Show one way to fix it.',
 o:['Both threads can see <code>connection == null</code> and each create an object, so two instances exist. Fix: make the access method <code>synchronized</code>.','The second thread gets <code>null</code> back. Fix: make the field <code>final</code>.','Nothing can go wrong, because the JVM runs one call at a time. No fix is needed.','None of the above'],
 a:0,why:'If the JVM switches threads right after the first check, both see null and both create. Any one fix works: synchronized, eager instantiation, or double-checked locking.',
 whyNot:{1:'Neither thread gets null; each makes its own object. And a final field cannot be assigned inside the access method.',2:'The JVM can switch threads between any two statements.',3:'The first choice is right.'},
 hint:'Both threads need to see the same value of connection.',src:'Practice exam: Q5 (b), practice final (short answer there; the choices are ours)'},
{id:'check-practice-1d',s:4,t:'Check · Threads',h:'True or false',
 q:"[Singleton Pattern] Lazy instantiation of a singleton is thread-safe by default in Java.",
 o:['True','False'],
 a:1,why:"Two threads can both see null and create two objects. Use synchronized, eager instantiation, or double-checked locking.",
 whyNot:{0:"Lazy is only safe once you add one of those."},
 hint:"Think of the two-thread trace.",src:"Practice exam: Q1 (d), practice final"},

/* ===================== 5 Instantiation forms ===================== */
{id:'three-forms',s:5,t:'Instantiation forms',h:'Early instantiation: no if, created when the class loads',
 idea:'<p>Locking every call works, but it makes every caller wait, forever. Two other forms avoid that cost: early instantiation and double-checked locking.</p><p>There are three instantiation forms: <b>lazy instantiation</b> (the one we saw before), <b>early instantiation</b>, and <b>lazy instantiation using double locking mechanism</b>.</p>'+
  '<p><b>Early (eager) instantiation</b>: the field is created in its declaration. There is <b>no "if" statement</b>; the object is instantiated early.</p>'+
  ch8_code(['class Singleton {','    private static Singleton m_instance = new Singleton();','    private Singleton() {','        System.out.println("Singleton(): Initializing Instance");','    }','    public static Singleton getInstance() {','        return m_instance;','    }','}'],[1,6]),
 ex:'<p><b>Why it is thread-safe.</b> The JVM creates <code>m_instance</code> when it loads and initializes the class, before any thread can call getInstance. getInstance only returns; there is no check for two threads to race on. <b>The price:</b> the object is created even if no one ever uses it, which wastes memory and start-up time when the object is heavy.</p>',
 key:'Early instantiation creates the object in the field declaration, so the JVM makes it once at class loading; it is thread-safe with no if, but the object exists even if it is never used.'},

{id:'check-past-p08a',s:5,t:'Check · Instantiation forms',h:'Name this implementation',
 q:'In multi-threaded applications, implementing the singleton pattern should be different. One possible implementation:'+ch8_P08+'(a) This implementation is called:',
 o:['Double locking','Early instantiation','Lazy instantiation'],
 a:1,why:'The object is created in the field declaration on line 2, and getInstance has no if: early (eager) instantiation.',
 whyNot:{0:'Double locking has two null checks and a synchronized block; here there are no checks at all.',2:'Lazy creates inside getInstance behind an if, on the first call.'},
 hint:'Where does <code>new</code> run?',src:'Past exam: P08 (a), Final Term 232'},
{id:'check-past-p16a',s:5,t:'Check · Instantiation forms',h:'True or false',
 q:"[Singleton] If we use early instantiation, the JVM will ensure correct behaviour (that only one object is instantiated).",
 o:['True','False'],
 a:0,why:"The JVM creates the object during class initialization, before any thread can ask. getInstance only returns it, so there is nothing to race on.",
 whyNot:{1:"The JVM does the work; no lock is needed."},
 hint:"Who creates the object, and when?",src:"Past exam: P16 (a), Quiz 3 Term 232"},
{id:'check-past-p08c',s:5,t:'Check · Instantiation forms',h:'The price of early instantiation',
 q:'In multi-threaded applications, implementing the singleton pattern should be different. One possible implementation:'+ch8_P08+'(c) What is the main disadvantage of this approach?',
 o:['The object is created even if it is never used, which wastes memory and start-up time.','Every call to getInstance must wait for a lock.','Two threads can still create two objects.','None of the above'],
 a:0,why:'The JVM builds the object when the class loads, whether or not anyone asks for it. That matters when the object is heavy.',
 whyNot:{1:'There is no lock in this code; that is the cost of the synchronized fix.',2:'The JVM creates the one object before any thread can call getInstance.',3:'The first choice is the disadvantage.'},
 hint:'When is the object made, and is it always needed?',src:'Past exam: P08 (c), Final Term 232 (short answer there; the choices are ours)'},

{id:'double-locking',s:5,t:'Instantiation forms',h:'Double locking: check, lock, check again',
 idea:'<p>Lazy instantiation using double locking mechanism keeps lazy creation but locks only while the object does not exist yet.</p>'+
  ch8_code(['public static Singleton getInstance() {','    if (m_instance == null) {','        synchronized (Singleton.class) {','            if (m_instance == null) {','                System.out.println("getInstance(): First time");','                m_instance = new Singleton();','            }','        }','    }','    return m_instance;','}'],[1,2,3]),
 b:'<div id="ch8-dcl"></div>',after:'ch8_dcl',
 steps:[
  {show:ch8_JHEAD+ch8_jrow('1st check: null','','null'),why:'Thread 1 sees null and goes on to the lock.'},
  {show:ch8_jrow('','1st check: null','null'),why:'Thread 2 also sees null. Without a second check this is where two objects would come from.'},
  {show:ch8_jrow('takes the lock; 2nd check: null; creates','<span class="ch8-wait">waits for the lock</span>','object 1'),why:'Only Thread 1 is inside the synchronized block; it checks again and creates object 1.'},
  {show:ch8_jrow('releases the lock, returns','takes the lock; 2nd check: not null','object 1','ch8-ok'),why:'Thread 2 gets the lock, checks again, finds object 1 and creates nothing.'},
  {show:ch8_jrow('later call: 1st check not null, returns','','object 1','ch8-ok'),why:'Once the object exists, every call skips the lock entirely. That is the gain over Fix 1.'}],
 ex:'<p>The first check skips the lock once the object exists (performance). The lock lets only one thread create. The second check stops a thread that waited for the lock from creating a second object (correctness).</p><p class="muted">Beyond this course: production Java also declares the field <code>volatile</code> for double-checked locking to be fully safe. The exam key says "double-checked locking with a volatile field", so writing <code>volatile</code> in an answer is fine.</p>',
 key:'Double locking: if null, lock on Singleton.class, check null again, then create. The second check stops a waiting thread from making a second object; the first check skips the lock after creation.'},

{id:'check-past-p09',s:5,t:'Check · Instantiation forms',h:'Complete the double-locking getInstance',
 q:'Complete the <code>getInstance</code> method using lazy instantiation with the double-locking mechanism.'+ch8_P09+'Which code replaces <code>// your code here</code>?',
 o:['<code>if (instance == null) { synchronized (SingletonLogger.class) { if (instance == null) { instance = new SingletonLogger(); } } }</code>','<code>synchronized (SingletonLogger.class) { instance = new SingletonLogger(); }</code>','<code>if (instance == null) { synchronized (SingletonLogger.class) { instance = new SingletonLogger(); } }</code>','<code>if (instance == null) { instance = new SingletonLogger(); synchronized (SingletonLogger.class) { } }</code>'],
 a:0,why:'First check: skip the lock once the object exists. Lock: only one thread creates. Second check: a thread that waited for the lock must not create a second object.',
 whyNot:{1:'No check at all: every call makes a new object and replaces the old one.',2:'The second check is missing, so a thread that waited at the lock still creates a second object.',3:'The object is created outside the lock, so the lock protects nothing.'},
 hint:'Count the null checks: how many, and which one is inside the lock?',src:'Past exam: P09 (a), Final Term 232 (code completion there; the choices are ours)'},

{id:'forms-compare',s:5,t:'Instantiation forms',h:'Four versions side by side',
 idea:'<p>Pick the version from what the program needs. Multi-threaded applications need two things: first <b>correctness</b> of your implementation, second <b>performance</b> of your application.</p>',
 b:'<table class="plain"><tr><th>Version</th><th>When created</th><th>Safe with threads?</th><th>Cost</th></tr>'+
  '<tr><td>Lazy (plain if)</td><td>first call</td><td>No: two threads can both see null</td><td>none</td></tr>'+
  '<tr><td>Lazy + synchronized method</td><td>first call</td><td>Yes</td><td>lock on every call</td></tr>'+
  '<tr><td>Early (eager)</td><td>class loading, by the JVM</td><td>Yes</td><td>object made even if never used</td></tr>'+
  '<tr><td>Lazy + double locking</td><td>first call</td><td>Yes</td><td>lock only while creating; more code</td></tr></table>',
 ex:'<p>A database connection that only 10% of user requests need fits <b>lazy</b> creation: do not pay for the connection on runs that never use it. A small logger that every request uses fits <b>early</b> instantiation.</p>',
 key:'Plain lazy is not thread-safe; synchronized is safe but slow on every call; early is safe but always creates the object; double locking is safe and locks only on creation.'},

{id:'check-past-p13a',s:5,t:'Check · Instantiation forms',h:"Lazy or early for the database?",
 q:"An application needs access to the database for only 10% of user requests. Which singleton implementation is more suitable for the database connection object?",
 o:["Early instantiation", "Lazy instantiation", "Both a and b", "Neither a nor b"],
 a:1,why:"Lazy: the connection is usually not needed, so create it only when first asked for.",
 whyNot:{"0": "Early would create the connection on every run, even the 90% that never need it.", "2": "They differ exactly in when the costly object is made.", "3": "A singleton connection is reasonable; the question is only which form."},
 hint:"Which form waits until first use?",src:"Past exam: P13 (a), Final Term 241"},

/* ===================== 6 Where it is used ===================== */
{id:'uses',s:6,t:'Where it is used',h:'Four places a Singleton fits',
 idea:'<p>So where does a program really need exactly one shared object? Four typical cases (examples from oodesign.com):</p>',
 b:'<div class="grid2"><div class="box"><p><b>1. Logger classes.</b> One global logging access point for all components, with no new object for each logging operation.</p></div>'+
  '<div class="box"><p><b>2. Configuration classes.</b> A global access point, and the instance doubles as a <b>cache</b>: values read from a database or files are kept, so they are not reloaded each time.</p></div>'+
  '<div class="box"><p><b>3. Accessing resources in shared mode.</b> Many classes in a multithreading program use the serial port: a singleton with <b>synchronized methods</b> manages all operations on it.</p></div>'+
  '<div class="box"><p><b>4. Factories implemented as Singletons.</b> A factory that makes Account, Customer, Site and Address objects with ids: two factory objects in two threads could give two objects overlapping ids. Combining Abstract Factory or Factory Method with Singleton is common practice.</p></div></div>',
 key:'Logger, configuration (also a cache), a shared serial port (singleton with synchronized methods), and factories that hand out ids are typical examples of Singleton.'},

{id:'story-recap',s:6,t:'Where it is used',h:'Explain it, then check the chain',
 idea:'<p><b>Before reading on, explain Singleton in your own words:</b> what problem, what fix, how a client uses it.</p>',
 b:'<ol><li>Two IDGenerators hand out 1001 twice -&gt; one shared object.</li><li><code>new</code> anywhere makes copies -&gt; private constructor + static <code>getInstance()</code>.</li><li>Lazy check races under threads -&gt; <code>synchronized</code>.</li><li>Locking every call is slow -&gt; double-checked locking, or eager instantiation (the JVM creates it at class load; cost: created even if unused).</li></ol><p>Next, Composite: instead of one object for everything, one interface for a single object and a whole tree of them.</p>',
 key:'Say the problem, the fix and the client use in your own words first; then check each problem leads to its fix.'},

{id:'summary',s:6,t:'Where it is used',h:'Summary on one screen',
 idea:'<p>although OOP allows you to create many instances of a class, sometimes you simply do not want that feature. The singleton pattern restricts the creation process of these objects. Implementing singleton in multi-threaded applications can be difficult; then ensure two things: first, <b>correctness</b> of your implementation; second, <b>performance</b> of your application.</p>',
 b:'<table class="plain"><tr><td>Intent</td><td>Ensure a class only has one instance, and provide a global point of access to it.</td></tr>'+
  '<tr><td>Ingredients</td><td>private static field of own type; private constructor; public static getInstance()</td></tr>'+
  '<tr><td>Client call</td><td><code>Singleton.getInstance()</code>, never <code>new Singleton()</code></td></tr>'+
  '<tr><td>Lazy</td><td><code>if (instance == null) instance = new ...;</code> not thread-safe</td></tr>'+
  '<tr><td>Fix 1</td><td><code>public static synchronized</code> getInstance: safe, slow on every call</td></tr>'+
  '<tr><td>Early</td><td><code>private static Singleton instance = new Singleton();</code> no if, JVM-safe, made even if unused</td></tr>'+
  '<tr><td>Double locking</td><td>check null, <code>synchronized (Singleton.class)</code>, check null again, create</td></tr>'+
  '<tr><td>Uses</td><td>logger, configuration, serial port, factory with ids</td></tr></table>',
 key:'One instance plus a global access point; private static field, private constructor, public static getInstance; in threaded code choose synchronized, early, or double locking.'},

{id:'check-uses',s:6,t:'Check · Uses',h:'Where a Singleton fits',
 q:'Which of the following is a typical use of the Singleton pattern?',
 o:['A logger class: one global logging access point for all components','A configuration class that also caches values read from a database or files','A factory that hands out object ids in a multithreading program','All of the above'],
 a:3,why:'All three are typical cases. The fourth is a shared resource such as a serial port, managed by a singleton with synchronized methods.',
 whyNot:{0:'True, but it is not the only true choice.',1:'True, but it is not the only true choice.',2:'True (two factories in two threads could hand out overlapping ids), but it is not the only true choice.'},
 hint:'Check each of the first three on its own before choosing.',src:'Generated: "All of the above" on the four uses, '+ch8_SLIDES+', slide 21'},

/* ===================== 7 Mixed review ===================== */

{id:'check-mixed-b',s:7,t:'Check · Mixed review',h:'Spot the small detail',
 q:'<pre class="code">public class Printer {\n    private static Printer instance;\n    protected Printer() { }\n    public static Printer getInstance() {\n        if (instance == null) instance = new Printer();\n        return instance;\n    }\n}</pre>Which statement is true?',
 o:['It is a correct Singleton, because getInstance is public and static.','The constructor is protected, so a subclass or another class in the same package can still write <code>new Printer()</code> and make a second object.','The field must be public so clients can read it.','None of the above'],
 a:1,why:'Only a <b>private</b> constructor stops every other class from calling <code>new</code>. In Java, protected also opens the constructor to subclasses and to the whole package.',
 whyNot:{0:'A static getInstance is one ingredient; the constructor must also be private.',2:'The field stays private; clients go through getInstance.',3:'The second choice is true.'},
 hint:'protected or private: who else may call the constructor?',src:'Generated: protected versus private constructor, '+ch8_SLIDES+', slide 8'},
{id:'check-past-p12',s:7,t:'Check · Mixed review',h:'Make Logger a thread-safe Singleton',
 q:'Consider this Logger class:'+ch8_P12+'(a) Write the additional lines of code needed for this class to become a Singleton. Make sure your implementation takes multi-threading into consideration. Which answer gets full marks?',
 o:['<code>private static Logger instance;</code>, <code>private Logger() { }</code>, and a <code>public static synchronized Logger getInstance()</code> with the lazy null check','<code>private static Logger instance = new Logger();</code>, <code>private Logger() { }</code>, and <code>public static Logger getInstance() { return instance; }</code>','<code>private static Logger instance;</code>, <code>private Logger() { }</code>, and a <code>getInstance()</code> that checks null, locks on <code>Logger.class</code>, and checks null again','All of the above'],
 a:3,why:'Each has a static field of type Logger, a private constructor, a public static access method, and one of the three thread-safe forms: synchronized, early, or double locking.',
 whyNot:{0:'Correct, but early and double locking also get full marks.',1:'Correct, but synchronized and double locking also get full marks.',2:'Correct, but synchronized and early also get full marks.'},
 hint:'How many thread-safe forms are there?',src:'Past exam: P12 (a), Final Term 241 (code there; the choices are ours)'},

{id:'concept-index',s:7,t:'Concept index',h:'Jump to the slide that explains each idea',
 idea:'<p>Each idea has one home slide. Use this list to jump back when you revise.</p>',
 b:'<table class="plain"><tr><th>Idea</th><th>Home slide</th></tr>'+
  '<tr><td>Why some classes need one object</td><td>Two generators hand out the same ID</td></tr>'+
  '<tr><td>Intent and applicability (exact words)</td><td>The intent, word for word</td></tr>'+
  '<tr><td>Class diagram, participants, collaborations</td><td>One class that holds itself</td></tr>'+
  '<tr><td>Consequences</td><td>What you gain: control, correctness, and a variable number</td></tr>'+
  '<tr><td>The three ingredients in code</td><td>Three lines make a Singleton</td></tr>'+
  '<tr><td>Why static</td><td>Why getInstance must be static</td></tr>'+
  '<tr><td>Lazy instantiation</td><td>Lazy: create on the first call</td></tr>'+
  '<tr><td>Worked example: ID generator</td><td>Building it: a unique ID generator</td></tr>'+
  '<tr><td>Threads, and how they break lazy code</td><td>A thread is a worker; Be the JVM</td></tr>'+
  '<tr><td>synchronized, early, double locking</td><td>Fix 1, Early instantiation, Double locking</td></tr>'+
  '<tr><td>Real uses</td><td>Four places a Singleton fits</td></tr>'+
  '<tr><td>Quick revision</td><td>Summary on one screen</td></tr></table>'},

{id:'finish',s:7,t:'Finish',finish:true}
);
